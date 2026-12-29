import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Dialog as D, Select as S } from 'radix-ui'
import { Check, ChevronDown, X } from 'lucide-react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')
export { cx }

const variantes = {
  primario: 'bg-marca-700 text-white hover:bg-marca-900',
  borde: 'border border-tinta-500 bg-white text-tinta-900 hover:bg-tinta-100',
  suave: 'text-tinta-700 hover:bg-tinta-100',
  conductor: 'bg-amarillo-500 text-tinta-900 hover:brightness-110',
  conductorBorde: 'border border-tinta-500 text-white hover:bg-white/10',
}
export function Boton({ v = 'primario', className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { v?: keyof typeof variantes }) {
  return <button type="button" {...p} className={cx('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60', variantes[v], className)} />
}

const tonos = {
  azul: 'bg-marca-100 text-marca-800', verde: 'bg-verde-100 text-verde-800', naranja: 'bg-naranja-100 text-naranja-800',
  rojo: 'bg-rojo-100 text-rojo-800', violeta: 'bg-violeta-100 text-violeta-800', gris: 'bg-tinta-100 text-tinta-700',
}
export function Etiqueta({ tono, children }: { tono: keyof typeof tonos; children: ReactNode }) {
  return <span className={cx('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold', tonos[tono])}>{children}</span>
}

export function Selector({ id, valor, onCambio, opciones, placeholder, disabled }: {
  id: string; valor: string; onCambio: (v: string) => void; opciones: { v: string; t: string }[]; placeholder: string; disabled?: boolean
}) {
  return (
    <S.Root value={valor} onValueChange={onCambio} disabled={disabled}>
      <S.Trigger id={id} className="flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-tinta-500 bg-white px-3 text-left text-base data-[placeholder]:text-tinta-600 disabled:cursor-not-allowed disabled:bg-tinta-100">
        <span className="truncate"><S.Value placeholder={placeholder} /></span>
        <S.Icon><ChevronDown className="size-5 text-tinta-500" /></S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content position="popper" sideOffset={6} className="z-50 max-h-72 w-(--radix-select-trigger-width) overflow-hidden rounded-xl border border-tinta-300 bg-white shadow-xl">
          <S.Viewport className="p-1.5">
            {opciones.map((o) => (
              <S.Item key={o.v} value={o.v} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm outline-none data-[highlighted]:bg-marca-100 data-[highlighted]:text-marca-900">
                <S.ItemText>{o.t}</S.ItemText>
                <S.ItemIndicator><Check className="size-4 text-marca-700" /></S.ItemIndicator>
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  )
}

export function Ventana({ abierta, onCambio, titulo, descripcion, children }: {
  abierta: boolean; onCambio: (v: boolean) => void; titulo: string; descripcion: string; children: ReactNode
}) {
  return (
    <D.Root open={abierta} onOpenChange={onCambio}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-40 bg-tinta-900/55" />
        <D.Content className="fixed top-1/2 left-1/2 z-40 max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
          <D.Title className="pr-10 text-xl font-bold text-marca-900">{titulo}</D.Title>
          <D.Description className="mt-1 mb-5 text-sm text-tinta-600">{descripcion}</D.Description>
          {children}
          <D.Close aria-label="Cerrar" className="absolute top-4 right-4 grid size-11 place-items-center rounded-lg hover:bg-tinta-100"><X className="size-5" /></D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  )
}
