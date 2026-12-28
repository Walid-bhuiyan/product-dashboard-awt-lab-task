import axios from "axios";
import { Product } from "@/types/product";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export const instant = false

export default async function Home() {

    let products: Product[] = []
    let errorMsg: string[] = []

    try {
        const response = await axios.get("http://localhost:4000/products")
        products = response.data.data
    }
    catch (error) {
        errorMsg = getErrorMessages(error)
    }

    const totalProducts = products.length
    const activeProducts = products.filter((p) => p.isActive).length
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

    return (
        <>
            <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">Product Inventory</h1>
            <p className="my-4 text-gray-600 dark:text-gray-300">Keep track of every product in one place.</p>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    <p>Total products</p>
                    <p className="text-3xl font-bold">{totalProducts}</p>
                </div>

                <div className="p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    <p>Active products</p>
                    <p className="text-3xl font-bold">{activeProducts}</p>
                </div>

                <div className="p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    <p>Total stock</p>
                    <p className="text-3xl font-bold">{totalStock}</p>
                </div>
            </div>
        </>
    );
}
