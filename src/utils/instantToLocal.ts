import { Temporal } from "temporal-polyfill"
import type { IsoInstant, LocalDateTime } from "../types/types"
import { TIME_ZONE } from "../constants/calendar"

// UTC instant ("2026-10-08T09:00:00.000Z") -> datetime-local value ("2026-10-08T09:00")
export const instantToLocal = (iso: IsoInstant): LocalDateTime =>
    Temporal.Instant.from(iso)
        .toZonedDateTimeISO(TIME_ZONE)
        .toPlainDateTime()
        .toString({ smallestUnit: 'minute' })