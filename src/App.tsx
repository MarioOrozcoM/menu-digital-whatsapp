function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-cyan-950/30 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300 ring-1 ring-emerald-400/20">
          <span className="size-2 rounded-full bg-emerald-400" />
          Instalación correcta
        </span>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          Tailwind CSS está funcionando
        </h1>
        <p className="mt-4 leading-7 text-slate-300">
          Esta pantalla usa utilidades de Tailwind para el diseño, los colores,
          el espaciado y la adaptación a pantallas pequeñas.
        </p>

        <div className="mt-8 rounded-xl bg-slate-950 px-4 py-3 font-mono text-sm text-cyan-300 ring-1 ring-white/10">
          flex · rounded-3xl · bg-slate-900 · text-cyan-300
        </div>
      </section>
    </main>
  )
}

export default App
