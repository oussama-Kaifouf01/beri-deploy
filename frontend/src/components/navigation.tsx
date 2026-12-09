"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import PillNav from "@/components/PillNav";

type NavLink = { label: string; url: string };

export function Navigation({ links, mobile = false }: { links: NavLink[]; mobile?: boolean }) {
  const pathname = usePathname() ?? "/";
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = links.map(({ label, url }) => (
    <Link key={url} href={url} onClick={() => dialog.current?.close()}
      aria-current={pathname === url ? "page" : url !== "/" && pathname.startsWith(`${url}/`) ? "location" : undefined}>{label}</Link>
  ));
  if (!mobile) {
    const active = links.find(({ url }) => pathname === url || (url !== "/" && pathname.startsWith(`${url}/`)));
    return <PillNav
      className="desktop-nav"
      items={links.map(({ label, url }) => ({ label, href: url }))}
      activeHref={active?.url ?? ""}
      linkComponent={Link}
      theme="light"
      size="md"
      surface="solid"
      itemStyle="pill"
      hoverEffect="fill"
      indicator="dot"
      highlightColor="#ffdd27"
      highlightTextColor="#171717"
      barColor="#f5f0e7"
      textColor="#171717"
      ariaLabel="Navigation principale"
    />;
  }
  return (
    <div className="mobile-menu">
      <button className="menu-trigger" type="button" ref={trigger} aria-haspopup="dialog" aria-controls="mobile-navigation" aria-label="Ouvrir le menu" onClick={() => dialog.current?.showModal()}>☰</button>
      <dialog id="mobile-navigation" aria-label="Menu principal" ref={dialog} onClose={() => trigger.current?.focus()}>
        <button className="menu-trigger menu-close" type="button" aria-label="Fermer le menu" onClick={() => dialog.current?.close()}>×</button>
        <nav aria-label="Navigation mobile">
          {items}
          <Link className="button button-yellow" href="/rendez-vous" onClick={() => dialog.current?.close()}>Réserver un appel</Link>
          <a className="button button-outline" href="tel:+33660206089">06 60 20 60 89</a>
        </nav>
      </dialog>
    </div>
  );
}
