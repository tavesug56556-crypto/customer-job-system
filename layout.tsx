import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = { title: "ระบบจัดการงานลูกค้า", description: "บันทึกลูกค้าและสร้างรายละเอียดงาน" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}