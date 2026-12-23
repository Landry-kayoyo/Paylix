'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { registerDirectorAccount } from '@/app/onboarding/actions'
import { getVisionNetAttribution } from '@/lib/visionnet-client'

export default function CreerEtablissementPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = new FormData(e.currentTarget)
    const password = String(form.get('password') ?? '')
    const confirmPassword = String(form.get('confirmPassword') ?? '')

    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.')
      return
    }
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)
    try {
      const { vn_ref, visitor_id } = getVisionNetAttribution()
      const result = await registerDirectorAccount({
        fullName: String(form.get('fullName') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? ''),
        password,
        schoolName: String(form.get('schoolName') ?? ''),
        vnRef: vn_ref,
        visitorId: visitor_id,
      })

      if (result.error) {
        setError(result.error)
        setLoading(false)
        return
      }

      router.push('/onboarding')
      router.refresh()
    } catch {
      setError('Une erreur réseau est survenue. Veuillez réessayer.')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#fafcfb] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative size-9">
              <Image src="/landing/logo.png" alt="Logo Paylix" fill sizes="36px" className="object-contain" priority />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">Paylix</span>
          </Link>
          <Link href="/login" className="text-sm font-bold text-emerald-700 hover:underline">
            Déjà un compte ? Se connecter
          </Link>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
              <Sparkles className="size-3.5 text-emerald-600" />
              Accès libre • Activation immédiate
            </div>
            <h1 className="mt-5 text-3xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
              Créez l&apos;espace numérique de votre établissement
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Démarrez en autonomie sans attendre une validation manuelle. Créez votre compte Directeur, configurez votre école étape par étape et commencez à suivre vos frais et reçus vérifiables.
            </p>

            <div className="mt-8 space-y-3.5">
              {[
                'Espace de données strictement isolé pour votre établissement',
                'Assistant de configuration multi-étapes avec sauvegarde automatique',
                'Multi-devises USD / CDF et reçus infalsifiables',
                'Invitation sécurisée de vos comptables et parents',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">Créer mon établissement</h2>
                <p className="text-xs text-slate-500">Compte Directeur • Étape initiale</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="schoolName" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Nom de l&apos;établissement *
                </label>
                <Input id="schoolName" name="schoolName" required placeholder="Ex. Complexe Scolaire Lumière" className="h-11 rounded-xl" disabled={loading} />
              </div>

              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Nom complet du Directeur *
                </label>
                <Input id="fullName" name="fullName" required placeholder="Jean Kabongo" className="h-11 rounded-xl" disabled={loading} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Adresse e-mail *
                  </label>
                  <Input id="email" name="email" type="email" required autoComplete="email" placeholder="direction@ecole.com" className="h-11 rounded-xl" disabled={loading} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Téléphone
                  </label>
                  <Input id="phone" name="phone" type="tel" placeholder="+243 ..." className="h-11 rounded-xl" disabled={loading} />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Mot de passe * (min. 8 caractères)
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className="h-11 rounded-xl pr-11"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Masquer' : 'Afficher'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Confirmer le mot de passe *
                </label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl"
                  disabled={loading}
                />
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-xl bg-emerald-600 text-sm font-extrabold text-white hover:bg-emerald-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Création en cours...
                  </>
                ) : (
                  <>
                    Créer mon établissement
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
