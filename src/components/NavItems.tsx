"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Companions", href: "/companions" },
  { label: "My Profile", href: "/my-profile" },
];
const NavItems = () => {
  const pathname = usePathname();
  return (
    <div>
      <nav className="flex items-center gap-8">
        {navItems.map(({ label, href }) => (
          <Link
            href={href}
            key={label}
            className={cn(pathname === href && "text-primary font-semibold")}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default NavItems;
