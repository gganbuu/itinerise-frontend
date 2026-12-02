import { Temporal } from "temporal-polyfill"
import { SLOT_MINUTES } from "../constants/calendar"
import type { IsoInstant, LocalDateTime } from "../types/types";

// rounds local date time to slot increments; 
// i.e. if increment is 15 minutes, 9:23 becomes 9:30
export const roundToSlot = (local: LocalDateTime | ""): LocalDateTime | "" => {
    if (local) {
        return Temporal.PlainDateTime.from(local)
               .round({smallestUnit: `minute`, roundingIncrement: SLOT_MINUTES })
               .toString({ smallestUnit: `minute`})
    } else return "";
}

// rounds mins to slot increments;
// i.e. if increment is 15 minutes, turns 22.5 minutes to 30 minutes
export const roundMinutesToSlot = (mins: number): number =>
    Math.round(mins / SLOT_MINUTES ) * SLOT_MINUTES 

// returns the midnight at the end of start's day calculation
export const endOfDay = (local: LocalDateTime): LocalDateTime => 
    Temporal.PlainDateTime.from(local)
        .toPlainDate()
        .add({ days: 1 })
        .toPlainDateTime()
        .toString({ smallestUnit: `minute`})

export const minutesBetween = (from: string, to: string): number => 
    Temporal.PlainDateTime.from(from)
        .until(Temporal.PlainDateTime.from(to))
        .total({ unit: 'minutes'})

export const addMinutes = (local: LocalDateTime, mins: number): string => 
    Temporal.PlainDateTime.from(local)
                          .add({minutes: mins})
                          .toString({smallestUnit: 'minute'})


// rounds duration to a whole number of slots, then keeps it between 0 and the minutes left until midnight on the
// start's day
export const clampDuration = (mins: number, start: string): number => {
    const rounded = Math.max(0, roundMinutesToSlot(mins))
    if (!start) return rounded
    const minsUntilMidnight = minutesBetween(start, endOfDay(start))
    return Math.min(rounded, minsUntilMidnight)
}