import { Home, LogOut, Menu, User, Users, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Logo } from "./Logo";

export type NavItem = { to: string; label: string; icon: ReactNode; count?: number };

export const DEFAULT_NAV: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: <Home /> },
  { to: "/groups/browse", label: "My groups", icon: <Users /> },
  { to: "/profile", label: "Profile", icon: <User /> },
];


const navCls = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-[11px] text-[15px] font-semibold no-underline [&_svg]:size-5 [&_svg]:flex-none ${
    isActive ? "bg-indigo-soft text-indigo-text" : "text-ink-2 hover:bg-sunk"
  }`;

function TrustCard() {
  return (
    <div className="adire mb-2.5 flex flex-col gap-1.5 rounded-2xl p-4">
      <b className="text-sm">We never hold your money</b>
      <span className="xs sub">Members pay each other directly. ContriPay keeps the record.</span>
    </div>
  );
}

/** Signed-in layout: sidebar from 768px up, top bar with a menu below that. */
export function AppShell({ children, nav = DEFAULT_NAV, onSignOut }: { children: ReactNode; nav?: NavItem[]; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const items = nav.map((item) => (
    <NavLink key={item.to} to={item.to} className={navCls} onClick={() => setOpen(false)}>
      {item.icon}
      {item.label}
      {item.count ? (
        <span className="ml-auto rounded-full bg-gold px-[7px] py-px text-[11px] font-bold text-on-gold">{item.count}</span>
      ) : null}
    </NavLink>
  ));
  const signOut = (
    <button type="button" onClick={onSignOut} className={navCls({ isActive: false }) + " w-full text-left"}>
      <LogOut />
      Sign out
    </button>
  );

  return (
    <div className="flex min-h-svh flex-col bg-paper md:flex-row">
      <aside className="sticky top-0 hidden h-svh w-64 flex-none flex-col gap-1 border-r border-line-soft bg-card px-[18px] py-[26px] md:flex">
        <div className="px-2 pb-7">
          <Logo />
        </div>
        <nav aria-label="Main" className="flex flex-col gap-1">
          {items}
        </nav>
        <div className="flex-1" />
        <TrustCard />
        {signOut}
      </aside>

      <header className="sticky top-0 z-30 border-b border-line-soft bg-card md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo size={28} />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-[42px] place-items-center rounded-[14px] bg-card shadow-card [&_svg]:size-5"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open ? (
          <nav aria-label="Main" className="flex flex-col gap-1 border-t border-line-soft px-4 pb-4 pt-2">
            {items}
            <TrustCard />
            {signOut}
          </nav>
        ) : null}
      </header>

      <main className="flex min-w-0 flex-1 flex-col gap-[26px] px-4 py-6 md:px-10 md:pb-12 md:pt-8">{children}</main>
    </div>
  );
}
