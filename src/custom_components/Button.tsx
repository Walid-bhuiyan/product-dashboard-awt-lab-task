import { ReactNode } from "react";

interface buttonProps {
    children: ReactNode,
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    disabled?: boolean,
    onClick?: () => void
}

const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700"
}

export default function Button({ children, variant = "primary", type = "button", disabled = false, onClick }: buttonProps) {
    return (
        <button type={type} disabled={disabled} onClick={onClick} className={"px-4 py-2 font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-50 disabled:cursor-not-allowed " + styles[variant]}>
            {children}
        </button>
    )
}