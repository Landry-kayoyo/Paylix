import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales de la plateforme Paylix.',
}

export default function LegalPage() {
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
          Mentions légales
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">1. Éditeur de la plateforme</h2>
            <p className="mt-2">
              Paylix est une plateforme SaaS dédiée à la gestion financière des établissements scolaires, permettant le suivi des obligations, des paiements et la délivrance de reçus vérifiables.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">2. Contact</h2>
            <p className="mt-2">
              Pour toute question administrative ou demande d&apos;information :{' '}
              <a href="mailto:contact@paylix.app" className="font-semibold text-emerald-700 hover:underline">
                contact@paylix.app
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">3. Propriété intellectuelle</h2>
            <p className="mt-2">
              L&apos;ensemble des éléments graphiques, logiciels et contenus de la plateforme Paylix sont protégés. Toute reproduction non autorisée est interdite.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
