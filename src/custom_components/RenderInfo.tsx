

export default function RenderInfo({ label }: { label: string }) {
    return (
        <p className="my-4 p-3 rounded-lg bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100">
            {label}: {new Date().toLocaleTimeString()}
        </p>
    )
}
