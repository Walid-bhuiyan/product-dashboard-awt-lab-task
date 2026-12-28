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
            <h1 className="text-3xl font-bold">Product Inventory</h1>
            <p className="mb-4">Keep track of every product in one place.</p>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <p>
                Total products: {totalProducts}
            </p>

            <p>
                Active products: {activeProducts}
            </p>

            <p>
                Total stock: {totalStock}
            </p>
        </>
    );
}