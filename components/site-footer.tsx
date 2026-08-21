export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md bg-primary font-sans text-xs font-bold text-primary-foreground">
            B
          </span>
          <span>
            © {new Date().getFullYear()} BANPAN Corporation. Tüm hakları saklıdır.
          </span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          communication.banpansoftware.com
        </span>
      </div>
    </footer>
  )
}
