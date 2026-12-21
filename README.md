# commitlint_d'oh!

[![Netlify Status](https://api.netlify.com/api/v1/badges/fbcfd825-a894-4461-95c3-5909e0467f33/deploy-status)](https://app.netlify.com/projects/commitlint/deploys)

Editor y validador previo (_pre-linter_) interactivo en el navegador para mensajes de commit basados en el estándar [Conventional Commits](https://www.conventionalcommits.org).

Empaquetado con **Vite** y administrado con **pnpm**. **100% local y autónomo:** no realiza llamadas externas a CDNs, Google Fonts ni servicios de analíticas. Todo (fuentes, estilos, iconos y lógica) se sirve localmente.

---

## Características principales

- **Selector rápido de tipos:** los 11 tipos estándar (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`) en botones directos sincronizados con `#commit_type` y clicables desde la tabla de referencia.
- **Buffer en vivo con resaltado de sintaxis:** vista previa `commit-message.txt` que diferencia `tipo`, `(ámbito)`, `!`, descripción, cuerpo y footer manteniendo texto plano limpio al copiar.
- **Regla visual 50/72 caracteres:** contador tabular y barra de progreso con marca en el carácter 50 para evitar truncamientos en `git log --oneline`.
- **Etiquetas rápidas de footer:** checkboxes para `BREAKING CHANGE:`, `Fixes: #`, `Closes: #`, `Deprecated:` y `Reviewed-by:` sin sobrescribir tokens escritos manualmente.
- **Soporte bilingüe (ES / EN) y temas Claro / Oscuro:** persistencia automática en `localStorage` con paletas *Drafting Paper* (claro) y *green-black-bone* (oscuro), respetando la preferencia del sistema y `prefers-reduced-motion`.
- **Loader de inicio local:** animación *Terminal Decode* (adaptada de `elements-/loader-terminal-decode` de 21st.dev a HTML/CSS/JS puro, sin dependencias ni peticiones externas).
- **Diseño responsivo:** pestañas en una línea y tabla de referencia apilada en pantallas pequeñas, sin desbordamiento horizontal.

---

## Seguridad y privacidad

- **Escape POSIX en `git commit -m`:** los argumentos se envuelven en comillas simples (`'...'`, escapando `'` como `'\''`) para evitar expansión o ejecución accidental en shell (`$(...)`, backticks, `$VAR`, `!`).
- **CSP estricta en producción (`netlify.toml`):** `script-src 'self'`, `connect-src 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'` y `frame-ancestors 'none'`, junto con `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Cross-Origin-Opener-Policy` y `Permissions-Policy`.
- **Script anti-FOUC externo (`public/theme-init.js`):** permite aplicar tema e idioma antes del primer pintado sin `'unsafe-inline'` en `script-src`.
- **Higiene de DOM y almacenamiento:** `rel="noopener noreferrer"` en enlaces externos, escapes HTML al renderizar el buffer y diagnósticos, validación de texto plano en `MutationObserver`, allowlists para claves de `footer`, idioma y tema, y manejo de errores (`try/catch`) en `localStorage`.

---

## Tecnologías

- **Vite** (`^8.3.0`) para desarrollo y compilación en producción.
- **pnpm** como gestor de paquetes.
- **Fuentes autoalojadas:** `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` (subconjuntos `latin` y `latin-ext`, pesos 400/500/600).
- **Bootstrap 5 & Bootstrap Icons** empaquetados localmente (sin CDNs).
- **JavaScript Vanilla (ES6+):** validación, internacionalización, resaltado de sintaxis y persistencia local.

---

## Desarrollo local

1. **Instalar dependencias:**

   ```bash
   pnpm install
   ```

2. **Iniciar servidor de desarrollo:**

   ```bash
   pnpm dev
   ```

3. **Compilar para producción:**

   ```bash
   pnpm build
   ```

4. **Previsualizar la compilación de producción:**

   ```bash
   pnpm preview
   ```

---

## Despliegue en Netlify

Configurado en [`netlify.toml`](./netlify.toml):

- **Build command:** `pnpm run build`
- **Publish directory:** `dist`
- **Redirecciones heredadas:** `/src` y `/src/index.html` → `/` (`301`)

---

## Atajos de teclado

| Acción                             | Windows / Linux                                                      | macOS                                                           |
| :--------------------------------- | :------------------------------------------------------------------- | :-------------------------------------------------------------- |
| **Copiar mensaje generado**        | <kbd>Ctrl</kbd> + <kbd>Enter</kbd> _o_ <kbd>Alt</kbd> + <kbd>C</kbd> | <kbd>⌘</kbd> + <kbd>Enter</kbd> _o_ <kbd>⌥</kbd> + <kbd>C</kbd> |
| **Copiar comando `git commit -m`** | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd>                | <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd>              |

---

## Estructura del proyecto

```text
.
├── index.html            # Página principal y estilos críticos del loader
├── public/
│   └── theme-init.js     # Inicialización temprana de tema/idioma (compatible con CSP estricta)
├── netlify.toml          # Configuración de build, redirecciones y cabeceras de seguridad
├── _redirects            # Redirecciones de compatibilidad para Netlify
├── assets/
│   └── icons/            # Favicons e iconos de la aplicación
├── src/
│   ├── main.js           # Punto de entrada de Vite (fuentes, Bootstrap, estilos y lógica)
│   ├── style.css         # Tokens de color (claro/oscuro), layout responsivo y loader
│   ├── script.js         # Lógica de validación, resaltado, loader, escape shell y persistencia
│   ├── i18n.js           # Traducciones ES/EN
│   └── index.html        # Redirección de compatibilidad a la raíz
├── vite.config.js        # Configuración de Vite
├── LICENSE               # Licencia MIT
└── README.md             # Documentación del proyecto
```

---

## Licencia

Distribuido bajo la licencia MIT.
