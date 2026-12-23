'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function DemandeAccesPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSending(true)
    setError(null)
    const form = new FormData(event.currentTarget)

    const fullName = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const school = String(form.get('school') ?? '').trim()
    const role = String(form.get('role') ?? '').trim()
    const students = String(form.get('students') ?? '').trim()
    const phone = String(form.get('phone') ?? '').trim()
    const notes = String(form.get('message') ?? '').trim()

    const structuredMessage = [
      `Établissement : ${school}`,
      role ? `Fonction : ${role}` : null,
      students ? `Nombre estimé d'élèves : ${students}` : null,
      phone ? `Téléphone : ${phone}` : null,
      notes ? `\nMessage :\n${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email,
          subject: `Demande d'accès établissement — ${school}`,
          message: structuredMessage,
          website: '',
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || "Impossible d'envoyer la demande.")
      }
      setSubmitted(true)
      event.currentTarget.reset()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Une erreur est survenue.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Accueil Paylix">
            <div className="relative size-9">
              <Image src="/landing/logo.png" alt="Logo Paylix" fill sizes="36px" className="object-contain" priority />
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900">Paylix</span>
          </Link>
          <Link
            href="/login"
            className="text-sm font-bold text-emerald-700 hover:underline"
          >
            Se connecter →
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-emerald-700"
            >
              <ArrowLeft className="size-4" />
              Retour à l&apos;accueil
            </Link>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Demander un accès établissement
            </h1>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Paylix est une plateforme sécurisée à espace isolé par école. Remplissez ce formulaire pour recevoir vos accès Direction et configurer votre établissement.
            </p>
            <div className="space-y-3 pt-2">
              {[
                { icon: Building2, text: 'Espace dédié et isolé pour votre établissement' },
                { icon: ShieldCheck, text: 'Activation rapide du compte Directeur par notre équipe' },
                { icon: CheckCircle2, text: 'Accompagnement pour l’import de vos classes et élèves' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <item.icon className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-semibold text-slate-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="size-7" />
                </div>
                <h2 className="mt-5 text-2xl font-black text-slate-900">Demande envoyée</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Merci ! Notre équipe a bien reçu votre demande d&apos;accès établissement et vous contactera très prochainement.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Nouvelle demande
                  </Button>
                  <Link href="/">
                    <Button className="w-full bg-emerald-600 text-white hover:bg-emerald-700 sm:w-auto">
                      Retour à l&apos;accueil
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="school" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Nom de l&apos;établissement *
                  </label>
                  <Input
                    id="school"
                    name="school"
                    required
                    minLength={2}
                    placeholder="Ex. Complexe Scolaire Espoir"
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Nom complet *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    placeholder="Jean Kabongo"
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div>
                  <label htmlFor="role" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Fonction
                  </label>
                  <Input
                    id="role"
                    name="role"
                    placeholder="Directeur, Promoteur, Comptable..."
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email professionnel *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="direction@ecole.com"
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Téléphone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+243 ..."
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="students" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Nombre estimé d&apos;élèves
                  </label>
                  <Input
                    id="students"
                    name="students"
                    placeholder="Ex. 350"
                    className="h-11 rounded-xl"
                    disabled={sending}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Besoins ou précisions *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    disabled={sending}
                    placeholder="Décrivez brièvement votre organisation et vos attentes..."
                    className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 sm:col-span-2">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={sending}
                  className="h-12 w-full rounded-xl bg-emerald-600 text-sm font-extrabold text-white hover:bg-emerald-700 sm:col-span-2"
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer la demande d’accès'}
                  {!sending && <ArrowRight className="ml-2 size-4" />}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
