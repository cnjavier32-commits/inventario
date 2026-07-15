import Link from "next/link";

const stats = [
  { label: "Total de artículos", value: "1,284" },
  { label: "Categorías", value: "24" },
  { label: "Bajo stock", value: "12" },
  { label: "Sin stock", value: "3" },
];

const items = [
  { sku: "MTL-001", name: "Tornillo hexagonal M8", category: "Ferretería", stock: 320, status: "OK" },
  { sku: "MTL-002", name: "Cable eléctrico 2.5mm", category: "Eléctrico", stock: 8, status: "Bajo" },
  { sku: "MTL-003", name: "Pintura blanca 4L", category: "Pinturas", stock: 0, status: "Agotado" },
  { sku: "MTL-004", name: "Tabla de pino 2m", category: "Madera", stock: 145, status: "OK" },
  { sku: "MTL-005", name: "Guantes de seguridad", category: "Seguridad", stock: 6, status: "Bajo" },
];

function statusClasses(status: string) {
  switch (status) {
    case "Bajo":
      return "bg-accent text-accent-foreground";
    case "Agotado":
      return "bg-destructive/10 text-destructive";
    default:
      return "bg-secondary text-secondary-foreground";
  }
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
              I
            </div>
            <span className="text-lg font-semibold">Inventario</span>
          </div>
          <Link
            href="/auth/login"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Iniciar sesión
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-balance">Panel de inventario</h1>
          <p className="mt-1 text-muted-foreground">Resumen general de tus materiales y existencias.</p>
        </div>

        <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-semibold">{s.value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-lg border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-semibold">Artículos recientes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="px-5 py-3 font-medium">SKU</th>
                  <th className="px-5 py-3 font-medium">Nombre</th>
                  <th className="px-5 py-3 font-medium">Categoría</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.sku} className="border-b border-border last:border-0">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{item.sku}</td>
                    <td className="px-5 py-3 font-medium">{item.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{item.category}</td>
                    <td className="px-5 py-3">{item.stock}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClasses(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
