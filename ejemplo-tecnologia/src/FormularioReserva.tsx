import { useState } from 'react'
import { RadioGroup, Switch } from 'radix-ui'
import { Accessibility, LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useCrear, useReservas } from './consultas'
import { activas, horaEn, nombreParada, PLAZAS, RUTAS, SERVICIOS, type Canal, type Reserva } from './datos'
import { Boton, cx, Selector } from './ui/base'

/** El mismo formulario sirve para el vecino (web) y para la oficina (panel). */
export function FormularioReserva({ canal, viajeroFijo, onHecha }: { canal: Canal; viajeroFijo?: string; onHecha: (r: Reserva) => void }) {
  const [viajero, setViajero] = useState(viajeroFijo ?? '')
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [servicioId, setServicio] = useState('')
  const [pmr, setPmr] = useState(false)
  const { data: reservas = [] } = useReservas()
  const crear = useCrear()

  const ruta = RUTAS.find((r) => r.paradas.some((p) => p.id === origen))
  const destinos = ruta ? ruta.paradas.slice(ruta.paradas.findIndex((p) => p.id === origen) + 1) : []
  const horarios = ruta ? SERVICIOS.filter((s) => s.rutaId === ruta.id) : []
  const lista = Boolean(viajero.trim() && origen && destino && servicioId)

  return (
    <form className="space-y-5" onSubmit={(e) => {
      e.preventDefault()
      if (!lista || crear.isPending) return
      crear.mutate({ viajero: viajero.trim(), servicioId, origen, destino, canal, pmr }, {
        onSuccess: onHecha, onError: (err) => { setServicio(''); toast.error(err.message) },
      })
    }}>
      {viajeroFijo === undefined && (
        <div>
          <label htmlFor="viajero" className="mb-1.5 block text-sm font-semibold">Viajero</label>
          <input id="viajero" value={viajero} onChange={(e) => setViajero(e.target.value)} placeholder="Nombre y apellidos" autoComplete="off"
            className="h-12 w-full rounded-lg border border-tinta-500 px-3 text-base placeholder:text-tinta-600" />
        </div>
      )}
      <div>
        <label htmlFor="origen" className="mb-1.5 block text-sm font-semibold">¿Dónde subes?</label>
        <Selector id="origen" valor={origen} placeholder="Elige una parada"
          onCambio={(v) => { setOrigen(v); setDestino(''); setServicio('') }}
          opciones={RUTAS.flatMap((r) => r.paradas.slice(0, -1)).map((p) => ({ v: p.id, t: nombreParada(p.id) }))} />
      </div>
      <div>
        <label htmlFor="destino" className="mb-1.5 block text-sm font-semibold">¿Dónde bajas?</label>
        <Selector id="destino" valor={destino} onCambio={setDestino} disabled={!origen}
          placeholder={origen ? 'Elige una parada' : 'Primero elige dónde subes'} opciones={destinos.map((p) => ({ v: p.id, t: nombreParada(p.id) }))} />
      </div>
      {destino && (
        <div className="entrar">
          <p id="hora" className="mb-1.5 text-sm font-semibold">Hora de recogida</p>
          <RadioGroup.Root aria-labelledby="hora" value={servicioId} onValueChange={setServicio} className="grid grid-cols-2 gap-3">
            {horarios.map((s) => {
              const libres = PLAZAS - activas(reservas, s.id).length
              return (
                <RadioGroup.Item key={s.id} value={s.id} disabled={libres <= 0}
                  className="rounded-xl border-2 border-tinta-300 bg-white p-3 text-left transition-colors hover:border-marca-500 data-[state=checked]:border-marca-700 data-[state=checked]:bg-marca-100 disabled:cursor-not-allowed disabled:border-tinta-300 disabled:bg-tinta-100">
                  <span className="block text-xl font-bold tabular-nums">{horaEn(s, origen)}</span>
                  <span className={cx('text-sm', libres <= 0 ? 'text-rojo-800' : 'text-tinta-600')}>
                    {libres <= 0 ? 'Completo' : libres === 1 ? 'Queda 1 plaza' : `${libres} plazas libres`}
                  </span>
                </RadioGroup.Item>
              )
            })}
          </RadioGroup.Root>
        </div>
      )}
      <div className="flex items-center justify-between gap-4 rounded-xl bg-tinta-100 p-3">
        <label htmlFor="pmr" className="flex items-center gap-3 text-sm font-medium">
          <Accessibility className="size-5 shrink-0 text-marca-700" /> Necesito vehículo adaptado (PMR)
        </label>
        <Switch.Root id="pmr" checked={pmr} onCheckedChange={setPmr} className="h-7 w-12 shrink-0 rounded-full bg-tinta-500 p-0.5 transition-colors data-[state=checked]:bg-marca-700">
          <Switch.Thumb className="block size-6 rounded-full bg-white transition-transform data-[state=checked]:translate-x-5" />
        </Switch.Root>
      </div>
      <Boton type="submit" disabled={!lista || crear.isPending} className="h-12 w-full text-base">
        {crear.isPending && <LoaderCircle className="size-5 animate-spin" />} {crear.isPending ? 'Reservando…' : 'Reservar'}
      </Boton>
    </form>
  )
}
