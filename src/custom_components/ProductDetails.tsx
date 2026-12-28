"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default function ProductDetails({ id }: { id: string }) {

    const [product, setProduct] = useState<Product | null>(null)
    const [errorMsg, setErrorMsg] = useState<string[]>([])

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get("http://localhost:4000/products/" + id)
                setProduct(response.data.data)
                setErrorMsg([])
            }
            catch (error) {
                setErrorMsg(getErrorMessages(error))
            }
        }

        loadProduct()
    }, [id])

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
                    </div>
                ) : (<p></p>)
            }

            < Link href="/products" prefetch={false} className="underline">Back to products</Link>
        </>
    )
}