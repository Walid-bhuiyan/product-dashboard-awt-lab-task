import Link from "next/link";

const linkStyle = "text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300"

export default function Rendering() {
    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Rendering</h1>

            <p>
                <Link href="/rendering/csr" prefetch={false} className={linkStyle}>CSR</Link>: the browser loads the products
            </p>

            <p>
                <Link href="/rendering/ssr" prefetch={false} className={linkStyle}>SSR</Link>: the server loads the products on every request
            </p>

            <p>
                <Link href="/rendering/ssg" prefetch={false} className={linkStyle}>SSG</Link>: the products are loaded once during the build
            </p>
        </>
    )
}
