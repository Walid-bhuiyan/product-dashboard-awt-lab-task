export default function LoadingCards() {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {
                [1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="h-56 rounded-lg bg-gray-300 animate-pulse dark:bg-gray-700"></div>
                ))
            }
        </div>
    )
}