"use client"

import { useState } from "react";
import { ProductFormData } from "@/types/product";
import Button from "@/custom_components/Button";
import ErrorMessage from "@/custom_components/ErrorMessage";

interface productFormProps {
    initialValues: ProductFormData,
    submitData: (formData: ProductFormData) => Promise<string[]>
}

export default function ProductForm({ initialValues, submitData }: productFormProps) {

    const [formData, setFormData] = useState<ProductFormData>(initialValues)
    const [errorMsg, setErrorMsg] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    const handleSubmit = async () => {
        setSubmitting(true)

        const errors = await submitData(formData)
        setErrorMsg(errors)

        if (errors.length == 0) {
            setFormData(initialValues)
        }

        setSubmitting(false)
    }

    const inputStyle = (field: string) => {
        const border = (errorMsg.some((m) => m.startsWith(field))) ? "border-red-600 dark:border-red-400" : "border-gray-400 dark:border-gray-600"
        return "block w-full mt-1 px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 " + border
    }

    return (
        <form className="max-w-xl flex flex-col gap-4 p-4 rounded-lg border border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900" onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }}>
            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <label className="font-semibold">
                Name:
                <input className={inputStyle("name")} type="text" value={formData.name} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            name: e.target.value
                        }
                    )
                }}></input>
            </label>

            <label className="font-semibold">
                Description (optional):
                <input className={inputStyle("description")} type="text" value={formData.description} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            description: e.target.value
                        }
                    )
                }}></input>
            </label>

            <label className="font-semibold">
                Price:
                <input className={inputStyle("price")} type="number" step="any" value={formData.price} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            price: e.target.value
                        }
                    )
                }}></input>
            </label>

            <label className="font-semibold">
                Stock (optional):
                <input className={inputStyle("stock")} type="number" step="any" value={formData.stock} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            stock: e.target.value
                        }
                    )
                }}></input>
            </label>

            <label className="font-semibold">
                Category:
                <input className={inputStyle("category")} type="text" value={formData.category} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            category: e.target.value
                        }
                    )
                }}></input>
            </label>

            <label className="font-semibold">
                <input type="checkbox" className="accent-brand" checked={formData.isActive} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            isActive: e.target.checked
                        }
                    )
                }}></input> Active
            </label>

            <Button type="submit" disabled={submitting}>{(submitting) ? "Saving..." : "Save"}</Button>
        </form>
    )
}
