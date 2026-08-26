import { SiteHeader } from '@/components/site-header'
import { ContactHero } from '@/components/contact-hero'
import { ContactForm } from '@/components/contact-form'
import { ContactInfo } from '@/components/contact-info'
import { HelpFaq } from '@/components/help-faq'
import { SiteFooter } from '@/components/site-footer'
import { Toaster } from '@/components/ui/sonner'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <ContactHero />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="mb-6 font-sans text-lg font-bold text-foreground">İletişim talebi oluşturun</h2>
              <ContactForm />
            </div>
            <ContactInfo />
          </div>
        </section>

        <HelpFaq />
      </main>
      <SiteFooter />
      <Toaster />
    </>
  )
}
