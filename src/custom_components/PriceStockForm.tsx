"use client"

import { useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

interface priceStockFormProps {
    product: Product,
    reloadProduct: () => Promise<void>
}

export default function PriceStockForm({ product, reloadProduct }: priceStockFormProps) {

    const [price, setPrice] = useState<string>(String(product.price))
    const [stock, setStock] = useState<string>(String(product.stock))
    const [errorMsg, setErrorMsg] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    const updatePriceStock = async () => {
        setSubmitting(true)

        try {
            await axios.patch("http://localhost:4000/products/" + product.id, {
                price: Number(price),
                stock: Number(stock)
            })
            setErrorMsg([])
            await reloadProduct()
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }

        setSubmitting(false)
    }

    const inputStyle = (field: string) => {
        const border = (errorMsg.some((m) => m.startsWith(field))) ? "border-red-600 dark:border-red-400" : "border-gray-400 dark:border-gray-600"
        return "block w-full mt-1 px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 " + border
    }

    return (
        <form className="max-w-sm flex flex-col gap-4" onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <label className="font-semibold">
                Price:
                <input className={inputStyle("price")} type="number" step="any" value={price} onChange={(e) => {
                    setPrice(e.target.value)
                }}></input>
            </label>

            <label className="font-semibold">
                Stock:
                <input className={inputStyle("stock")} type="number" step="any" value={stock} onChange={(e) => {
                    setStock(e.target.value)
                }}></input>
            </label>

            <Button type="submit" disabled={submitting}>{(submitting) ? "Updating..." : "Update"}</Button>
        </form>
    )
}
