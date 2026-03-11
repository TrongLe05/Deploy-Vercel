// SSG Page - Static Site Generation
// Trang được build thành HTML tĩnh tại thời điểm build
// Phù hợp cho nội dung ít thay đổi (blog, docs, landing page)

// Trong App Router, mặc định đã là static (SSG) nếu không có dynamic data
// export const dynamic = "force-static" để đảm bảo luôn static

export const dynamic = "force-static";

// Dữ liệu được fetch 1 LẦN tại build time
const posts = [
    {
        id: 1,
        title: "Giới thiệu Next.js",
        content:
            "Next.js là framework React phổ biến nhất cho production. Nó cung cấp SSR, SSG, API routes và nhiều tính năng khác.",
        date: "2025-01-15",
        author: "Admin",
    },
    {
        id: 2,
        title: "SSR vs SSG",
        content:
            "SSR render mỗi request, phù hợp dữ liệu real-time. SSG build 1 lần, nhanh hơn nhiều, phù hợp nội dung tĩnh.",
        date: "2025-01-20",
        author: "Admin",
    },
    {
        id: 3,
        title: "Zustand State Management",
        content:
            "Zustand là thư viện state management nhẹ, đơn giản và mạnh mẽ cho React. Không cần Provider wrapper.",
        date: "2025-02-01",
        author: "Admin",
    },
];

export default function SSGPage() {
    return (
        <div className="container">
            <div className="page-header">
                <h1>Static Site Generation (SSG)</h1>
                <p>
                    Trang này được build thành HTML tĩnh. Nội dung{" "}
                    <strong>không thay đổi</strong> giữa các request — cực nhanh!
                </p>
            </div>

            <h2 style={{ marginBottom: "1rem" }}>Blog Posts (Static Data)</h2>
            {posts.map((post) => (
                <a key={post.id} href={`/ssg/${post.id}`} className="article">
                    <h3>{post.title}</h3>
                    <p className="article-meta">
                        {post.date} · {post.author}
                    </p>
                    <p>{post.content}</p>
                </a>
            ))}

            <div className="card card-yellow">
                <h3>Cách hoạt động</h3>
                <ul className="tips">
                    <li>
                        <code>export const dynamic = &quot;force-static&quot;</code> — Đảm bảo render
                        tĩnh
                    </li>
                    <li>Dữ liệu được nhúng vào HTML tại build time</li>
                    <li>Không gọi server mỗi request → response cực nhanh</li>
                    <li>Phù hợp: blog, docs, landing page, marketing site</li>
                    <li>Có thể dùng ISR (revalidate) để cập nhật định kỳ</li>
                </ul>
            </div>

            <a href="/" className="back-link">← Về trang chủ</a>
        </div>
    );
}
