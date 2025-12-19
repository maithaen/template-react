import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "next-themes"
import { Layout } from "@/components/layout/layout"
import { HomePage } from "@/pages/home"
import { DashboardPage } from "@/pages/dashboard"
import { UsersPage } from "@/pages/users"
import { SettingsPage } from "@/pages/settings"
import "@/lib/i18n"

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
