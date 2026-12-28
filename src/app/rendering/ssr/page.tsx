import axios from "axios";
import { Product } from "@/types/product";
import RenderInfo from "@/custom_components/RenderInfo";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export const instant = false

export default async function SSR() {

    let products: Product[] = []
    let errorMsg: string[] = []

    try {
        const response = await axios.get("http://localhost:4000/products")
        products = response.data.data
    }
    catch (error) {
        errorMsg = getErrorMessages(error)
    }

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Server-Side Rendering</h1>

            <RenderInfo label="Rendered on the server at"></RenderInfo>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                products.map((p) => (
                    <p key={p.id}>{p.name}</p>
                ))
            }
        </>
    )
}
