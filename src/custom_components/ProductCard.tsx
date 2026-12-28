import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

interface productCardProps {
    product: Product,
    toggleActive?: (id: number) => void,
    deleteProduct?: (id: number) => void
}

export default function ProductCard({ product, toggleActive, deleteProduct }: productCardProps) {
    return (
        <div className={styles.card}>
            <p className={styles.name}>
                {product.name}
            </p>

            <p className={styles.muted}>
                Category: {product.category}
            </p>

            <p>
                Price: ${product.price}
            </p>

            <p>
                Stock: {product.stock}
            </p>

            <p>
                Description: {(product.description) ? product.description : "No description"}
            </p>

            <p>
                Status: {(product.isActive) ? "Active" : "Inactive"}
            </p>

            < Link href={"/products/" + product.id} prefetch={false} className={styles.link}>View details</Link>

            {
                (toggleActive) ? (<button className="border-2 px-2 m-2" onClick={() => toggleActive(product.id)}>Toggle Active</button>) : ("")
            }

            {
                (deleteProduct) ? (<button className="border-2 px-2 m-2" onClick={() => deleteProduct(product.id)}>Delete</button>) : ("")
            }
        </div>
    )
}