import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    value: 'yanit-suresi',
    question: 'Destek talebime ne kadar sürede yanıt alırım?',
    answer:
      'Standart taleplerde ortalama yanıt süremiz 4 saattir. Kritik öncelikli talepler 7/24 izlenir ve genellikle 30 dakika içinde ilk yanıt sağlanır.',
  },
  {
    value: 'talep-takibi',
    question: 'Talebimin durumunu nasıl takip edebilirim?',
    answer:
      'Formu gönderdiğinizde size bir takip numarası (örn. BANPAN-2026-4821) verilir. Bu numarayı e-posta veya telefon desteğinde referans göstererek güncel durumu öğrenebilirsiniz.',
  },
  
  {
    value: 'kurumsal-sla',
    question: 'Kurumsal müşteriler için özel bir SLA var mı?',
    answer:
      'Evet. Kurumsal ve Enterprise plan müşterilerimiz için özel hesap yöneticisi, garantili yanıt süreleri ve öncelikli eskalasyon içeren SLA sözleşmeleri sunuyoruz. Detaylar için Satış departmanını seçerek bize ulaşabilirsiniz.',
  },
  {
    value: 'acil-durum',
    question: 'Üretim ortamımda kritik bir arıza yaşıyorum, ne yapmalıyım?',
    answer:
      'Formda önceliği "Kritik" olarak işaretleyin veya doğrudan +90 212 555 01 23 numaralı acil destek hattımızı arayın. Kritik talepler otomatik olarak nöbetçi mühendis ekibine yönlendirilir.',
  },
  {
    value: 'ucret',
    question: 'Destek hizmeti ücretli mi?',
    answer:
      'Temel teknik destek tüm aktif lisans sahipleri için ücretsizdir. Özel entegrasyon, danışmanlık veya saha desteği gibi ek hizmetler ayrıca ücretlendirilir; talebiniz sırasında size bilgi verilir.',
  },
  {
    value: 'İletişim',
    question: 'İletişim ve zaman sistemleri',
    answer:
      'BANPAN communication iletişim servisleri Ülke/Bölge olmak üzere değişlik gösterebilir. Türkiye`de Çanakkale bölgesi hafat sonu hizmetleri servisleri ve hafata içi servisleri  değişiklik gösterebilir. Her ülkede veya bölgede desteklenmeye bilir. Gönderdiğiniz talebleriniz bizlere ulaşamaya bilir. Bu durumda support.banpansoftware.com`a göz atın.',
  },
  
]

export function HelpFaq() {
  return (
    <section id="sss" className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Yardım Merkezi</p>
          <h2 className="mt-3 font-sans text-3xl font-bold text-balance text-foreground">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Formu göndermeden önce aradığınız yanıt burada olabilir.
          </p>
        </div>

        <Accordion defaultValue={['yanit-suresi']} className="w-full">
          {faqs.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="text-left font-sans font-semibold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
