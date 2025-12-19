import { Languages } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useLanguageStore } from "@/store"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const { language, setLanguage } = useLanguageStore()

  const handleLanguageChange = (lang: 'en' | 'lo') => {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Languages className="h-5 w-5" />
          <span className="sr-only">{t("language.select")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem 
          onClick={() => handleLanguageChange("en")}
          className={language === 'en' ? 'bg-accent' : ''}
        >
          🇺🇸 {t("language.en")}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleLanguageChange("lo")}
          className={language === 'lo' ? 'bg-accent' : ''}
        >
          🇱🇦 {t("language.lo")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
