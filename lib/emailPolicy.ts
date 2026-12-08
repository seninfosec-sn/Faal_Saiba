/* Professional e-mail gate for the CV download.
   Shared by the modal (client) and the /api/cv route (server) so both
   apply exactly the same rules. Nothing here stores the address. */

export type EmailCheck =
  | { ok: true; email: string; domain: string }
  | { ok: false; reason: 'empty' | 'format' | 'domain' }

/* Consumer mailbox providers, including national variants */
const PERSONAL = [
  'gmail.com', 'googlemail.com',
  'yahoo.com', 'yahoo.fr', 'yahoo.co.uk', 'yahoo.ca', 'yahoo.es', 'yahoo.it', 'yahoo.de', 'ymail.com', 'rocketmail.com',
  'outlook.com', 'outlook.fr', 'hotmail.com', 'hotmail.fr', 'hotmail.co.uk', 'hotmail.it', 'hotmail.es', 'hotmail.de',
  'live.com', 'live.fr', 'live.co.uk', 'msn.com', 'passport.com',
  'icloud.com', 'me.com', 'mac.com',
  'aol.com', 'aol.fr', 'aim.com',
  'proton.me', 'protonmail.com', 'protonmail.ch', 'pm.me', 'tutanota.com', 'tuta.io', 'tutanota.de',
  'gmx.com', 'gmx.fr', 'gmx.de', 'gmx.net', 'web.de', 'mail.com', 'email.com', 'zoho.com', 'zohomail.com',
  'yandex.com', 'yandex.ru', 'ya.ru', 'mail.ru', 'inbox.ru', 'list.ru', 'bk.ru', 'rambler.ru',
  'qq.com', '163.com', '126.com', 'sina.com', 'naver.com', 'hanmail.net', 'daum.net',
  'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr', 'neuf.fr', 'laposte.net', 'bbox.fr', 'numericable.fr',
  'libero.it', 'virgilio.it', 'btinternet.com', 'sky.com', 'comcast.net', 'verizon.net', 'att.net',
  'fastmail.com', 'hushmail.com', 'mailfence.com', 'rediffmail.com',
]

/* Well-known disposable / throwaway inbox services */
const DISPOSABLE = [
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com', 'grr.la',
  '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'tempmail.net',
  'tempmailo.com', 'tempr.email', 'throwawaymail.com', 'yopmail.com', 'yopmail.fr', 'yopmail.net',
  'trashmail.com', 'trashmail.de', 'getnada.com', 'nada.email', 'dispostable.com', 'maildrop.cc',
  'mailnesia.com', 'mintemail.com', 'mohmal.com', 'fakeinbox.com', 'spamgourmet.com', 'emailondeck.com',
  'mailcatch.com', 'mytemp.email', 'burnermail.io', 'discard.email', 'moakt.com', 'tmail.ws', 'tmpmail.org',
  'jetable.org', 'getairmail.com', 'spam4.me', 'mail.tm', 'inboxkitten.com', 'emailfake.com', 'fakemail.net',
  'crazymailing.com', 'mailpoof.com', 'linshiyouxiang.net', 'mvrht.net', 'harakirimail.com', '33mail.com',
  'anonaddy.me', 'simplelogin.com', 'duck.com', 'relay.firefox.com', 'mozmail.com',
]

const BLOCKED = new Set([...PERSONAL, ...DISPOSABLE])

/* local@domain — conservative ASCII format, labels 1–63 chars, alphabetic TLD
   (punycode xn-- TLDs allowed), no leading/trailing/double dots */
const LOCAL = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i
const LABEL = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/
const TLD = /^([a-z]{2,63}|xn--[a-z0-9-]{2,59})$/

/* True when the domain, or any parent of it, is on the block list
   (catches mail.yahoo.fr, eu.mailinator.com, …) */
function isBlocked(domain: string) {
  const parts = domain.split('.')
  for (let i = 0; i < parts.length - 1; i++) {
    if (BLOCKED.has(parts.slice(i).join('.'))) return true
  }
  return false
}

export function checkProfessionalEmail(input: unknown): EmailCheck {
  const raw = typeof input === 'string' ? input.trim() : ''
  if (!raw) return { ok: false, reason: 'empty' }
  if (raw.length > 254) return { ok: false, reason: 'format' }

  const at = raw.lastIndexOf('@')
  if (at < 1 || at !== raw.indexOf('@')) return { ok: false, reason: 'format' }

  const local = raw.slice(0, at)
  const domain = raw.slice(at + 1).toLowerCase()
  if (local.length > 64 || !LOCAL.test(local)) return { ok: false, reason: 'format' }

  const labels = domain.split('.')
  if (labels.length < 2 || !labels.every(l => LABEL.test(l)) || !TLD.test(labels[labels.length - 1])) {
    return { ok: false, reason: 'format' }
  }

  if (isBlocked(domain)) return { ok: false, reason: 'domain' }
  return { ok: true, email: `${local}@${domain}`, domain }
}
