import { existsSync } from 'node:fs'
import path from 'node:path'
import { publishedCredentials, type PublishedCredential } from './credentials'

const publicDir = path.join(process.cwd(), 'public')

function hasPublicAsset(webPath: string): boolean {
  if (!webPath.startsWith('/')) return false
  const resolved = path.resolve(publicDir, webPath.replace(/^\/+/, ''))
  if (!resolved.startsWith(publicDir + path.sep)) return false
  return existsSync(resolved)
}

// Resolves published credentials on the server and verifies each PDF exists on disk
// so missing documents never produce broken links.
export function getVerifiedCredentials(): PublishedCredential[] {
  return publishedCredentials.map((item) => ({
    ...item,
    document: {
      ...item.document,
      available: hasPublicAsset(item.document.path),
    },
  }))
}
