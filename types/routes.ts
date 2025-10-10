// Tipos para el sistema de rutas
export interface Route {
  path: string;
  name: string;
  description: string;
}

export interface RoutesData {
  routes: Route[];
}
