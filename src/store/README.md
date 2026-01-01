# Zustand State Management

This directory contains the Zustand store setup for state management in the Nestor application.

## Structure

```
store/
├── index.ts       # Central export point
├── types.ts       # TypeScript type definitions
├── appStore.ts    # Main application store
└── README.md      # This file
```

## Installation

Zustand is already installed. If you need to reinstall:

```bash
npm install zustand
```

## Usage

### Basic Usage

```typescript
import { useAppStore } from '@/store'

// Access state
const user = useAppStore((state) => state.user)
const theme = useAppStore((state) => state.theme)

// Access actions
const setUser = useAppStore((state) => state.setUser)
const setTheme = useAppStore((state) => state.setTheme)

// Update state
setUser({ id: '1', name: 'John Doe', email: 'john@example.com' })
setTheme('dark')
```

### In Components

```typescript
import React from 'react'
import { View, Text } from 'react-native'
import { useAppStore } from '@/store'

const UserProfile: React.FC = () => {
  const user = useAppStore((state) => state.user)
  const isLoading = useAppStore((state) => state.isLoading)

  if (isLoading) {
    return <Text>Loading...</Text>
  }

  return (
    <View>
      <Text>Welcome, {user?.name || 'Guest'}</Text>
    </View>
  )
}
```

### Multiple Selectors

```typescript
// Select multiple values in one call
const { user, theme, isLoading } = useAppStore((state) => ({
  user: state.user,
  theme: state.theme,
  isLoading: state.isLoading,
}))
```

### Shallow Selector (for objects)

```typescript
import { shallow } from 'zustand/shallow'

// Only re-renders if user object changes (not theme or isLoading)
const user = useAppStore((state) => state.user, shallow)
```

## Features

### 1. TypeScript Support
- Fully typed with TypeScript
- Type-safe state and actions
- IntelliSense support

### 2. DevTools Integration
- Redux DevTools compatible
- Time-travel debugging
- State inspection

### 3. Persistence
- Automatic state persistence
- Configurable storage (localStorage, AsyncStorage)
- Selective persistence (only specific state parts)

### 4. Performance
- Minimal re-renders
- Selector-based subscriptions
- No context provider needed

## Store Structure

### Current State

```typescript
interface AppState {
  user: User | null        // Current user information
  theme: 'light' | 'dark'  // App theme
  isLoading: boolean       // Loading state
  
  // Actions
  setUser: (user: User | null) => void
  setTheme: (theme: Theme) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}
```

## Adding New State

1. Update the type in `types.ts`:

```typescript
export interface AppState {
  // ... existing state
  newItem: string
  setNewItem: (value: string) => void
}
```

2. Update the store in `appStore.ts`:

```typescript
const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // ... existing state
        newItem: '',
        setNewItem: (newItem) => set({ newItem }),
      }),
      { name: 'app-storage' }
    )
  )
)
```

## Best Practices

1. **Use Selectors**: Always use selectors to subscribe to specific state slices
   ```typescript
   const user = useAppStore((state) => state.user) // ✅ Good
   const store = useAppStore() // ❌ Bad - subscribes to all changes
   ```

2. **Shallow Selectors**: Use shallow for object selectors to prevent unnecessary re-renders
   ```typescript
   import { shallow } from 'zustand/shallow'
   const user = useAppStore((state) => state.user, shallow)
   ```

3. **Action Creators**: Keep actions simple and focused
   ```typescript
   const increment = useAppStore((state) => state.increment)
   ```

4. **Async Actions**: Handle async operations in actions
   ```typescript
   const fetchData = useAppStore((state) => state.fetchData)
   
   // In store
   fetchData: async () => {
     set({ isLoading: true })
     try {
       const data = await api.getData()
       set({ data, isLoading: false })
     } catch (error) {
       set({ isLoading: false, error })
     }
   }
   ```

## Testing

```typescript
import { act, renderHook } from '@testing-library/react-native'
import { useAppStore } from '@/store'

test('updates user', () => {
  const { result } = renderHook(() => useAppStore())
  
  act(() => {
    result.current.setUser({ id: '1', name: 'Test', email: 'test@example.com' })
  })
  
  expect(result.current.user?.name).toBe('Test')
})
```

## Resources

- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TypeScript Guide](https://github.com/pmndrs/zustand/blob/main/docs/guides/typescript.md)
- [Best Practices](https://github.com/pmndrs/zustand#best-practices)
