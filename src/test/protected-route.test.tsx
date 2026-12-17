import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const { mockUseAuth } = vi.hoisted(() => ({ mockUseAuth: vi.fn() }));

vi.mock("@/contexts/AuthContext", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/contexts/AuthContext")>();
  return { ...actual, useAuth: mockUseAuth };
});

function renderProtectedRoute(requireAdmin = false, loading = true) {
  mockUseAuth.mockReturnValue({
    user: null,
    session: null,
    isAdmin: false,
    loading,
    signOut: vi.fn(),
  });

  render(
    <MemoryRouter initialEntries={["/protected"]}>
      <Routes>
        <Route
          path="/protected"
          element={
            <ProtectedRoute requireAdmin={requireAdmin}>
              <div>보호된 콘텐츠</div>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<div>대시보드 홈</div>} />
        <Route path="/auth" element={<div>로그인 화면</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("임시 로그인 우회 모드", () => {
  it("로그인하지 않아도 일반 보호 페이지를 바로 보여준다", () => {
    renderProtectedRoute();
    expect(screen.getByText("보호된 콘텐츠")).toBeInTheDocument();
  });

  it("관리자 전용 페이지는 비로그인 사용자에게 열지 않는다", () => {
    renderProtectedRoute(true, false);
    expect(screen.getByText("대시보드 홈")).toBeInTheDocument();
    expect(screen.queryByText("보호된 콘텐츠")).not.toBeInTheDocument();
  });
});
