import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { checkProfessionalEmail } from '@/lib/emailPolicy'

/* The CV lives outside /public so it can only be reached through this
   route, which applies the professional-address check first. The address
   is used for that check only: it is never logged, stored or forwarded. */
const CV_PATH = path.join(process.cwd(), 'private', 'cv-faal-saiba.pdf')
const NO_STORE = { 'Cache-Control': 'no-store' }

const refuse = (status: number, reason: string) =>
  Response.json({ error: reason }, { status, headers: NO_STORE })

export async function POST(request: Request) {
  let email: unknown
  try {
    const type = request.headers.get('content-type') ?? ''
    if (type.includes('application/json')) {
      email = (await request.json())?.email
    } else {
      email = (await request.formData()).get('email')
    }
  } catch {
    return refuse(400, 'format')
  }

  const check = checkProfessionalEmail(email)
  if (!check.ok) return refuse(check.reason === 'domain' ? 403 : 400, check.reason)

  let pdf: Buffer
  try {
    pdf = await readFile(CV_PATH)
  } catch {
    return refuse(500, 'unavailable')
  }

  return new Response(new Uint8Array(pdf), {
    headers: {
      ...NO_STORE,
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="CV-Faal-Saiba.pdf"',
      'Content-Length': String(pdf.length),
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

/* Direct access to the download URL: refused until an address is validated */
export async function GET() {
  return refuse(403, 'email_required')
}
