import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Pranavananda International School",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
