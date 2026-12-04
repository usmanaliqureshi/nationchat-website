import { buildMetadata } from '../../../lib/seo';
import Link from 'next/link';
import PageHero from '../../../components/PageHero';
import PageSection from '../../../components/PageSection';
import DocArticle from '../../../components/DocArticle';
import TocNav from '../../../components/TocNav';
import Note from '../../../components/Note';

export const metadata = buildMetadata({
    title: 'Server Technical Requirements | Routing Committee',
    description: 'Technical requirements for NationCHAT servers - NOC authorization, bandwidth, hardware, and administrator standards.',
    path: '/routing/documentation/server-technical-requirements',
});

const toc = [
    { id: 'overview', label: 'Overview' },
    { id: 'noc-authorization', label: 'NOC authorization' },
    { id: 'authorization-form', label: 'Authorization form' },
    { id: 'machine-hardware', label: 'Machine / hardware' },
    { id: 'administrator-requirements', label: 'Administrator requirements' },
];

const hardwareRules = [
    'For x86-based machines, a minimum of 600 MHz is required. For Sparc, the machine should be a Ultra-10 or better. Other platforms should run a comparable, or better, system.',
    'The Operating System kernel must be configured to allow a minimum of 4096 open file descriptors per process, and must support at least 4000 NationCHAT user connections.',
    'The server must be a DEDICATED machine to serve as an IRC server. IRCU should be listening on (at least) port 6667.',
    'No other services open to the Internet (as in "0.0.0.0/0") may be run on such a machine. Servers MUST NOT be running useless services for an IRC server like: inetd, rpc.statd, apache, telnetd, webmin, ftpd, etc.',
    "Any service running on the server other than ircu and sshd (like snmpd, sendmail/postfix, zebra/quagga or even syslogd) must be filtered or listening on localhost or you're out of band network only.",
    'It is also quite obvious that the SSH service should be firewalled or listening only on your out of band network. We recommend that you use a firewall on the machine and even at any upstream level so that you can limit access and to a certain extent, some attacks on the machine.',
    'Further it is required that the server run a NTP daemon for time synchronization. New client servers will have one week from the beginning of their test link to properly configure ntpd on their server, since they will not have the proper IP addresses prior to the approval of their application. Until they have ntpd running and synchronized with at least one NationCHAT hub, they must leave RELIABLE_CLOCK turned off. If more than one week is required, the test link admin must contact the Routing Committee secretary, who may, at his or her discretion, extend the time for fulfillment of this requirement. However, the server must have ntpd properly configured prior to the vote for full link status.',
    'When a user connects to NationCHAT, a DNS reverse lookup request is made. Since these kinds of lookups are quite time hungry, optimizing their speed is necessary for any middle-sized server (2000-8000 clients). It is recommended that the server run the latest version of any cache-only name server (bind8/bind9/djbdns/...) and accept requests from ONLY localhost.',
];

export default function ServerTechnicalRequirementsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Documentation · standard"
                title="Server technical requirements."
                lede="The technical requirements every NationCHAT server application must satisfy - authorization, bandwidth, hardware and administration."
                meta={[
                    { label: 'Sections', value: '05' },
                    { label: 'Minimum RAM', value: '1 GB' },
                    { label: 'Transit', value: '> 100 Mbps' },
                ]}
            />

            <PageSection
                eyebrow="The document"
                title="What the machine must meet."
                lede="Hard standards, not preferences. Applications which miss these are declined."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[56px]">
                    <aside className="lg:col-span-3">
                        <TocNav items={toc} />
                    </aside>

                    <div className="lg:col-span-9">
                        <div className="nc-card px-[24px] py-[26px] md:px-[32px] md:py-[30px]">
                            <DocArticle no="01" title="Overview">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        All NationCHAT server applications must be accompanied by authorization to run the server. This authorization
                                        must come from the NOC (Network Operations Center) or Network Administration of the HOSTING network. Such
                                        authorization may not be from the domain administrative, technical, or billing contact, as in many cases these are
                                        not the individuals responsible for the site or the associated network. Rather, the responsible party must be the
                                        administrative/technical contact for the AUTONOMOUS SYSTEM. <strong>Please note that a route and autonomous system
                                        object must be present in the RADB routing registry!</strong>
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="02" title="NOC authorization">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        The NOC contact provided on the server link application will be contacted by the Routing Committee. The contact will
                                        then have <strong>8 days</strong> to reply to the request for authorization. If verifiable authorization is received
                                        during that time, the application will be processed and reviewed by the Routing Committee. If the NOC contact fails
                                        to respond within <strong>8 days</strong>, the application will be automatically declined.
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="03" title="Form of authorization & bandwidth requirements">
                                <div className="nc-prose max-w-[760px]">
                                    <p>The following is an extract from the text of the NOC contact authorization request:</p>
                                </div>
                                <blockquote className="mt-[16px] border-l-2 border-[var(--forest)] pl-[18px] text-[14.5px] leading-[26px] italic text-[var(--text-secondary)]">
                                    We would request verification from you that you approve of the proposal for a NationCHAT IRC server to be run from
                                    your site (should the application be approved by the routing committee) and that you are aware of the potential network
                                    consequences involved in hosting a NationCHAT server. Please note that the NationCHAT being one of the largest IRC
                                    Networks in the world, the servers are often targets of large scale Distributed Denial of Service (DDoS) attacks, which
                                    can usually last several hours or even days with peak bandwidth usage of{' '}
                                    <strong className="font-semibold text-[var(--ink)]">multiple gigabits per second</strong> and{' '}
                                    <strong className="font-semibold text-[var(--ink)]">tens of thousands of packets per second</strong>. Indeed, it is
                                    guaranteed that the server will become a target of a DoS attack at some point. DDoS mitigation technologies should be
                                    considered (on your network or at the upstream level) as good steps to help prevent these attacks from harming your
                                    network and your business.
                                </blockquote>

                                <div className="nc-prose mt-[20px] max-w-[760px]">
                                    <p>
                                        Following are the current AVERAGE bandwidth figures for NationCHAT servers. (If approved, the proposed server would
                                        be a Client-Leaf server.) Bandwidth measurements shown are taken from a two week period in July 2014, and averaged.
                                    </p>
                                </div>

                                <div className="mt-[18px] overflow-x-auto">
                                    <table className="nc-table min-w-[640px]">
                                        <thead>
                                            <tr>
                                                <th>Server type</th>
                                                <th>Connections</th>
                                                <th>Nominal operational</th>
                                                <th>Burst / high traffic</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><span className="font-medium text-[var(--ink)]">HUB</span></td>
                                                <td>4 leaf connections</td>
                                                <td><span className="font-mono text-[12.5px] text-[var(--ink)]">1.042 Mbps</span></td>
                                                <td><span className="font-mono text-[12.5px] text-[var(--ink)]">2.476 Mbps</span></td>
                                            </tr>
                                            <tr>
                                                <td><span className="font-medium text-[var(--ink)]">Client / Leaf</span></td>
                                                <td>1 hub uplink + 4000 clients</td>
                                                <td><span className="font-mono text-[12.5px] text-[var(--ink)]">3.148 Mbps</span></td>
                                                <td><span className="font-mono text-[12.5px] text-[var(--ink)]">7.141 Mbps</span></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="nc-prose mt-[20px] max-w-[760px]">
                                    <p>
                                        To this end, only sites with a total aggregate transit bandwidth greater than <strong>100 Mbps</strong> will be
                                        considered. For the purposes of this document, transit is defined as bandwidth which is globally accessible. It is
                                        the globally accessible &quot;international&quot; bandwidth which counts as transit, for this purpose.
                                    </p>
                                    <p>
                                        If you are fully aware of the implications of such a server, and approve of this server being potentially hosted by
                                        your site, please respond to this message within 08 days indicating your approval.
                                    </p>
                                    <p>
                                        The bandwidth consumption averages shown are based on ONLY NationCHAT traffic. This does not include traffic and
                                        bandwidth usage for the hosting site&apos;s normal business operations. This factor should be borne in mind when
                                        determining whether a site has available resources to host a NationCHAT server. Generally, any site which consumes{' '}
                                        <strong>70%</strong> or more of their available bandwidth for their general business operations will not be well
                                        suited to running a NationCHAT server.
                                    </p>
                                </div>
                            </DocArticle>

                            <DocArticle no="04" title="Machine / hardware requirements">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        All NationCHAT servers must meet certain minimum hardware standards in order to efficiently operate on the
                                        NationCHAT IRC Network. The bare minimum standards are as follows: minimum <strong>1 GB</strong> RAM or higher
                                        highly recommended.
                                    </p>
                                    <ul>
                                        {hardwareRules.map((rule, index) => (
                                            <li key={index}>{rule}</li>
                                        ))}
                                    </ul>
                                </div>
                            </DocArticle>

                            <DocArticle no="05" title="Administrator requirements">
                                <div className="nc-prose max-w-[760px]">
                                    <p>
                                        The admin of the prospective server must have at least a general competence with Unix and the running of an IRC
                                        server, to include at least a basic understanding of the server configuration file, and use of the C compiler and
                                        associated utilities for the particular platform in use. The Routing Committee will offer general guidance in the
                                        configuration of the server, but will not &quot;hand-hold&quot; an admin on every detail.
                                    </p>
                                </div>
                            </DocArticle>
                        </div>

                        <div className="mt-[28px] md:mt-[32px]">
                            <Note>
                                Bandwidth figures are explained further in the{' '}
                                <Link href="/routing/documentation/bandwidth-requirements/" className="nc-link font-medium">
                                    Bandwidth Requirements
                                </Link>{' '}
                                document. Ready to apply? Submit a{' '}
                                <Link href="/routing/server-applications/" className="nc-link font-medium">server application</Link>.
                            </Note>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
}
