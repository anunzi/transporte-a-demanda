import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Tabs } from 'radix-ui'
import { Bus, LayoutDashboard, Smartphone } from 'lucide-react'
import { Toaster } from 'sonner'
import { Conductor } from './pantallas/Conductor'
import { Panel } from './pantallas/Panel'
import { Vecino } from './pantallas/Vecino'
import './estilos.css'

const VISTAS = [
  { v: 'panel', t: 'Panel de gestión', c: 'Panel', I: LayoutDashboard },
  { v: 'vecino', t: 'Web de reservas', c: 'Reservas', I: Smartphone },
  { v: 'conductor', t: 'App del conductor', c: 'Conductor', I: Bus },
]

function App() {
  const [vista, setVista] = useState('panel')
  const ir = (v: string) => { setVista(v); window.scrollTo(0, 0) }
  return (
    <Tabs.Root value={vista} onValueChange={ir}>
      <div className="sticky top-0 z-30 flex h-16 items-center justify-center gap-4 border-b border-tinta-300 bg-white px-3">
        <Tabs.List aria-label="Pantallas del ejemplo" className="flex gap-1 rounded-xl bg-tinta-100 p-1">
          {VISTAS.map(({ v, t, c, I }) => (
            <Tabs.Trigger key={v} value={v} className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-tinta-700 transition-colors hover:text-marca-900 data-[state=active]:bg-white data-[state=active]:text-marca-800 data-[state=active]:shadow-sm sm:px-4">
              <I className="hidden size-4 sm:block" /><span className="hidden sm:inline">{t}</span><span className="sm:hidden">{c}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      <Tabs.Content value="panel" tabIndex={-1}><Panel /></Tabs.Content>
      <Tabs.Content value="vecino" tabIndex={-1}><Vecino irA={ir} /></Tabs.Content>
      <Tabs.Content value="conductor" tabIndex={-1}><Conductor /></Tabs.Content>
      <Toaster position="bottom-right" richColors />
    </Tabs.Root>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient()}><App /></QueryClientProvider>
  </StrictMode>,
)
