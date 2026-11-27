import { getCommerceRepository } from '../../services/catalog/repository'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const lines = Array.isArray(body?.lines) ? body.lines : []

  if (lines.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Le panier est vide.'
    })
  }

  const repo = getCommerceRepository()
  const session = await repo.resolveAndCreateCheckoutSession(lines)
  return session
})
