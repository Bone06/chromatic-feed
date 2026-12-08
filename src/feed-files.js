import { readFile } from 'node:fs/promises'
import { validateFeed } from './feed.js'
import { loadPublicKeyConfiguration, verifyFeedSignature } from './signature.js'

export const verifyActiveFeedFiles = async ({ feedPath, publicKeyPath }) => {
  const { keyId, jwk } = await loadPublicKeyConfiguration(publicKeyPath)
  return verifyFeedFiles({
    feedPath,
    trustedPublicKeys: { __proto__: null, [keyId]: jwk }
  })
}

export const verifyFeedFiles = async ({ feedPath, trustedPublicKeys }) => {
  const [feedText, signatureText] = await Promise.all([
    readFile(feedPath, 'utf8'),
    readFile(`${feedPath}.sig`, 'utf8')
  ])

  verifyFeedSignature({
    feedText,
    signatureDocument: JSON.parse(signatureText),
    trustedPublicKeys
  })
  return validateFeed(JSON.parse(feedText))
}
