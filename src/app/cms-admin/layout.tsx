import Link from "next/link";

export const metadata = {
  title: "Grand Gardenia CMS",
};

export default function CMSAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-secondary">
      {children}
    </div>
  );
}
