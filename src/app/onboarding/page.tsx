'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Loader2,
  Users,
  WalletCards,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { finalizeOnboarding, getOnboardingState, saveOnboardingStep } from './actions'

const STEPS = [
  { id: 1, title: 'Établissement', icon: Building2 },
  { id: 2, title: 'Administration', icon: CalendarDays },
  { id: 3, title: 'Structure', icon: GraduationCap },
  { id: 4, title: 'Finances', icon: WalletCards },
  { id: 5, title: 'Équipe', icon: Users },
  { id: 6, title: 'Récapitulatif', icon: ClipboardCheck },
] as const

type OnboardingData = {
  schoolName: string
  commercialName: string
  schoolType: string
  description: string
  address: string
  city: string
  province: string
  country: string
  academicYear: string
  yearStart: string
  yearEnd: string
  currency: string
  language: string
  timezone: string
  cycles: string
  periods: string
  feeCategories: string
  paymentTerms: string
  teamEmails: string
}

const DEFAULT_DATA: OnboardingData = {
  schoolName: '',
  commercialName: '',
  schoolType: 'École primaire et secondaire',
  description: '',
  address: '',
  city: 'Kinshasa',
  province: 'Kinshasa',
  country: 'RDC',
  academicYear: '2026-2027',
  yearStart: '2026-09-01',
  yearEnd: '2027-07-02',
  currency: 'USD',
  language: 'fr',
  timezone: 'Africa/Kinshasa',
  cycles: 'Maternelle, Primaire, Secondaire',
  periods: '3 trimestres',
  feeCategories: 'Inscription, Scolarité, Examens, Transport',
  paymentTerms: 'Paiement par tranche ou complet',
  teamEmails: '',
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<OnboardingData>(DEFAULT_DATA)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedMsg, setSavedMsg] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const state = await getOnboardingState()
      if ('error' in state) {
        setError(state.error ?? 'Accès non autorisé.')
        setLoading(false)
        return
      }
      const tenant = state.tenant as {
        name?: string
        onboarding_step?: number
        onboarding_data?: Partial<OnboardingData>
      }
      setData((prev) => ({
        ...prev,
        ...(tenant.onboarding_data ?? {}),
        schoolName: tenant.onboarding_data?.schoolName || tenant.name || prev.schoolName,
      }))
      if (tenant.onboarding_step && tenant.onboarding_step >= 1 && tenant.onboarding_step <= 6) {
        setStep(tenant.onboarding_step)
      }
      setLoading(false)
    }
    load()
  }, [])

  function updateField<K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  async function handleNext() {
    setSaving(true)
    setError(null)
    setSavedMsg(null)
    const nextStep = Math.min(step + 1, 6)
    const res = await saveOnboardingStep(nextStep, data)
    if ('error' in res && res.error) {
      setError(res.error)
      setSaving(false)
      return
    }
    setStep(nextStep)
    setSavedMsg('Progression sauvegardée automatiquement')
    setSaving(false)
  }

  async function handleFinalize() {
    setSaving(true)
    setError(null)
    const res = await finalizeOnboarding(data)
    if ('error' in res && res.error) {
      setError(res.error)
      setSaving(false)
      return
    }
    router.push('/school?welcome=1')
    router.refresh()
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafcfb]">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <Loader2 className="size-8 animate-spin text-emerald-600" />
          <p className="text-sm font-medium">Chargement de votre espace...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#fafcfb] px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
              Assistant de configuration
            </p>
            <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
              {data.schoolName || 'Votre établissement'}
            </h1>
          </div>
          <Link href="/school" className="text-xs font-bold text-slate-500 hover:text-emerald-700 hover:underline">
            Reprendre plus tard →
          </Link>
        </div>

        {/* Stepper */}
        <div className="mb-8 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {STEPS.map((s) => {
            const active = s.id === step
            const done = s.id < step
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`flex flex-col items-center rounded-2xl border p-3 text-center transition ${
                  active
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm'
                    : done
                      ? 'border-emerald-200 bg-white text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-400'
                }`}
              >
                <s.icon className="size-4" />
                <span className="mt-1.5 text-[11px] font-bold">{s.title}</span>
              </button>
            )
          })}
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">1. Informations générales</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Nom officiel</label>
                  <Input value={data.schoolName} onChange={(e) => updateField('schoolName', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Nom commercial</label>
                  <Input value={data.commercialName} onChange={(e) => updateField('commercialName', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Type d&apos;établissement</label>
                  <Input value={data.schoolType} onChange={(e) => updateField('schoolType', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Pays</label>
                  <Input value={data.country} onChange={(e) => updateField('country', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Ville</label>
                  <Input value={data.city} onChange={(e) => updateField('city', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Province / Région</label>
                  <Input value={data.province} onChange={(e) => updateField('province', e.target.value)} className="h-11 rounded-xl" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Adresse complète</label>
                <Input value={data.address} onChange={(e) => updateField('address', e.target.value)} placeholder="Avenue, numéro, commune..." className="h-11 rounded-xl" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">2. Informations administratives</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Année scolaire</label>
                  <Input value={data.academicYear} onChange={(e) => updateField('academicYear', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Devise principale</label>
                  <select
                    value={data.currency}
                    onChange={(e) => updateField('currency', e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="CDF">CDF (FC)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Date de début</label>
                  <Input type="date" value={data.yearStart} onChange={(e) => updateField('yearStart', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Date de fin</label>
                  <Input type="date" value={data.yearEnd} onChange={(e) => updateField('yearEnd', e.target.value)} className="h-11 rounded-xl" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Langue principale</label>
                  <select
                    value={data.language}
                    onChange={(e) => updateField('language', e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                  >
                    <option value="fr">Français</option>
                    <option value="en">Anglais</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Fuseau horaire</label>
                  <Input value={data.timezone} onChange={(e) => updateField('timezone', e.target.value)} className="h-11 rounded-xl" />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">3. Configuration scolaire</h2>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Cycles et niveaux proposés</label>
                <Input value={data.cycles} onChange={(e) => updateField('cycles', e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Découpage de l&apos;année</label>
                <Input value={data.periods} onChange={(e) => updateField('periods', e.target.value)} className="h-11 rounded-xl" />
              </div>
              <p className="text-xs text-slate-500">
                Vous pourrez affiner chaque classe, section et importer vos élèves par Excel depuis votre tableau de bord.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">4. Configuration financière</h2>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Catégories de frais</label>
                <Input value={data.feeCategories} onChange={(e) => updateField('feeCategories', e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Modalités de paiement</label>
                <Input value={data.paymentTerms} onChange={(e) => updateField('paymentTerms', e.target.value)} className="h-11 rounded-xl" />
              </div>
              <p className="text-xs text-slate-500">
                Devise configurée : <strong>{data.currency}</strong>. Aucune conversion automatique non autorisée ne sera effectuée.
              </p>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">5. Équipe administrative</h2>
              <p className="text-sm text-slate-600">
                Listez les e-mails de vos comptables ou collaborateurs à inviter (séparés par des virgules). Vous pourrez envoyer les invitations sécurisées depuis <strong>Utilisateurs</strong> après activation.
              </p>
              <textarea
                rows={4}
                value={data.teamEmails}
                onChange={(e) => updateField('teamEmails', e.target.value)}
                placeholder="comptable@ecole.com, secretaire@ecole.com"
                className="w-full rounded-xl border border-slate-200 p-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <h2 className="text-xl font-black text-slate-900">6. Récapitulatif avant activation</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Établissement', data.schoolName],
                  ['Localisation', `${data.city}, ${data.country}`],
                  ['Année scolaire', data.academicYear],
                  ['Devise', data.currency],
                  ['Cycles', data.cycles],
                  ['Frais', data.feeCategories],
                ].map(([label, val]) => (
                  <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-bold text-slate-900">{val || '—'}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
                <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
                Votre établissement est prêt à être activé en libre accès.
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          {savedMsg && !error && (
            <p className="mt-5 text-xs font-semibold text-emerald-700">{savedMsg}</p>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={step === 1 || saving}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              <ArrowLeft className="mr-2 size-4" />
              Précédent
            </Button>

            {step < 6 ? (
              <Button
                type="button"
                disabled={saving}
                onClick={handleNext}
                className="bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
                Enregistrer et continuer
                <ArrowRight className="ml-2 size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                disabled={saving}
                onClick={handleFinalize}
                className="bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
                Activer mon établissement
                <CheckCircle2 className="ml-2 size-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
