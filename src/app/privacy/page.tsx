import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité et protection des données de Paylix.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline"
        >
          <ArrowLeft className="size-4" />
          Retour à l&apos;accueil
        </Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-900">
          Politique de confidentialité
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">1. Isolation des données</h2>
            <p className="mt-2">
              Chaque établissement dispose d&apos;un espace strictement isolé. Les données financières et scolaires d&apos;une école ne sont jamais accessibles depuis un autre établissement.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">2. Données collectées</h2>
            <p className="mt-2">
              Paylix traite uniquement les données nécessaires au fonctionnement du service : comptes utilisateurs, informations d&apos;élèves et de parents, obligations financières, paiements et reçus.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">3. Sécurité et contrôle d&apos;accès</h2>
            <p className="mt-2">
              Les accès sont protégés par authentification et permissions par rôle (Direction, Comptabilité, Parents, Administration plateforme), vérifiées côté serveur et en base de données.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">4. Contact</h2>
            <p className="mt-2">
              Pour toute demande relative à vos données personnelles :{' '}
              <a href="mailto:contact@paylix.app" className="font-semibold text-emerald-700 hover:underline">
                contact@paylix.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
