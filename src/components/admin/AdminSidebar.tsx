"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", href: "/admin", icon: "◫" },
      { label: "Salt Makers", href: "/admin/salt-makers", icon: "♙" },
      { label: "Stories", href: "/admin/stories", icon: "▤" },
      { label: "Knowledge Archive", href: "/admin/knowledge", icon: "▣" },
      { label: "Salt Atlas", href: "/admin/atlas", icon: "◎" },
      { label: "Media Library", href: "/admin/media", icon: "▧" },
    ],
  },
  {
    title: "EDITORIAL",
    items: [
      {
        label: "Submissions",
        href: "/admin/submissions",
        icon: "▱",
      },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      {
        label: "User Management",
        href: "/admin/users",
        icon: "♧",
      },
      {
        label: "Settings",
        href: "/admin/settings",
        icon: "⚙",
      },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#062B49] text-white">
      {/* Brand */}
      <div className="border-b border-white/10 px-6 py-7">
        <Link href="/admin" className="block">
          <p className="text-2xl font-bold tracking-[0.18em]">
            UYAH-UKU
          </p>

          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#8BD3E6]">
            Digital Heritage Platform
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 px-4 py-7">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#8BD3E6]/70">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      active
                        ? "bg-[#087EAE] font-medium text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="w-5 text-center text-base">
                      {item.icon}
                    </span>

                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-6 py-5">
        <p className="text-xs text-white/50">
          UYAH-UKU Platform
        </p>

        <p className="mt-1 text-xs text-[#8BD3E6]">
          Code, Community & The Sea
        </p>
      </div>
    </aside>
  );
}