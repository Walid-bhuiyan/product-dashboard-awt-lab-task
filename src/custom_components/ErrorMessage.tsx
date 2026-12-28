export default function ErrorMessage({ messages }: { messages: string[] }) {
    return (
        <>
            {
                (messages.length > 0) ? (
                    <div role="alert" className="my-4 p-3 rounded-lg border border-red-400 bg-red-100 text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
                        {
                            messages.map((m, index) => (
                                <p key={index}>{m}</p>
                            ))
                        }
                    </div>
                ) : ("")
            }
        </>
    )
}