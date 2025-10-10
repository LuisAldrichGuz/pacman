import Link from "next/link";
import { getRoutes } from "@/lib/getRoutes";

// Este es un Server Component asíncrono - carga las rutas del JSON en el servidor
export default async function Navigation() {
  // Carga las rutas de forma asíncrona
  const routes = await getRoutes();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex gap-6 justify-center">
        {routes.map((route) => (
          <li key={route.path}>
            <Link
              href={route.path}
              className="hover:text-blue-400 transition-colors"
              title={route.description}
            >
              {route.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
