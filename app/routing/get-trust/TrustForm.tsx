'use client';

import { useState } from 'react';
import { sendFormRequest } from '../../lib/forms';

export default function TrustForm() {
    const [state, setState] = useState({ nicks: '', email: '', reason: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const submit = async () => {
        if (status === 'sending') return;
        setStatus('sending');
        try {
            await sendFormRequest(`[Routing] Trust request - ${state.nicks || 'user'}`, {
                'Nickname(s)': state.nicks,
                'Email': state.email,
                'Reason': state.reason,
            });
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    return (
        <form className="mt-[22px] space-y-[18px]" onSubmit={(event) => event.preventDefault()}>
            <div>
                <label className="nc-label block" htmlFor="trust-nicks">Your nickname(s)</label>
                <input
                    id="trust-nicks"
                    type="text"
                    value={state.nicks}
                    onChange={(event) => setState({ ...state, nicks: event.target.value })}
                    className="nc-input mt-[8px]"
                    placeholder="Your IRC nickname(s)"
                />
            </div>
            <div>
                <label className="nc-label block" htmlFor="trust-email">Your email</label>
                <input
                    id="trust-email"
                    type="email"
                    value={state.email}
                    onChange={(event) => setState({ ...state, email: event.target.value })}
                    className="nc-input mt-[8px]"
                    placeholder="you [at] example.com"
                />
            </div>
            <div>
                <label className="nc-label block" htmlFor="trust-reason">Reason for requesting trust</label>
                <textarea
                    id="trust-reason"
                    value={state.reason}
                    onChange={(event) => setState({ ...state, reason: event.target.value })}
                    className="nc-input mt-[8px] min-h-[120px] resize-y"
                    placeholder="Why do you need trust status?"
                />
            </div>
            <button
                type="button"
                onClick={submit}
                disabled={status === 'sending'}
                className="btn-primary inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[9px] px-[22px] text-[14px] font-semibold disabled:opacity-60"
            >
                {status === 'sending' ? 'Submitting...' : status === 'sent' ? 'Request received' : status === 'error' ? 'Send failed - email routing-com@nationchat.org' : 'Submit trust request'}
            </button>
            <p className="text-center font-mono text-[10.5px] leading-[18px] text-[var(--text-secondary)]">
                {status === 'sent'
                    ? 'The Routing Committee has been notified and will reach out.'
                    : 'Trust requests are reviewed manually via #Routing-Com and email.'}
            </p>
        </form>
    );
}
