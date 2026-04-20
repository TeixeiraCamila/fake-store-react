import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authApi } from '../services/api'
import type { User } from '../types'

/**
 * Tipos disponíveis no contexto de autenticação
 */
interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

/**
 * Contexto de autenticação - fornece estado global para login/logout
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined)

/**
 * Chave para localStorage - armazena dados do usuário logado
 */
const STORAGE_KEY = 'fake-store-auth'

/**
 * Provider de autenticação
 * Gerencia estado do usuário e comunicação com API
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Restaura sessão do localStorage ao iniciar
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setUser(parsed)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  /**
   * Realiza login via API DummyJSON
   * @param username - nome de usuário
   * @param password - senha do usuário
   */
  const login = async (username: string, password: string) => {
    setIsLoading(true)
    try {
      const { data } = await authApi.login(username, password)
      const userData: User = {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender,
        image: data.image,
      }
      setUser(userData)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Realiza logout - remove dados do localStorage
   */
  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook para acessar contexto de autenticação
 * @returns objeto com user, isAuthenticated, isLoading, login, logout
 * @throws Error se usado fora do AuthProvider
 */
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}