export default function ErrorMessage({ messages }: { messages: string[] }) {
    return (
        <>
            {
                messages.map((m, index) => (
                    <p key={index} className="text-red-500">{m}</p>
                ))
            }
        </>
    )
}