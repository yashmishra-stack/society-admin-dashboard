import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { SidebarProvider } from './context/SidebarContext'
import { Layout } from './components/Layout'
import { FloatingChatbot } from './components/FloatingChatbot'

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })))
const Societies = lazy(() => import('./pages/Societies').then((m) => ({ default: m.Societies })))
const Events = lazy(() => import('./pages/Events').then((m) => ({ default: m.Events })))
const AI = lazy(() => import('./pages/AI').then((m) => ({ default: m.AI })))

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-neon-cyan border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <SidebarProvider>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/societies" element={<Societies />} />
                <Route path="/events" element={<Events />} />
                <Route path="/ai" element={<AI />} />
              </Route>
            </Routes>
          </Suspense>
          <FloatingChatbot />
        </SidebarProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
