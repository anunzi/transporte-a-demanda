import { useMemo, useState } from 'react'
import { Accessibility, Bus, CalendarCheck, ChartColumn, Plus, Route, Search, Users, X } from 'lucide-react'
import { toast } from 'sonner'
import { useCambiarEstado, useReservas } from '../consultas'
import { activas, FECHA, horaEn, nombreParada, PLAZAS, rutaDe, servicio, SERVICIOS, vehiculoDe, type Canal, type Estado } from '../datos'
import { FormularioReserva } from '../FormularioReserva'
import { Boton, cx, Etiqueta, Ventana } from '../ui/base'

const MENU = [
  { t: 'Reservas', I: CalendarCheck }, { t: 'Usuarios', I: Users }, { t: 'Rutas y paradas', I: Route },
  { t: 'Vehículos', I: Bus }, { t: 'Informes', I: ChartColumn },
]
const tonoCanal: Record<Canal, 'violeta' | 'azul' | 'gris'> = { Teléfono: 'violeta', Web: 'azul', Oficina: 'gris' }
const tonoEstado: Record<Estado, 'verde' | 'azul' | 'naranja' | 'rojo'> = { Confirmada: 'verde', 'A bordo': 'azul', 'No presentado': 'naranja', Cancelada: 'rojo' }

export function Panel() {
  const { data: reservas = [], isPending } = useReservas()
  const cambiar = useCambiarEstado()
  const [texto, setTexto] = useState('')
  const [filtro, setFiltro] = useState<string | null>(null)
  const [abierta, setAbierta] = useState(false)

  const filas = useMemo(() => {
    const limpio = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    return reservas.filter((r) => (!filtro || r.servicioId === filtro)
      && limpio(`${r.viajero} ${r.id} ${nombreParada(r.origen)} ${nombreParada(r.destino)}`).includes(limpio(texto)))
  }, [reservas, filtro, texto])

  return (
    <div className="flex min-h-[calc(100dvh-4rem)]">
      <aside className="hidden w-60 shrink-0 bg-marca-900 p-4 text-white lg:block">
        <p className="mb-8 px-3 text-lg leading-tight font-bold">Transporte a demanda<span className="block text-sm font-normal text-white/75">Mesa de Ocaña</span></p>
        <ul className="space-y-1 text-sm">
          {MENU.map(({ t, I }, i) => (
            <li key={t} aria-current={i === 0 ? 'page' : undefined}
              className={cx('flex min-h-11 items-center gap-3 rounded-lg px-3', i === 0 ? 'bg-white/15 font-semibold' : 'text-white/75')}>
              <I className="size-5" /> {t}
            </li>
          ))}
        </ul>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-marca-900">Reservas</h1>
            <p className="text-tinta-600 first-letter:uppercase">{FECHA}</p>
          </div>
          <Boton onClick={() => setAbierta(true)}><Plus className="size-5" /> Nueva reserva</Boton>
        </div>

        <section aria-label="Servicios del día" className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICIOS.map((s) => {
            const n = activas(reservas, s.id).length
            const elegido = filtro === s.id
            const adaptado = vehiculoDe(reservas, s.id) === 'Vehículo adaptado'
            return (
              <button key={s.id} type="button" aria-pressed={elegido} onClick={() => setFiltro(elegido ? null : s.id)}
                className={cx('rounded-xl border bg-white p-4 text-left shadow-xs transition-colors hover:border-marca-500', elegido ? 'border-marca-700 ring-2 ring-marca-700' : 'border-tinta-300')}>
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-xl font-bold tabular-nums">{s.salida}</span>
                  <span className="text-sm text-tinta-600 tabular-nums">{n} de {PLAZAS} plazas</span>
                </span>
                <span className="mt-0.5 block truncate text-sm font-medium">{rutaDe(s).nombre}</span>
                <span className="mt-3 block h-2 overflow-hidden rounded-full bg-tinta-100">
                  <span className={cx('block h-full rounded-full transition-all duration-500', n >= PLAZAS ? 'bg-naranja-800' : 'bg-marca-700')} style={{ width: `${(n / PLAZAS) * 100}%` }} />
                </span>
                <span className="mt-2.5 flex items-center gap-1.5 text-xs text-tinta-600">
                  {adaptado ? <Accessibility className="size-4" /> : <Bus className="size-4" />} {vehiculoDe(reservas, s.id)}
                </span>
              </button>
            )
          })}
        </section>

        <section className="overflow-hidden rounded-xl border border-tinta-300 bg-white shadow-xs">
          <div className="flex flex-wrap items-center gap-3 border-b border-tinta-300 p-4">
            <div className="relative min-w-56 flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-3 left-3 size-5 text-tinta-500" />
              <input type="search" aria-label="Buscar reservas" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar por viajero o parada"
                className="h-11 w-full rounded-lg border border-tinta-500 pr-3 pl-10 text-sm placeholder:text-tinta-600" />
            </div>
            {filtro && <Boton v="suave" onClick={() => setFiltro(null)}>Salida de las {servicio(filtro).salida} <X className="size-4" /></Boton>}
            <p aria-live="polite" className="ml-auto text-sm text-tinta-600">{isPending ? 'Cargando…' : `${filas.length} ${filas.length === 1 ? 'reserva' : 'reservas'}`}</p>
          </div>
          <div className="relative overflow-x-auto overflow-y-hidden">
            <table className="w-full min-w-[880px] text-sm">
              <thead className="bg-fondo text-left text-tinta-600">
                <tr>{['Viajero', 'Recogida', 'Trayecto', 'Canal', 'Estado'].map((t) => <th key={t} className="px-4 py-3 font-semibold">{t}</th>)}<th className="px-4 py-3"><span className="sr-only">Acciones</span></th></tr>
              </thead>
              <tbody className="divide-y divide-tinta-100">
                {filas.map((r) => (
                  <tr key={r.id} className="hover:bg-fondo">
                    <td className="px-4 py-2.5">
                      <span className="flex items-center gap-1.5 font-semibold">{r.viajero}{r.pmr && <Accessibility aria-label="Necesita vehículo adaptado" className="size-4 text-marca-700" />}</span>
                      <span className="text-xs text-tinta-600">{r.id}</span>
                    </td>
                    <td className="px-4 py-2.5 font-semibold tabular-nums">{horaEn(servicio(r.servicioId), r.origen)}</td>
                    <td className="px-4 py-2.5"><span className="block">{nombreParada(r.origen)}</span><span className="block text-tinta-600">{nombreParada(r.destino)}</span></td>
                    <td className="px-4 py-2.5"><Etiqueta tono={tonoCanal[r.canal]}>{r.canal}</Etiqueta></td>
                    <td className="px-4 py-2.5"><Etiqueta tono={tonoEstado[r.estado]}>{r.estado}</Etiqueta></td>
                    <td className="px-4 py-2.5 text-right">
                      {r.estado === 'Confirmada' && (
                        <Boton v="suave" aria-label={`Cancelar la reserva de ${r.viajero}`} disabled={cambiar.isPending}
                          onClick={() => cambiar.mutate({ id: r.id, estado: 'Cancelada' }, {
                            onSuccess: () => toast.success(`Reserva de ${r.viajero} cancelada`, { action: { label: 'Deshacer', onClick: () => cambiar.mutate({ id: r.id, estado: 'Confirmada' }) } }),
                          })}>Cancelar</Boton>
                      )}
                    </td>
                  </tr>
                ))}
                {!isPending && filas.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-tinta-600">No hay reservas que coincidan con la búsqueda.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Ventana abierta={abierta} onCambio={setAbierta} titulo="Nueva reserva" descripcion="Reserva hecha en la oficina municipal.">
        <FormularioReserva canal="Oficina" onHecha={(r) => { setAbierta(false); setFiltro(null); setTexto(''); toast.success(`Reserva ${r.id} creada para ${r.viajero}`) }} />
      </Ventana>
    </div>
  )
}
