'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  History,
  LockKeyhole,
  Menu,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  WalletCards,
  X,
} from 'lucide-react'

const navLinks = [
  { href: '#plateforme', label: 'Plateforme' },
  { href: '#parcours', label: 'Comment ça marche' },
  { href: '#espaces', label: 'Espaces' },
  { href: '#securite', label: 'Sécurité' },
  { href: '#faq', label: 'FAQ' },
]

const roleTabs = [
  {
    id: 'direction',
    label: 'Direction',
    icon: Building2,
    badge: 'Pilotage global',
    title: 'Gardez une vision nette sur la santé financière de votre école.',
    description:
      'Configurez vos années scolaires, classes et grilles de frais. Suivez en temps réel les encaissements, les créances et l’activité de votre équipe comptable.',
    points: [
      'Tableau de bord global des recettes et impayés',
      'Gestion des classes, élèves et réinscriptions',
      'Invitation et supervision des comptables et parents',
      'Journal d’audit complet de chaque opération',
    ],
    stats: [
      { label: 'Vue', value: 'Temps réel' },
      { label: 'Devises', value: 'USD / CDF' },
      { label: 'Contrôle', value: 'Total' },
    ],
  },
  {
    id: 'comptabilite',
    label: 'Comptabilité',
    icon: WalletCards,
    badge: 'Rapidité & précision',
    title: 'Enregistrez chaque paiement sans ressaisie ni erreur de caisse.',
    description:
      'Recherchez instantanément un élève, visualisez ses obligations dues, allouez les paiements complets ou partiels et délivrez un reçu vérifiable en quelques secondes.',
    points: [
      'Encaissements rapides multi-devises (USD et CDF)',
      'Allocation précise sur les obligations de l’élève',
      'Génération instantanée de reçus uniques',
      'Exports Excel et rapports prêts pour la direction',
    ],
    stats: [
      { label: 'Reçus', value: 'Instantanés' },
      { label: 'Erreurs', value: 'Réduites' },
      { label: 'Exports', value: 'Excel' },
    ],
  },
  {
    id: 'parents',
    label: 'Parents',
    icon: Smartphone,
    badge: 'Transparence mobile',
    title: 'Consultez la situation scolaire de vos enfants à tout moment.',
    description:
      'Depuis un téléphone ou un ordinateur, les parents accèdent aux frais dus, à l’historique de leurs paiements et téléchargent leurs reçus authentiques.',
    points: [
      'Suivi clair des soldes restants par enfant',
      'Historique complet des versements effectués',
      'Reçus vérifiables accessibles 24h/24',
      'Notifications et messagerie avec l’établissement',
    ],
    stats: [
      { label: 'Accès', value: 'Mobile 24/7' },
      { label: 'Preuves', value: 'Vérifiables' },
      { label: 'Suivi', value: 'Multi-enfants' },
    ],
  },
  {
    id: 'admin',
    label: 'Plateforme',
    icon: ShieldCheck,
    badge: 'Supervision SaaS',
    title: 'Administrez l’ensemble des établissements en toute sécurité.',
    description:
      'L’administration centrale crée et supervise les écoles, gère les accès de haut niveau et veille à la stabilité globale grâce aux journaux d’audit.',
    points: [
      'Création et gestion des établissements (multi-tenant)',
      'Isolation stricte des données entre écoles',
      'Statistiques consolidées de la plateforme',
      'Permissions vérifiées côté serveur et base de données',
    ],
    stats: [
      { label: 'Isolation', value: 'Par école' },
      { label: 'Sécurité', value: 'RLS strict' },
      { label: 'Audit', value: 'Intégré' },
    ],
  },
] as const

const faqs = [
  {
    q: 'Comment inscrire mon établissement sur Paylix ?',
    a: 'Cliquez sur « Créer mon établissement », renseignez les informations de l’école et choisissez le mot de passe de votre compte Directeur. Votre compte et votre espace sont créés immédiatement, puis un assistant vous guide dans la configuration.',
  },
  {
    q: 'Paylix fonctionne-t-il sur téléphone ?',
    a: 'Oui. Toutes les interfaces — Direction, Comptabilité et Portail Parents — sont entièrement adaptées aux smartphones, tablettes et ordinateurs.',
  },
  {
    q: 'Peut-on gérer des frais en USD et en CDF en même temps ?',
    a: 'Oui. Paylix prend en charge les paiements multi-devises, les versements partiels et l’allocation précise sur les obligations de chaque élève.',
  },
  {
    q: 'Comment vérifier l’authenticité d’un reçu ?',
    a: 'Chaque reçu émis dispose d’un identifiant et d’un lien de vérification dédié (/verify-receipt) permettant de confirmer instantanément qu’il provient bien de l’établissement.',
  },
  {
    q: 'Mes données sont-elles mélangées avec celles d’autres écoles ?',
    a: 'Jamais. Chaque établissement est strictement cloisonné au niveau applicatif et au niveau de la base de données via Row-Level Security (RLS).',
  },
]

export default function PaylixLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeRole, setActiveRole] = useState<(typeof roleTabs)[number]['id']>('direction')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const currentTab = roleTabs.find((r) => r.id === activeRole) ?? roleTabs[0]

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafcfb] text-slate-900 selection:bg-emerald-200 selection:text-emerald-950">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/90 shadow-[0_4px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl'
            : 'bg-[#fafcfb]/80 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Accueil Paylix">
            <div className="relative size-9 sm:size-10">
              <Image
                src="/landing/logo.png"
                alt="Logo Paylix"
                fill
                sizes="40px"
                className="object-contain"
                priority
              />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">Paylix</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              href="/creer-etablissement"
              className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Créer mon établissement
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              Se connecter
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-800 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-3 shadow-xl md:hidden">
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-slate-100 py-3.5 text-sm font-bold text-slate-700"
                >
                  {link.label}
                  <ChevronRight className="size-4 text-slate-400" />
                </Link>
              ))}
              <div className="mt-5 grid gap-2.5">
                <Link
                  href="/creer-etablissement"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-emerald-600 py-3.5 text-center text-sm font-extrabold text-white"
                >
                  Créer mon établissement
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-800"
                >
                  Se connecter
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(16,185,129,0.16),rgba(250,252,251,0)_70%)]" />
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-4 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
                <Sparkles className="size-3.5 text-emerald-600" />
                Plateforme SaaS de gestion financière scolaire
              </div>
              <h1 className="mt-6 text-4xl font-black leading-[1.03] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-[68px]">
                Pilotez les finances de votre école avec{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  clarté et sérénité.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Centralisez les frais scolaires, encaissez en USD ou CDF, émettez des reçus vérifiables et offrez aux parents un suivi transparent depuis une seule plateforme.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/creer-etablissement"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-7 py-4 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(5,150,105,0.3)] transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:w-auto"
                >
                  Créer mon établissement
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-extrabold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/40 sm:w-auto"
                >
                  Se connecter à mon espace
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  Création de compte immédiate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  Multi-devises USD / CDF
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  Reçus vérifiables
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  Isolation par établissement
                </span>
              </div>
            </div>

            {/* Product Mockup Window */}
            <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-b from-emerald-500/15 via-teal-500/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.12)] sm:rounded-[30px]">
                <div className="flex h-11 items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 sm:px-6">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-rose-400" />
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    <span className="size-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="hidden rounded-md border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-400 sm:block">
                    paylix.app / school
                  </div>
                  <div className="h-5 w-16 rounded-full bg-emerald-100/80 text-center text-[10px] font-bold leading-5 text-emerald-700">
                    En ligne
                  </div>
                </div>

                <div className="grid sm:grid-cols-[200px_1fr]">
                  <aside className="hidden border-r border-slate-100 bg-slate-50/50 p-4 sm:block">
                    <p className="mb-4 px-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Navigation
                    </p>
                    {['Tableau de bord', 'Élèves', 'Obligations', 'Paiements', 'Reçus', 'Rapports'].map(
                      (item, i) => (
                        <div
                          key={item}
                          className={`mb-1.5 flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold ${
                            i === 0
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'text-slate-500'
                          }`}
                        >
                          <span
                            className={`size-2 rounded-full ${
                              i === 0 ? 'bg-white' : 'bg-slate-300'
                            }`}
                          />
                          {item}
                        </div>
                      )
                    )}
                  </aside>

                  <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Année scolaire en cours
                        </p>
                        <p className="mt-0.5 text-lg font-black text-slate-900 sm:text-xl">
                          Synthèse des encaissements
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                        <ReceiptText className="size-3.5" />
                        Reçu vérifiable prêt
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Total encaissé', val: '$14,280', sub: 'USD · Ce trimestre' },
                        { label: 'Solde à recouvrer', val: '$3,140', sub: 'Suivi automatique' },
                        { label: 'Taux de recouvrement', val: '82%', sub: 'Mis à jour en direct' },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                        >
                          <p className="text-[11px] font-bold text-slate-400">{kpi.label}</p>
                          <p className="mt-1.5 text-2xl font-black tracking-tight text-slate-900">
                            {kpi.val}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-emerald-700">{kpi.sub}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-10 items-end gap-2 rounded-2xl border border-slate-100 bg-white px-4 pb-4 pt-6 sm:gap-3">
                      {[42, 58, 49, 76, 63, 88, 71, 94, 80, 98].map((h, idx) => (
                        <div
                          key={idx}
                          className="rounded-t-lg bg-gradient-to-t from-emerald-600 to-teal-400"
                          style={{ height: `${h}px`, opacity: 0.45 + idx * 0.055 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO FEATURES */}
        <section id="plateforme" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-700">
                La plateforme
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Tout ce dont votre établissement a besoin, sans complexité.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-6">
              <article className="flex flex-col justify-between rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-200 hover:shadow-lg md:col-span-4">
                <div>
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <WalletCards className="size-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-black text-slate-950">
                    Encaissements & allocations multi-devises
                  </h3>
                  <p className="mt-3 max-w-xl leading-7 text-slate-600">
                    Enregistrez les paiements complets ou partiels en USD et CDF. Paylix répartit chaque montant sur les obligations correspondantes et recalcule automatiquement les soldes.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['USD & CDF', 'Paiements partiels', 'Allocations précises', 'Historique immuable'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </article>

              <article className="rounded-[28px] border border-slate-200 bg-[#062317] p-7 text-white shadow-sm md:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                  <QrCode className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-black">Reçus vérifiables</h3>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Chaque paiement produit un reçu unique contrôlable en ligne via son jeton de vérification.
                </p>
              </article>

              <article className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-200 hover:shadow-lg md:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <FileSpreadsheet className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-black">Import & Export Excel</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Importez vos listes d’élèves rapidement et exportez vos rapports comptables en un clic.
                </p>
              </article>

              <article className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-200 hover:shadow-lg md:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                  <Smartphone className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-black">Portail Parents mobile</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Un espace simple pour suivre les soldes dus, recevoir des alertes et consulter les reçus.
                </p>
              </article>

              <article className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-200 hover:shadow-lg md:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <History className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-black">Journal d’audit complet</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Chaque action sensible est tracée afin de sécuriser la gestion financière de l’école.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PARCOURS */}
        <section id="parcours" className="border-y border-slate-200/80 bg-white px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-700">
                Mise en route rapide
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Opérationnel en trois étapes simples
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Créez votre compte Directeur',
                  desc: 'Inscrivez votre établissement en quelques instants. Votre espace isolé est créé immédiatement et l’assistant vous aide à le configurer.',
                },
                {
                  step: '02',
                  title: 'Encaissez et délivrez les reçus',
                  desc: 'Le comptable enregistre les paiements en quelques clics et génère automatiquement un reçu vérifiable.',
                },
                {
                  step: '03',
                  title: 'Suivez et partagez en direct',
                  desc: 'La direction pilote les recettes et créances pendant que les parents consultent leur situation sur mobile.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-slate-200 bg-slate-50/60 p-7"
                >
                  <span className="inline-flex h-9 items-center rounded-xl bg-emerald-600 px-3 text-xs font-black text-white">
                    Étape {item.step}
                  </span>
                  <h3 className="mt-5 text-xl font-black text-slate-950">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE ROLE SPACES */}
        <section id="espaces" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-700">
                Un espace par rôle
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Chaque équipe dispose des bons outils.
              </h2>
            </div>

            <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              {roleTabs.map((tab) => {
                const isActive = tab.id === activeRole
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveRole(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <tab.icon className="size-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-8 grid items-center gap-8 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700">
                  {currentTab.badge}
                </span>
                <h3 className="mt-4 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
                  {currentTab.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {currentTab.description}
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {currentTab.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span className="text-sm font-semibold text-slate-700">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#062317] p-6 text-white sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                    <currentTab.icon className="size-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Espace dédié
                    </p>
                    <p className="text-xl font-black">{currentTab.label}</p>
                  </div>
                </div>
                <div className="mt-7 grid grid-cols-3 gap-3">
                  {currentTab.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-center"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                        {s.label}
                      </p>
                      <p className="mt-1 text-xs font-black text-emerald-300 sm:text-sm">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/login"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-400"
                >
                  Accéder à l’espace {currentTab.label}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECURITY */}
        <section id="securite" className="px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#062317] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                  <LockKeyhole className="size-6" />
                </div>
                <h2 className="mt-5 max-w-xl text-3xl font-black tracking-tight sm:text-5xl">
                  Une sécurité pensée pour les données scolaires.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
                  Les permissions ne se limitent jamais à l’interface : elles sont vérifiées côté serveur et directement dans la base de données pour chaque établissement.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  { icon: ShieldCheck, title: 'Isolation stricte', text: 'Cloisonnement par école' },
                  { icon: Users, title: 'Contrôle des rôles', text: 'Accès selon responsabilité' },
                  { icon: History, title: 'Traçabilité', text: 'Journaux d’audit détaillés' },
                  { icon: BarChart3, title: 'Fiabilité', text: 'Rapports cohérents' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <item.icon className="size-5 text-emerald-300" />
                    <p className="mt-3 text-sm font-black">{item.title}</p>
                    <p className="mt-1 text-xs text-white/60">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-700">FAQ</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Questions fréquentes
              </h2>
            </div>
            <div className="mt-10 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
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

        {/* FINAL CTA */}
        <section className="px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-emerald-200/70 bg-gradient-to-br from-emerald-600 to-teal-700 px-6 py-14 text-center text-white shadow-xl sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
              Prêt à moderniser la gestion financière de votre école ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-emerald-50 sm:text-lg">
              Créez votre compte Directeur et configurez votre établissement en toute autonomie.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/creer-etablissement"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-emerald-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50 sm:w-auto"
              >
                Créer mon établissement
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
              >
                Se connecter
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="relative size-9">
                  <Image src="/landing/logo.png" alt="Logo Paylix" fill sizes="36px" className="object-contain" />
                </div>
                <span className="text-lg font-black text-slate-900">Paylix</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
                La plateforme SaaS dédiée à la gestion financière claire, traçable et sécurisée des établissements scolaires.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Plateforme</h3>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                <Link href="#plateforme" className="block hover:text-emerald-700">Fonctionnalités</Link>
                <Link href="#parcours" className="block hover:text-emerald-700">Comment ça marche</Link>
                <Link href="#espaces" className="block hover:text-emerald-700">Espaces par rôle</Link>
                <Link href="#faq" className="block hover:text-emerald-700">FAQ</Link>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Accès</h3>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                <Link href="/creer-etablissement" className="block hover:text-emerald-700">Créer mon établissement</Link>
                <Link href="/login" className="block hover:text-emerald-700">Se connecter</Link>
                <Link href="/forgot-password" className="block hover:text-emerald-700">Mot de passe oublié</Link>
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
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:text-sm">
            <p>© {new Date().getFullYear()} Paylix. Tous droits réservés.</p>
            <p>Gestion financière scolaire sécurisée</p>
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
    </div>
  )
}
