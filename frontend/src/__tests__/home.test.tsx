import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'next-themes'
import { HomePage } from '../pages/home'
import '../lib/i18n'

// Wrapper for tests
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider attribute="class" defaultTheme="light">
    {children}
  </ThemeProvider>
)

describe('HomePage', () => {
  it('renders the welcome title', () => {
    render(
      <TestWrapper>
        <HomePage />
      </TestWrapper>
    )
    
    expect(screen.getByText(/Welcome to Template React/i)).toBeDefined()
  })

  it('renders feature cards', () => {
    render(
      <TestWrapper>
        <HomePage />
      </TestWrapper>
    )
    
    expect(screen.getByText(/React 18\+/i)).toBeDefined()
    expect(screen.getByText(/GoFiber Backend/i)).toBeDefined()
    expect(screen.getByText(/MongoDB/i)).toBeDefined()
    expect(screen.getByText(/Docker Ready/i)).toBeDefined()
  })

  it('renders get started button', () => {
    render(
      <TestWrapper>
        <HomePage />
      </TestWrapper>
    )
    
    expect(screen.getByText(/Get Started/i)).toBeDefined()
  })

  it('renders stats section', () => {
    render(
      <TestWrapper>
        <HomePage />
      </TestWrapper>
    )
    
    expect(screen.getByText(/React Version/i)).toBeDefined()
    expect(screen.getByText(/TypeScript/i)).toBeDefined()
  })
})
