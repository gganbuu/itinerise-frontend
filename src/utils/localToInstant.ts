import { Temporal } from "temporal-polyfill";
import { TIME_ZONE } from "../constants/calendar";
import type { IsoInstant, LocalDateTime } from "../types/types";

// datetime-local value ("2026-10-08T09:00") -> UTC instant ("2026-10-08T09:00:00Z")
export const localToInstant = (local: LocalDateTime): IsoInstant =>
    Temporal.PlainDateTime.from(local)
        .toZonedDateTime(TIME_ZONE)
        .toInstant()
        .toString()