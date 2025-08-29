import Image from 'next/image';
import Link from 'next/link';
import { AuthStatusBasedButtons } from "./supabase-ui/auth-status";

export function Navbar() {
return (
<header className="w-full border-b py-0 px-6 flex items-center justify-between">

<Link href="/">
<div className="flex items-center gap-3">
<Image
  alt="logo"
  width={80}
  height={80}
  src="/logo.svg"
  style={{ transform: "rotate(-5deg)" }}
/>

<div className="text-2xl font-semibold">Kibbu</div>
</div>
</Link>


<nav className="flex items-center gap-3">
<div className="ml-4 flex gap-3">
  <AuthStatusBasedButtons /> 
</div>
</nav>
</header>
);
}