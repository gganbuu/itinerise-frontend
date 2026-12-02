import { useState } from "react";
import type { Activity, IsoInstant,  } from "../types/types"
import { addMinutes, clampDuration, endOfDay, minutesBetween, roundMinutesToSlot, roundToSlot } from "../utils/activityTiming";
import { instantToLocal } from "../utils/instantToLocal";
import { Temporal } from "temporal-polyfill";

export const useActivityTiming = (activity: Activity | undefined, tripStart: IsoInstant, tripEnd: IsoInstant) => {
    // Form state is held as plain local "YYYY-MM-DDTHH:mm" strings; end time is derived.
    const [durationMinState, setDurationMinState] = useState(
        roundMinutesToSlot(activity?.durationMinutes ?? 0)
    )
    const [startTimeState, setStartTimeState] = useState(activity?.startTime ? roundToSlot(instantToLocal(activity.startTime)) : "")

    const end = startTimeState ? addMinutes(startTimeState, durationMinState): "";

    // trip bounds: tripEnd is midnight at the start of the last day, so allow up to the end of that day
    const tripMin = instantToLocal(tripStart)
    const tripMax = Temporal.PlainDateTime.from(instantToLocal(tripEnd))
        .add({ days: 1 })
        .toString({ smallestUnit: 'minute' })

    // end time must stay on the start's day: latest is midnight at the end of that day
    const endMax = startTimeState ? endOfDay(startTimeState): tripMax

    const onStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newStart = roundToSlot(e.target.value)
        setStartTimeState(newStart)
        // moving the start later can push the end past midnight, so shorten the duration if needed
        setDurationMinState(prev => clampDuration(prev, newStart))
    }
    const onDurationChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setDurationMinState(clampDuration(Number(e.target.value) * 60, startTimeState))

    const onEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!startTimeState || !e.target.value) return
        const mins = minutesBetween(startTimeState, e.target.value)
        setDurationMinState(clampDuration(mins, startTimeState))
    }

    return { startTimeState, durationMinState, end, bounds: { tripMin, tripMax, endMax },
        onStartChange, onDurationChange, onEndChange }
}