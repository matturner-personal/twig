import { useSyncExternalStore } from 'react'

const phoneQuery = window.matchMedia('(max-width: 759px)')

const subscribe = (onChange: () => void) => {
  phoneQuery.addEventListener('change', onChange)

  return () => phoneQuery.removeEventListener('change', onChange)
}

export const useIsPhone = () =>
  useSyncExternalStore(subscribe, () => phoneQuery.matches)
