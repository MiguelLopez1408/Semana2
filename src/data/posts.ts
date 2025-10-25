/**
 * Información estática para el blog
 *
 * Descripción:
 * Colección de artículos predefinidos para demostración
 *
 * Propósito:
 * Emular contenido de una base de datos sin conexión backend
 */
export interface Post {
  id: number
  title: string
  author: string
  date: string
  excerpt: string
  content: string
  category: string
}

export const POSTS: Post[] = [
  {
    id: 1,
    title: 'Primeros pasos con React Native',
    author: 'Elena Rodríguez',
    date: '2025-09-28',
    excerpt: 'Descubre cómo comenzar tu journey en desarrollo móvil multiplataforma.',
    content:
      'React Native representa una revolución en el desarrollo móvil, permitiendo crear apps nativas usando JavaScript y React. Este framework nos ofrece la capacidad de escribir una vez y ejecutar en múltiples plataformas...',
    category: 'Principiante',
  },
  {
    id: 2,
    title: 'Configuración de rutas y navegación',
    author: 'Diego Fernández',
    date: '2025-10-03',
    excerpt: 'Implementa sistemas de navegación robustos en tus aplicaciones móviles.',
    content:
      'El manejo de rutas es crucial para cualquier aplicación móvil moderna. React Navigation nos brinda un conjunto completo de herramientas para crear experiencias de navegación fluidas y intuitivas...',
    category: 'Desarrollo',
  },
  {
    id: 3,
    title: 'Diseño responsivo con StyleSheet',
    author: 'Sofía Morales',
    date: '2025-10-07',
    excerpt: 'Crea interfaces elegantes y adaptables usando StyleSheet nativo.',
    content:
      'El sistema de estilos en React Native ofrece flexibilidad comparable a CSS pero optimizado para dispositivos móviles. Aprenderemos técnicas avanzadas para crear diseños que se adapten perfectamente...',
    category: 'Diseño',
  },
  {
    id: 4,
    title: 'Integración de TypeScript avanzado',
    author: 'Roberto Castro',
    date: '2025-10-12',
    excerpt: 'Lleva tu desarrollo a otro nivel con tipado estático robusto.',
    content:
      'TypeScript transforma la experiencia de desarrollo en React Native, proporcionando detección temprana de errores y mejor IntelliSense. Exploraremos patrones avanzados y mejores prácticas...',
    category: 'Avanzado',
  },
  {
    id: 5,
    title: 'Estrategias de testing y QA',
    author: 'Carmen Jiménez',
    date: '2025-10-15',
    excerpt: 'Garantiza la calidad de tu código con testing automatizado.',
    content:
      'La implementación de tests robustos es fundamental para mantener aplicaciones estables. Cubriremos desde unit tests hasta integration tests usando las mejores herramientas disponibles...',
    category: 'Calidad',
  },
]

export const getPostById = (id: number): Post | undefined => {
  return POSTS.find((post) => post.id === id)
}

export const getPostsByCategory = (category: string): Post[] => {
  return POSTS.filter((post) => post.category === category)
}