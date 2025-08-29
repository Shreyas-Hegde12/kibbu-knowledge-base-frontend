import { AuthButton } from "../../components/supabase-ui/auth-status";
import { ThemeSwitcher } from "../../components/supabase-ui/theme-switcher";
import Link from "next/link";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center">
            <AuthButton />
          {children}
          <ThemeSwitcher />
    </main>
  );
}
