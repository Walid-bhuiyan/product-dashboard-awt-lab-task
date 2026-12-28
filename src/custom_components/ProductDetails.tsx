"use client"

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ErrorMessage from "@/custom_components/ErrorMessage";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default function ProductDetails({ id }: { id: string }) {

    const [product, setProduct] = useState<Product | null>(null)
    const [errorMsg, setErrorMsg] = useState<string[]>([])

    const loadProduct = useCallback(async () => {
        try {
            const response = await axios.get("http://localhost:4000/products/" + id)
            setProduct(response.data.data)
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }
    }, [id])

    useEffect(() => {
        async function loadData() {
            await loadProduct()
        }

        loadData()
    }, [loadProduct])

    const toggleActive = async () => {
        try {
            const response = await axios.patch("http://localhost:4000/products/" + id + "/toggle")
            setProduct(response.data.data)
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }
    }

    return (
        <>
            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                (product == null && errorMsg.length == 0) ? (<p>Loading...</p>) : (<p></p>)
            }

            {
                (product) ? (
                    <div>
                        <h1 className="text-2xl font-bold mb-4">{product.name}</h1>

                        <p>
                            Id: {product.id}
                        </p>

                        <p>
                            Description: {(product.description) ? product.description : "No description"}
                        </p>

                        <p>
                            Price: ${product.price}
                        </p>

                        <p>
                            Stock: {product.stock}
                        </p>

                        <p>
                            Category: {product.category}
                        </p>

                        <p>
                            Status: {(product.isActive) ? "Active" : "Inactive"}
                        </p>

                        <p>
                            Created at: {product.createdAt}
                        </p>

                        <p>
                            Updated at: {product.updatedAt}
                        </p>

                        <button className="border-2 px-2 my-2" onClick={toggleActive}>Toggle Active</button>
                                                < Link href={"/products/" + product.id + "/edit"} prefetch={false} className="underline mx-2">Edit</Link>

                        <h2 className="text-xl font-bold">Update price and stock</h2>
                        <PriceStockForm key={product.updatedAt} product={product} reloadProduct={loadProduct}></PriceStockForm>
                    </div>
                ) : (<p></p>)
            }

            < Link href="/products" prefetch={false} className="underline">Back to products</Link>
        </>
    )
}