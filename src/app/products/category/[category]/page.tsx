import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export const instant = false

export default async function CategoryPage({ params }: {
    params: Promise<{
        category: string,
    }>
}) {
    const { category } = await params
    const categoryName = decodeURIComponent(category)

    let products: Product[] = []
    let errorMsg: string[] = []

    try {
        const response = await axios.get("http://localhost:4000/products/category/" + encodeURIComponent(categoryName))
        products = response.data.data
    }
    catch (error) {
        errorMsg = getErrorMessages(error)
    }

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Category: {categoryName}</h1>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                (products.length == 0 && errorMsg.length == 0) ? (<p>No products yet</p>) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {
                            products.map((p) => (
                                <ProductCard key={p.id} product={p}></ProductCard>
                            ))
                        }
                    </div>
                )
            }

            <Link href="/products" prefetch={false} className="inline-block mt-4 text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Back to products</Link>
        </>
    )
}
