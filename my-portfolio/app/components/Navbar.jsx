"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path_name = usePathname();

  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Home Page */}
        <Link 
          href="/" 
          className="font-bold text-2xl tracking-tight text-foreground hover:text-accent-cyan transition"
        >
          Portfolio<span className="text-accent-cyan">.</span>
        </Link>

        {/* Page Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xl ">
          {navLinks.map((link) => {
            const isActive = path_name === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive
                    ? "text-accent-cyan font-medium"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          
          {/* Contact Button*/}
          <Link
            href="/contact"
            className="px-5 py-2.5 text-base rounded-lg bg-accent-violet hover:opacity-90 text-white font-medium transition"
          >
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}