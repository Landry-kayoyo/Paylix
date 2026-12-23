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
  ChevronRight,
  FileText,
  History,
  LockKeyhole,
  Menu,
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
]

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="absolute -inset-8 rounded-[40px] bg-emerald-400/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#08251a] p-3 shadow-[0_35px_100px_rgba(6,78,59,0.35)]">
        <div className="overflow-hidden rounded-[21px] border border-white/10 bg-[#f7faf8]">
          <div className="flex h-11 items-center gap-2 border-b border-slate-200 bg-white px-4">
            <span className="size-2.5 rounded-full bg-red-400" /><span className="size-2.5 rounded-full bg-amber-400" /><span className="size-2.5 rounded-full bg-emerald-400" />
            <div className="ml-3 h-5 w-36 rounded-md bg-slate-100" />
          </div>
          <div className="grid min-h-[420px] grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr]">
            <aside className="border-r border-slate-200 bg-white p-3 sm:p-4">
              <div className="mb-7 flex items-center gap-2 px-1"><div className="size-7 rounded-lg bg-emerald-600" /><span className="hidden text-sm font-extrabold text-slate-900 sm:block">Paylix</span></div>
              {['Vue générale', 'Élèves', 'Paiements', 'Reçus', 'Rapports'].map((item, i) => (
                <div key={item} className={`mb-2 flex h-9 items-center gap-2 rounded-lg px-2 text-[10px] font-bold sm:text-xs ${i === 0 ? 'bg-emerald-50 text-emerald-700' : 'text-slate-400'}`}>
                  <span className={`size-2.5 rounded-sm ${i === 0 ? 'bg-emerald-500' : 'bg-slate-200'}`} /><span className="hidden sm:block">{item}</span>
                </div>
              ))}
            </aside>
            <main className="p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between"><div><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">Tableau de bord</p><p className="mt-1 text-lg font-extrabold text-slate-900">Encaissements</p></div><div className="h-8 w-20 rounded-lg bg-emerald-600" /></div>
              <div className="grid grid-cols-2 gap-3">
                {[['Collecté', '2,840', 'USD'], ['À encaisser', '680', 'USD']].map(([label, value, unit]) => (
                  <div key={label} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-2 text-xl font-extrabold text-slate-900">${value}</p><p className="text-[9px] text-slate-400">{unit}</p></div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm" />
              <div className="mt-3 grid grid-cols-3 items-end gap-2 rounded-xl border border-slate-200 bg-white px-4 pb-4 pt-5 shadow-sm">
                {[38, 55, 44, 72, 58, 82, 66].map((h, i) => <div key={i} className="rounded-t-md bg-emerald-500" style={{ height: `${h}px`, opacity: 0.35 + i * 0.08 }} />)}
              </div>
            </main>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:flex">
        <span className="flex size-10 items-center justify-center rounded-full bg-emerald-100"><ReceiptText className="size-5 text-emerald-700" /></span>
        <div><p className="text-xs font-extrabold text-slate-900">Paiement enregistré</p><p className="mt-0.5 text-[11px] text-slate-500">Reçu généré · Situation à jour</p></div>
      </div>
    </div>
  )
}

export default function PaylixLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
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
      name: form.get('name'), email: form.get('email'), subject: 'Demande de démonstration',
      message: form.get('message'), website: '',
    }
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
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
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Accueil Paylix">
            <div className="relative size-10"><Image src="/landing/logo.png" alt="" fill sizes="40px" className="object-contain" priority /></div>
            <span className={`text-xl font-black tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>Paylix</span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
            {navLinks.map(link => <Link key={link.href} href={link.href} className={`text-sm font-semibold transition-colors ${scrolled ? 'text-slate-600 hover:text-emerald-700' : 'text-white/80 hover:text-white'}`}>{link.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="rounded-xl border border-emerald-500/30 bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-700">Se connecter</Link>
          </div>
          <button type="button" className={`rounded-lg p-2 md:hidden ${scrolled ? 'text-slate-900' : 'text-white'}`} onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Navigation mobile">
            {navLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-slate-100 py-4 text-sm font-bold text-slate-700">{link.label}<ChevronRight className="size-4 text-slate-400" /></Link>)}
            <Link href="/login" onClick={() => setMenuOpen(false)} className="mt-5 rounded-xl bg-emerald-600 px-5 py-3.5 text-center text-sm font-extrabold text-white">Se connecter</Link>
          </nav>
        </div>}
      </header>

      <section className="relative flex min-h-[720px] items-center bg-[#071b12] pt-20 lg:min-h-[760px]">
        <video autoPlay loop muted playsInline poster="/landing/hero-bg.jpg" className="absolute inset-0 size-full object-cover opacity-45"><source src="/landing/VideoHero.mp4" type="video/mp4" /></video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,24,14,.96)_0%,rgba(4,24,14,.82)_48%,rgba(4,24,14,.25)_100%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-xs font-bold text-emerald-200"><span className="size-2 rounded-full bg-emerald-400" />Gestion financière scolaire simplifiée</div>
            <h1 className="max-w-3xl text-5xl font-black leading-[.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-[72px]">La clarté financière pour chaque établissement.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">Centralisez les obligations, les paiements et les reçus. Informez les parents et donnez à chaque équipe les outils adaptés à son rôle.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-400">Demander une démonstration<ArrowRight className="size-4" /></Link>
              <Link href="#solution" className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/15">Découvrir la plateforme</Link>
            </div>
          </div>
          <div className="hidden lg:block"><DashboardPreview /></div>
        </div>
      </section>

      <section id="solution" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div><p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">Une gestion unifiée</p><h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">Du paiement au reçu, tout reste sous contrôle.</h2></div>
            <p className="max-w-xl text-lg leading-8 text-slate-600 lg:justify-self-end">Paylix relie les opérations de l’école au suivi des familles, sans remplacer les modalités de paiement déjà utilisées sur place.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { icon: WalletCards, title: 'Encaissements suivis', text: 'Enregistrez les paiements et répartissez-les précisément sur les obligations de l’élève.' },
              { icon: ReceiptText, title: 'Reçus vérifiables', text: 'Générez des reçus clairs et retrouvez chaque opération depuis son historique.' },
              { icon: Smartphone, title: 'Situation accessible', text: 'Les parents consultent les soldes, paiements et reçus depuis leur espace dédié.' },
            ].map((item) => <article key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50/60 p-7 transition hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl"><div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><item.icon className="size-6" /></div><h3 className="mt-6 text-xl font-black">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="bg-[#f4f8f5] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative min-h-[480px] overflow-hidden rounded-[32px] bg-emerald-950"><Image src="/landing/accountant.jpg" alt="Interface de gestion financière Paylix utilisée par un comptable" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-transparent" /></div>
          <div><p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">Conçu pour les équipes</p><h2 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Une action simple, une trace complète.</h2>
            <div className="mt-8 space-y-4">
              {['Recherche rapide d’un élève et de ses obligations','Allocation précise d’un paiement','Génération et consultation des reçus','Historique complet pour les opérations financières'].map(text => <div key={text} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" /><span className="font-bold text-slate-700">{text}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="espaces" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">Chaque rôle est essentiel</p><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Quatre espaces, une même source de vérité.</h2></div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[
              { icon: Building2, title: 'Direction', text: 'Pilotez les activités, les encaissements et les créances avec une vue globale sur l’établissement.' },
              { icon: Users, title: 'Comptabilité', text: 'Enregistrez les paiements, gérez les allocations et produisez les reçus sans ressaisie inutile.' },
              { icon: Smartphone, title: 'Parents', text: 'Suivez les obligations, consultez les paiements et accédez aux reçus depuis un appareil mobile.' },
              { icon: ShieldCheck, title: 'Administration plateforme', text: 'Supervisez les établissements et les accès selon les responsabilités de chaque membre.' },
            ].map((item, i) => <article key={item.title} className="flex gap-5 rounded-[24px] border border-slate-200 p-7 shadow-[0_12px_40px_rgba(15,23,42,.04)]"><div className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${i === 0 ? 'bg-sky-100 text-sky-700' : i === 1 ? 'bg-emerald-100 text-emerald-700' : i === 2 ? 'bg-violet-100 text-violet-700' : 'bg-amber-100 text-amber-700'}`}><item.icon className="size-7" /></div><div><h3 className="text-xl font-black">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section id="securite" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#08251a] px-6 py-14 text-white sm:px-12 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_.8fr]"><div><div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300"><LockKeyhole className="size-6" /></div><h2 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl">La traçabilité est intégrée à chaque étape.</h2><p className="mt-5 max-w-xl text-lg leading-8 text-white/65">Les données sont isolées par établissement et les actions sont limitées selon les rôles et permissions.</p></div>
            <div className="grid grid-cols-2 gap-3">{[{ icon: ShieldCheck, text: 'Accès par rôle' }, { icon: History, text: 'Historique complet' }, { icon: LockKeyhole, text: 'Protection des données' }, { icon: BarChart3, text: 'Rapports fiables' }].map(item => <div key={item.text} className="rounded-2xl border border-white/10 bg-white/5 p-5"><item.icon className="size-5 text-emerald-300" /><p className="mt-3 text-sm font-bold">{item.text}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="text-xs font-black uppercase tracking-[.22em] text-emerald-700">Nous contacter</p><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Voyons comment Paylix peut vous aider.</h2><p className="mt-6 max-w-md text-lg leading-8 text-slate-600">Envoyez une demande de démonstration ou posez une question à l’équipe Paylix.</p><a href="mailto:contact@paylix.app" className="mt-8 inline-flex items-center gap-2 font-bold text-emerald-700">contact@paylix.app<ArrowRight className="size-4" /></a></div>
          <form onSubmit={submitContact} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            {submitted ? <div className="py-10 text-center"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-7" /></div><h3 className="mt-5 text-2xl font-black">Demande envoyée</h3><p className="mt-3 text-slate-600">Notre équipe vous répondra prochainement.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-6 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold hover:bg-slate-50">Envoyer une autre demande</button></div> : <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-700">Nom complet<input name="name" required minLength={2} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" placeholder="Jean Kabongo" /></label>
              <label className="text-sm font-bold text-slate-700">Adresse e-mail<input name="email" type="email" required className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" placeholder="jean@ecole.com" /></label>
              <label className="text-sm font-bold text-slate-700 sm:col-span-2">Votre message<textarea name="message" required minLength={10} rows={5} className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" placeholder="Présentez votre établissement et vos besoins..." /></label>
              {error && <p className="sm:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
              <button type="submit" disabled={sending} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-60 sm:col-span-2">{sending ? 'Envoi...' : 'Envoyer la demande'}<ArrowRight className="size-4" /></button>
            </div>}
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"><div className="sm:col-span-2"><Link href="/" className="flex items-center gap-2.5"><div className="relative size-9"><Image src="/landing/logo.png" alt="" fill sizes="36px" className="object-contain" /></div><span className="text-lg font-black">Paylix</span></Link><p className="mt-4 max-w-sm leading-7 text-slate-500">Gestion financière scolaire claire, traçable et accessible.</p></div><div><h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Plateforme</h3><div className="mt-4 space-y-3 text-sm font-semibold text-slate-600"><Link href="#solution" className="block hover:text-emerald-700">Solution</Link><Link href="#espaces" className="block hover:text-emerald-700">Espaces</Link><Link href="/login" className="block hover:text-emerald-700">Se connecter</Link></div></div><div><h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Assistance</h3><div className="mt-4 space-y-3 text-sm font-semibold text-slate-600"><Link href="#contact" className="block hover:text-emerald-700">Nous contacter</Link><a href="mailto:contact@paylix.app" className="block hover:text-emerald-700">Écrire par e-mail</a></div></div></div><div className="mt-10 border-t border-slate-100 pt-6 text-sm text-slate-400">© {new Date().getFullYear()} Paylix. Tous droits réservés.</div></div>
      </footer>

      <style jsx global>{`html { scroll-behavior: smooth; } @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`}</style>
    </main>
  )
}
