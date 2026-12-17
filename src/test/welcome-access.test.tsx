import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Welcome from "@/pages/Welcome";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({ user: null, loading: false }),
}));
vi.mock("@/components/Aurora", () => ({ Aurora: () => null }));

describe("첫 화면에서 로그인 없이 시작", () => {
  it("시작하기를 누르면 인증 화면 없이 대시보드로 이동한다", () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/dashboard" element={<div>대시보드 도착</div>} />
          <Route path="/auth" element={<div>인증 화면</div>} />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole("link", { name: "시작하기" }));
    expect(screen.getByText("대시보드 도착")).toBeInTheDocument();
    expect(screen.queryByText("인증 화면")).not.toBeInTheDocument();
  });
});