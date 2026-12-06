const language = document.querySelector('#language')
const navigation = document.querySelector('nav')
const labels = [...document.querySelectorAll('[data-text]')]
const portuguese = labels.map(label => label.textContent)
const english = ["The sound", "Events", "Bookings", "Electronic music DJ in Second Life", "Electronic music sets for clubs, parties, and events in Second Life.", "Clubs featured in DJ.SINN event announcements", "Upcoming dates to be confirmed.", "Copy contact"]
const extra = [
  ['cta', 'Book DJ.SINN'],
  ['contact', 'To book a set, send a private message to'],
  ['location', 'in Second Life.']
].map(([name, translation]) => {
  const element = document.querySelector(`[data-extra="${name}"]`)
  return { element, translation, original: element.textContent }
})
const copyButton = document.querySelector('.copy')
const copyStatus = document.querySelector('[role="status"]')

language.addEventListener('click', () => {
  const useEnglish = document.documentElement.lang !== 'en'
  document.documentElement.lang = useEnglish ? 'en' : 'pt-BR'
  language.textContent = useEnglish ? 'PT' : 'EN'
  language.lang = useEnglish ? 'pt-BR' : 'en'
  language.setAttribute('aria-label', useEnglish ? 'Português' : 'English')
  navigation.setAttribute('aria-label', useEnglish ? 'Main navigation' : 'Navegação principal')
  labels.forEach((label, index) => {
    label.textContent = useEnglish ? english[Number(label.dataset.text)] : portuguese[index]
  })
  extra.forEach(({ element, translation, original }) => {
    element.textContent = useEnglish ? translation : original
  })
  copyStatus.textContent = ''
})

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('sin.goat')
      copyStatus.textContent = document.documentElement.lang === 'en' ? 'Copied' : 'Copiado'
    } catch {
      copyStatus.textContent = 'sin.goat'
    }
  })
}
