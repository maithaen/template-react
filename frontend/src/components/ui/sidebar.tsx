import * as React from "react"
import { cn } from "@/lib/utils"
import { useSidebarStore } from "@/store"
import { Button } from "@/components/ui/button"
import { 
  PanelLeft, 
  ChevronLeft, 
  ChevronRight,
  Home,
  LayoutDashboard,
  Users,
  Settings,
  LogOut
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link, useLocation } from "react-router-dom"
import { SidebarContext, useSidebar } from "./sidebar-context"

// Sidebar Provider
interface SidebarProviderProps {
  children: React.ReactNode
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  const { isOpen, isCollapsed, toggle, setCollapsed } = useSidebarStore()

  return (
    <SidebarContext.Provider value={{ isOpen, isCollapsed, toggle, setCollapsed }}>
      {children}
    </SidebarContext.Provider>
  )
}

// Sidebar
interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode
}

export function Sidebar({ className, children, ...props }: SidebarProps) {
  const { isOpen, isCollapsed } = useSidebar()

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64",
        !isOpen && "w-0 -translate-x-full lg:w-0 lg:-translate-x-full",
        "lg:relative lg:translate-x-0",
        isOpen && "translate-x-0",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

// Sidebar Header
export function SidebarHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { isCollapsed } = useSidebar()

  return (
    <div
      className={cn(
        "flex h-16 items-center border-b border-sidebar-border px-4",
        isCollapsed && "justify-center px-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Content
export function SidebarContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto py-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Footer
export function SidebarFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("border-t border-sidebar-border p-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Menu
export function SidebarMenu({ className, children, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className={cn("space-y-1 px-2", className)} {...props}>
      {children}
    </ul>
  )
}

// Sidebar Menu Item
export function SidebarMenuItem({ className, children, ...props }: React.HTMLAttributes<HTMLLIElement>) {
  return (
    <li className={cn("", className)} {...props}>
      {children}
    </li>
  )
}

// Sidebar Menu Button
interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean
  icon?: React.ReactNode
  asChild?: boolean
}

export function SidebarMenuButton({ 
  className, 
  children, 
  isActive, 
  icon,
  ...props 
}: SidebarMenuButtonProps) {
  const { isCollapsed } = useSidebar()

  return (
    <button
      className={cn(
        "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
        "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isActive && "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm",
        isCollapsed && "justify-center px-2",
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {!isCollapsed && <span className="truncate">{children}</span>}
    </button>
  )
}

// Sidebar Menu Link (for routing)
interface SidebarMenuLinkProps {
  to: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function SidebarMenuLink({ to, icon, children, className }: SidebarMenuLinkProps) {
  const { isCollapsed } = useSidebar()
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      className={cn(
        "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
        "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isActive && "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm",
        isCollapsed && "justify-center px-2",
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {!isCollapsed && <span className="truncate">{children}</span>}
    </Link>
  )
}

// Sidebar Trigger
export function SidebarTrigger({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { toggle } = useSidebar()

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("", className)}
      onClick={toggle}
      {...props}
    >
      <PanelLeft className="h-5 w-5" />
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  )
}

// Sidebar Collapse Button
export function SidebarCollapseButton({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { isCollapsed, setCollapsed } = useSidebar()

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-8 w-8", className)}
      onClick={() => setCollapsed(!isCollapsed)}
      {...props}
    >
      {isCollapsed ? (
        <ChevronRight className="h-4 w-4" />
      ) : (
        <ChevronLeft className="h-4 w-4" />
      )}
      <span className="sr-only">{isCollapsed ? "Expand" : "Collapse"} sidebar</span>
    </Button>
  )
}

// Default App Sidebar
interface NavItem {
  title: string
  icon: React.ReactNode
  href: string
}

export function AppSidebar() {
  const { t } = useTranslation()
  const { isCollapsed } = useSidebar()

  const navItems: NavItem[] = [
    {
      title: t("nav.home"),
      icon: <Home className="h-5 w-5" />,
      href: "/",
    },
    {
      title: t("nav.dashboard"),
      icon: <LayoutDashboard className="h-5 w-5" />,
      href: "/dashboard",
    },
    {
      title: t("nav.users"),
      icon: <Users className="h-5 w-5" />,
      href: "/users",
    },
    {
      title: t("nav.settings"),
      icon: <Settings className="h-5 w-5" />,
      href: "/settings",
    },
  ]

  return (
    <Sidebar>
      <SidebarHeader>
        {!isCollapsed && (
          <span className="text-lg font-bold gradient-text">{t("app.name")}</span>
        )}
        {isCollapsed && (
          <span className="text-lg font-bold gradient-text">TR</span>
        )}
        <SidebarCollapseButton className={cn(!isCollapsed && "ml-auto")} />
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuLink
                to={item.href}
                icon={item.icon}
              >
                {item.title}
              </SidebarMenuLink>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenuButton
          icon={<LogOut className="h-5 w-5" />}
          className="text-destructive hover:bg-destructive/10"
        >
          {t("nav.logout")}
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  )
}
