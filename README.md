# 🏛️ Derechos Fundamentales en Guatemala (Ciclo 2026)

<p align="center">
  <img src="https://img.shields.io/badge/Proyecto-Seminario_2026-c5a880?style=for-the-badge&logo=gov.uk&logoColor=white" alt="Seminario 2026" />
  <img src="https://img.shields.io/badge/Institución-IPC_Guatemala-1a3a5c?style=for-the-badge&logo=read-the-docs&logoColor=white" alt="Instituto IPC" />
  <img src="https://img.shields.io/badge/Tecnologías-HTML5_/_CSS3_/_JS-orange?style=for-the-badge&logo=html5&logoColor=white" alt="Tecnologías" />
  <img src="https://img.shields.io/badge/Diseño-Editorial_/_Premium-7d2d34?style=for-the-badge&logo=color-hunter&logoColor=white" alt="Diseño" />
</p>

---

## 📖 Descripción del Proyecto

Este portal web es un compendio interactivo y académico de los **Seminarios de Investigación del Ciclo 2026** del **Instituto Profesional de Computación (IPC)** en Guatemala. El proyecto reúne cuatro extensas investigaciones enfocadas en analizar, justificar y proponer soluciones prácticas para la vigencia y respeto de los derechos constitucionales fundamentales en el país.

El sitio ha sido diseñado bajo una **estética editorial y premium**, utilizando tipografías clásicas y transiciones fluidas para ofrecer una lectura agradable y digna de una investigación de nación.

---

## 🏛️ Estructura de los Seminarios

La investigación general está dividida en cuatro seminarios clave, cada uno desarrollado por diferentes especialidades del instituto:

| Seminario | Derechos Investigados | Base Constitucional | Equipo Investigador |
| :---: | :--- | :---: | :--- |
| **I** | 📿 Libertad de Religión y Culto <br> 🏠 Derecho a la Propiedad Privada | Artículos 36 y 39 | *Estudiantes del Seminario I* |
| **II** | ⚖️ Derecho a la Libertad e Igualdad <br> 🏃‍♂️ Derecho a la Libertad de Acción | Artículos 4 y 5 | **5to. Bachillerato en Diseño Gráfico** |
| **III** | 🛡️ Presunción de Inocencia <br> 🗣️ Libertad de Expresión y Pensamiento | Artículos 14 y 35 | **Perito en Administración de Empresas** |
| **IV** | 🚫 Derecho a la No Discriminación <br> ⛓️ Derecho a la No Esclavitud | Artículo 4 | **6to. Perito Contador** (Grupos A y B) |

---

## ✨ Características Técnicas y Estéticas

- **Estilo Editorial Clásico & Premium:** Combinación armónica de tipografías serif como `Playfair Display` (para títulos elegantes y expresivos) y `Crimson Pro` (para textos de lectura fluida), acentuadas por sutiles líneas de oro (`gold-line`).
- **Efectos y Micro-Animaciones (Scroll Reveal):** Animaciones dinámicas de entrada al hacer scroll en los diferentes bloques de texto, implementadas de forma nativa mediante `IntersectionObserver` en JavaScript.
- **Navegación Fluida:** Transición inteligente entre secciones y anclas internas para garantizar una excelente experiencia de usuario (UX).
- **Diseño Responsivo:** Completamente adaptable para dispositivos móviles, tablets y pantallas de escritorio grandes.

---

## 📁 Estructura del Código

El repositorio mantiene una organización clara y modular:

```text
SEMINARIO/
├── index.html                  # Índice general del portal y bienvenida
├── README.md                   # Documentación principal del proyecto
├── css/
│   └── estilos.css            # Hoja de estilos principal (paleta editorial, fuentes, layouts)
├── html/                       # Páginas de investigación individual por seminario
│   ├── religion-propiedad.html        # Seminario I
│   ├── libertad-igualdad.html         # Seminario II
│   ├── presuncion-expresion.html      # Seminario III
│   └── discriminacion-esclavitud.html # Seminario IV
├── js/
│   └── main.js                # Control de animaciones de scroll y comportamiento de enlaces
└── img/                        # Recursos visuales e imágenes del proyecto
```

---

## 🚀 Cómo Ejecutar el Proyecto

Al ser un proyecto desarrollado con tecnologías web nativas (**HTML5**, **CSS3** y **JavaScript**), no requiere ningún proceso de compilación ni instalación compleja.

### Opción 1: Apertura Directa
1. Descarga o clona este repositorio.
2. Haz doble clic sobre el archivo `index.html` en la raíz del proyecto para abrirlo directamente en tu navegador web de preferencia.

### Opción 2: Usar un Servidor Local (Recomendado)
Para una carga óptima de recursos y para ver el funcionamiento fluido del sitio web, se recomienda levantarlo usando un servidor local de desarrollo:

- **VS Code:** Instala la extensión **Live Server**, abre la carpeta del proyecto y haz clic en **"Go Live"** en la barra inferior.
- **Node.js (Terminal):**
  ```bash
  # Instalar un servidor estático rápido
  npm install -g serve
  
  # Levantar el servidor en el directorio del proyecto
  serve .
  ```
- **Python (Terminal):**
  ```bash
  python -m http.server 8000
  ```
  Luego accede a `http://localhost:8000`.

---

## 🇬🇹 Compromiso de Nación

Cada una de las páginas que componen este portal no solo documenta la teoría jurídica de los derechos constitucionales, sino que también presenta la **Misión, Visión, Hipótesis** y **Acciones de Concientización** propuestas por los estudiantes. Es un reflejo del compromiso cívico de la juventud guatemalteca para promover la paz, la igualdad y la dignidad en toda la sociedad.

---

<p align="center">
  <b>Instituto Profesional de Computación IPC</b><br>
  <i>"Formando profesionales con valores y excelencia académica"</i><br>
  Guatemala, Ciclo 2026
</p>
