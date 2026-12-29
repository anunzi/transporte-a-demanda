import { useState } from 'react'
import { CheckCheck, CircleCheck } from 'lucide-react'
import { FECHA, horaEn, nombreParada, servicio, type Reserva } from '../datos'
import { FormularioReserva } from '../FormularioReserva'
import { Boton } from '../ui/base'

export function Vecino({ irA }: { irA: (v: string) => void }) {
  const [hecha, setHecha] = useState<Reserva | null>(null)
  return (
    <div className="mx-auto max-w-lg px-4 pb-12">
      <header className="flex items-center justify-between py-5">
        <p className="leading-tight font-bold text-marca-900">Transporte a demanda<span className="block text-sm font-normal text-tinta-600">Mesa de Ocaña</span></p>
        <span className="text-sm text-tinta-600">Hola, Carmen</span>
      </header>
      <main className="rounded-2xl border border-tinta-300 bg-white p-5 shadow-xs sm:p-8">
        {!hecha ? (
          <>
            <h1 className="text-2xl font-bold text-marca-900">Reserva tu viaje</h1>
            <p className="mt-1 mb-6 text-tinta-600">Para el {FECHA}</p>
            <FormularioReserva canal="Web" viajeroFijo="Carmen Ruiz" onHecha={setHecha} />
          </>
        ) : (
          <div className="entrar">
            <CircleCheck className="size-12 text-verde-700" />
            <h1 className="mt-3 text-2xl font-bold text-marca-900">Viaje reservado</h1>
            <p className="mt-1 text-tinta-600">Te recogemos el {FECHA} a las {horaEn(servicio(hecha.servicioId), hecha.origen)}.</p>
            <p className="mt-6 mb-2 text-sm font-semibold">Este mensaje te llega por WhatsApp</p>
            <div className="rounded-xl bg-verde-100 p-4">
              <div className="max-w-sm rounded-xl rounded-tl-none bg-white p-3 text-[15px] leading-relaxed shadow-xs">
                Hola, Carmen. Tu viaje está confirmado.
                <span className="my-2 block">
                  <b>Fecha:</b> {FECHA}<br />
                  <b>Subes:</b> {nombreParada(hecha.origen)}, a las {horaEn(servicio(hecha.servicioId), hecha.origen)}<br />
                  <b>Bajas:</b> {nombreParada(hecha.destino)}
                </span>
                El día anterior te confirmaremos la hora definitiva.
                <span className="mt-1 flex items-center justify-end gap-1 text-xs text-tinta-600">10:24 <CheckCheck className="size-4 text-marca-500" /></span>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Boton onClick={() => irA('panel')}>Verla en el panel</Boton>
              <Boton v="borde" onClick={() => setHecha(null)}>Reservar otro viaje</Boton>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
