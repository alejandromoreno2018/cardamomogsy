# 🌿 Cardamomo Green Shop — Website

Sitio web profesional para **Cardamomo Green Shop**, tienda ecológica, herboristería y centro de bienestar holístico en Yecla, Murcia.

## 🚀 Stack Tecnológico

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — Sistema de diseño personalizado con paleta ecológica
- **Framer Motion** — Animaciones suaves y profesionales
- **Lucide React** — Iconografía moderna

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx          # Navegación sticky con menú mobile
│   ├── WhatsAppButton.jsx  # Botón flotante de WhatsApp
│   └── MarqueeBar.jsx      # Barra de texto animado
├── sections/
│   ├── Hero.jsx            # Sección principal con animaciones
│   ├── About.jsx           # Historia y filosofía
│   ├── Products.jsx        # Categorías de productos
│   ├── Benefits.jsx        # Por qué elegirnos
│   ├── Testimonials.jsx    # Reseñas de clientes
│   ├── Gallery.jsx         # Galería mosaico
│   ├── Contact.jsx         # Mapa, horarios y formulario
│   └── Footer.jsx          # Pie de página completo
├── hooks/
│   └── useScrollReveal.js  # Hook para animaciones al hacer scroll
├── App.jsx
├── main.jsx
└── index.css               # Estilos globales y utilidades custom
```

## 🛠️ Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 🌐 Deploy en Vercel

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com) y conecta el repositorio
3. Vercel detectará automáticamente la configuración de Vite
4. ¡Tu sitio estará online en minutos!

El archivo `vercel.json` ya está configurado correctamente.

## ✏️ Personalización

### Información de contacto
Editar en los archivos de sección correspondientes:
- Teléfono: `+34 677 81 34 91`
- Dirección: `C. Gerona, 3, 30510 Yecla, Murcia`
- Horarios: En `Contact.jsx`

### Mapa de Google Maps
En `Contact.jsx`, reemplaza la URL del `<iframe>` con el embed correcto de Google Maps para tu negocio.

### Redes sociales
En `Footer.jsx`, actualiza los `href` de Instagram y Facebook.

### Colores
El sistema de colores está definido en `tailwind.config.js`:
- `moss`: Verde principal (paleta principal)
- `sage`: Verde secundario
- `earth`: Tonos tierra/dorados
- `cream` / `parchment`: Fondos

## 📱 Secciones del sitio

1. **Hero** — Sección principal con CTA y animaciones flotantes
2. **Marquee** — Barra animada con categorías de productos
3. **About** — Historia, filosofía y valores de la tienda
4. **Products** — 8 categorías de productos en grid visual
5. **Benefits** — 6 razones para elegir Cardamomo
6. **Testimonials** — 6 reseñas de clientes en tarjetas premium
7. **Gallery** — Mosaico visual de productos y ambiente
8. **Contact** — Mapa, horarios, formulario y WhatsApp
9. **Footer** — Footer completo con navegación y redes

## 🎨 Diseño

- Tipografía: **Playfair Display** (títulos) + **DM Sans** (cuerpo) + **Cormorant Garamond** (detalles)
- Paleta ecológica y terrosa: verdes naturales, beiges y tonos tierra
- Animaciones con Framer Motion para entrada y scroll
- Mobile-first y totalmente responsivo

---

*Desarrollado con ❤️ para Cardamomo Green Shop · Yecla, Murcia*
