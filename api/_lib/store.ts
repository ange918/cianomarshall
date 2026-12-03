import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { PRESS_CAPACITY_DEFAULT, type Accreditation } from '../../src/lib/accreditation/model.js'

export type Submission = {
  id: string
  kind: string
  reference: string
  createdAt: string
  status: string
  payload: Record<string, string>
}

export type StoreData = {
  seq: number
  pressCapacity: number
  items: Accreditation[]
  submissions: Submission[]
  submissionSeq: number
}

export function emptyStore(): StoreData {
  return { seq: 0, pressCapacity: PRESS_CAPACITY_DEFAULT, items: [], submissions: [], submissionSeq: 0 }
}

function normalize(data: StoreData): StoreData {
  if (!Array.isArray(data.items)) data.items = []
  if (typeof data.seq !== 'number') data.seq = 0
  if (typeof data.pressCapacity !== 'number') data.pressCapacity = PRESS_CAPACITY_DEFAULT
  if (!Array.isArray(data.submissions)) data.submissions = []
  if (typeof data.submissionSeq !== 'number') data.submissionSeq = 0
  return data
}

export class PersistError extends Error {
  constructor(message = 'Impossible d’enregistrer la demande pour le moment. Réessayez dans un instant.') {
    super(message)
    this.name = 'PersistError'
  }
}

const FILE = path.join(process.cwd(), 'data', 'accreditations.json')
const TMP = path.join('/tmp', 'afa-accreditations.json')
const REDIS_KEY = 'afa-accreditations'

let cache: StoreData | null = null
let queue: Promise<unknown> = Promise.resolve()

function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn)
  queue = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function redisEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return { url: url.replace(/\/$/, ''), token }
}

async function redisCommand(command: (string | number)[]) {
  const env = redisEnv()
  if (!env) return null
  const res = await fetch(env.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  })
  if (!res.ok) throw new Error(`Redis ${res.status}`)
  return (await res.json()) as { result?: string | null }
}

async function loadBlob(): Promise<StoreData | null> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return null
  const { head } = await import('@vercel/blob')
  try {
    const meta = await head('afa-accreditations.json', { token })
    const res = await fetch(meta.url, { headers: { Authorization: `Bearer ${token}` } })
    if (!res.ok) return null
    return (await res.json()) as StoreData
  } catch {
    return null
  }
}

async function saveBlob(data: StoreData) {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return false
  const { put } = await import('@vercel/blob')
  await put('afa-accreditations.json', JSON.stringify(data), {
    access: 'private',
    token,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  })
  return true
}

async function readFileStore(): Promise<StoreData | null> {
  for (const file of [FILE, TMP]) {
    try {
      const raw = await readFile(file, 'utf8')
      return JSON.parse(raw) as StoreData
    } catch {
      // fichier absent ou illisible
    }
  }
  return null
}

async function writeFileStore(data: StoreData) {
  const payload = JSON.stringify(data, null, 2)
  try {
    await mkdir(path.dirname(FILE), { recursive: true })
    await writeFile(FILE, payload, 'utf8')
    return
  } catch {
    try {
      await writeFile(TMP, payload, 'utf8')
    } catch (error) {
      console.error(error)
      throw new PersistError()
    }
  }
}

async function load(): Promise<StoreData> {
  if (cache) return cache
  try {
    if (redisEnv()) {
      const got = await redisCommand(['GET', REDIS_KEY])
      if (got?.result) {
        cache = normalize(JSON.parse(got.result) as StoreData)
        return cache
      }
    } else if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await loadBlob()
      if (blob) {
        cache = normalize(blob)
        return cache
      }
    } else {
      const file = await readFileStore()
      if (file) {
        cache = normalize(file)
        return cache
      }
    }
  } catch (error) {
    console.error(error)
    throw new PersistError('Le stockage des demandes est indisponible. Réessayez dans un instant.')
  }
  cache = emptyStore()
  return cache
}

async function persist(data: StoreData) {
  try {
    if (redisEnv()) {
      await redisCommand(['SET', REDIS_KEY, JSON.stringify(data)])
    } else if (process.env.BLOB_READ_WRITE_TOKEN) {
      await saveBlob(data)
    } else {
      await writeFileStore(data)
    }
  } catch (error) {
    if (!(error instanceof PersistError)) console.error(error)
    throw error instanceof PersistError ? error : new PersistError()
  }
  cache = data
}

export function withStore<T>(fn: (data: StoreData) => Promise<T> | T): Promise<T> {
  return locked(async () => {
    const data = await load()
    const result = await fn(data)
    return result
  })
}

export async function updateStore<T>(fn: (data: StoreData) => Promise<T> | T): Promise<T> {
  return locked(async () => {
    const data = await load()
    const before = clone(data)
    try {
      const result = await fn(data)
      await persist(data)
      return result
    } catch (error) {
      cache = before
      throw error
    }
  })
}

export function snapshot(data: StoreData): StoreData {
  return clone(data)
}
