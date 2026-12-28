"use client"

import Button from "@/custom_components/Button";

export default function ThemeToggle() {

    const changeTheme = () => {
        const isDark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", (isDark) ? "dark" : "light")
    }

    return (
        <Button variant="secondary" onClick={changeTheme}>
            <span className="dark:hidden">Dark</span>
            <span className="hidden dark:inline">Light</span>
        </Button>
    )
}