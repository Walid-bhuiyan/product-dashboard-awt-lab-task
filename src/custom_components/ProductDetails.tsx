"use client"

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ProductStatus from "@/custom_components/ProductStatus";
import PriceStockForm from "@/custom_components/PriceStockForm";
import ErrorMessage from "@/custom_components/ErrorMessage";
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
                (product == null && errorMsg.length == 0) ? (<div className="h-56 rounded-lg bg-gray-300 animate-pulse dark:bg-gray-700"></div>) : (<p></p>)
            }

            {
                (product) ? (
                    <div className="p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <h1 className="text-2xl font-bold">{product.name}</h1>

                        <ProductStatus product={product}></ProductStatus>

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
                            Created at: {product.createdAt}
                        </p>

                        <p>
                            Updated at: {product.updatedAt}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 my-4">
                            <Button variant="secondary" onClick={toggleActive}>Toggle Active</Button>
                            <Link href={"/products/" + product.id + "/edit"} prefetch={false} className="text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Edit</Link>
                        </div>

                        <h2 className="text-xl font-bold mb-2">Update price and stock</h2>
                        <PriceStockForm key={product.updatedAt} product={product} reloadProduct={loadProduct}></PriceStockForm>
                    </div>
                ) : (<p></p>)
            }

            <Link href="/products" prefetch={false} className="inline-block mt-4 text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Back to products</Link>
        </>
    )
}
