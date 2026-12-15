
export const parseAPIErrors = async (res: Response) => {
    const data = await res.json().catch(() => null)

    if (Array.isArray(data?.errors)) {
        return { errors: data.errors.map((e: {msg: string}) => ({message: e.msg})) }
    }

    return { errors: [{ message: data?.error ?? "Something went wrong, please try again"}]}
}