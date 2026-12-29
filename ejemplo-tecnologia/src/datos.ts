// Datos ficticios y servidor simulado. En el proyecto real, `api` llama a nuestra API.
export type Canal = 'Teléfono' | 'Web' | 'Oficina'
export type Estado = 'Confirmada' | 'A bordo' | 'No presentado' | 'Cancelada'
export interface Parada { id: string; nombre: string; municipio: string; minuto: number; virtual?: boolean }
export interface Ruta { id: string; nombre: string; paradas: Parada[] }
export interface Servicio { id: string; rutaId: string; salida: string }
export interface Reserva {
  id: string; viajero: string; servicioId: string; origen: string; destino: string
  canal: Canal; pmr: boolean; estado: Estado
}
export type NuevaReserva = Omit<Reserva, 'id' | 'estado'>

export const PLAZAS = 8

export const RUTAS: Ruta[] = [
  {
    id: 'R1', nombre: 'Valdeolmos – Ocaña', paradas: [
      { id: 'r1a', nombre: 'Plaza de la Iglesia', municipio: 'Valdeolmos', minuto: 0 },
      { id: 'r1b', nombre: 'Camino de las Eras', municipio: 'Valdeolmos', minuto: 6, virtual: true },
      { id: 'r1c', nombre: 'Consultorio médico', municipio: 'Fuentelmonte', minuto: 15 },
      { id: 'r1d', nombre: 'Centro de salud', municipio: 'Ocaña', minuto: 28 },
      { id: 'r1e', nombre: 'Plaza Mayor', municipio: 'Ocaña', minuto: 34 },
    ],
  },
  {
    id: 'R2', nombre: 'Villarejo – Ocaña', paradas: [
      { id: 'r2a', nombre: 'Ayuntamiento', municipio: 'Villarejo', minuto: 0 },
      { id: 'r2b', nombre: 'Residencia de mayores', municipio: 'Villarejo', minuto: 5, virtual: true },
      { id: 'r2c', nombre: 'Estación de autobuses', municipio: 'Ocaña', minuto: 22 },
      { id: 'r2d', nombre: 'Mercado municipal', municipio: 'Ocaña', minuto: 27 },
    ],
  },
]

export const SERVICIOS: Servicio[] = [
  { id: 's1', rutaId: 'R1', salida: '08:30' },
  { id: 's2', rutaId: 'R2', salida: '10:00' },
  { id: 's3', rutaId: 'R1', salida: '12:30' },
  { id: 's4', rutaId: 'R2', salida: '17:00' },
]

const r = (n: number, viajero: string, servicioId: string, origen: string, destino: string, canal: Canal, pmr = false): Reserva =>
  ({ id: `RV-${n}`, viajero, servicioId, origen, destino, canal, pmr, estado: 'Confirmada' })

let reservas: Reserva[] = [
  r(1041, 'Pilar Navarro', 's1', 'r1a', 'r1d', 'Teléfono'),
  r(1042, 'Julián Ortega', 's1', 'r1a', 'r1d', 'Teléfono', true),
  r(1043, 'Rosa Iglesias', 's1', 'r1a', 'r1e', 'Oficina'),
  r(1044, 'Tomás Beltrán', 's1', 'r1c', 'r1d', 'Web'),
  r(1045, 'Amparo Gil', 's1', 'r1c', 'r1e', 'Teléfono'),
  r(1046, 'Lucía Herranz', 's1', 'r1c', 'r1e', 'Web'),
  r(1047, 'Manuel Prieto', 's1', 'r1a', 'r1e', 'Teléfono'),
  r(1048, 'Felisa Romero', 's2', 'r2a', 'r2d', 'Teléfono'),
  r(1049, 'Andrés Molina', 's2', 'r2a', 'r2c', 'Web'),
  r(1050, 'Teresa Lozano', 's2', 'r2b', 'r2d', 'Oficina', true),
  r(1051, 'Vicente Soria', 's3', 'r1a', 'r1e', 'Teléfono'),
  r(1052, 'Elena Cuesta', 's3', 'r1c', 'r1d', 'Web'),
  r(1053, 'Dolores Rubio', 's4', 'r2a', 'r2c', 'Teléfono'),
]
let siguiente = 1054

export const rutaDe = (s: Servicio) => RUTAS.find((x) => x.id === s.rutaId)!
export const servicio = (id: string) => SERVICIOS.find((s) => s.id === id)!
export const parada = (id: string) => RUTAS.flatMap((x) => x.paradas).find((p) => p.id === id)!
export const nombreParada = (id: string) => { const p = parada(id); return `${p.municipio} · ${p.nombre}` }
export const horaEn = (s: Servicio, paradaId: string) => {
  const [h, m] = s.salida.split(':').map(Number)
  const t = h * 60 + m + parada(paradaId).minuto
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}
export const activas = (rs: Reserva[], servicioId: string) =>
  rs.filter((x) => x.servicioId === servicioId && x.estado !== 'Cancelada')
/** Regla de la propuesta: si viaja alguien con necesidad PMR, va el vehículo adaptado. */
export const vehiculoDe = (rs: Reserva[], servicioId: string) =>
  activas(rs, servicioId).some((x) => x.pmr) ? 'Vehículo adaptado' : 'Vehículo estándar'

const manana = new Date(); manana.setDate(manana.getDate() + 1)
export const FECHA = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(manana)

const espera = () => new Promise((ok) => setTimeout(ok, 350))
export const api = {
  async listar() { await espera(); return reservas },
  async crear(n: NuevaReserva) {
    await espera()
    if (activas(reservas, n.servicioId).length >= PLAZAS) throw new Error('Ese viaje acaba de completarse. Elige otra hora.')
    const nueva: Reserva = { ...n, id: `RV-${siguiente++}`, estado: 'Confirmada' }
    reservas = [nueva, ...reservas]
    return nueva
  },
  async cambiarEstado({ id, estado }: { id: string; estado: Estado }) {
    await espera()
    reservas = reservas.map((x) => (x.id === id ? { ...x, estado } : x))
  },
}
