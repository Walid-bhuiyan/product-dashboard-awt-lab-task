import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <p> Your requested product or page is not found</p>
            <Link href="/products" prefetch={false} className="inline-block mt-4 text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Back to products</Link>
        </>
    )
}
