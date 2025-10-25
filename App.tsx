import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { BlogNavigator } from './src/navigation/BlogNavigator'

/**
 * Componente Raíz de la Aplicación
 *
 * Función:
 * Entry point que inicializa el sistema de navegación
 *
 * Objetivo:
 * Encapsula toda la app dentro del NavigationContainer para permitir navegación
 */

export default function App() {
  return (
    <NavigationContainer>
      <BlogNavigator />
    </NavigationContainer>
  )
}
