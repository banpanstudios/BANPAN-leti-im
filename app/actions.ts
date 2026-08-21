'use server'

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  ticketId?: string
  fieldErrors?: Partial<
    Record<'name' | 'email' | 'company' | 'department' | 'priority' | 'subject' | 'message', string>
  >
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function generateTicketId() {
  const year = new Date().getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  return `BANPAN-${year}-${random}`
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const company = String(formData.get('company') ?? '').trim()
  const department = String(formData.get('department') ?? '').trim()
  const priority = String(formData.get('priority') ?? '').trim()
  const subject = String(formData.get('subject') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const fieldErrors: ContactFormState['fieldErrors'] = {}

  if (name.length < 2) {
    fieldErrors.name = 'Lütfen adınızı ve soyadınızı girin.'
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Geçerli bir e-posta adresi girin.'
  }
  if (!department) {
    fieldErrors.department = 'Lütfen bir departman seçin.'
  }
  if (!priority) {
    fieldErrors.priority = 'Lütfen bir öncelik seviyesi seçin.'
  }
  if (subject.length < 4) {
    fieldErrors.subject = 'Lütfen konuyu kısaca özetleyin.'
  }
  if (message.length < 12) {
    fieldErrors.message = 'Mesajınız en az 12 karakter olmalıdır.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 'error',
      message: 'Formda düzeltilmesi gereken alanlar var.',
      fieldErrors,
    }
  }

  // Simulate processing latency for a realistic submission flow.
  await new Promise((resolve) => setTimeout(resolve, 700))

  console.log('[v0] Yeni destek talebi alındı:', {
    name,
    email,
    company,
    department,
    priority,
    subject,
  })

  return {
    status: 'success',
    ticketId: generateTicketId(),
    message: 'Talebiniz başarıyla oluşturuldu.',
  }
}
