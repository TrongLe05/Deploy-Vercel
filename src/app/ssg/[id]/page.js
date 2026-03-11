// SSG với Dynamic Params - generateStaticParams
// Tạo các trang tĩnh cho mỗi post tại build time

const posts = [
    {
        id: "1",
        title: "Giới thiệu Next.js",
        content:
            "Next.js là framework React phổ biến nhất cho production. Nó hỗ trợ Server-Side Rendering (SSR), Static Site Generation (SSG), API routes, middleware và nhiều tính năng mạnh mẽ khác. Với App Router mới, Next.js sử dụng React Server Components làm mặc định.",
        date: "2025-01-15",
        author: "Admin",
    },
    {
        id: "2",
        title: "SSR vs SSG trong Next.js",
        content:
            "SSR (Server-Side Rendering) render trang trên server mỗi lần có request - phù hợp với dữ liệu real-time. SSG (Static Site Generation) build trang thành HTML tĩnh 1 lần - nhanh hơn rất nhiều, phù hợp với nội dung ít thay đổi. Next.js App Router mặc định sử dụng SSG.",
        date: "2025-01-20",
        author: "Admin",
    },
    {
        id: "3",
        title: "Zustand - State Management đơn giản",
        content:
            "Zustand là thư viện state management cho React, nhẹ (~1KB), đơn giản và hiệu quả. Không cần Provider wrapper như Redux hay Context API. Zustand sử dụng hooks API, dễ học và dễ integrate vào project.",
        date: "2025-02-01",
        author: "Admin",
    },
];

// Hàm này chạy tại build time, generate tất cả các path tĩnh
export async function generateStaticParams() {
    return posts.map((post) => ({
        id: post.id,
    }));
}

export default async function PostPage({ params }) {
    const { id } = await params;
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return (
            <div className="container" style={{ textAlign: "center" }}>
                <h1>404 - Post không tồn tại</h1>
                <a href="/ssg" className="back-link">← Quay lại danh sách</a>
            </div>
        );
    }

    return (
        <div className="container">
            <article>
                <div className="page-header">
                    <h1>{post.title}</h1>
                    <p>{post.date} · {post.author}</p>
                </div>
                <div className="article-detail">
                    {post.content}
                </div>
            </article>

            <div className="card card-yellow" style={{ marginTop: "1.5rem" }}>
                <h3>generateStaticParams</h3>
                <p className="tips">
                    Trang này được pre-render tại build time cho mỗi <code>id</code>. Truy
                    cập <code>/ssg/1</code>, <code>/ssg/2</code>, <code>/ssg/3</code> để xem
                    các bài viết khác nhau.
                </p>
            </div>

            <a href="/ssg" className="back-link">← Quay lại danh sách</a>
        </div>
    );
}
