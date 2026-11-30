import type { Metadata } from "next";
import { RobotroHome } from "@/components/home/RobotroHome";

export const metadata: Metadata = {
  icons: { icon: "/images/home/footer-icon-7.svg" },
};

export default function HomePage() {
  return <RobotroHome />;
}
