# developez — Webs para negocios locales

Web comercial de **developez**, la marca de Antonio López Hidalgo (La Carlota · Córdoba):
webs y herramientas para negocios locales. React + Vite, en español, móvil-primero.
Servicios y precios de arranque, demos en vivo, aviso de arranque en enero de 2027
y lista de espera. Sin cobrar ni aceptar encargos pagados antes del alta de autónomo.

## Marca
- Símbolo: `</>` — `<` en cian, `/` en blanco, `>` en violeta.
- Paleta: fondo `#050814`, superficie `#101836`, cian `#22D3EE`, violeta `#818CF8`, blanco.
- Eslogan: «Webs para negocios locales».

## Demos en vivo y código
- OpenLocal — demo: https://developez-ai.github.io/openlocal/ · repo: https://github.com/developez-ai/openlocal
- ReservaLocal — demo: https://developez-ai.github.io/reservalocal/ · repo: https://github.com/developez-ai/reservalocal
- Portfolio Antonio — demo: https://developez-ai.github.io/portfolio-antonio/ · repo: https://github.com/developez-ai/portfolio-antonio

## Desarrollo
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Configuración
Copia `.env.example` a `.env`:
- `VITE_WHATSAPP`: número de WhatsApp de empresa en formato internacional sin `+`.
  Vacío = el botón de contacto usa correo. No hay ningún número en el código.
- `VITE_EMAIL`: correo de contacto (por defecto developez@hotmail.com).
- `VITE_BASE`: base de despliegue. En GitHub Pages, `/developez-web/`;
  en local, `./` por defecto.

## Despliegue (GitHub Pages)
Workflow listo en `.github/workflows/deploy-pages.yml` con `VITE_BASE=/developez-web/`.
Está solo en local: aún no se ha subido a ningún repo.
Pasos cuando se decida publicar: crear el repo `developez-web`, subir este código,
Settings → Pages → Source: GitHub Actions.
URL prevista: https://developez-ai.github.io/developez-web/
Si el repo se llama distinto, cambia `VITE_BASE` en el workflow.
Con dominio propio, la base pasa a `/`.
