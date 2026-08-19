"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Volume2,
  Mic,
  ImageIcon,
  ScanEye,
  Languages,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MessageSquareWarning,
  ShieldCheck,
} from "lucide-react";
import { useState, useEffect, memo } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useMobile } from "@/hooks/useUsageTracker";
import { APP_NAME, FREE_MODE } from "@/lib/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/text-to-speech", label: "Text to Speech", icon: Volume2 },
  { href: "/speech-to-text", label: "Speech to Text", icon: Mic },
  { href: "/image-generator", label: "Image Generator", icon: ImageIcon },
  { href: "/image-to-prompt", label: "Image to Prompt", icon: ScanEye },
  { href: "/translator", label: "Translator", icon: Languages },
  { href: "/feedback", label: "Feedback", icon: MessageSquareWarning },
  { href: "/profile", label: "Profile", icon: User },
] as const;

const adminItems = [
  { href: "/admin", label: "Admin", icon: ShieldCheck },
] as const;

const NavContent = memo(function NavContent({
  pathname,
  user,
  logout,
  collapsed,
  mobile,
  onNavigate,
}: {
  pathname: string;
  user: { full_name: string; email: string; avatar_url?: string; role?: string } | null;
  logout: () => void;
  collapsed: boolean;
  mobile: boolean;
  onNavigate?: () => void;
}) {
  const initials = user?.full_name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center gap-2 p-4", collapsed && !mobile && "justify-center")}>
        <div className="rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 p-2 shadow-md shadow-cyan-500/20">
          <Sparkles className="h-5 w-5 text-[#070b14]" />
        </div>
        {(!collapsed || mobile) && (
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-sidebar-foreground">{APP_NAME}</span>
              {FREE_MODE && (
                <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  Free
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              onClick={onNavigate}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                active
                  ? "bg-primary/20 text-primary shadow-sm"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                collapsed && !mobile && "justify-center px-2"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {(!collapsed || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
        {user?.role === "admin" && (
          <>
            {(!collapsed || mobile) && (
              <div className="my-2 border-t border-sidebar-border" />
            )}
            {adminItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={onNavigate}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                    active
                      ? "bg-indigo-500/20 text-indigo-400 shadow-sm"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    collapsed && !mobile && "justify-center px-2"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {(!collapsed || mobile) && <span>{item.label}</span>}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      <div className="mt-auto shrink-0 border-t border-sidebar-border p-3">
        <div className={cn("flex items-center gap-2.5", collapsed && !mobile && "justify-center")}>
          <Avatar className="h-8 w-8 shrink-0 ring-2 ring-sidebar-border">
            {user?.avatar_url && <AvatarImage src={user.avatar_url} alt={user.full_name} />}
            <AvatarFallback className="bg-primary/20 text-xs text-primary">{initials}</AvatarFallback>
          </Avatar>
          {(!collapsed || mobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-tight text-sidebar-foreground">{user?.full_name}</p>
              <p className="truncate text-xs leading-tight text-sidebar-foreground/50">{user?.email}</p>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={logout}
          className={cn(
            "mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-150",
            "text-sidebar-foreground/60 hover:bg-red-500/10 hover:text-red-400",
            "active:scale-[0.98]",
            collapsed && !mobile && "px-2"
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
});

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const isMobile = useMobile();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prefetch all routes on mount so navigation feels instant
  useEffect(() => {
    navItems.forEach((item) => router.prefetch(item.href));
  }, [router]);

  if (isMobile) {
    return (
      <>
        <Button
          variant="outline"
          size="icon"
          className="fixed left-4 top-4 z-40 cursor-pointer border-border/60 bg-card/90 shadow-md backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
                className="fixed left-0 top-0 z-50 flex h-full w-[260px] flex-col bg-sidebar shadow-2xl md:hidden"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 cursor-pointer text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
                <NavContent
                  mobile
                  pathname={pathname}
                  user={user}
                  logout={logout}
                  collapsed={collapsed}
                  onNavigate={() => setMobileOpen(false)}
                />
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <aside
      className={cn(
        "relative sticky top-0 hidden h-screen shrink-0 flex-col self-start border-r border-sidebar-border bg-sidebar transition-all duration-300 md:flex",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      <Button
        variant="outline"
        size="icon"
        className="absolute -right-3 top-5 z-10 h-6 w-6 cursor-pointer rounded-full border-border bg-card shadow-md transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </Button>
      <NavContent
        pathname={pathname}
        user={user}
        logout={logout}
        collapsed={collapsed}
        mobile={false}
      />
    </aside>
  );
}
