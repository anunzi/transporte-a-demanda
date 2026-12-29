# Ambientes

::: warning Estado
**Staging**: servidor contratado y asegurado el 29 de diciembre de 2026, todavía sin la plataforma. **Producción**: sin crear; la cuenta de AWS se abre a mediados de febrero.
:::

| | Staging | Producción |
| --- | --- | --- |
| Dónde | VPS KVM 2 de Hostinger en Francia, con Ubuntu 24.04, solo para este proyecto | AWS, región España |
| Para qué | Construir, probar y enseñar avances | Servicio real |
| Datos | Solo ficticios | Reales |
| Tarjeta Ciudadana | Simulador o entorno de pruebas | API real |
| Avisos | Solo a números autorizados del equipo | A los viajeros |
| Teléfono | Número de pruebas | Número del servicio |
| Publicación | Automática, si pasan las pruebas | Con el OK de Matías |
| Quién entra | Equipo y sesiones de Claude | Matías y personal autorizado, con doble factor |
| Copias de seguridad | No hacen falta | Diarias y cifradas, con prueba de restauración |

## Reglas

1. Son **dos proveedores y dos cuentas separadas**, como pide el ENS para la categoría MEDIA (medida mp.sw.1): nada de staging puede llegar a producción.
2. Nunca se copian datos de producción a staging.
3. Las claves se guardan fuera del código: en producción, en el gestor de secretos de AWS; en staging, en el propio servidor con acceso restringido. Nunca en el repositorio ni en esta documentación.
4. La infraestructura se describe en código y todo va en contenedores Docker, con la misma versión de PostgreSQL en los dos ambientes, para que pasar a AWS sea instalar lo mismo.
5. Las sesiones de Claude trabajan solo en staging.
6. No se usan el alojamiento ni el VPS de Anunzi, donde están la maqueta y otros clientes.

## Pasos para crearlos

**Staging**

1. Contratar el VPS. Hecho el 29 de diciembre de 2026, por 12 meses (caduca el 29 de diciembre de 2027).
2. Acceso con una clave SSH propia de este servidor (alias `tad-staging` en el equipo de Matías). Hecho.
3. Seguridad: acceso solo con clave, cortafuegos con los puertos 22, 80 y 443, bloqueo de intentos repetidos y actualizaciones automáticas. Docker instalado. Hecho.
4. **Claude** instala PostgreSQL con PostGIS, la plataforma y la publicación automática, cuando exista el repositorio del producto.

Los puertos que publica Docker no pasan por el cortafuegos del servidor. Por eso Docker está configurado para publicar solo en local, y hacia fuera se abre únicamente el servidor web.

**Producción**

1. **Matías** abre la cuenta de AWS a nombre de la empresa, con doble factor, región España y alerta de gasto. Antes del 15 de febrero.
2. **Claude** la deja preparada en código y **Matías** la activa. Antes del 26 de febrero, para que la prueba de intrusión se haga sobre el sistema definitivo, sin datos reales.
3. Empieza con un servidor, base de datos gestionada sin réplica y copias diarias. La réplica se añade si el servicio lo necesita.

## Certificado ENS de AWS

El [certificado](https://d1.awsstatic.com/certifications/ENSHighCertificate_05062025.pdf) es de categoría ALTA e incluye la región España y los servicios previstos: EC2, RDS, S3, EBS, Backup, CloudWatch, KMS, Secrets Manager y WAF. **Se renueva el 23 de marzo de 2027**: hay que comprobar el nuevo antes de la presentación.
