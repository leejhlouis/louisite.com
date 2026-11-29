const postDateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })

export default function formatPostDate(date: string): string {
  return postDateFormatter.format(new Date(date))
}
