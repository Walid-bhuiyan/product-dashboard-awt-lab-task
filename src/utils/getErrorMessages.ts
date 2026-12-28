import axios from "axios";

export function getErrorMessages(error: unknown): string[] {
    if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message

        if (Array.isArray(message)) {
            return message
        }
        else if (message) {
            return [message]
        }
        else {
            return ["Cannot connect to the server"]
        }
    }

    return ["Something went wrong"]
}