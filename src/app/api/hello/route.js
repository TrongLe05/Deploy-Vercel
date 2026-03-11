// API route: GET /api/hello
// Minh họa cách tạo API route trong Next.js App Router

export async function GET() {
    return Response.json({
        message: "Hello from Next.js API!",
        timestamp: new Date().toISOString(),
        appName: process.env.NEXT_PUBLIC_APP_NAME || "My App",
    });
}
