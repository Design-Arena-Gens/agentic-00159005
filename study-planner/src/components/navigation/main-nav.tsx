"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookMarked, Clock, Home, Info, Users, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const routes = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/parents", label: "Parents", icon: Users },
  { href: "/app-tour", label: "App Tour", icon: Sparkles },
  { href: "/about", label: "About", icon: Info },
  { href: "/therapist", label: "Therapist", icon: BookMarked },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <Clock className="h-6 w-6 text-primary" />
          StudyCompass
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {routes.map((route) => {
            const Icon = route.icon;
            const isActive =
              route.href === "/"
                ? pathname === route.href
                : pathname.startsWith(route.href);
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {route.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
      <div className="md:hidden border-t">
        <nav className="container flex snap-x gap-2 overflow-x-auto py-3">
          {routes.map((route) => {
            const Icon = route.icon;
            const isActive =
              route.href === "/"
                ? pathname === route.href
                : pathname.startsWith(route.href);
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "flex min-w-max items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/40 text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {route.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
