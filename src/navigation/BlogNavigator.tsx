import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { BlogStackParamList } from './types'
import { PostListScreen } from '../screens/PostListScreen'
import { PostDetailScreen } from '../screens/PostDetailScreen'
import { CreatePostScreen } from '../screens/CreatePostScreen'

/**
 * BlogNavigator - Navegador principal de la aplicación
 *
 * Función:
 * Establece la navegación entre las 3 pantallas principales
 *
 * Objetivo:
 * Controlar el flujo: Lista de posts → Vista detalle → Formulario nuevo
 *
 * Implementación:
 * Configura pantallas, títulos y estilos de encabezado
 */

const Stack = createNativeStackNavigator<BlogStackParamList>()

export function BlogNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="PostList"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#059669',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: '700',
        },
        headerBackTitle: 'Regresar',
      }}
    >
      <Stack.Screen
        name="PostList"
        component={PostListScreen}
        options={{
          title: 'Artículos',
          headerLargeTitle: true,
        }}
      />

      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          title: 'Detalle',
        }}
      />

      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{
          title: 'Crear Artículo',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  )
}