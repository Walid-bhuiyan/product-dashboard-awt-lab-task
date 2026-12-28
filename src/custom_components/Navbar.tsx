"use client"

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/custom_components/Button";
import ThemeToggle from "@/custom_components/ThemeToggle";

const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Rendering", path: "/rendering" },
    { name: "About", path: "/about" },
    { name: "Help", path: "/help" }
]

export default function Navbar() {

    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    const isActive = (path: string) => {
        return (path == "/") ? (pathname == "/") : pathname.startsWith(path)
    }

    return (
        <nav className="border-b border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-lg font-bold">Product Inventory</span>

                <div className="flex gap-2 md:order-last">
                    <ThemeToggle></ThemeToggle>

                    <div className="md:hidden">
                        <Button variant="secondary" onClick={() => setMenuOpen(!menuOpen)}>{(menuOpen) ? "Close" : "Menu"}</Button>
                    </div>
                </div>

                <div className={((menuOpen) ? "flex" : "hidden") + " w-full flex-col gap-1 md:flex md:w-auto md:flex-row md:gap-4"}>
                    {
                        links.map((l) => (
                            <Link key={l.path} href={l.path} prefetch={false} onClick={() => setMenuOpen(false)} className={"py-2 hover:text-brand-dark hover:underline dark:hover:text-blue-300 " + ((isActive(l.path)) ? "font-bold text-brand underline dark:text-blue-400" : "")}>{l.name}</Link>
                        ))
                    }
                </div>
            </div>
        </nav>
    )
}
