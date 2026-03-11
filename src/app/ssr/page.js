// SSR Page - Server-Side Rendering
// Dữ liệu được fetch MỖI LẦN user request trang này
// Phù hợp cho dữ liệu thay đổi thường xuyên (real-time data)

// Trong App Router, mọi component mặc định là Server Component
// Để force dynamic rendering (SSR), dùng: export const dynamic = "force-dynamic"

export const dynamic = "force-dynamic"; // Tắt cache, fetch mới mỗi request

async function getServerTime() {
    // Giả lập gọi API hoặc database
    return {
        time: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
        timestamp: Date.now(),
        randomNumber: Math.floor(Math.random() * 1000),
    };
}

async function getTodos() {
    // Gọi API internal - trong thực tế có thể gọi database trực tiếp
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"}/todos`,
            { cache: "no-store" }
        );
        const data = await res.json();
        return data.todos;
    } catch {
        return [
            { id: 1, title: "Học Next.js", completed: false },
            { id: 2, title: "Setup Zustand", completed: true },
        ];
    }
}

export default async function SSRPage() {
    const serverData = await getServerTime();
    const todos = await getTodos();

    return (
        <div className="container">
            <div className="page-header">
                <h1>Server-Side Rendering (SSR)</h1>
                <p>
                    Trang này được render trên server <strong>mỗi lần request</strong>. Reload
                    để thấy dữ liệu thay đổi.
                </p>
            </div>

            <div className="card card-blue">
                <h2>Server Data (luôn mới)</h2>
                <ul className="data-list">
                    <li>
                        Thời gian server: <span className="data-value">{serverData.time}</span>
                    </li>
                    <li>
                        Số ngẫu nhiên: <span className="data-value">{serverData.randomNumber}</span>
                    </li>
                    <li>
                        Timestamp: <code>{serverData.timestamp}</code>
                    </li>
                </ul>
            </div>

            <div className="card card-green">
                <h2>Todos từ API</h2>
                <ul className="data-list">
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            {todo.completed ? "✅" : "⬜"} {todo.title}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="card card-yellow">
                <h3>Cách hoạt động</h3>
                <ul className="tips">
                    <li>
                        <code>export const dynamic = &quot;force-dynamic&quot;</code> — Force SSR mỗi
                        request
                    </li>
                    <li>
                        <code>cache: &quot;no-store&quot;</code> — Không cache kết quả fetch
                    </li>
                    <li>Component là async function — chạy trên server</li>
                    <li>Phù hợp: dashboard, dữ liệu real-time, trang cần auth</li>
                </ul>
            </div>

            <a href="/" className="back-link">← Về trang chủ</a>
        </div>
    );
}
