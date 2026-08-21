'use client'

import { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { submitContactForm, type ContactFormState } from '@/app/actions'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

const departments = [
  { value: 'satis', label: 'Satış' },
  { value: 'teknik-destek', label: 'Teknik Destek' },
  { value: 'faturalandirma', label: 'Faturalandırma & Ödeme' },
  { value: 'ortaklik', label: 'Ortaklık / İş Birliği' },
  { value: 'genel', label: 'Genel Bilgi' },
]

const priorities = [
  { value: 'dusuk', label: 'Düşük' },
  { value: 'normal', label: 'Normal' },
  { value: 'yuksek', label: 'Yüksek' },
  { value: 'kritik', label: 'Kritik' },
]

const initialState: ContactFormState = { status: 'idle' }

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
      toast.success('Destek talebiniz oluşturuldu', {
        description: `Takip numaranız: ${state.ticketId}`,
      })
    } else if (state.status === 'error' && state.message) {
      toast.error(state.message)
    }
  }, [state])

  if (state.status === 'success') {
    return (
      <div
        id="destek-talebi"
        className="flex flex-col items-start gap-4 rounded-lg border border-border bg-card p-8"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-sans text-xl font-bold text-foreground">Talebiniz alındı</h3>
          <p className="mt-2 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Ekibimiz en kısa sürede sizinle iletişime geçecek. Takip numaranızı referans
            göstererek talebinizin durumunu sorabilirsiniz.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 font-mono text-sm text-foreground">
          <span className="text-muted-foreground">Takip No:</span>
          <span className="font-semibold text-primary">{state.ticketId}</span>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Yeni bir talep oluştur
        </button>
      </div>
    )
  }

  return (
    <form
      id="destek-talebi"
      ref={formRef}
      action={formAction}
      className="rounded-lg border border-border bg-card p-6 sm:p-8"
      noValidate
    >
      <FieldGroup>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field data-invalid={!!state.fieldErrors?.name}>
            <FieldLabel htmlFor="name">Ad Soyad</FieldLabel>
            <Input
              id="name"
              name="name"
              placeholder="Ör. Ayşe Yılmaz"
              autoComplete="name"
              aria-invalid={!!state.fieldErrors?.name}
            />
            <FieldError>{state.fieldErrors?.name}</FieldError>
          </Field>

          <Field data-invalid={!!state.fieldErrors?.email}>
            <FieldLabel htmlFor="email">E-posta</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="ayse@sirketiniz.com"
              autoComplete="email"
              aria-invalid={!!state.fieldErrors?.email}
            />
            <FieldError>{state.fieldErrors?.email}</FieldError>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="company">Şirket (opsiyonel)</FieldLabel>
          <Input id="company" name="company" placeholder="Şirket adı" autoComplete="organization" />
        </Field>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field data-invalid={!!state.fieldErrors?.department}>
            <FieldLabel htmlFor="department">Departman</FieldLabel>
            <Select name="department" items={departments}>
              <SelectTrigger id="department" className="w-full" aria-invalid={!!state.fieldErrors?.department}>
                <SelectValue placeholder="Bir departman seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {departments.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError>{state.fieldErrors?.department}</FieldError>
          </Field>

          <Field data-invalid={!!state.fieldErrors?.priority}>
            <FieldLabel htmlFor="priority">Öncelik</FieldLabel>
            <Select name="priority" items={priorities}>
              <SelectTrigger id="priority" className="w-full" aria-invalid={!!state.fieldErrors?.priority}>
                <SelectValue placeholder="Öncelik seviyesi seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {priorities.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError>{state.fieldErrors?.priority}</FieldError>
          </Field>
        </div>

        <Field data-invalid={!!state.fieldErrors?.subject}>
          <FieldLabel htmlFor="subject">Konu</FieldLabel>
          <Input
            id="subject"
            name="subject"
            placeholder="Talebinizi kısaca özetleyin"
            aria-invalid={!!state.fieldErrors?.subject}
          />
          <FieldError>{state.fieldErrors?.subject}</FieldError>
        </Field>

        <Field data-invalid={!!state.fieldErrors?.message}>
          <FieldLabel htmlFor="message">Mesaj</FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Sorununuzu veya talebinizi detaylı şekilde açıklayın"
            aria-invalid={!!state.fieldErrors?.message}
          />
          <FieldContent>
            <FieldDescription>
              Mümkünse hata mesajları, ekran görüntüsü bağlantıları veya sipariş numarası gibi
              detayları ekleyin.
            </FieldDescription>
          </FieldContent>
          <FieldError>{state.fieldErrors?.message}</FieldError>
        </Field>

        <div className="flex items-center justify-between gap-4 pt-2">
          <p className="text-xs text-muted-foreground">
            Gönder&apos;e tıklayarak bilgilerinizin destek ekibimizle paylaşılmasını kabul
            edersiniz.
          </p>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="size-4" aria-hidden="true" />
            )}
            {isPending ? 'Gönderiliyor...' : 'Talebi Gönder'}
          </button>
        </div>
      </FieldGroup>
    </form>
  )
}
