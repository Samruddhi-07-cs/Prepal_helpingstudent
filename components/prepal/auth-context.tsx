"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  year: number
  semester: number
  branch: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  year: number
  semester: number
  branch: string
}

const AuthContext = createContext<AuthContextType | null>(null)

// Demo users for testing (will be replaced with database later)
const demoUsers: (User & { password: string })[] = [
  { id: "1", name: "Demo Student", email: "demo@prepal.com", password: "demo123", year: 2, semester: 3, branch: "Computer Science" },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("prepal_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("prepal_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulated login - will be replaced with actual API call
    const storedUsers = JSON.parse(localStorage.getItem("prepal_users") || "[]")
    const allUsers = [...demoUsers, ...storedUsers]
    
    const foundUser = allUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem("prepal_user", JSON.stringify(userWithoutPassword))
      return true
    }
    return false
  }

  const register = async (data: RegisterData): Promise<boolean> => {
    // Check if user already exists
    const storedUsers = JSON.parse(localStorage.getItem("prepal_users") || "[]")
    const allUsers = [...demoUsers, ...storedUsers]
    
    if (allUsers.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return false
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      password: data.password,
      year: data.year,
      semester: data.semester,
      branch: data.branch,
    }

    storedUsers.push(newUser)
    localStorage.setItem("prepal_users", JSON.stringify(storedUsers))

    // Auto login
    const { password: _, ...userWithoutPassword } = newUser
    setUser(userWithoutPassword)
    localStorage.setItem("prepal_user", JSON.stringify(userWithoutPassword))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("prepal_user")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
