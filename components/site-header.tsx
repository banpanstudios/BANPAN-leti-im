import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-border/60 px-4 py-1.5 text-[11px] tracking-wide text-muted-foreground sm:px-6 lg:px-10">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
        </span>
        <span className="uppercase">Sistem Durumu: Tüm servisler çalışıyor</span>
        <span className="ml-auto hidden sm:inline">communication.banpansoftware.com</span>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary font-sans text-sm font-bold text-primary-foreground">
            B
          </span>
          <span className="font-sans text-base font-bold tracking-tight text-foreground">
            BANPAN
            <span className="ml-1 font-normal text-muted-foreground">Corporation</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link href="#destek-kanallari" className="transition-colors hover:text-foreground">
            Destek Kanalları
          </Link>
          <Link href="#sss" className="transition-colors hover:text-foreground">
            Yardım Merkezi
          </Link>
          <Link href="#iletisim-bilgileri" className="transition-colors hover:text-foreground">
            Kurumsal Bilgiler
          </Link>
        </nav>

        <Link
          href="#destek-talebi"
          className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Destek Talebi Aç
        </Link>
      </div>
    </header>
  )
}
