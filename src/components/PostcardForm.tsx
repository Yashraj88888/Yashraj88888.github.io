import { useState } from 'react'
import type { FormEvent } from 'react'
import { Send } from 'lucide-react'

export function PostcardForm({ recipient }: { recipient: string }) {
  const [opened, setOpened] = useState(false)

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name')).trim()
    const email = String(fields.get('email')).trim()
    const message = String(fields.get('message')).trim()
    if (!message) {
      const field = form.elements.namedItem('message') as HTMLTextAreaElement
      field.setCustomValidity('Please enter a message.')
      field.reportValidity()
      return
    }
    const subject = encodeURIComponent('Portfolio inquiry from ' + name)
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email)
    window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body
    setOpened(true)
  }

  return (
    <form action={'mailto:' + recipient} method="post" encType="text/plain" onSubmit={openEmail} className="postcard-form">
      <svg className="postage-stamp" viewBox="0 0 100 94" fill="none" aria-hidden="true">
        <path d="M36 12h50v62H36z" stroke="currentColor" strokeWidth="4" strokeDasharray="2 3" />
        <path d="M41 17h40v52H41zM48 63l7-8 9 2 8-13m-23 8 5-8 8 4 10-15m-22 9 5-12 9 4 9-8" stroke="currentColor" />
        <path d="M7 66c12-10 18 9 30 0s21 7 29 0M3 73c12-10 18 9 30 0s21 7 29 0M0 80c12-10 18 9 30 0s21 7 29 0" stroke="currentColor" opacity=".68" />
      </svg>
      <label htmlFor="postcard-name">Name</label>
      <input id="postcard-name" name="name" required autoComplete="name" maxLength={100} pattern=".*\S.*" />
      <label htmlFor="postcard-email">Email</label>
      <input id="postcard-email" name="email" type="email" required autoComplete="email" maxLength={254} />
      <label htmlFor="postcard-message">Message</label>
      <textarea id="postcard-message" name="message" rows={3} required maxLength={1200} onInput={(event) => event.currentTarget.setCustomValidity('')} />
      <div className="form-action">
        <button className="ink-button" type="submit"><Send size={16} aria-hidden="true" /><span>Open email draft</span></button>
        <p aria-live="polite">{opened ? 'Finish sending in your email app.' : 'Opens in your email app.'}</p>
      </div>
    </form>
  )
}
