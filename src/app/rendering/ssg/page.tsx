import axios from "axios";
import { cacheLife } from "next/cache";
import { Product } from "@/types/product";
import RenderInfo from "@/custom_components/RenderInfo";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default async function SSG() {

    'use cache'
    cacheLife('max')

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
            <h1 className="text-2xl font-bold mb-4">Static Site Generation</h1>

            <RenderInfo label="Rendered during the build at"></RenderInfo>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                products.map((p) => (
                    <p key={p.id}>{p.name}</p>
                ))
            }
        </>
    )
}
