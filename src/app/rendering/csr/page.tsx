"use client"

import { useEffect, useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [loadTime, setLoadTime] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string[]>([])

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                setProducts(response.data.data)
                setLoadTime(new Date().toLocaleTimeString())
                setErrorMsg([])
            }
            catch (error) {
                setErrorMsg(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadData()
    }, [])

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Client-Side Rendering</h1>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                (loading) ? (<p>Loading...</p>) : (<p>Browser got the data at: {loadTime}</p>)
            }

            {
                products.map((p) => (
                    <p key={p.id}>{p.name}</p>
                ))
            }
        </>
    )
}
