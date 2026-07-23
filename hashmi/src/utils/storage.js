const USERS_KEY = 'crease_users'
const BOOKINGS_KEY = 'crease_bookings'
const MESSAGES_KEY = 'crease_messages'
const SESSION_KEY = 'crease_session'

function saveLocal(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data, null, 2))
  } catch (e) {
    console.warn('localStorage save failed:', e)
  }
}

function loadLocal(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

async function apiGet(endpoint) {
  try {
    const res = await fetch(`/api/${endpoint}`)
    if (!res.ok) throw new Error('API error')
    const data = await res.json()
    saveLocal(endpoint === 'users' ? USERS_KEY : BOOKINGS_KEY, data)
    return data
  } catch {
    return loadLocal(endpoint === 'users' ? USERS_KEY : BOOKINGS_KEY)
  }
}

async function apiSave(endpoint, data) {
  saveLocal(endpoint === 'users' ? USERS_KEY : BOOKINGS_KEY, data)
  try {
    const res = await fetch(`/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('API save failed')
    return await res.json()
  } catch (e) {
    console.warn('API save failed, data saved in localStorage:', e)
    return { success: true, message: 'Saved locally' }
  }
}

export async function loadUsers() {
  return apiGet('users')
}

export async function persistUsers(users) {
  return apiSave('users', users)
}

export function getUsers() {
  return loadLocal(USERS_KEY)
}

export async function loadBookings() {
  return apiGet('bookings')
}

export async function persistBookings(bookings) {
  return apiSave('bookings', bookings)
}

export function getBookings() {
  return loadLocal(BOOKINGS_KEY)
}

export function getSession() {
  try {
    const data = localStorage.getItem(SESSION_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export function setSession(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

export async function saveMessage(message) {
  const MESSAGES_LOCAL = 'crease_messages'
  let messages = []
  try {
    const res = await fetch('/api/messages')
    if (res.ok) messages = await res.json()
  } catch {
    const local = localStorage.getItem(MESSAGES_LOCAL)
    messages = local ? JSON.parse(local) : []
  }
  const entry = { id: Date.now().toString(), ...message, createdAt: new Date().toISOString() }
  const updated = [...messages, entry]
  localStorage.setItem(MESSAGES_LOCAL, JSON.stringify(updated, null, 2))
  try {
    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
  } catch (e) {
    console.warn('Message API save failed:', e)
  }
  return entry
}

export async function exportAllData() {
  const users = await loadUsers()
  const bookings = await loadBookings()
  let messages = []
  try {
    const res = await fetch('/api/messages')
    if (res.ok) messages = await res.json()
  } catch {
    const local = localStorage.getItem(MESSAGES_KEY)
    messages = local ? JSON.parse(local) : []
  }
  return { users, bookings, messages, exportedAt: new Date().toISOString() }
}

export async function downloadJSON() {
  const data = await exportAllData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `the-crease-data-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
}
