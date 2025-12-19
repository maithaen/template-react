import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore, useThemeStore, useLanguageStore, useSidebarStore } from '../store'

describe('Store Tests', () => {
  describe('AuthStore', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      })
    })

    it('should have initial state', () => {
      const state = useAuthStore.getState()
      expect(state.user).toBeNull()
      expect(state.token).toBeNull()
      expect(state.isAuthenticated).toBe(false)
    })

    it('should set user', () => {
      const mockUser = { id: '1', name: 'Test', email: 'test@example.com' }
      useAuthStore.getState().setUser(mockUser)
      
      const state = useAuthStore.getState()
      expect(state.user).toEqual(mockUser)
      expect(state.isAuthenticated).toBe(true)
    })

    it('should logout', () => {
      const mockUser = { id: '1', name: 'Test', email: 'test@example.com' }
      useAuthStore.getState().setUser(mockUser)
      useAuthStore.getState().setToken('fake-token')
      
      useAuthStore.getState().logout()
      
      const state = useAuthStore.getState()
      expect(state.user).toBeNull()
      expect(state.token).toBeNull()
      expect(state.isAuthenticated).toBe(false)
    })
  })

  describe('ThemeStore', () => {
    it('should have default theme', () => {
      const state = useThemeStore.getState()
      expect(state.theme).toBeDefined()
    })

    it('should set theme', () => {
      useThemeStore.getState().setTheme('dark')
      expect(useThemeStore.getState().theme).toBe('dark')

      useThemeStore.getState().setTheme('light')
      expect(useThemeStore.getState().theme).toBe('light')
    })
  })

  describe('LanguageStore', () => {
    it('should have default language', () => {
      const state = useLanguageStore.getState()
      expect(state.language).toBeDefined()
    })

    it('should set language', () => {
      useLanguageStore.getState().setLanguage('lo')
      expect(useLanguageStore.getState().language).toBe('lo')

      useLanguageStore.getState().setLanguage('en')
      expect(useLanguageStore.getState().language).toBe('en')
    })
  })

  describe('SidebarStore', () => {
    beforeEach(() => {
      useSidebarStore.setState({
        isOpen: true,
        isCollapsed: false,
      })
    })

    it('should toggle sidebar', () => {
      expect(useSidebarStore.getState().isOpen).toBe(true)
      
      useSidebarStore.getState().toggle()
      expect(useSidebarStore.getState().isOpen).toBe(false)
      
      useSidebarStore.getState().toggle()
      expect(useSidebarStore.getState().isOpen).toBe(true)
    })

    it('should collapse sidebar', () => {
      useSidebarStore.getState().setCollapsed(true)
      expect(useSidebarStore.getState().isCollapsed).toBe(true)
      
      useSidebarStore.getState().setCollapsed(false)
      expect(useSidebarStore.getState().isCollapsed).toBe(false)
    })
  })
})
