import { useState } from 'react'
import { Accessibility, Bus, Check, Undo2, UserX } from 'lucide-react'
import { useCambiarEstado, useReservas } from '../consultas'
import { activas, FECHA, horaEn, rutaDe, servicio, SERVICIOS, vehiculoDe, type Estado } from '../datos'
import { Boton, cx } from '../ui/base'

export function Conductor() {
  const [id, setId] = useState('s1')
  const { data: reservas = [], isPending } = useReservas()
  const cambiar = useCambiarEstado()
  const s = servicio(id)
  const viajeros = activas(reservas, id)
  const aBordo = viajeros.filter((r) => r.estado === 'A bordo').length
  // Las paradas virtuales solo aparecen si alguien ha reservado en ellas.
  const paradas = rutaDe(s).paradas.filter((p) => !p.virtual || viajeros.some((r) => r.origen === p.id || r.destino === p.id))
  const marcar = (rid: string, estado: Estado) => cambiar.mutate({ id: rid, estado })

  return (
    <div className="oscuro min-h-[calc(100dvh-4rem)] bg-tinta-900 text-white">
      <main className="mx-auto max-w-2xl px-4 py-6">
        <p className="text-tinta-300 first-letter:uppercase">{FECHA}</p>
        <div role="group" aria-label="Elegir servicio" className="my-4 grid grid-cols-4 gap-2">
          {SERVICIOS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
              className={cx('min-h-14 rounded-xl text-lg font-bold tabular-nums transition-colors', x.id === id ? 'bg-white text-tinta-900' : 'bg-tinta-800 text-white hover:bg-tinta-700')}>{x.salida}</button>
          ))}
        </div>
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{rutaDe(s).nombre}</h1>
        <p className="mt-2 flex items-center gap-2 text-lg text-tinta-300"><Bus className="size-6" /> {vehiculoDe(reservas, id)}</p>
        <p aria-live="polite" className="mt-1 text-lg text-tinta-300">{isPending ? 'Cargando itinerario…' : `${aBordo} de ${viajeros.length} viajeros a bordo`}</p>

        <ol className="mt-6">
          {paradas.map((p, i) => {
            const suben = viajeros.filter((r) => r.origen === p.id)
            const bajan = viajeros.filter((r) => r.destino === p.id && r.estado !== 'No presentado')
            return (
              <li key={p.id} className="relative pb-8 pl-9">
                {i < paradas.length - 1 && <span className="absolute top-4 bottom-[-0.75rem] left-[11px] w-0.5 bg-tinta-500" />}
                <span className={cx('absolute top-1.5 left-0 size-6 rounded-full border-4 border-tinta-900', p.virtual ? 'bg-verde-300' : 'bg-amarillo-500')} />
                <p className="text-xl font-bold"><span className="tabular-nums">{horaEn(s, p.id)}</span> · {p.nombre}</p>
                <p className="text-tinta-300">{p.municipio}{p.virtual && ' · parada virtual'}{bajan.length > 0 && ` · ${bajan.length === 1 ? 'baja 1 viajero' : `bajan ${bajan.length} viajeros`}`}</p>
                <ul className="mt-3 space-y-3">
                  {suben.map((r) => (
                    <li key={r.id} className="rounded-xl bg-tinta-800 p-4">
                      <p className="flex flex-wrap items-center gap-x-3 text-lg font-semibold">{r.viajero}
                        {r.pmr && <span className="flex items-center gap-1 text-base text-amarillo-500"><Accessibility className="size-5" /> PMR</span>}</p>
                      {r.estado === 'Confirmada' ? (
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <Boton v="conductor" disabled={cambiar.isPending} aria-label={`${r.viajero} sube`} className="min-h-16 text-lg" onClick={() => marcar(r.id, 'A bordo')}><Check className="size-6" /> Sube</Boton>
                          <Boton v="conductorBorde" disabled={cambiar.isPending} aria-label={`${r.viajero} no se presenta`} className="min-h-16 text-base" onClick={() => marcar(r.id, 'No presentado')}><UserX className="size-5" /> No está</Boton>
                        </div>
                      ) : (
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <span className={cx('text-lg font-semibold', r.estado === 'A bordo' ? 'text-verde-300' : 'text-tinta-300')}>{r.estado}</span>
                          <Boton v="conductorBorde" disabled={cambiar.isPending} aria-label={`Deshacer lo marcado para ${r.viajero}`} onClick={() => marcar(r.id, 'Confirmada')}><Undo2 className="size-5" /> Deshacer</Boton>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </main>
    </div>
  )
}
