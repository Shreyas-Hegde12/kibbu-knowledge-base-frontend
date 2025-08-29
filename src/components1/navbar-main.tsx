import Image from 'next/image';
import Link from 'next/link';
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
<button className="bg-accent-foreground text-accent btn btn-ghost px-4 py-2 border rounded-xl cursor-pointer">Start for free</button>
<button className="btn btn-primary px-4 py-2 border rounded-xl bg-accent cursor-pointer">Sign in</button>
</div>
</nav>
</header>
);
}