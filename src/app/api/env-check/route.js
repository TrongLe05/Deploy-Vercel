// API route: GET /api/env-check
// Minh họa cách sử dụng environment variables phía server

export async function GET() {
    return Response.json({
        // Biến public - có thể truy cập ở cả client và server
        publicAppName: process.env.NEXT_PUBLIC_APP_NAME,
        publicApiUrl: process.env.NEXT_PUBLIC_API_URL,

        // Biến secret - chỉ truy cập được ở server
        hasSecretKey: !!process.env.API_SECRET_KEY,
        hasDatabaseUrl: !!process.env.DATABASE_URL,

        // Không bao giờ return giá trị thực của secret ra client!
        note: "Secret values are hidden, only showing boolean flags",
    });
}
