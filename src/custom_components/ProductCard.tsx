import Link from "next/link";
import { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ProductStatus from "@/custom_components/ProductStatus";

interface productCardProps {
    product: Product,
    toggleActive?: (id: number) => void,
    deleteProduct?: (id: number) => void
}

export default function ProductCard({ product, toggleActive, deleteProduct }: productCardProps) {
    return (
        <div className={"p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900 " + ((product.isActive) ? "" : "opacity-60")}>
            <p className="text-xl font-bold">
                {product.name}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-400">
                Category: {product.category}
            </p>

            <ProductStatus product={product}></ProductStatus>

            <p>
                Price: ${product.price}
            </p>

            <p>
                Stock: {product.stock}
            </p>

            <p className="mb-3">
                Description: {(product.description) ? product.description : "No description"}
            </p>

            < Link href={"/products/" + product.id} prefetch={false} className="text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">View details</Link>

            <div className="flex flex-wrap gap-2 mt-3">
                {
                    (toggleActive) ? (<Button variant="secondary" onClick={() => toggleActive(product.id)}>Toggle Active</Button>) : ("")
                }

                {
                    (deleteProduct) ? (<Button variant="danger" onClick={() => deleteProduct(product.id)}>Delete</Button>) : ("")
                }
            </div>
        </div>
    )
}