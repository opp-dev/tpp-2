export function formatDate(iso: string | undefined) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin'}).format(
    new Date(iso),
  )
}
