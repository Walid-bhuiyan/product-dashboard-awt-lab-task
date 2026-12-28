"use client"

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product, ProductFormData } from "@/types/product";
import ProductForm from "@/custom_components/ProductForm";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default function EditProduct({ id }: { id: string }) {

    const [product, setProduct] = useState<Product | null>(null)
    const [errorMsg, setErrorMsg] = useState<string[]>([])

    const router = useRouter()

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

    const replaceProduct = async (formData: ProductFormData) => {
        try {
            await axios.put("http://localhost:4000/products/" + id, {
                name: formData.name.trim(),
                description: formData.description.trim(),
                price: Number(formData.price),
                stock: Number(formData.stock),
                category: formData.category.trim(),
                isActive: formData.isActive
            })

            router.push("/products/" + id)
            return []
        }
        catch (error) {
            return getErrorMessages(error)
        }
    }

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Edit Product</h1>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                (product == null && errorMsg.length == 0) ? (<div className="h-56 max-w-xl rounded-lg bg-gray-300 animate-pulse dark:bg-gray-700"></div>) : (<p></p>)
            }

            {
                (product) ? (
                    <ProductForm key={product.updatedAt} initialValues={
                        {
                            name: product.name,
                            description: product.description ?? "",
                            price: String(product.price),
                            stock: String(product.stock),
                            category: product.category,
                            isActive: product.isActive
                        }
                    } submitData={replaceProduct}></ProductForm>
                ) : (<p></p>)
            }

            <Link href={"/products/" + id} prefetch={false} className="inline-block mt-4 text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Back to details</Link>
        </>
    )
}
