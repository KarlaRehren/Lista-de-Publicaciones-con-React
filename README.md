# 📰 Lista de Publicaciones con React

Una aplicación web moderna que muestra publicaciones dinámicas obtenidas desde la API JSONPlaceholder, desarrollada con React, Vite y Bootstrap.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

## ✨ Características

- 🎯 **Componentes React** con estructura modular
- 🔄 **Estados dinámicos** con useState para manejo de datos
- ⚡ **Efectos** con useEffect para ciclo de vida
- 🌐 **Consumo de API** externa (JSONPlaceholder)
- 📱 **Diseño responsive** - 5 columnas en desktop, adaptable en móvil
- 🎨 **Paleta de colores personalizada** - Amethyst Wisteria Twilight
- ⏳ **Estados de carga** con spinner animado
- ❌ **Manejo de errores** robusto con reintentos
- 🔢 **Limitado a 10 publicaciones** para mejor rendimiento

## 🖥️ Demostración

La aplicación muestra:
- **Header centrado** con gradiente morado
- **Grid responsive** que se adapta al tamaño de pantalla:
  - 📱 Móvil: 1 columna
  - 📟 Tablet: 2 columnas  
  - 💻 Desktop pequeño: 3 columnas
  - 🖥️ Desktop grande: 5 columnas
- **Tarjetas elegantes** con efectos hover
- **Loading spinner** mientras carga
- **Botón de recarga** para actualizar datos

## 🚀 Instalación y uso

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [URL-del-repositorio]

# Navegar al directorio
cd Lista-de-Publicaciones-con-React

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir http://localhost:5173 en el navegador
```

### Scripts disponibles
```bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Vista previa de producción
npm run lint     # Análisis de código
```

## 🏗️ Estructura del proyecto

```
src/
├── components/
│   ├── App.jsx          # Componente principal
│   └── PostList.jsx     # Lista de publicaciones
├── styles/
│   ├── bootstrap-mod.css # Bootstrap personalizado
│   ├── custom.css       # Estilos personalizados
│   └── index.css        # Estilos base
└── main.jsx            # Punto de entrada
```

## 🛠️ Tecnologías utilizadas

- **React 18.2.0** - Biblioteca para interfaces de usuario
- **Vite 4.4.5** - Herramienta de construcción rápida
- **Bootstrap 5.3.8** - Framework CSS responsive
- **JSONPlaceholder API** - API de prueba para datos
- **Inter Font** - Tipografía moderna de Google Fonts

## 📋 Funcionalidades implementadas

### Requerimientos básicos ✅
- [x] Proyecto creado con Vite
- [x] Componentes estructurados (App.jsx, PostList.jsx)  
- [x] Estados con useState (posts, loading, error)
- [x] Efectos con useEffect (llamada a API al montar)
- [x] Consumo de API externa (JSONPlaceholder)
- [x] Renderización dinámica de datos (title, body)

### Extras implementados 🚀
- [x] Loading spinner durante la carga
- [x] Manejo completo de errores
- [x] Limitado a primeras 10 publicaciones
- [x] Diseño responsive con Bootstrap
- [x] Paleta de colores personalizada
- [x] Animaciones y efectos visuales
- [x] Botón de recarga funcional

## 🎨 Diseño

La aplicación utiliza una paleta de colores **Amethyst Wisteria Twilight** con tonos lilas y morados que crean una experiencia visual moderna y elegante.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes sugerencias o mejoras:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)

---

⭐ **¡Dale una estrella si te gustó este proyecto!** ⭐