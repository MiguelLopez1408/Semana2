/**
 * Definición de tipos para la navegación del Blog
 *
 * Descripción:
 * Establece los parámetros que cada pantalla puede recibir
 *
 * Objetivo:
 * Type-safety: TypeScript valida que uses los parámetros correctos
 *
 * Funcionamiento:
 * - undefined: La pantalla no necesita parámetros
 * - { clave: tipo }: La pantalla requiere parámetros específicos
 */
export type BlogStackParamList = {
  PostList: undefined
  PostDetail: {
    postId: number
  }
  CreatePost: undefined
}