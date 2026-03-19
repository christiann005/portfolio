# Mi Portafolio Profesional

Portafolio web moderno creado con **Next.js**, **TypeScript** y **Tailwind CSS**. Conecta automáticamente con la API de GitHub para mostrar tus proyectos.

## 🚀 Características

- ✅ Diseño moderno con gradientes y animaciones
- ✅ Totalmente responsive (móvil, tablet, desktop)
- ✅ Integración con API de GitHub
- ✅ Secciones: Inicio, Sobre mí, Habilidades, Proyectos, Experiencia, Contacto
- ✅ Modo oscuro por defecto
- ✅ Optimizado para SEO

## 📋 Requisitos

- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación

1. Clona o navega al directorio del proyecto:
```bash
cd portfolio
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura tu usuario de GitHub:
   - Abre `src/app/page.tsx`
   - Cambia `GITHUB_USERNAME = 'tu-usuario-github'` por tu usuario real

4. (Opcional) Personaliza tu información:
   - **Contacto**: Edita `src/components/Contact.tsx` con tu email y redes
   - **Experiencia**: Edita `src/components/Experience.tsx` con tu trayectoria
   - **Habilidades**: Edita `src/components/Skills.tsx` con tus tecnologías

## 🎯 Ejecutar

### Desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000)

### Producción
```bash
npm run build
npm start
```

## 📦 Deploy

### Opción 1: Vercel (Recomendado)

1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. ¡Listo! Deploy automático

### Opción 2: GitHub Pages

1. En `next.config.js`, agrega:
```js
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

2. Ejecuta:
```bash
npm run build
```

3. Sube la carpeta `out` a GitHub Pages o usa la acción de GitHub Actions.

## 🎨 Personalización

### Colores
Edita `tailwind.config.js` para cambiar la paleta de colores en `theme.extend.colors`.

### Fuentes
El proyecto usa la fuente **Inter** de Google Fonts. Puedes cambiarla en `src/app/layout.tsx`.

## 📄 Estructura

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── tailwind.config.js
├── next.config.js
└── package.json
```

## 📫 Contacto

- **GitHub**: [@tu-usuario](https://github.com/tu-usuario)
- **Email**: tuemail@email.com
- **LinkedIn**: /in/tu-usuario

## 📝 Licencia

MIT License - libre uso y modificación.
