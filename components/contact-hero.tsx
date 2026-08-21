import { Headset, Mail, ShieldCheck } from 'lucide-react'

const highlights = [
  {
    icon: Headset,
    label: 'Ortalama yanıt süresi',
    value: '< 4 saat',
  },
  {
    icon: ShieldCheck,
    label: 'Kritik talep SLA',
    value: '7/24 destek',
  },
  {
    icon: Mail,
    label: 'Çözüm oranı',
    value: '%97 ilk temasta',
  },
]

export function ContactHero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            İletişim &amp; Yardım Merkezi
          </p>
          <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl">
            BANPAN Corporation ekibine doğrudan bağlanın.
          </h1>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Satış, teknik destek, faturalandırma veya iş birliği talepleriniz için aşağıdaki
            formu doldurun. Talebiniz doğru ekibe yönlendirilir ve size bir takip numarası
            iletilir.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
          {highlights.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 bg-card px-5 py-4">
              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex min-w-0 flex-col">
                <dt className="truncate text-xs text-muted-foreground">{label}</dt>
                <dd className="font-mono text-sm font-medium text-foreground">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
