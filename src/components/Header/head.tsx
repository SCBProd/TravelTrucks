"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon } from "@/components/Icon/Icon";

import css from "./head.module.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" className={css.logo}>
          <Icon
            name="TravelTrucks"
            className={css.logoIcon}
            width={136}
            height={15}
          />
        </Link>

        <nav className={css.nav}>
          <Link
            href="/"
            className={pathname === "/" ? css.navA : css.navD}
          >
            Home
          </Link>

          <Link
            href="/catalog"
            className={
              pathname.startsWith("/catalog")
                ? css.navA
                : css.navD
            }
          >
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}