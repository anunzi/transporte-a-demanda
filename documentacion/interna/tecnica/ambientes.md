# Ambientes

::: warning Estado
Definidos, **todavía no creados**. Falta la cuenta de AWS, que abre Matías.
:::

| | Staging | Producción |
| --- | --- | --- |
| Para qué | Construir, probar y enseñar avances | Servicio real |
| Datos | Solo ficticios | Reales |
| Tarjeta Ciudadana | Simulador o entorno de pruebas | API real |
| Avisos | Solo a números autorizados del equipo | A los viajeros |
| Teléfono | Número de pruebas | Número del servicio |
| Publicación | Automática, si pasan las pruebas | Con el OK de Matías |
| Quién entra | Equipo y sesiones de Claude | Matías y personal autorizado, con doble factor |
| Copias de seguridad | No hacen falta | Diarias y cifradas, con prueba de restauración |

## Reglas

1. Son **dos cuentas separadas**: nada de staging puede llegar a producción.
2. Nunca se copian datos de producción a staging.
3. Las claves se guardan en el gestor de secretos de cada cuenta, nunca en el código ni en esta documentación.
4. La infraestructura se describe en código, para poder recrearla.
5. Las sesiones de Claude trabajan solo en staging.
6. No se usa el alojamiento de Anunzi, donde están la maqueta y otros clientes.

## Pasos para crearlos

1. **Matías** abre la cuenta de AWS a nombre de la empresa, con doble factor, y activa la región España.
2. **Matías** crea dentro dos cuentas, staging y producción, y pone una alerta de gasto en cada una.
3. **Matías** da acceso a esta sesión solo a staging, con un permiso temporal y sin enviar claves por chat.
4. **Claude** comprueba los servicios contra el certificado ENS y estima el coste mensual.
5. **Matías** aprueba el coste.
6. **Claude** crea staging y prepara producción con el mismo código. **Matías** la activa.
