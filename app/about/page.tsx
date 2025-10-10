export default async function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Acerca de Pacman</h1>
      <div className="mt-8 text-center max-w-2xl">
        <p className="text-gray-700">
          Este es un proyecto de Pacman construido con Next.js 15, usando el
          nuevo App Router y un sistema de rutas dinámicas basado en JSON.
        </p>
      </div>
    </div>
  );
}
