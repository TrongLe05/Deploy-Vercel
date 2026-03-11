export default function Home() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "Next.js Demo";

  const features = [
    {
      title: "SSR",
      subtitle: "Server-Side Rendering",
      description: "Dữ liệu được fetch mỗi request. Phù hợp dữ liệu real-time.",
      href: "/ssr",
      badge: "badge-blue",
    },
    {
      title: "SSG",
      subtitle: "Static Site Generation",
      description: "Trang được build thành HTML tĩnh. Cực nhanh!",
      href: "/ssg",
      badge: "badge-purple",
    },
    {
      title: "Zustand",
      subtitle: "State Management",
      description: "Counter + Todo List với Zustand. Nhẹ, đơn giản, mạnh mẽ.",
      href: "/zustand",
      badge: "badge-green",
    },
    {
      title: "API Routes",
      subtitle: "Backend Endpoints",
      description: "REST API: /api/hello, /api/todos, /api/env-check",
      href: "/api/hello",
      badge: "badge-orange",
    },
  ];

  return (
    <div className="container">
      <div className="hero">
        <h1>{appName}</h1>
        <p>Dự án làm quen với Next.js App Router</p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <a key={feature.href} href={feature.href} className="feature-card">
            <span className={`badge ${feature.badge}`}>{feature.title}</span>
            <h2>{feature.subtitle}</h2>
            <p>{feature.description}</p>
          </a>
        ))}
      </div>

      <div className="card" style={{ marginTop: "2.5rem" }}>
        <h2>Checklist dự án</h2>
        <ul className="checklist">
          <li>✅ SSR (Server-Side Rendering) — <code>/ssr</code></li>
          <li>✅ SSG (Static Site Generation) — <code>/ssg</code> và <code>/ssg/[id]</code></li>
          <li>✅ API Routes — <code>/api/hello</code>, <code>/api/todos</code>, <code>/api/env-check</code></li>
          <li>✅ Zustand State Management — <code>/zustand</code></li>
          <li>✅ Environment Variables — <code>.env.local</code></li>
          <li>✅ Basic Tests — Jest + Testing Library</li>
          <li>✅ Vercel Deploy Ready</li>
        </ul>
      </div>
    </div>
  );
}

