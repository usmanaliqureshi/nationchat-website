import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'Teams',
    description: 'Explore the specialized teams at NationCHAT, including Help, BNC, Bots, Routing, Vhosts and Abuse.',
    path: '/teams',
});

interface Team {
    name: string;
    channel: string;
    description: string;
    members: string[];
    href: string;
}

const teams: Team[] = [
    {
        name: 'Help team',
        channel: '#help',
        description: 'First line of support. Questions about the network, commands, services and everything IRC.',
        members: ['BOSS', 'Oaric', 'blacklist3d', 'side-kick', 'ShMaIn', 'stell'],
        href: '/teams/help-team',
    },
    {
        name: 'NationBNC team',
        channel: '#NationBNC',
        description: 'Manage bouncer (BNC) accounts and keep your IRC identity alive 24/7 with our free proxy service.',
        members: ['BOSS', 'Oaric'],
        href: '/teams/bnc-team',
    },
    {
        name: 'Bots team',
        channel: '#bots',
        description: 'Operate and maintain the friendly bots that make channels livelier across the network.',
        members: ['blacklist3d'],
        href: '/teams/bots-team',
    },
    {
        name: 'Routing team',
        channel: '#routing-com',
        description: 'Server links, peerings, topology and infrastructure reliability. The backbone of NationCHAT.',
        members: ['BOSS', 'Oaric', 'blacklist3d'],
        href: '/routing/members',
    },
    {
        name: 'Vhost team',
        channel: '#help',
        description: 'Reviews and approves custom virtual-host cloaks to keep your privacy intact.',
        members: ['ShMaIn', 'stell'],
        href: '/teams/vhost-team',
    },
    {
        name: 'Abuse team',
        channel: '#help',
        description: 'Handles reports, spam, ban appeals and network-wide abuse. Complaints are taken seriously.',
        members: ['BOSS', 'Oaric', 'blacklist3d'],
        href: '/teams/abuse-team',
    },
];

export default function TeamsPage() {
    return (
        <>
            <PageHero
                eyebrow="Network teams"
                title="Six teams, one network."
                lede="Each team owns one part of running NationCHAT. Open a team to meet its members, or jump straight into their channel."
                meta={[
                    { label: 'Teams', value: '06' },
                    { label: 'Channels', value: '04' },
                    { label: 'Since', value: '2014' },
                ]}
            />

            <PageSection eyebrow="The teams" title="Who does what.">
                <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-3">
                    {teams.map((t) => (
                        <Link
                            key={t.name}
                            href={t.href}
                            className="nc-card nc-card-hover flex flex-col p-[26px]"
                        >
                            <span className="flex items-center justify-between gap-[10px]">
                                <span className="nc-label">{t.channel}</span>
                                <span className="flex items-center gap-[7px] text-[12px] text-[var(--text-secondary)]">
                                    <span className="h-[6px] w-[6px] rounded-full bg-[var(--accent)]" />
                                    active
                                </span>
                            </span>
                            <span className="mt-[14px] font-serif text-[22px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                                {t.name}
                            </span>
                            <span className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                                {t.description}
                            </span>
                            <span className="mt-[18px] border-t border-[var(--border-color)] pt-[14px] text-[13px] leading-[22px] text-[var(--text-secondary)]">
                                <span className="font-mono uppercase tracking-[0.12em] text-[11px]">Members</span>
                                <span className="mt-[6px] block text-[var(--ink)]">{t.members.join(' · ')}</span>
                            </span>
                            <span className="nc-link mt-auto pt-[18px] text-[14px] font-medium">
                                Open team →
                            </span>
                        </Link>
                    ))}
                </div>

                <div className="mt-[40px] max-w-[760px]">
                    <Note>
                        Not sure which team you need? Everything funnels through{' '}
                        <Link href="/webchat?channel=help" className="nc-link">
                            #help
                        </Link>. Someone will point you in the right direction.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Projects · channels"
                title="Every team starts in #help."
                lede="Hang around, answer what you know, and the right team will find you. Staff levels grow from helpfulness, not from asking."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/staff"
                secondaryLabel="Meet the staff"
            />
        </>
    );
}
