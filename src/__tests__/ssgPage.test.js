// Test SSG page renders correctly
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import SSGPage from "@/app/ssg/page";

describe("SSG Page", () => {
    it("should render the page title", () => {
        render(<SSGPage />);
        expect(
            screen.getByText(/Static Site Generation/i)
        ).toBeInTheDocument();
    });

    it("should render blog posts", () => {
        render(<SSGPage />);
        expect(screen.getByText("Giới thiệu Next.js")).toBeInTheDocument();
        expect(screen.getByText("SSR vs SSG")).toBeInTheDocument();
        expect(screen.getByText("Zustand State Management")).toBeInTheDocument();
    });

    it("should have a back link", () => {
        render(<SSGPage />);
        const backLink = screen.getByText("← Về trang chủ");
        expect(backLink).toBeInTheDocument();
        expect(backLink.getAttribute("href")).toBe("/");
    });
});
