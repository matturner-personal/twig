// Counts visits with Umami: no cookies, no names, only which page was opened.
// Runs on Twig's own address only, so a copy of this code counts nothing.
const site = 'twig-madebymat.vercel.app'
const websiteId = '66098546-f1ba-495c-a090-fcd9fb66bd50'
const optOutKey = 'umami.disabled'

export const isLeftOut = () => {
  try {
    return window.localStorage.getItem(optOutKey) !== null
  } catch {
    return false
  }
}

export const setLeftOut = (leftOut: boolean) => {
  try {
    if (leftOut) {
      window.localStorage.setItem(optOutKey, '1')
    } else {
      window.localStorage.removeItem(optOutKey)
    }
  } catch {
    // Storage can be blocked; the choice can't be kept.
  }
}

let session: string | undefined
let previous = ''
let queue: Promise<void> = Promise.resolve()

export const countPage = (path: string, title: string) => {
  const url = `/twig/${path}`

  if (window.location.hostname !== site || isLeftOut() || url === previous) {
    return
  }

  const referrer = previous === '' ? document.referrer : ''
  previous = url

  queue = queue.then(async () => {
    try {
      const response = await fetch('https://gateway.umami.is/api/send', {
        method: 'POST',
        keepalive: true,
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/json',
          'x-umami-website-id': websiteId,
          'x-umami-hostname': site,
          ...(session ? { 'x-umami-cache': session } : {}),
        },
        body: JSON.stringify({
          type: 'event',
          payload: {
            website: websiteId,
            hostname: site,
            screen: `${window.screen.width}x${window.screen.height}`,
            language: navigator.language,
            url,
            title,
            referrer,
          },
        }),
      })
      const answer = (await response.json()) as { cache?: string }
      session = answer.cache ?? session
    } catch {
      // Offline or blocked: Twig works the same without it.
    }
  })
}
