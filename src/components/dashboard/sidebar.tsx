"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  LayoutDashboard,
  FileText,
  ShieldAlert,
  LogOut,
  User,
  PanelLeft,
  Settings,
  History,
  Shield,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/threat-management", icon: Shield, label: "Threat Management" },
  { href: "/dashboard/log-analysis", icon: FileText, label: "Log Analysis" },
  { href: "/dashboard/vulnerability-scanner", icon: ShieldAlert, label: "Vulnerability Scanner" },
  { href: "/dashboard/forensics", icon: History, label: "Forensics" },
  { href: "/dashboard/system-info", icon: Info, label: "System Info" },
];

function NavContent({ isMobile = false }: { isMobile?: boolean }) {
    const pathname = usePathname();
    const linkClass = isMobile
    ? "flex items-center gap-4 rounded-xl px-3 py-2"
    : "flex items-center gap-3 rounded-lg px-3 py-2 transition-all";
  
    const activeClass = isMobile ? "bg-muted text-primary" : "bg-sidebar-accent text-sidebar-primary";
    const inactiveClass = isMobile ? "text-muted-foreground hover:text-foreground" : "text-sidebar-foreground hover:text-sidebar-primary";

    return (
        <nav className={`grid gap-2 text-lg font-medium ${isMobile ? 'p-4' : 'items-start px-2 text-sm lg:px-4'}`}>
        {navItems.map((item) => (
            <Link
            key={item.label}
            href={item.href}
            className={`${linkClass} ${pathname === item.href ? activeClass : inactiveClass}`}
            >
            <item.icon className={isMobile ? "h-5 w-5" : "h-4 w-4"} />
            {item.label}
            </Link>
        ))}
        </nav>
    );
}

export function DashboardSidebar() {
  return (
    <>
      <aside className="hidden border-r bg-sidebar md:flex md:flex-col w-64">
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg uppercase tracking-wider">Threat Intel</span>
          </Link>
        </div>
        <div className="flex flex-1 flex-col justify-between">
            <NavContent />
            <div className="mt-auto p-4">
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 w-full justify-start h-14 hover:bg-sidebar-accent">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src="https://picsum.photos/seed/cyber-admin/40/40" alt="User" />
                        <AvatarFallback>AU</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">Admin User</span>
                        <span className="text-xs text-muted-foreground">admin@mirage.com</span>
                    </div>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Log out</span>
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
      </aside>
      <header className="flex h-14 items-center gap-4 border-b bg-card px-4 md:hidden sticky top-0 z-30">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="sm:max-w-xs bg-card p-0">
             <div className="flex h-16 items-center border-b px-6">
                <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="font-headline text-lg uppercase tracking-wider">Threat Intel</span>
                </Link>
              </div>
            <NavContent isMobile={true} />
          </SheetContent>
        </Sheet>
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold md:hidden">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg uppercase tracking-wider">Threat Intel</span>
        </Link>
      </header>
    </>
  );
}
