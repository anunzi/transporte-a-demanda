# Verificación de usuarios

::: warning Estado
Decidido: se consulta la **API de Tarjeta Ciudadana**. Aún no tenemos su documentación ni acceso. El flujo de abajo es una propuesta que se ajustará al verla.
:::

## Flujo propuesto

1. La persona da el dato que la identifica: DNI o NIE, o número de tarjeta.
2. Nuestro servidor consulta la API. Ni la web ni el agente la llaman directamente.
3. Según la respuesta:

| Respuesta | Qué pasa |
| --- | --- |
| Tarjeta vigente | Continúa la reserva |
| No existe o no está vigente | No se confirma la reserva. Se explica cómo obtener la tarjeta y se ofrece pasar con la oficina |
| La API no responde | Se reintenta. Si sigue fallando, la reserva queda «pendiente de verificar» y se resuelve antes del cierre del día |

## Qué guardamos

No mantenemos un censo propio: quién tiene derecho al servicio lo dice Tarjeta Ciudadana. Aun así, necesitamos una ficha mínima para operar:

- identificador del viajero y fecha y resultado de la última verificación;
- teléfono y canal de aviso preferido;
- necesidad PMR, si la tarjeta no la informa;
- sus reservas.

## Verificar no es identificar

La API dice si una tarjeta es válida, no si quien llama es su titular. Para ver, cambiar o cancelar viajes proponemos además un código enviado al teléfono en la web, y una comprobación sencilla en la llamada.

## Preguntas abiertas

- ¿Cubre a los 4 municipios? ¿Qué pasa con visitantes y menores?
- ¿Quién puede reservar en nombre de otra persona?
- ¿Informa del teléfono y de la movilidad reducida?
- ¿Se verifica en cada reserva o el resultado vale unos días?

Mientras no haya acceso, trabajamos con un simulador que reproduce los tres casos.
