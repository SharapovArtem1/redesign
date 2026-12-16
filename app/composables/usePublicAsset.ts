export function usePublicAsset() {
  const { baseURL } = useRuntimeConfig().app
  const prefix = baseURL.replace(/\/$/, '')
  return (path: `/${string}`) => prefix + path
}
