import { Product } from "@/types/product";

export default function ProductStatus({ product }: { product: Product }) {
    return (
        <div className="flex gap-2 my-2 text-sm font-semibold">
            {
                (product.isActive) ? (
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Active</span>
                ) : (
                    <span className="px-3 py-1 rounded-full bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200">Inactive</span>
                )
            }

            {
                (product.stock < 10) ? (
                    <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">Low stock</span>
                ) : ("")
            }
        </div>
    )
}