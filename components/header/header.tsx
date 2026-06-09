"use client";

import "./header.css";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Search,
  User,
} from "lucide-react";

export default function Header() {

  const pathname = usePathname();

  return (
    <>
      <header className="navbar">

        {/* LOGO */}
        <div className="logo">
          <Link href="/" className="logo-link">
            <Image
              src="/logoCinemax.png"
              alt="Logo CINEMAX"
              width={38}
              height={38}
            />
            <span>CINEMAX</span>
          </Link>
        </div>

        {/* MENU */}
        <nav>
          <ul className="menu">

            <li className={pathname === "/" ? "active" : ""}>
              <Link href="/">Home</Link>
            </li>

            <li className={pathname === "/filmes" ? "active" : ""}>
              <Link href="/filmes">Filmes</Link>
            </li>

            <li className={pathname === "/top10" ? "active" : ""}>
              <Link href="/top10">Top 10</Link>
            </li>

            <li className={pathname === "/favoritos" ? "active" : ""}>
              <Link href="/favoritos">Favoritos</Link>
            </li>

            <li className={pathname === "/sobre" ? "active" : ""}>
              <Link href="/sobre">Sobre</Link>
            </li>

            <li className={pathname === "/admin" ? "active" : ""}>
              <Link href="/admin">Admin</Link>
            </li>

          </ul>
        </nav>

        {/* ICONES */}
        <div className="icons">
          <Link href="/pesquisar">
            <Search size={28} />
          </Link>
          <Link href="/login">
            <User size={28} />
          </Link>
        </div>

      </header>

      <hr className="line" />
    </>
  );
}