'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  History,
  LockKeyhole,
  Menu,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Users,
  WalletCards,
  X,
} from 'lucide-react'

const navLinks = [
  { href: '#solution', label: 'Solution' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#espaces', label: 'Espaces' },
  { href: '#securite', label: 'Sécurité' },
  { href: '#faq', label: 'FAQ' },
]

const faqs = [
  {
    q: 'Comment créer un compte pour mon établissement ?',
    a: 'Les établissements sont activés sur demande afin de garantir l’isolation sécurisée des données. Envoyez une demande de démonstration via le formulaire ci-dessous : notre équipe configure votre espace et invite le directeur.',
  },
  {
    q: 'Paylix gère-t-il les paiements partiels et plusieurs devises ?',
    a: 'Oui. Chaque paiement peut être enregistré en USD ou en CDF et réparti précisément sur les obligations de l’élève, tout en conservant un historique complet des soldes restants.',
  },
  {
    q: 'Comment les parents accèdent-ils à leur espace ?',
    a: 'Le directeur ou l’équipe autorisée envoie une invitation sécurisée au parent. Celui-ci active son compte, consulte les frais dus, les paiements effectués et les reçus vérifiables depuis son téléphone.',
  },
  {
    q: 'Les reçus sont-ils vérifiables ?',
    a: 'Oui. Chaque paiement génère un reçu unique muni d’un lien et d’un jeton de vérification permettant de confirmer son authenticité à tout moment.',
  },
  {
    q: 'Les données de mon école sont-elles séparées des autres établissements ?',
    a: 'Absolument. Paylix applique une isolation stricte par établissement (multi-tenant) et des permissions vérifiées côté serveur et au niveau de la base de données (RLS).',
  },
]

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="absolute -inset-8 rounded-[40px] bg-emerald-400/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#08251a] p-2.5 shadow-[0_35px_100px_rgba(6,78,59,0.35)] sm:p-3">
        <div className="overflow-hidden rounded-[21px] border border-white/10 bg-[#f7faf8]">
          <div className="flex h-10 items-center gap-2 border-b border-slate-200 bg-white px-4 sm:h-11">
            <span className="size-2.5 rounded-full bg-red-400" />
            <span className="size-2.5 rounded-full bg-amber-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
            <div className="ml-3 h-4 w-32 rounded-md bg-slate-100 sm:h-5 sm:w-40" />
          </div>
          <div className="grid min-h-[300px] grid-cols-[72px_1fr] sm:min-h-[380px] sm:grid-cols-[150px_1fr]">
            <aside className="border-r border-slate-200 bg-white p-2.5 sm:p-4">
              <div className="mb-6 flex items-center justify-center gap-2 sm:justify-start sm:px-1">
                <div className="size-7 rounded-lg bg-emerald-600" />
                <span className="hidden text-sm font-extrabold text-slate-900 sm:block">Paylix</span>
              </div>
              {['Vue générale', 'Élèves', 'Paiements', 'Reçus', 'Rapports'].map((item, i) => (
                <div
                  key={item}
                  className={`mb-2 flex h-8 items-center justify-center gap-2 rounded-lg px-2 text-[10px] font-bold sm:h-9 sm:justify-start sm:text-xs ${
                    i === 0 ? 'bg-emerald-50 text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  <span className={`size-2.5 rounded-sm ${i === 0 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                  <span className="hidden sm:block">{item}</span>
                </div>
              ))}
            </aside>
            <main className="p-3.5 sm:p-6">
              <div className="mb-4 flex items-center justify-between sm:mb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Tableau de bord
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">
                    Encaissements
                  </p>
                </div>
                <div className="flex h-7 items-center rounded-lg bg-emerald-600 px-2.5 text-[10px] font-bold text-white sm:h-8 sm:px-3">
                  + Paiement
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  ['Collecté', '2,840', 'USD'],
                  ['À encaisser', '680', 'USD'],
                ].map(([label, value, unit]) => (
                  <div key={label} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <p className="text-[9px] font-bold text-slate-400">{label}</p>
                    <p className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">${value}</p>
                    <p className="text-[9px] text-slate-400">{unit}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-7 items-end gap-1.5 rounded-xl border border-slate-200 bg-white px-3 pb-3 pt-4 shadow-sm sm:gap-2 sm:px-4 sm:pb-4 sm:pt-5">
                {[38, 55, 44, 72, 58, 82, 66].map((h, i) => (
                  <div
                    key={i}
                    className="rounded-t-md bg-emerald-500 transition-all"
                    style={{ height: `${h}px`, opacity: 0.35 + i * 0.09 }}
                  />
                ))}
              </div>
            </main>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:absolute sm:-bottom-5 sm:-left-3 sm:mt-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100">
          <ReceiptText className="size-5 text-emerald-700" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-slate-900">Paiement enregistré</p>
          <p className="mt-0.5 text-[11px] text-slate-500">Reçu vérifiable généré · Situation à jour</p>
        </div>
      </div>
    </div>
  )
}

export default function PaylixLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSending(true)
    setError('')
    const form = new FormData(event.currentTarget)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      subject: 'Demande de démonstration',
      message: form.get('message'),
      website: '',
    }
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Impossible d'envoyer le message")
      setSubmitted(true)
      event.currentTarget.reset()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Une erreur est survenue')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-900">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Accueil Paylix">
            <div className="relative size-10">
              <Image src="/landing/logo.png" alt="Logo Paylix" fill sizes="40px" className="object-contain" priority />
            </div>
            <span className={`text-xl font-black tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              Paylix
            </span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  scrolled ? 'text-slate-600 hover:text-emerald-700' : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="#contact"
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Demander un accès
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-emerald-500/30 bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              Se connecter
            </Link>
          </div>
          <button
            type="button"
            className={`rounded-lg p-2 md:hidden ${scrolled ? 'text-slate-900' : 'text-white'}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl md:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Navigation mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-slate-100 py-4 text-sm font-bold text-slate-700"
                >
                  {link.label}
                  <ChevronRight className="size-4 text-slate-400" />
                </Link>
              ))}
              <div className="mt-5 grid gap-3">
                <Link
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-center text-sm font-bold text-slate-700"
                >
                  Demander un accès
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-emerald-600 px-5 py-3.5 text-center text-sm font-extrabold text-white"
                >
                  Se connecter
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[700px] items-center bg-[#071b12] pt-24 pb-16 lg:min-h-[760px] lg:pt-20 lg:pb-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/landing/hero-bg.jpg"
          className="absolute inset-0 size-full object-cover opacity-40"
        >
          <source src="/landing/VideoHero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,24,14,.96)_0%,rgba(4,24,14,.84)_52%,rgba(4,24,14,.32)_100%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-xs font-bold text-emerald-200">
              <span className="size-2 rounded-full bg-emerald-400" />
              Gestion financière scolaire simplifiée
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[66px]">
              La clarté financière pour chaque établissement.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              Centralisez les obligations scolaires, enregistrez les paiements en USD ou CDF et générez des reçus vérifiables pour rassurer les parents et la direction.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                Demander une démonstration
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/15"
              >
                Accéder à mon espace
              </Link>
            </div>
          </div>
          <div className="lg:block">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* Solution & How it works */}
      <section id="solution" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">
                Une gestion unifiée
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                Du paiement au reçu, tout reste sous contrôle.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:justify-self-end">
              Paylix relie les opérations de l’école au suivi des familles, sans remplacer les modalités de paiement déjà utilisées sur place.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: WalletCards,
                step: '01',
                title: 'Encaissements suivis',
                text: 'Enregistrez les paiements complets ou partiels et répartissez-les précisément sur les obligations de l’élève.',
              },
              {
                icon: QrCode,
                step: '02',
                title: 'Reçus vérifiables',
                text: 'Générez des reçus clairs avec jeton de vérification et retrouvez chaque opération depuis son historique.',
              },
              {
                icon: Smartphone,
                step: '03',
                title: 'Situation accessible',
                text: 'Les parents consultent les soldes, les paiements et les reçus à tout moment depuis leur espace dédié.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="relative rounded-[24px] border border-slate-200 bg-slate-50/60 p-7 transition hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <item.icon className="size-6" />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-300">{item.step}</span>
                </div>
                <h3 className="mt-6 text-xl font-black">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="fonctionnalites" className="bg-[#f4f8f5] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-h-[340px] overflow-hidden rounded-[32px] bg-emerald-950 sm:min-h-[460px]">
            <Image
              src="/landing/accountant.jpg"
              alt="Interface de gestion financière Paylix utilisée par un comptable"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-transparent" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">
              Conçu pour les équipes
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Une action simple, une trace complète.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Chaque module est pensé pour réduire les erreurs de caisse et accélérer le travail quotidien du comptable et de la direction.
            </p>
            <div className="mt-7 space-y-3.5">
              {[
                'Recherche rapide d’un élève et de ses obligations',
                'Support multi-devises (USD / CDF) et paiements partiels',
                'Import Excel des listes d’élèves et export des rapports',
                'Génération instantanée de reçus vérifiables',
                'Historique complet et journal d’audit des opérations',
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-bold text-slate-700 sm:text-base">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section id="espaces" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">
              Chaque rôle est essentiel
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              Quatre espaces, une même source de vérité.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              {
                icon: Building2,
                title: 'Direction',
                text: 'Pilotez les classes, les années scolaires, les encaissements et les créances avec une vue globale sur l’établissement.',
              },
              {
                icon: Users,
                title: 'Comptabilité',
                text: 'Enregistrez les paiements, gérez les allocations et produisez les reçus sans ressaisie inutile.',
              },
              {
                icon: Smartphone,
                title: 'Parents',
                text: 'Suivez les obligations de vos enfants, consultez les paiements et accédez aux reçus depuis un appareil mobile.',
              },
              {
                icon: ShieldCheck,
                title: 'Administration plateforme',
                text: 'Supervisez les établissements, les accès et les journaux d’audit selon les responsabilités de chaque membre.',
              },
            ].map((item, i) => (
              <article
                key={item.title}
                className="flex gap-5 rounded-[24px] border border-slate-200 p-7 shadow-[0_12px_40px_rgba(15,23,42,.04)]"
              >
                <div
                  className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
                    i === 0
                      ? 'bg-sky-100 text-sky-700'
                      : i === 1
                        ? 'bg-emerald-100 text-emerald-700'
                        : i === 2
                          ? 'bg-violet-100 text-violet-700'
                          : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  <item.icon className="size-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black">{item.title}</h3>
                  <p className="mt-2.5 leading-7 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="securite" className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#08251a] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_.8fr]">
            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                <LockKeyhole className="size-6" />
              </div>
              <h2 className="max-w-xl text-3xl font-black tracking-tight sm:text-5xl">
                La traçabilité est intégrée à chaque étape.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                Les données sont isolées par établissement et les permissions sont vérifiées côté serveur et en base de données (RLS).
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: ShieldCheck, text: 'Accès par rôle' },
                { icon: History, text: 'Journal d’audit' },
                { icon: LockKeyhole, text: 'Isolation tenant' },
                { icon: BarChart3, text: 'Rapports fiables' },
              ].map((item) => (
                <div key={item.text} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <item.icon className="size-5 text-emerald-300" />
                  <p className="mt-3 text-sm font-bold">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-100 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">FAQ</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Questions fréquentes
            </h2>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-slate-200 bg-slate-50 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">
              Nous contacter
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              Voyons comment Paylix peut vous aider.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Envoyez une demande de démonstration ou d’ouverture d’espace établissement à l’équipe Paylix.
            </p>
            <a
              href="mailto:contact@paylix.app"
              className="mt-7 inline-flex items-center gap-2 font-bold text-emerald-700 hover:underline"
            >
              contact@paylix.app
              <ArrowRight className="size-4" />
            </a>
          </div>
          <form
            onSubmit={submitContact}
            className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="size-7" />
                </div>
                <h3 className="mt-5 text-2xl font-black">Demande envoyée</h3>
                <p className="mt-3 text-slate-600">Notre équipe vous répondra prochainement.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold hover:bg-slate-50"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-bold text-slate-700">
                  Nom complet
                  <input
                    name="name"
                    required
                    minLength={2}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    placeholder="Jean Kabongo"
                  />
                </label>
                <label className="text-sm font-bold text-slate-700">
                  Adresse e-mail
                  <input
                    name="email"
                    type="email"
                    required
                    className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    placeholder="jean@ecole.com"
                  />
                </label>
                <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                  Votre message
                  <textarea
                    name="message"
                    required
                    minLength={10}
                    rows={5}
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    placeholder="Présentez votre établissement, le nombre d’élèves et vos besoins..."
                  />
                </label>
                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 sm:col-span-2">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-60 sm:col-span-2"
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer la demande'}
                  <ArrowRight className="size-4" />
                </button>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="relative size-9">
                  <Image src="/landing/logo.png" alt="Logo Paylix" fill sizes="36px" className="object-contain" />
                </div>
                <span className="text-lg font-black">Paylix</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
                Gestion financière scolaire claire, traçable et accessible pour les établissements et les familles.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Plateforme</h3>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                <Link href="#solution" className="block hover:text-emerald-700">Solution</Link>
                <Link href="#fonctionnalites" className="block hover:text-emerald-700">Fonctionnalités</Link>
                <Link href="#espaces" className="block hover:text-emerald-700">Espaces</Link>
                <Link href="#faq" className="block hover:text-emerald-700">FAQ</Link>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Accès</h3>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                <Link href="/login" className="block hover:text-emerald-700">Se connecter</Link>
                <Link href="/forgot-password" className="block hover:text-emerald-700">Mot de passe oublié</Link>
                <Link href="#contact" className="block hover:text-emerald-700">Demander un accès</Link>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Informations</h3>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                <Link href="/legal" className="block hover:text-emerald-700">Mentions légales</Link>
                <Link href="/privacy" className="block hover:text-emerald-700">Confidentialité</Link>
                <a href="mailto:contact@paylix.app" className="block hover:text-emerald-700">contact@paylix.app</a>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-slate-100 pt-6 text-sm text-slate-400">
            © {new Date().getFullYear()} Paylix. Tous droits réservés.
          </div>
        </div>
      </footer>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
        }
      `}</style>
    </main>
  )
}
