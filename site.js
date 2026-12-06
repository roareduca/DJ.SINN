const copyButton = document.querySelector('.copy')
const copyStatus = document.querySelector('#booking [role="status"]')

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('sin.goat')
      copyStatus.textContent = copyButton.dataset.success
    } catch {
      copyStatus.textContent = copyButton.dataset.failure
    }
  })
}
