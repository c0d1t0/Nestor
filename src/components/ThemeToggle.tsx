import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useAppStore } from '@/store'

const ThemeToggle: React.FC = () => {
  const theme = useAppStore((state) => state.theme)
  const setTheme = useAppStore((state) => state.setTheme)

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Current Theme: {theme}</Text>
      <TouchableOpacity
        style={[styles.button, theme === 'dark' && styles.buttonDark]}
        onPress={toggleTheme}
      >
        <Text style={styles.buttonText}>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonDark: {
    backgroundColor: '#5AC8FA',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
})

export default ThemeToggle
