export const useLocalizedPosts = () => {
  const { locale } = useI18n()

  const fetchPosts = async () => {
    const collection = locale.value === 'fr' ? 'postsFr' : 'postsEn'
    const items = await queryCollection(collection)
      .order('date', 'DESC')
      .all()
    return items.filter((item) => !item.draft)
  }

  const formatDate = (value: string) => {
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime())) return value
    return new Intl.DateTimeFormat(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(parsed)
  }

  return { fetchPosts, formatDate }
}
