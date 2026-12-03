import { randomUUID } from 'node:crypto'
import { buildBootstrap, categories, conferences, passes } from '../../src/data/platform.js'
import { fieldsFromBody } from './form.js'
import { updateStore, withStore, type Submission } from './store.js'
import type { DispatchReq, DispatchRes } from './dispatch.js'

function json(status: number, body: unknown): DispatchRes {
  return { status, json: body }
}

function text(value: string | undefined, max = 2000) {
  return String(value ?? '').trim().slice(0, max)
}

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function honeypot(fields: Record<string, string>) {
  return Boolean(text(fields.website_hp, 200))
}

async function save(kind: string, prefix: string, payload: Record<string, string>, status: string) {
  return updateStore((data) => {
    const n = (data.submissionSeq || 0) + 1
    data.submissionSeq = n
    const reference = `${prefix}-${String(n).padStart(4, '0')}`
    const record: Submission = {
      id: randomUUID(),
      kind,
      reference,
      createdAt: new Date().toISOString(),
      status,
      payload,
    }
    data.submissions = data.submissions || []
    data.submissions.push(record)
    return record
  })
}

async function reservedForPass(passId: number) {
  return withStore((data) =>
    (data.submissions || []).filter((item) => item.kind === 'ticket' && item.payload.passId === String(passId)).length,
  )
}

export async function handlePublic(req: DispatchReq): Promise<DispatchRes | null> {
  const method = req.method.toUpperCase()
  const path = req.path.replace(/\/+$/, '') || '/'
  const fields = fieldsFromBody(req.body, req.contentType || '')

  if (path === '/api/public/bootstrap' && method === 'GET') {
    const editionId = Number(req.query.get('editionId') || '')
    const base = buildBootstrap(Number.isFinite(editionId) && editionId > 0 ? editionId : null)
    const counts = await withStore((data) => {
      const map = new Map<number, number>()
      for (const item of data.submissions || []) {
        if (item.kind !== 'ticket') continue
        const id = Number(item.payload.passId)
        map.set(id, (map.get(id) || 0) + Number(item.payload.quantity || 1))
      }
      return map
    })
    base.passes = base.passes.map((pass) => ({
      ...pass,
      soldOrReservedCount: counts.get(pass.id) || 0,
    }))
    return json(200, base)
  }

  if (path === '/api/contact' && method === 'POST') {
    if (honeypot(fields)) return json(200, { ok: true })
    const fullName = text(fields.fullName, 160)
    const email = text(fields.email, 160)
    const subject = text(fields.subject, 180)
    const message = text(fields.message, 4000)
    if (!fullName || !emailOk(email) || !message) return json(400, { error: 'Nom, e-mail valide et message sont requis.' })
    await save('contact', 'AFA26-MSG', { fullName, email, subject, message }, 'recue')
    return json(200, { ok: true })
  }

  if (path === '/api/conferences/register' && method === 'POST') {
    if (honeypot(fields)) return json(200, { referenceCode: 'AFA26-CONF-0000', conferenceTitle: '' })
    const conference = conferences.find((item) => item.id === Number(fields.conferenceId))
    const fullName = text(fields.fullName, 160)
    const email = text(fields.email, 160)
    const phone = text(fields.phone, 40)
    if (!conference) return json(400, { error: 'Veuillez choisir un panel.' })
    if (!fullName || !emailOk(email) || !phone) return json(400, { error: 'Nom, e-mail valide et téléphone sont requis.' })
    const saved = await save(
      'conference',
      'AFA26-CONF',
      {
        conferenceId: String(conference.id),
        fullName,
        email,
        phone,
        profession: text(fields.profession, 160),
        organization: text(fields.organization, 160),
        country: text(fields.country, 80),
      },
      'recue',
    )
    return json(200, { referenceCode: saved.reference, conferenceTitle: conference.title })
  }

  if (path === '/api/tickets/reserve' && method === 'POST') {
    if (honeypot(fields)) {
      return json(200, { referenceCode: 'AFA26-BIL-0000', passName: '', quantity: 0, totalAmountFcfa: 0 })
    }
    const pass = passes.find((item) => item.id === Number(fields.passId) && item.isActive)
    const fullName = text(fields.fullName, 160)
    const email = text(fields.email, 160)
    const phone = text(fields.phone, 40)
    const quantity = Math.round(Number(fields.quantity))
    if (!pass) return json(400, { error: 'Pass introuvable.' })
    if (!fullName || !emailOk(email) || !phone) return json(400, { error: 'Nom, e-mail valide et téléphone sont requis.' })
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 10) return json(400, { error: 'Quantité invalide.' })
    if (pass.availableQuantity > 0) {
      const used = await reservedForPass(pass.id)
      if (used + quantity > pass.availableQuantity) return json(400, { error: 'Plus assez de places pour ce pass.' })
    }
    const saved = await save(
      'ticket',
      'AFA26-BIL',
      {
        passId: String(pass.id),
        passName: pass.name,
        fullName,
        email,
        phone,
        quantity: String(quantity),
        preferredChannel: text(fields.preferredChannel, 40),
        notes: text(fields.notes, 1000),
      },
      'reservee',
    )
    return json(200, {
      referenceCode: saved.reference,
      passName: pass.name,
      quantity,
      totalAmountFcfa: pass.priceFcfa * quantity,
    })
  }

  if (path === '/api/votes/initiate' && method === 'POST') {
    return json(400, {
      error: 'Les nominés de l’édition 2026 ne sont pas encore publiés. Aucun vote n’est encaissé.',
    })
  }

  const voteStatus = path.match(/^\/api\/votes\/status\/([^/]+)$/)
  if (voteStatus && method === 'GET') {
    const ref = decodeURIComponent(voteStatus[1] || '').trim()
    const found = await withStore((data) => (data.submissions || []).find((item) => item.kind === 'vote' && item.reference === ref) || null)
    if (!found) return json(404, { error: 'Référence introuvable.' })
    return json(200, {
      transactionRef: found.reference,
      status: found.status,
      quantity: Number(found.payload.quantity || 0),
      totalAmountFcfa: Number(found.payload.totalAmountFcfa || 0),
    })
  }

  if (path === '/api/applications/talent' && method === 'POST') {
    if (honeypot(fields)) return json(200, { referenceCode: 'AFA26-TAL-0000', status: 'recue' })
    const category = categories.find((item) => item.id === Number(fields.categoryId))
    const firstName = text(fields.firstName, 80)
    const lastName = text(fields.lastName, 80)
    const email = text(fields.email, 160)
    const phone = text(fields.phone, 40)
    if (!category) return json(400, { error: 'Catégorie requise.' })
    if (!firstName || !lastName || !emailOk(email) || !phone) {
      return json(400, { error: 'Identité, e-mail valide et téléphone sont requis.' })
    }
    const saved = await save(
      'talent',
      'AFA26-TAL',
      {
        categoryId: String(category.id),
        category: category.name,
        firstName,
        lastName,
        email,
        phone,
        birthDate: text(fields.birthDate, 40),
        nationality: text(fields.nationality, 80),
        yearsExperience: text(fields.yearsExperience, 20),
        specialty: text(fields.specialty, 160),
        mediaName: text(fields.mediaName, 160),
        mediaCreationDate: text(fields.mediaCreationDate, 40),
        agencyName: text(fields.agencyName, 160),
        description: text(fields.description, 4000),
        instagramUrl: text(fields.instagramUrl, 300),
        facebookUrl: text(fields.facebookUrl, 300),
        tiktokUrl: text(fields.tiktokUrl, 300),
        websiteUrl: text(fields.websiteUrl, 300),
        portfolioFilename: text(fields.portfolioFilename, 180),
      },
      'recue',
    )
    return json(200, { referenceCode: saved.reference, status: 'recue' })
  }

  if (path === '/api/applications/runway' && method === 'POST') {
    if (honeypot(fields)) return json(200, { referenceCode: 'AFA26-DEF-0000' })
    const creatorName = text(fields.creatorName, 160)
    const brandName = text(fields.brandName, 160)
    const email = text(fields.email, 160)
    const phone = text(fields.phone, 40)
    const collectionDescription = text(fields.collectionDescription, 4000)
    const words = collectionDescription.split(/\s+/).filter(Boolean).length
    if (!creatorName || !brandName || !emailOk(email) || !phone) {
      return json(400, { error: 'Créateur, maison, e-mail valide et téléphone sont requis.' })
    }
    if (words < 5 || words > 150) return json(400, { error: 'La description doit contenir entre 5 et 150 mots.' })
    if (fields.confirmedAccuracy !== 'true' || fields.acceptedTerms !== 'true') {
      return json(400, { error: 'Veuillez confirmer l’exactitude des informations et accepter les conditions.' })
    }
    const saved = await save(
      'runway',
      'AFA26-DEF',
      {
        creatorName,
        brandName,
        country: text(fields.country, 80),
        phone,
        email,
        socialOrWeb: text(fields.socialOrWeb, 300),
        collectionName: text(fields.collectionName, 160),
        outfitsCount: text(fields.outfitsCount, 10),
        mainStyle: text(fields.mainStyle, 160),
        collectionDescription,
        previousRunwayVideoUrl: text(fields.previousRunwayVideoUrl, 300),
        logoFilename: text(fields.logoFilename, 180),
        portraitFilename: text(fields.portraitFilename, 180),
      },
      'recue',
    )
    return json(200, { referenceCode: saved.reference })
  }

  return null
}
