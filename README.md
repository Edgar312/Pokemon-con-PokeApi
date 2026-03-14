Una aplicación moderna para explorar el mundo Pokémon, diseñada con un enfoque en la experiencia de usuario (UX), responsividad y el manejo eficiente de estados globales. Este proyecto consume la PokéAPI para mostrar datos en tiempo real con una interfaz tipo Glassmorphism.

🛠️ Stack Tecnológico Frontend: React.js (Vite)

Estado Global: Redux Toolkit (Slices & AsyncThunks)

Estilos: CSS3 (Custom Properties, Grid Layout, Flexbox)

API: RESTful PokéAPI

🌟 Características Búsqueda Dinámica: Localiza cualquier Pokémon por nombre de manera instantánea.

Layout Equitativo: Uso de grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) para asegurar que las tarjetas llenen el espacio de forma armoniosa en cualquier monitor.

Visualizador de Stats: Modal interactivo que muestra las estadísticas base (HP, Ataque, Defensa, etc.) mediante barras de progreso dinámicas.

Diseño Premium: Interfaz basada en Glassmorphism con efectos de desenfoque (backdrop-filter) y sombras suaves.

Paginación: Navegación por lotes para optimizar la carga de datos.

📐 Decisiones de Ingeniería Consumo de API: Se implementó lógica para extraer IDs directamente de las URLs de la API para optimizar el renderizado de imágenes antes de hacer peticiones pesadas.

Performance: Uso de Redux para evitar el "prop drilling" y mantener un flujo de datos limpio entre componentes hermanos como el Buscador y la Lista.

Mobile First: Diseño pensado para ser 100% funcional en dispositivos móviles sin perder la estética de escritorio.

🚀 Instalación rápida Clonar: git clone https://github.com/tu-usuario/Pokemon-con-PokeApi.git

Dependencias: npm install

Correr: npm run dev# Pokemon-con-PokeApi
