import { Copy, Download } from 'lucide-react'
import { useRef, useState } from 'react'

export function ProjectBrief() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState('')

  function getBrief() {
    const form = formRef.current
    if (!form?.reportValidity()) return

    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !message) {
      setStatus('Enter your name and a short description first.')
      return
    }

    return [
      'Project brief for Alex Carter Studio',
      `From: ${name} <${data.get('email')}>`,
      `Area: ${data.get('area')}`,
      '',
      message,
    ].join('\n')
  }

  async function copyBrief() {
    const brief = getBrief()
    if (!brief) return

    try {
      await navigator.clipboard.writeText(brief)
      setStatus('Project brief copied.')
    } catch {
      setStatus('Clipboard unavailable. Use Download brief to save a copy.')
    }
  }

  function downloadBrief() {
    const brief = getBrief()
    if (!brief) return

    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'project-brief.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus('Project brief downloaded.')
  }

  return (
    <form ref={formRef} className="brief-form" onSubmit={event => {
      event.preventDefault()
      void copyBrief()
    }} onChange={() => setStatus('')}>
      <div className="brief-fields">
        <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>
        What are you working on?
        <select name="area" defaultValue="">
          <option value="" disabled>Select a discipline</option>
          <option>Product design</option>
          <option>Interaction & motion</option>
          <option>Visual systems</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Project details<textarea name="message" rows={4} required maxLength={3000} /></label>
      <div className="brief-actions">
        <button className="button button-primary" type="submit"><Copy size={17} aria-hidden="true" /> Copy brief</button>
        <button className="button" type="button" onClick={downloadBrief}><Download size={17} aria-hidden="true" /> Download brief</button>
      </div>
      <p className="form-status" role="status">{status}</p>
    </form>
  )
}
