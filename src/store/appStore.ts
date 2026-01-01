import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { AppState } from './types'

// Create the store with devtools and persist middleware
const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        user: null,
        theme: 'light',
        isLoading: false,
        
        // Actions
        setUser: (user) => set({ user }),
        setTheme: (theme) => set({ theme }),
        setLoading: (isLoading) => set({ isLoading }),
        reset: () => set({
          user: null,
          theme: 'light',
          isLoading: false,
        }),
      }),
      {
        name: 'app-storage', // Storage key
        partialize: (state) => ({
          // Persist only specific parts of state
          user: state.user,
          theme: state.theme,
        }),
      }
    ),
    { name: 'AppStore' } // DevTools name
  )
)

export default useAppStore
