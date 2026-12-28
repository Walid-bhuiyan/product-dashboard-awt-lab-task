"use client"

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductFormData } from "@/types/product";
import ProductForm from "@/custom_components/ProductForm";
import { getErrorMessages } from "@/utils/getErrorMessages";

const emptyForm: ProductFormData = {
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    isActive: true
}

export default function NewProduct() {

    const router = useRouter()

    const createProduct = async (formData: ProductFormData) => {
        try {
            await axios.post("http://localhost:4000/products", {
                name: formData.name.trim(),
                price: Number(formData.price),
                category: formData.category.trim(),
                isActive: formData.isActive,
                ...((formData.description.trim().length > 0) ? { description: formData.description.trim() } : {}),
                ...((formData.stock.length > 0) ? { stock: Number(formData.stock) } : {})
            })

            router.push("/products")
            return []
        }
        catch (error) {
            return getErrorMessages(error)
        }
    }

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Add Product</h1>

            <ProductForm initialValues={emptyForm} submitData={createProduct}></ProductForm>

            <Link href="/products" prefetch={false} className="inline-block mt-4 text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">Back to products</Link>
        </>
    )
}
