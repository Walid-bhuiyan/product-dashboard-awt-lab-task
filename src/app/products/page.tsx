"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import Button from "@/custom_components/Button";
import LoadingCards from "@/custom_components/LoadingCards";
import ErrorMessage from "@/custom_components/ErrorMessage";
import { getErrorMessages } from "@/utils/getErrorMessages";

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [categories, setCategories] = useState<string[]>([])
    const [keyword, setKeyword] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string[]>([])

    async function loadProducts() {
        try {
            const response = await axios.get("http://localhost:4000/products")
            const allProducts: Product[] = response.data.data
            setProducts(allProducts)
            setCategories([...new Set(allProducts.map((p) => p.category))])
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }

        setLoading(false)
    }

    async function searchProducts() {
        setLoading(true)

        if (keyword.trim().length == 0) {
            await loadProducts()
            return
        }

        try {
            const response = await axios.get("http://localhost:4000/products/search", {
                params: {
                    keyword: keyword.trim()
                }
            })
            setProducts(response.data.data)
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }

        setLoading(false)
    }

    useEffect(() => {
        async function loadData() {
            await loadProducts()
        }

        loadData()
    }, [])

    const toggleActive = async (id: number) => {
        try {
            const response = await axios.patch("http://localhost:4000/products/" + id + "/toggle")
            setProducts(products.map((p) => (p.id == id) ? response.data.data : p))
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }
    }

    const deleteProduct = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) {
            return
        }

        try {
            await axios.delete("http://localhost:4000/products/" + id)
            setProducts(products.filter((p) => p.id != id))
            setErrorMsg([])
        }
        catch (error) {
            setErrorMsg(getErrorMessages(error))
        }
    }

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">Products</h1>

            <Link href="/products/new" prefetch={false} className="inline-block px-4 py-2 font-semibold rounded-lg bg-brand text-white hover:bg-brand-dark">Add Product</Link>

            <form className="my-4 flex flex-col gap-2 sm:flex-row sm:items-end" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <label className="sm:w-80">
                    Search by name:
                    <input className="w-full px-3 py-2 rounded-lg border border-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800" type="text" value={keyword} onChange={(e) => {
                        setKeyword(e.target.value)
                    }}></input>
                </label>
                <Button type="submit" variant="secondary" disabled={loading}>Search</Button>
            </form>

            <p className="mb-4 flex flex-wrap gap-3">
                Categories: {
                    categories.map((c) => (
                        <Link key={c} href={"/products/category/" + encodeURIComponent(c)} prefetch={false} className="text-brand underline hover:text-brand-dark dark:text-blue-400 dark:hover:text-blue-300">{c}</Link>
                    ))
                }
            </p>

            <ErrorMessage messages={errorMsg}></ErrorMessage>

            {
                (loading) ? (<LoadingCards></LoadingCards>) : (
                    (products.length == 0 && errorMsg.length == 0) ? (<p>No products yet</p>) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {
                                products.map((p) => (
                                    <ProductCard key={p.id} product={p} toggleActive={toggleActive} deleteProduct={deleteProduct}></ProductCard>
                                ))
                            }
                        </div>
                    )
                )
            }
        </>
    )
}
