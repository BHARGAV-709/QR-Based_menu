'use client'

import { useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function RedirectToMenu() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const table = searchParams.get('table')

  useEffect(() => {
    if (table) {
      router.replace(`/menu?table=${encodeURIComponent(table)}`)
    } else {
      router.replace('/menu')
    }
  }, [table, router])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border border-primary/40 animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h1 className="text-primary font-serif italic text-2xl tracking-wide animate-pulse">
          Café Direct
        </h1>
        <p className="text-foreground/60 font-light tracking-[0.2em] uppercase text-xs">
          {table ? `Seating you at Table ${table}…` : 'Opening menu…'}
        </p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          </div>
          <p className="text-primary font-serif italic text-xl animate-pulse">Loading…</p>
        </div>
      }
    >
      <RedirectToMenu />
    </Suspense>
  )
}
