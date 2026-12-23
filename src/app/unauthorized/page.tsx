import Link from 'next/link'
import { ShieldAlert, Home, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'Accès refusé (403)',
  robots: { index: false, follow: false },
}

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 mb-5">
        <ShieldAlert className="h-8 w-8" />
      </div>
      <p className="text-5xl font-black text-red-600">403</p>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">Accès non autorisé</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
        Votre rôle actuel ne vous permet pas d&apos;accéder à cet espace. Si vous pensez qu&apos;il s&apos;agit d&apos;une erreur, contactez l&apos;administrateur de votre établissement.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link href="/">
          <Button variant="outline">
            <Home className="mr-2 h-4 w-4" />
            Retour à l&apos;accueil
          </Button>
        </Link>
        <Link href="/login">
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <LogIn className="mr-2 h-4 w-4" />
            Changer de compte
          </Button>
        </Link>
      </div>
    </div>
  )
}
