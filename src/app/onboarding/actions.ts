'use server'

import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { sendVisionNetEvent } from '@/lib/visionnet'
import { pickPrimaryMembership } from '@/lib/user-profile'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

export async function registerDirectorAccount(payload: {
  fullName: string
  email: string
  phone?: string
  password: string
  schoolName: string
  vnRef?: string | null
  visitorId?: string | null
}) {
  const fullName = payload.fullName.trim()
  const email = payload.email.trim().toLowerCase()
  const schoolName = payload.schoolName.trim()
  const phone = payload.phone?.trim() || null

  if (!fullName || !email || !schoolName || payload.password.length < 8) {
    return { error: 'Veuillez renseigner tous les champs requis (mot de passe : 8 caractères minimum).' }
  }

  const nameParts = fullName.split(/\s+/)
  const firstName = nameParts[0] || fullName
  const lastName = nameParts.slice(1).join(' ') || '-'

  // Check duplicate email
  const { data: usersData } = await supabaseAdmin.auth.admin.listUsers()
  if (usersData?.users?.some((u) => u.email?.toLowerCase() === email)) {
    return { error: 'Un compte existe déjà avec cette adresse e-mail. Connectez-vous pour continuer.' }
  }

  // Create auth user
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password: payload.password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      phone,
      vn_ref: payload.vnRef ?? null,
      vn_visitor_id: payload.visitorId ?? null,
    },
  })

  if (authError || !authData.user) {
    return { error: authError?.message || 'Impossible de créer le compte.' }
  }

  const userId = authData.user.id

  // Create profile (additive VisionNet fields if column exists)
  const { error: profileError } = await supabaseAdmin.from('profiles').upsert({
    id: userId,
    first_name: firstName,
    last_name: lastName,
    phone,
  })
  if (profileError) {
    return { error: 'Compte créé mais erreur lors de la création du profil.' }
  }

  // Best-effort VisionNet columns update (safe if migration not yet applied)
  await supabaseAdmin
    .from('profiles')
    .update({ vn_ref: payload.vnRef ?? null, vn_visitor_id: payload.visitorId ?? null })
    .eq('id', userId)

  // Create unique tenant
  const baseSlug = slugify(schoolName) || 'ecole'
  const uniqueSuffix = Math.random().toString(36).slice(2, 7)
  const slug = `${baseSlug}-${uniqueSuffix}`
  const code = `SCH-${uniqueSuffix.toUpperCase()}`

  const { data: tenant, error: tenantError } = await supabaseAdmin
    .from('tenants')
    .insert({
      name: schoolName,
      slug,
      code,
      status: 'active',
    })
    .select('id')
    .single()

  if (tenantError || !tenant) {
    return { error: tenantError?.message || "Impossible de créer l'établissement." }
  }

  // Best-effort onboarding metadata update
  await supabaseAdmin
    .from('tenants')
    .update({
      onboarding_status: 'in_progress',
      onboarding_step: 1,
      onboarding_data: { schoolName },
      vn_ref: payload.vnRef ?? null,
      vn_visitor_id: payload.visitorId ?? null,
    })
    .eq('id', tenant.id)

  // Assign director role
  const { error: membershipError } = await supabaseAdmin.from('user_memberships').upsert(
    {
      user_id: userId,
      tenant_id: tenant.id,
      role: 'director',
      status: 'active',
    },
    { onConflict: 'user_id,tenant_id,role' }
  )

  if (membershipError) {
    return { error: "Impossible d'associer le rôle Directeur." }
  }

  // Sign in the newly created user
  const supabase = await createClient()
  await supabase.auth.signInWithPassword({ email, password: payload.password })

  // Async non-blocking VisionNet signup event
  void sendVisionNetEvent({
    event_type: 'signup',
    external_user_id: userId,
    vn_ref: payload.vnRef ?? null,
    visitor_id: payload.visitorId ?? null,
    metadata: { name: fullName, school_name: schoolName },
  })

  return { success: true, tenantId: tenant.id }
}

export async function getOnboardingState() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Non authentifié.' }

  const { data: memberships } = await supabaseAdmin
    .from('user_memberships')
    .select('tenant_id, role')
    .eq('user_id', user.id)
    .eq('status', 'active')

  const membership = pickPrimaryMembership((memberships ?? []) as Array<{ role?: string | null; tenant_id?: string | null }>)
  if (!membership?.tenant_id || membership.role !== 'director') {
    return { error: 'Accès réservé au Directeur.' }
  }

  const { data: tenant } = await supabaseAdmin
    .from('tenants')
    .select('*')
    .eq('id', membership.tenant_id)
    .maybeSingle()

  return {
    tenantId: membership.tenant_id as string,
    userId: user.id,
    tenant: tenant ?? {},
  }
}

export async function saveOnboardingStep(step: number, data: Record<string, unknown>) {
  const state = await getOnboardingState()
  if ('error' in state) return state

  const existingData = ((state.tenant as { onboarding_data?: Record<string, unknown> })?.onboarding_data ?? {})
  const merged = { ...existingData, ...data }

  const { error } = await supabaseAdmin
    .from('tenants')
    .update({
      onboarding_step: Math.max(step, 1),
      onboarding_status: 'in_progress',
      onboarding_data: merged,
    })
    .eq('id', state.tenantId)

  if (error) {
    return { error: "Impossible de sauvegarder cette étape." }
  }

  void sendVisionNetEvent({
    event_type: 'onboarding_step',
    external_user_id: state.userId,
    vn_ref: (state.tenant as { vn_ref?: string | null })?.vn_ref ?? null,
    visitor_id: (state.tenant as { vn_visitor_id?: string | null })?.vn_visitor_id ?? null,
    step: `step_${step}`,
  })

  return { success: true }
}

export async function finalizeOnboarding(data: Record<string, unknown>) {
  const state = await getOnboardingState()
  if ('error' in state) return state

  const existingData = ((state.tenant as { onboarding_data?: Record<string, unknown> })?.onboarding_data ?? {})
  const merged = { ...existingData, ...data }
  const schoolName = String(merged.schoolName ?? (state.tenant as { name?: string })?.name ?? '').trim()

  await supabaseAdmin
    .from('tenants')
    .update({
      name: schoolName || undefined,
      commercial_name: (merged.commercialName as string) || null,
      school_type: (merged.schoolType as string) || null,
      description: (merged.description as string) || null,
      city: (merged.city as string) || null,
      province: (merged.province as string) || null,
      country: (merged.country as string) || 'RDC',
      default_currency: (merged.currency as string) || 'USD',
      default_language: (merged.language as string) || 'fr',
      timezone: (merged.timezone as string) || 'Africa/Kinshasa',
      onboarding_status: 'completed',
      onboarding_step: 6,
      onboarding_data: merged,
    })
    .eq('id', state.tenantId)

  // Create initial school year if provided
  if (merged.academicYear && merged.yearStart && merged.yearEnd) {
    await supabaseAdmin.from('school_years').insert({
      tenant_id: state.tenantId,
      name: String(merged.academicYear),
      start_date: String(merged.yearStart),
      end_date: String(merged.yearEnd),
      status: 'active',
    })
  }

  void sendVisionNetEvent({
    event_type: 'activation',
    external_user_id: state.userId,
    vn_ref: (state.tenant as { vn_ref?: string | null })?.vn_ref ?? null,
    visitor_id: (state.tenant as { vn_visitor_id?: string | null })?.vn_visitor_id ?? null,
    metadata: { school_name: schoolName },
  })

  return { success: true }
}
