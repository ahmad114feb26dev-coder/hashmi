import { createContext, useContext, useState, useEffect } from 'react'
import { getUsers, persistUsers, getSession, setSession, loadUsers } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function init() {
      const loaded = await loadUsers()
      setUsers(loaded)
      setUser(getSession())
      setLoading(false)
    }
    init()
  }, [])

  const register = async (name, email, password, phone) => {
    const currentUsers = users.length ? users : getUsers()
    if (currentUsers.find((u) => u.email === email)) {
      return { success: false, message: 'Email already registered!' }
    }
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      phone,
      createdAt: new Date().toISOString(),
    }
    const updated = [...currentUsers, newUser]
    await persistUsers(updated)
    setUsers(updated)
    const session = { id: newUser.id, name, email, phone }
    setSession(session)
    setUser(session)
    return { success: true, message: 'Account created & saved!' }
  }

  const login = async (email, password) => {
    const currentUsers = users.length ? users : await loadUsers()
    const found = currentUsers.find((u) => u.email === email && u.password === password)
    if (!found) {
      return { success: false, message: 'Invalid email or password!' }
    }
    const session = { id: found.id, name: found.name, email: found.email, phone: found.phone }
    setSession(session)
    setUser(session)
    return { success: true, message: 'Welcome back!' }
  }

  const logout = () => {
    setSession(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
