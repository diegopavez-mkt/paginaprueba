#  Landing-Fake

### *Entorno de pruebas optimizado para Tracking y Automatización*

**Landing-Fake** es una plataforma diseñada para simular una página de aterrizaje real de un gimnasio. Su propósito principal es servir como "sandbox" para realizar pruebas de comportamiento de usuario, implementación de eventos en **Google Tag Manager (GTM)** y ejecución de **scripts de automatización**.

---

## Funcionalidades Principales

La web incluye elementos clave que permiten testear diversos tipos de interacciones:

* **Información del Entorno:** Secciones informativas sobre las instalaciones y servicios del gimnasio.
* **Catálogo Dinámico:** Galería de productos con sistema de **filtrado por categorías**.
* **Calculadora de Salud:** Formulario funcional para obtener el **Índice de Masa Corporal (I.M.C.)**.
* **Multimedia:** Sección de video integrada (YouTube) para pruebas de reproducción y tracking de video.
* **Captación de Leads:** Formulario de suscripción para notificaciones.
* **Social Media:** Enlaces externos configurados para probar redirecciones y clics salientes.

## Casos de Uso Ideales

Este proyecto es perfecto para:

1. **Implementación de GTM:** Configurar activadores de clics, visibilidad de elementos y envíos de formulario.
2. **QA & Automatización:** Crear scripts con Selenium, Playwright o Cypress sobre una estructura estable.
3. **Analítica Web:** Simular flujos de usuario y medir conversiones en el embudo de ventas.

---

## Nota Final y Sugerencias

* **Buscar el id:** El marketero deberá buscar dentro del HTML los "id" de los siguientes elementos (etiquetas):
* **form** -> En Formularios. Ideal para medir cuándo un usuario completa un registro de manera exitosa.
* **input** -> En Campos. Se usa principalmente para medir interacciones específicas (por ejemplo, si el usuario hace clic en un campo específico o para registrar errores de validación mediante JavaScript intermedio).
* **button** -> En Botones. Cuando el usuario hace clic en un boton.
* **a** -> En Enlaces. Cuando un usuario hace clic en un enlace.
* **iframe** -> OJO, si la fuente de video es externa, ejemplo YouTube, o Vimeo, GTM tiene activadores nativos especiales que no requieren que dependas del id del iframe.