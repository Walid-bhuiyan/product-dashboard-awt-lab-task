"use client"

import { useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";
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

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <ErrorMessage messages={errorMsg}></ErrorMessage>

            <label>
                Price: < input className="border-2 my-2" type="number" step="any" value={price} onChange={(e) => {
                    setPrice(e.target.value)
                }}></input>
            </label>
            <br></br>

            <label>
                Stock: < input className="border-2 my-2" type="number" step="any" value={stock} onChange={(e) => {
                    setStock(e.target.value)
                }}></input>
            </label>
            <br></br>

            <button type="submit" className="border-2 px-2 my-2" disabled={submitting}>Update</button>
        </form>
    )
}