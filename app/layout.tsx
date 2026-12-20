import type { Metadata } from "next";
import "./globals.css";
import { ExpiryCheck } from "../components/privacy/PrivacyPanel";

export const metadata: Metadata = {
  title: "메뚜기가 만든 개인정보 보호 자가 점검 도구",
  description: "개인정보 안전성 확보조치 점검과 공공부문 긴급점검을 지원합니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><ExpiryCheck/>{children}</body></html>;
}
