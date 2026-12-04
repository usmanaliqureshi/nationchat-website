'use client';

import { useState } from 'react';
import { sendFormRequest } from '../lib/forms';

type AppTab = 'staff' | 'server';

const contributions = [
    'User Help & Support (#help)',
    'BNC / ZNC Support (#NationBNC)',
    'Services Development & Customization',
    'Website Maintenance & Modifications',
    'News, Forum & Community Events',
];

export default function ApplicationForms() {
    const [tab, setTab] = useState<AppTab>('staff');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    // Staff Form State
    const [staffForm, setStaffForm] = useState({
        realname: '',
        name: '', // X username
        nick: '',
        email: '',
        age: '',
        location: '',
        contributions: [] as string[],
        ircxp: '',
        ircuxp: '',
        gnuxp: '',
        eggxp: '',
        otherxp: '',
        message: '',
    });

    // Server Form State
    const [serverForm, setServerForm] = useState({
        serverName: '',
        ownerNick: '',
        email: '',
        location: '',
        ipv4: '',
        ipv6: '',
        bandwidth: '',
        ddosProtection: '',
        ircdExperience: '',
        reason: '',
    });

    const toggleContribution = (item: string) => {
        setStaffForm(prev => ({
            ...prev,
            contributions: prev.contributions.includes(item)
                ? prev.contributions.filter(c => c !== item)
                : [...prev.contributions, item]
        }));
    };

    const handleStaffSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest(`[Staff Application] ${staffForm.nick || staffForm.realname}`, {
                'Full Name': staffForm.realname,
                'X Username': staffForm.name,
                'IRC Nickname': staffForm.nick,
                'Email Address': staffForm.email,
                'Age': staffForm.age,
                'Location': staffForm.location,
                'Interested Areas': staffForm.contributions.join(', ') || 'General',
                'IRC Experience': staffForm.ircxp,
                'Nefarious2 Experience': staffForm.ircuxp,
                'GNUWorld Services Experience': staffForm.gnuxp,
                'Eggdrop Experience': staffForm.eggxp,
                'Other IT Background': staffForm.otherxp,
                'Message to Crew': staffForm.message,
            });
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    const handleServerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await sendFormRequest(`[Server Link Application] ${serverForm.serverName} by ${serverForm.ownerNick}`, {
                'Proposed Server Name': serverForm.serverName,
                'Owner Nickname': serverForm.ownerNick,
                'Email Address': serverForm.email,
                'Location / Data Center': serverForm.location,
                'IPv4 Address': serverForm.ipv4,
                'IPv6 Address': serverForm.ipv6,
                'Uplink Bandwidth': serverForm.bandwidth,
                'DDoS Protection': serverForm.ddosProtection,
                'IRCD Experience': serverForm.ircdExperience,
                'Reason for Linking': serverForm.reason,
            });
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    const inputCls = "nc-input";
    const labelCls = "block nc-label mb-[7px]";

    return (
        <div className="max-w-4xl mx-auto">
            {/* Tab Selection */}
            <div className="mb-[28px] flex flex-wrap items-center gap-[8px]">
                <button
                    onClick={() => { setTab('staff'); setStatus('idle'); }}
                    className={`h-[42px] rounded-[9px] px-[18px] text-[14px] font-semibold transition-colors ${
                        tab === 'staff'
                            ? 'bg-[var(--forest)] text-[#f2f6f2]'
                            : 'border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:text-[var(--ink)]'
                    }`}
                >
                    Staff application
                </button>
                <button
                    onClick={() => { setTab('server'); setStatus('idle'); }}
                    className={`h-[42px] rounded-[9px] px-[18px] text-[14px] font-semibold transition-colors ${
                        tab === 'server'
                            ? 'bg-[var(--forest)] text-[#f2f6f2]'
                            : 'border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:text-[var(--ink)]'
                    }`}
                >
                    Server link application
                </button>
            </div>

            {/* Success Message */}
            {status === 'sent' && (
                <div className="nc-card mb-[24px] p-[28px] text-center">
                    <span className="nc-badge-accent">Submitted</span>
                    <h3 className="mt-[14px] font-serif text-[26px] leading-[1.2] text-[var(--ink)]">Application received.</h3>
                    <p className="mx-auto mb-[22px] mt-[8px] max-w-[480px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                        Thank you for applying to NationCHAT. Our staff reviews incoming proposals and will reach out in{' '}
                        <span className="font-mono text-[13px]">#help</span> or via your email.
                    </p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="btn-primary h-[42px] rounded-[9px] px-[20px] text-[14px] font-semibold"
                    >
                        Submit another
                    </button>
                </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
                <div className="mb-[20px] flex items-center gap-[12px] rounded-[10px] border border-[#c98a86] bg-[#f7ebe9] p-[16px] text-[14px] text-[#7a2f2a]">
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#a5413a]" />
                    <span>Submission failed. Check your connection or join <strong>#help</strong> on IRC for direct assistance.</span>
                </div>
            )}

            {/* Staff Form */}
            {tab === 'staff' && status !== 'sent' && (
                <form onSubmit={handleStaffSubmit} className="nc-card space-y-[22px] p-[26px] md:p-[34px]">
                    <div className="border-b border-[var(--border-color)] pb-[20px]">
                        <h2 className="font-serif text-[24px] leading-[1.2] text-[var(--ink)]">
                            Official staff application
                        </h2>
                        <p className="mt-[6px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                            Volunteers keep NationCHAT a friendly and welcoming home. Please fill out the details accurately.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className={labelCls}>Real Name *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="Your real name"
                                value={staffForm.realname}
                                onChange={(e) => setStaffForm({ ...staffForm, realname: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>NationCHAT Nickname *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. ChatHero"
                                value={staffForm.nick}
                                onChange={(e) => setStaffForm({ ...staffForm, nick: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>X Account Username *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="Registered X username"
                                value={staffForm.name}
                                onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Email Address *</label>
                            <input
                                required
                                type="email"
                                className={inputCls}
                                placeholder="you@example.com"
                                value={staffForm.email}
                                onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Age * (Must be 16+)</label>
                            <input
                                required
                                type="number"
                                min="16"
                                className={inputCls}
                                placeholder="e.g. 24"
                                value={staffForm.age}
                                onChange={(e) => setStaffForm({ ...staffForm, age: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Geographic Location *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="City, Country"
                                value={staffForm.location}
                                onChange={(e) => setStaffForm({ ...staffForm, location: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Checkboxes */}
                    <div>
                        <label className={labelCls}>Where would you like to contribute?</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                            {contributions.map((item) => (
                                <label
                                    key={item}
                                    className={`flex cursor-pointer items-center gap-[10px] rounded-[9px] border p-[12px] transition-colors ${
                                        staffForm.contributions.includes(item)
                                            ? 'border-[var(--forest)] bg-[var(--bg-alt)] text-[var(--ink)]'
                                            : 'border-[var(--border-color)] bg-[var(--feature-bg)] text-[var(--text-secondary)] hover:border-[#335a4766]'
                                    }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={staffForm.contributions.includes(item)}
                                        onChange={() => toggleContribution(item)}
                                        className="h-[15px] w-[15px] accent-[var(--forest)]"
                                    />
                                    <span className="text-[13px] font-medium">{item}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Detailed Experience Fields */}
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className={labelCls}>Overall IRC Experience *</label>
                            <textarea
                                required
                                rows={3}
                                className={inputCls}
                                placeholder="How long have you been on IRC? Which networks have you participated in?"
                                value={staffForm.ircxp}
                                onChange={(e) => setStaffForm({ ...staffForm, ircxp: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Nefarious2 / UnrealIRCd Experience</label>
                            <textarea
                                rows={2}
                                className={inputCls}
                                placeholder="Any experience managing or operating Nefarious2 or UnrealIRCd daemons?"
                                value={staffForm.ircuxp}
                                onChange={(e) => setStaffForm({ ...staffForm, ircuxp: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>GNUWorld Services Experience</label>
                            <textarea
                                rows={2}
                                className={inputCls}
                                placeholder="Have you used or managed GNUWorld (X) Channel Services before?"
                                value={staffForm.gnuxp}
                                onChange={(e) => setStaffForm({ ...staffForm, gnuxp: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Eggdrop / IRC Bots Experience</label>
                            <textarea
                                rows={2}
                                className={inputCls}
                                placeholder="TCL scripting, botnet setup, or bot hosting experience..."
                                value={staffForm.eggxp}
                                onChange={(e) => setStaffForm({ ...staffForm, eggxp: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Other IT / Technical Skills</label>
                            <textarea
                                rows={2}
                                className={inputCls}
                                placeholder="Linux sysadmin, web development, network routing, etc."
                                value={staffForm.otherxp}
                                onChange={(e) => setStaffForm({ ...staffForm, otherxp: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Message to the NationCHAT Crew</label>
                            <textarea
                                rows={3}
                                className={inputCls}
                                placeholder="Anything else you would like us to know?"
                                value={staffForm.message}
                                onChange={(e) => setStaffForm({ ...staffForm, message: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-primary h-[48px] w-full rounded-[9px] text-[15px] font-semibold disabled:opacity-60"
                    >
                        {status === 'sending' ? 'Submitting application…' : 'Submit staff application'}
                    </button>
                </form>
            )}

            {/* Server Link Form */}
            {tab === 'server' && status !== 'sent' && (
                <form onSubmit={handleServerSubmit} className="nc-card space-y-[22px] p-[26px] md:p-[34px]">
                    <div className="border-b border-[var(--border-color)] pb-[20px]">
                        <h2 className="font-serif text-[24px] leading-[1.2] text-[var(--ink)]">
                            Server link proposal
                        </h2>
                        <p className="mt-[6px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                            Link your server to the NationCHAT mesh. Reviewed by the Routing Committee.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className={labelCls}>Proposed Hostname *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. london.nationchat.org"
                                value={serverForm.serverName}
                                onChange={(e) => setServerForm({ ...serverForm, serverName: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Owner / Operator Nickname *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="Your IRC nick"
                                value={serverForm.ownerNick}
                                onChange={(e) => setServerForm({ ...serverForm, ownerNick: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Email Address *</label>
                            <input
                                required
                                type="email"
                                className={inputCls}
                                placeholder="admin@example.com"
                                value={serverForm.email}
                                onChange={(e) => setServerForm({ ...serverForm, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Location &amp; Data Center *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. London, UK (Hetzner / OVH)"
                                value={serverForm.location}
                                onChange={(e) => setServerForm({ ...serverForm, location: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Static IPv4 Address *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. 198.51.100.1"
                                value={serverForm.ipv4}
                                onChange={(e) => setServerForm({ ...serverForm, ipv4: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Static IPv6 Address</label>
                            <input
                                className={inputCls}
                                placeholder="e.g. 2001:db8::1"
                                value={serverForm.ipv6}
                                onChange={(e) => setServerForm({ ...serverForm, ipv6: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Uplink Bandwidth *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. 1Gbps unmetered"
                                value={serverForm.bandwidth}
                                onChange={(e) => setServerForm({ ...serverForm, bandwidth: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>DDoS Mitigation *</label>
                            <input
                                required
                                className={inputCls}
                                placeholder="e.g. Voxility / OVH Anti-DDoS / None"
                                value={serverForm.ddosProtection}
                                onChange={(e) => setServerForm({ ...serverForm, ddosProtection: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelCls}>IRCD &amp; Routing Experience *</label>
                        <textarea
                            required
                            rows={3}
                            className={inputCls}
                            placeholder="Describe your background maintaining IRC nodes, linking meshes, and handling splits/kills..."
                            value={serverForm.ircdExperience}
                            onChange={(e) => setServerForm({ ...serverForm, ircdExperience: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>Why do you want to link with NationCHAT? *</label>
                        <textarea
                            required
                            rows={3}
                            className={inputCls}
                            placeholder="Tell the Routing Committee why your node is a good fit for our network..."
                            value={serverForm.reason}
                            onChange={(e) => setServerForm({ ...serverForm, reason: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-primary h-[48px] w-full rounded-[9px] text-[15px] font-semibold disabled:opacity-60"
                    >
                        {status === 'sending' ? 'Submitting proposal…' : 'Submit server proposal'}
                    </button>
                </form>
            )}
        </div>
    );
}
