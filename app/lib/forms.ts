export const FORMS_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'help@nationchat.org';

// Uses our internal SMTP mailer endpoint on the host
const FORMS_ENDPOINT = process.env.NEXT_PUBLIC_FORMS_ENDPOINT || '/api/submit.php';

// Same-browser throttle so double clicks and impatient resubmits do not flood
// the staff inbox. It is a courtesy limit, not spam protection.
const MIN_INTERVAL_MS = 10_000;
const LAST_SENT_KEY = 'nationchat-form-last-sent';

export class FormThrottledError extends Error {}

export interface FormResponse {
    success?: boolean | string;
    message?: string;
    username?: string;
    user_id?: number | string;
    email?: string;
    [key: string]: unknown;
}

export async function sendFormRequest(
    subject: string,
    fields: Record<string, string>,
    skipClientThrottle: boolean = false
): Promise<FormResponse> {
    if (!skipClientThrottle) {
        try {
            const last = Number(localStorage.getItem(LAST_SENT_KEY) || 0);
            if (Date.now() - last < MIN_INTERVAL_MS) {
                throw new FormThrottledError('Please wait a few seconds before sending another request.');
            }
        } catch (err) {
            if (err instanceof FormThrottledError) throw err;
            /* storage unavailable: skip the courtesy throttle */
        }
    }

    const body: Record<string, string> = {
        _subject: subject,
    };
    if (typeof window !== 'undefined') {
        body._page_url = window.location.href;
        body._page_path = window.location.pathname;
        if (document.title) {
            body._page_title = document.title;
        }
        if (document.referrer) {
            body._referrer = document.referrer;
        }
    }
    for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined && value !== null && value !== '') {
            body[key] = String(value).slice(0, 5000);
        }
    }

    const res = await fetch(FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => null) as { success?: boolean | string; message?: string } | null;
    if (!res.ok || !data || (data.success !== true && data.success !== 'true')) {
        throw new Error(data?.message || `Submission failed (HTTP ${res.status}). Please try again.`);
    }

    if (!skipClientThrottle) {
        try { localStorage.setItem(LAST_SENT_KEY, String(Date.now())); } catch { /* noop */ }
    }
    return data;
}
