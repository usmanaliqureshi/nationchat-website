const MONTHS: Record<string, number> = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
};

/**
 * Article dates are display dates such as "Oct 20, 2026", not timestamps.
 * Parsing them as UTC noon keeps the calendar date intact in every timezone
 * (a local-midnight parse can slip to the previous day in UTC feeds/schema).
 */
export function parseArticleDate(value: string): Date {
    const match = value.trim().match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/);
    if (match) {
        const month = MONTHS[match[1].slice(0, 1).toUpperCase() + match[1].slice(1).toLowerCase()];
        if (month !== undefined) {
            const noonUtc = Date.UTC(Number(match[3]), month, Number(match[2]), 12);
            // A post dated today can have a noon UTC timestamp that is still in
            // the future when the build runs in the morning. Feed validators
            // reject future dates, so clamp to just before the build time.
            return new Date(Math.min(noonUtc, Date.now() - 60_000));
        }
    }
    return new Date(value);
}
