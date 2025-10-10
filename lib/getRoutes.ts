import { RoutesData, Route } from "@/types/routes";
import { promises as fs } from "fs";
import path from "path";

// Esta función carga las rutas de forma asíncrona desde el JSON
export async function getRoutes(): Promise<Route[]> {
  try {
    // Lee el archivo routes.json desde la carpeta config
    const filePath = path.join(process.cwd(), "config", "routes.json");
    const fileContents = await fs.readFile(filePath, "utf8");

    // Parsea el JSON
    const data: RoutesData = JSON.parse(fileContents);

    return data.routes;
  } catch (error) {
    console.error("Error al cargar rutas:", error);
    // Retorna un array vacío si hay error
    return [];
  }
}

// Esta función obtiene una ruta específica por su path
export async function getRouteByPath(routePath: string): Promise<Route | null> {
  const routes = await getRoutes();
  const route = routes.find((r) => r.path === routePath);
  return route || null;
}
