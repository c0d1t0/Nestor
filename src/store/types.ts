// Type definitions for the app store

export interface User {
  id: string
  name: string
  email: string
}

export type Theme = 'light' | 'dark'

export interface AppState {
  user: User | null
  theme: Theme
  isLoading: boolean
  setUser: (user: User | null) => void
  setTheme: (theme: Theme) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}
