import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const channels = [
  {
    icon: MessageCircle,
    title: 'Canlı Destek',
    description: 'Uygulama içi sohbet ile anında yanıt alın.',
    meta: 'Ort. 3 dk yanıt',
    status: 'Çevrimiçi',
  },
  {
    icon: Phone,
    title: 'Telefon Desteği',
    description: '+90 212 555 01 23',
    meta: 'Hafta içi 09:00–18:00',
    status: 'Çevrimiçi',
  },
  {
    icon: Mail,
    title: 'E-posta Desteği',
    description: 'destek@banpansoftware.com',
    meta: 'Ort. 4 saat yanıt',
    status: 'Çevrimiçi',
  },
]

export function ContactInfo() {
  return (
    <div id="destek-kanallari" className="flex flex-col gap-8">
      <div>
        <h2 className="font-sans text-lg font-bold text-foreground">Destek Kanalları</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Talebinizin niteliğine göre en uygun kanalı seçin.
        </p>

        <ul className="mt-4 flex flex-col gap-3">
          {channels.map(({ icon: Icon, title, description, meta, status }) => (
            <li
              key={title}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-foreground">{title}</span>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {status}
                  </Badge>
                </div>
                <span className="text-sm text-muted-foreground">{description}</span>
                <span className="font-mono text-xs text-primary">{meta}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div id="iletisim-bilgileri">
        <h2 className="font-sans text-lg font-bold text-foreground">Kurumsal Bilgiler</h2>
        <div className="mt-4 flex flex-col gap-4 rounded-lg border border-border bg-card p-5 text-sm">
          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div>
              <p className="font-medium text-foreground">BANPAN Corporation</p>
              <p className="text-muted-foreground">Yazılım &amp; Kurumsal Teknoloji Çözümleri</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <p className="text-muted-foreground">
              Maslak Mahallesi, Teknoloji Bulvarı No:42, Kat 8<br />
              34485 Sarıyer / İstanbul, Türkiye
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <p className="text-muted-foreground">
              Pazartesi – Cuma, 09:00 – 18:00 (GMT+3)
              <br />
              Kritik öncelikli talepler için 7/24 destek
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
