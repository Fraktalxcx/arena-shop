/** Путь к файлу из public/ с учётом Vite base (GitHub Pages). */
export function publicAsset(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${import.meta.env.BASE_URL}${normalized}`
}
