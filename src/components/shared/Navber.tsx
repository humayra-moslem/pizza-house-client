"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChefHat,
  Crown,
  LayoutDashboard,
  LogOut,
  Menu,
  Pizza,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  X,
  ReceiptText,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

type UserRole = "customer" | "vendor" | "admin";

const roleLinks: Record<
  UserRole,
  { label: string; href: string; icon: typeof LayoutDashboard }[]
> = {
  customer: [
    { label: "My Orders", href: "/customer/orders", icon: ShoppingBag },
  ],
  vendor: [
    { label: "Restaurant Profile", href: "/vendor/restaurant", icon: ChefHat },
    { label: "Manage Menu", href: "/vendor/menu", icon: UtensilsCrossed },
    { label: "Manage Orders", href: "/vendor/orders", icon: ShoppingBag },
    { label: "Subscription", href: "/vendor/subscription", icon: Crown },
  ],
  admin: [
    { label: "Manage Users", href: "/admin/users", icon: Users },
    { label: "Review Menu", href: "/admin/menu", icon: UtensilsCrossed },
    { label: "Transactions", href: "/admin/transactions", icon: ReceiptText },
  ],
};

const dashboardPaths: Record<UserRole, string> = {
  customer: "/customer/dashboard",
  vendor: "/vendor/dashboard",
  admin: "/admin/dashboard",
};

const publicLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Menu", href: "/menu" },
  { label: "Restaurants", href: "/restaurants" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const role =
    ((user as { role?: UserRole } | undefined)?.role ?? "customer") as UserRole;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  const dashboardPath = dashboardPaths[role];
  const userRoleLinks = roleLinks[role];

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authClient.signOut();

      setProfileOpen(false);
      setMobileOpen(false);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const linkClass = (href: string) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      pathname === href
        ? "bg-[#FFF0E9] text-[#C9362B]"
        : "text-[#55443D] hover:bg-[#FFF0E9] hover:text-[#C9362B]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#F0E5DB] bg-[#FFF9F0]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C9362B] text-white shadow-lg shadow-red-900/15">
            <Pizza size={25} strokeWidth={2.2} />
          </span>

          <span className="text-xl font-black tracking-tight text-[#29221F]">
            pizza<span className="text-[#C9362B]">house</span>
            <span className="ml-1 text-[#F47B20]">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {publicLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}

          {user && (
            <Link
              href={dashboardPath}
              className={linkClass(dashboardPath)}
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop authentication */}
        <div className="hidden items-center gap-3 lg:flex">
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-full bg-[#F1E7DD]" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                className="flex items-center gap-2 rounded-full border border-[#EADCCF] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#C9362B]/40"
              >
                <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#FCE3D6] text-sm font-bold text-[#C9362B]">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </span>

                <span className="max-w-28 truncate text-sm font-bold text-[#352B27]">
                  {user.name || "My Account"}
                </span>

                <ChevronDown size={15} className="text-[#8B7770]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 w-64 rounded-2xl border border-[#F0E5DB] bg-white p-2 shadow-xl shadow-[#39251C]/10">
                  <div className="border-b border-[#F2EAE2] px-3 py-3">
                    <p className="truncate text-sm font-bold text-[#302621]">
                      {user.name || "My Account"}
                    </p>
                    <p className="truncate text-xs text-[#8C7B72]">
                      {user.email}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-[#FFF0E9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C9362B]">
                      {role}
                    </span>
                  </div>

                  <div className="py-1">
                    <Link
                      href={dashboardPath}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#51423B] hover:bg-[#FFF5EF]"
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    {userRoleLinks.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#51423B] hover:bg-[#FFF5EF]"
                        >
                          <Icon size={17} />
                          {item.label}
                        </Link>
                      );
                    })}

                    <Link
                      href="/profile"
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#51423B] hover:bg-[#FFF5EF]"
                    >
                      Profile Settings
                    </Link>
                  </div>

                  <div className="border-t border-[#F2EAE2] pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#C9362B] hover:bg-red-50 disabled:opacity-60"
                    >
                      <LogOut size={17} />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="px-4 py-2 text-sm font-bold text-[#55443D] transition hover:text-[#C9362B]"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-[#C9362B] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-[#AC2D24]"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EADCCF] text-[#332722] lg:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-[#F0E5DB] bg-[#FFF9F0] px-5 py-5 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <>
                <div className="my-2 border-t border-[#EADCCF]" />

                <Link
                  href={dashboardPath}
                  className={linkClass(dashboardPath)}
                >
                  Dashboard
                </Link>

                {userRoleLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={linkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                ))}

                <Link href="/profile" className={linkClass("/profile")}>
                  Profile Settings
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-red-200 px-4 py-3 text-sm font-bold text-[#C9362B]"
                >
                  <LogOut size={17} />
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            )}

            {!user && !isPending && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/sign-in"
                  className="rounded-full border border-[#EADCCF] px-4 py-3 text-center text-sm font-bold text-[#55443D]"
                >
                  Sign In
                </Link>

                <Link
                  href="/register"
                  className="rounded-full bg-[#C9362B] px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}