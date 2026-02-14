import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface SidebarContextType {
  collapsed: boolean
  setCollapsed: (value: boolean) => void
  toggle: () => void
}

interface SidebarProviderProps {
  children?: ReactNode
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider(props: SidebarProviderProps) {
  const { children } = props
  const [collapsed, setCollapsed] = useState(false)
  const toggle = useCallback(() => setCollapsed((c) => !c), [])
  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed, toggle }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be used within SidebarProvider')
  return ctx
}
