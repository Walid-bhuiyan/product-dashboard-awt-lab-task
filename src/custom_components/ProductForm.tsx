"use client"

import { useState } from "react";
import { ProductFormData } from "@/types/product";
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

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }}>
            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <label>
                Name: < input className="border-2 my-2" type="text" value={formData.name} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            name: e.target.value
                        }
                    )
                }}></input>
            </label>
            <br></br>

            <label>
                Description (optional): < input className="border-2 my-2" type="text" value={formData.description} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            description: e.target.value
                        }
                    )
                }}></input>
            </label>
            <br></br>

            <label>
                Price: < input className="border-2 my-2" type="number" step="any" value={formData.price} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            price: e.target.value
                        }
                    )
                }}></input>
            </label>
            <br></br>

            <label>
                Stock (optional): < input className="border-2 my-2" type="number" step="any" value={formData.stock} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            stock: e.target.value
                        }
                    )
                }}></input>
            </label>
            <br></br>

            <label>
                Category: < input className="border-2 my-2" type="text" value={formData.category} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            category: e.target.value
                        }
                    )
                }}></input>
            </label>
            <br></br>

            <label>
                < input type="checkbox" checked={formData.isActive} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            isActive: e.target.checked
                        }
                    )
                }}></input> Active
            </label>
            <br></br>

            <button type="submit" className="border-2 px-2 my-2" disabled={submitting}>Save</button>
        </form>
    )
}