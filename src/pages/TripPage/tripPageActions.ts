import type { ActionFunctionArgs} from "react-router"
import type { ActionErrors } from "../../types/types"
import { redirect } from "react-router"
import { MOVE_ACTIVITY_INTENT } from "../../constants/calendar"
import { parseAPIErrors } from "../../utils/parseAPIErrors"

export async function newTripPageAction({request, params}: ActionFunctionArgs): Promise<ActionErrors | null | Response> {
    const formData = await request.formData()
    const intent = formData.get("intent")
    
    const { tripId } = params
    if (!tripId) throw new Response("Trip not found", { status: 404})

    switch (intent) {
        case "newActivityAction": {
            return await newActivityAction(formData, tripId)
        }
        case MOVE_ACTIVITY_INTENT: {
            return await moveActivityAction(formData, tripId)
        }
        case "deleteActivityAction": {
            return await deleteActivityAction(formData, tripId)
        }
        case "editActivityAction": {
            return await editActivityAction(formData, tripId)
        }

        default: 
            throw new Response(`Unknown intent: ${intent}`, { status: 400})

    }
}

async function newActivityAction(formData: FormData, tripId: string): Promise<ActionErrors | Response>  {
    const newActivityDetails = Object.fromEntries(formData)
    const res = await fetch(`/api/trip/${tripId}/newactivity`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newActivityDetails),
        credentials: 'include'
    })

    if (!res.ok) {
        return parseAPIErrors(res)
    }
    
    return redirect(`/trip/${tripId}`);
}

async function moveActivityAction(formData: FormData, tripId: string): Promise<ActionErrors | null>  {
    const activityId = formData.get("activityId")
    const rawStartTime = formData.get("startTime")
    const startTime = typeof rawStartTime === "string" && rawStartTime !== "" ? rawStartTime : null

    //check if activityId is not null
    if (typeof activityId !== 'string') return { errors: [{message: 'Could not move activity'}]}


    const res = await fetch(`/api/trip/${tripId}/settime/${activityId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({startTime}),
        credentials: 'include',
    })

    if (!res.ok) return { errors: [{ message: 'Could not move activity'}]}
    return null
}

async function deleteActivityAction(formData: FormData, tripId: string): Promise<ActionErrors | Response> {
    const activityId = formData.get("activityId")
    const res = await fetch(`/api/trip/${tripId}/deleteactivity/${activityId}`, {
        method: `DELETE`
    })

    console.log(res)

    if (!res.ok) return { errors: [{ message: 'Could not delete activity'}]}

    return redirect(`/trip/${tripId}`);
}

async function editActivityAction(formData: FormData, tripId: string): Promise<ActionErrors | Response> {
    const activityId = formData.get("activityId")
    const editActivityDetails = Object.fromEntries(formData)
    console.log(editActivityDetails)
    const res = await fetch(`/api/trip/${tripId}/editactivity/${activityId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(editActivityDetails),
        credentials: 'include',
    })

    if (!res.ok) return { errors: [{ message: 'Could not edit activity'}]}
    return redirect(`/trip/${tripId}`)
}