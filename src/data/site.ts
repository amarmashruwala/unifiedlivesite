export const root =
  process.env.SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
export const families = [
  "Workplace & collaboration",
  "Infrastructure & digital platforms",
  "Media & communications",
  "Intelligence & operations",
];
export const phases = [
  "Assess|Review site plans, interview users and arrange local checks where needed.",
  "Design|Translate use cases into drawings, commercial options and measurable acceptance tests.",
  "Deploy|Configure systems remotely and coordinate on-site installation with local technology partners.",
  "Integrate|Connect platforms and test data exchange, including what happens during an outage.",
  "Manage|Agree on incident ownership, escalation routes and a maintenance schedule.",
  "Optimise|Review recurring faults and usage with your team to prioritise the next changes.",
].map((s) => s.split("|"));
export type Entry = {
  path: string;
  title: string;
  pic: string;
  intro: string;
  items: string[];
  detail: string;
  proof: string;
  links: string[];
  id: string;
};
function parse(group: string, source: string): Entry[] {
  return source
    .trim()
    .split("\n")
    .map((line) => {
      const [slug, title, pic, intro, items, detail, proof, links] =
        line.split("|");
      return {
        id: slug,
        path: "/" + group + "/" + slug,
        title,
        pic,
        intro,
        items: items.split(", "),
        detail,
        proof,
        links: links.split(" "),
      };
    });
}
export const solutions = parse(
  "solutions",
  `
integrated-workplace|Integrated workplace technology|lobby|Give every team a working office from day one. Coordinate rooms, networks, software and support across a move, a refurbishment or a new site.|New office fit-outs, Office relocations, Modernisation, Multi-site rollouts, Workplace standards, Vendor consolidation|A move puts several contractors on the same critical path. We agree connection points with your cabling contractor and stage a representative room before repeating the design elsewhere.|A site master plan, equipment schedule and cutover runbook. Acceptance includes a first-day walkthrough with staff and a documented fallback for each critical service.|meeting-rooms it-network-cloud digital-workplace
meeting-rooms|Meeting rooms & collaboration spaces|office|Bring remote participants into the conversation. Make joining, sharing and being heard predictable in every space.|Personal spaces, Focus and huddle rooms, Small to large meeting rooms, Executive boardrooms, Training and divisible rooms, Auditoriums and town halls, Experience centres, Command and control, BYOD and BYOM, Managed meeting rooms, Room modernisation|A room can report online while the far end hears echo. We map each seat to microphone coverage, camera framing and display sightlines, then compare native room systems with laptop-based conferencing.|Room drawings, DSP files where agreed and a quick-start guide. We test a real call from each seating zone and verify content sharing with a guest laptop.|unified-communications integrated-workplace managed-services
unified-communications|Unified communications & collaboration|team|Move calling and meetings to a common platform while keeping critical numbers reachable during migration.|Video conferencing, Cloud and IP telephony, UCaaS, SIP and SBC integration, Cross-platform meetings, Contact centre integration, Webinars and virtual events, Legacy migration, Endpoint management, Managed collaboration platforms|Map existing call routes and identify groups that need staged migration. A pilot checks external calls, transfers and meeting joins before the rest of the organisation changes over.|A dial plan, endpoint register and migration sequence with rollback points. Your administrators receive a tested call matrix and support guide.|meeting-rooms digital-workplace managed-services
it-network-cloud|IT, network & cloud infrastructure|rack|Support reliable calls, live media and everyday applications over the same infrastructure.|LAN and WAN, Enterprise Wi-Fi, Switching and routing, AV and media networks, Multicast, QoS and PTP, Firewalls and segmentation, Servers and storage, Virtualisation and containers, Cloud and edge, Identity and remote access, Backup and recovery|A live event can expose bottlenecks that ordinary office traffic never reaches. We model simultaneous streams, agree traffic priorities and test the busiest path under load.|Network topology, IP and VLAN schedules, configuration backups and a recovery plan. We measure throughput and failover against agreed targets.|integrated-workplace media-streaming unified-management
digital-workplace|Digital workplace & productivity|team|Give staff the files, applications and access they need from their first day through to their last.|Email and calendaring, File and document management, Intranet and knowledge portals, Endpoint management, Provisioning and SSO, Application integration, Business applications, Microsoft 365 and Google Workspace, Onboarding and offboarding|We follow a user through joining, changing roles and leaving. A trial migration checks file permissions and shared links before moving an entire department.|An access matrix, endpoint profiles and migration reconciliation. Test accounts demonstrate access removal and document restoration.|software-platforms ai-automation unified-communications
software-platforms|Software platforms & open source|desk|Choose where your applications run, who maintains them and how you can move your data later.|Commercial deployment, Open-source installation, Managed hosting, Licence optimisation, Software consolidation, APIs and customisation, Migration and upgrades|A low licence fee can hide expensive administration. We compare equivalent service levels and test integrations against the exact product edition being considered.|A cost model, configuration baseline, integration map and exit procedure. We validate a backup restore and a sample data export.|digital-workplace it-network-cloud ai-automation
digital-signage|Digital signage & visual communications|lobby|Publish content across your sites and check what actually appears on each screen.|Corporate and multi-site signage, IPTV, Video walls and LED, Interactive kiosks, Live dashboards, Dynamic content feeds, CMS and scheduling, Remote management|A player heartbeat cannot confirm that the screen is showing the right message. We test the signal path, schedule and offline behaviour with representative content.|Screen layouts, content templates, player inventory and publishing roles. A site test verifies schedule changes and playback after an outage.|enterprise-broadcast media-streaming unified-management
enterprise-broadcast|Enterprise broadcast & media production|studio|Build a studio or portable production system that your team can operate confidently during a live event.|Corporate and executive studios, Podcasts and recording, Live events and town halls, Multi-camera production, Remote and virtual production, Mobile and cloud production, Remote guests and virtual production, Managed studio operations|We work backwards from the show rundown. Remote guests need return audio without hearing themselves, presenters need cues and operators need a tested fallback source.|A signal flow, console presets and operator runbook. A technical rehearsal covers guest audio, recording and a lost camera feed.|media-streaming meeting-rooms digital-signage
media-streaming|Media streaming, processing & distribution|desk|Take a live programme from the production desk to remote viewers and make the recording available afterwards.|Live streaming and VOD, Cloud media pipelines, Encoding and transcoding, Contribution and low latency transport, Enterprise delivery, Asset management, Automated processing, Recording and archiving, Captions and transcription, Media analytics|We separate contribution quality from viewer experience. Tests cover ingest failure, a slow viewer connection and a busy office internet link before a broadcast.|Encoding profiles, delivery architecture, archive rules and monitoring views. Validate first-frame delay, synchronisation and access to the replay.|enterprise-broadcast it-network-cloud unified-management
ai-automation|Enterprise AI & intelligent automation|rack|Remove repetitive work while keeping people in control of sensitive decisions.|Private AI and enterprise assistants, Knowledge retrieval and RAG, Meeting assistance, Document processing, Conversational interfaces, Media enrichment, Computer vision, AI agents, Business and IT automation, AV and service desk workflows, Cross-platform integration|Choose one frequent task with a measurable outcome. We test on approved examples, limit access to the relevant data and route uncertain answers to a person.|A workflow map, working pilot and evaluation report. Test permission boundaries, cost per completed task and safe handling of duplicate requests.|software-platforms digital-workplace unified-management
unified-management|Unified technology management & monitoring|ops|Connect vendor tools into a shared view of device health, faults and service ownership.|Central dashboards, AV and conferencing, Network and cloud monitoring, Signage and media health, Asset management and ITSM, Automated incidents, Remote control, Multi-site reporting|We map each device to a site, owner and service. Some vendor interfaces expose only status, so we document what can be read or changed before committing to remote control.|A compatibility matrix, dashboard and alert rules. A simulated outage should open one incident and recovery should update that same record.|managed-services ai-automation it-network-cloud
managed-services|Managed workplace technology services|team|Give your teams a clear route to support, from a failed room microphone to a cloud service interruption.|Meeting rooms and AV, Communications, IT and cloud, Digital workplace, Signage, Broadcast and media, Applications and AI, Remote and on-site support, Dedicated resources, Managed events, Lifecycle planning|We can take over an existing environment. First we identify unsupported devices and known faults, agree service hours and assign responsibility for vendor escalation.|A supported asset register, escalation guide, service agreement and review schedule. We verify the service path with a test ticket before handover.|unified-management meeting-rooms enterprise-broadcast`,
);
export const services = parse(
  "services",
  `
consulting-advisory|Consulting & advisory|team|Make investment decisions with an independent view of requirements, costs and risks.|Discovery and audits, Strategy and roadmaps, Architecture and detailed design, Standards and vendor comparisons, TCO and business cases, Tender and procurement advice, Project assurance, Migration planning, AI and operational advisory, Retained consulting|Bring a floor plan, recurring fault or supplier proposal. We turn the issues into requirements and compare options against agreed outcomes.|Take away technical specifications, drawings, a bill of materials and phased budget that you can use with your chosen supplier.|integrated-workplace it-network-cloud ai-automation
systems-integration|Systems integration|office|We manage procurement and commissioning remotely and coordinate installation with local technology partners.|Site surveys and engineering, Equipment supply, Project management, Staging and installation, Networks and cloud, AV programming, Communications and broadcast, Migration and interoperability, Testing and acceptance, Training and handover, Refresh and decommissioning|Our local partners check site readiness while we review configurations and agree a cutover window. Your users take part in acceptance testing before handover.|As-built drawings, configuration records, warranty schedule, commissioning results and operator training.|meeting-rooms it-network-cloud enterprise-broadcast
software-platforms-integration|Software platforms & integration|rack|Connect the tools your organisation already uses and deploy commercial or self-hosted software where gaps remain.|Evaluation and deployment, Hosting and customisation, API integration, Monitoring and dashboards, Workflow automation, Infrastructure automation, AI applications, Identity and ITSM, Migration, Custom connectors, Upgrades and handover|We confirm licence rights, access scopes and rate limits. A small pilot tests failure handling before a connector runs against production data.|Versioned settings, interface documentation, tested workflows and a recovery guide for your administrators.|software-platforms ai-automation unified-management
managed-services-operations|Managed services & operations|ops|Agree who watches each service, who resolves incidents and when your team receives updates.|Onboarding and monitoring, Service desk, Incident and problem management, Change and configuration, Assets and licences, Preventative and predictive maintenance, Firmware and backups, On-site and event support, Lifecycle planning, Governance and continual improvement|We monitor systems and troubleshoot remotely. When a repair needs hands-on work, we coordinate with a local technology partner and verify the fix.|A service register, escalation paths, incident reporting and a prioritised maintenance plan. Hours and response targets are agreed by contract.|managed-services unified-management meeting-rooms`,
);
export const technologies = parse(
  "technologies",
  `
audiovisual|Audiovisual|office|Design the full path from the person speaking to the audience listening.|Acoustics and assistive listening, Microphones and loudspeakers, DSP and cameras, Displays and projection, AV over IP, Switching and wireless presentation, Room control and racks|Follow audio through the microphone, echo cancellation and network transport. Test the return signal at the far end and check speech intelligibility.|Dante and AES67 for network audio, HDMI and HDBaseT for video, QRC or supported APIs for control.|meeting-rooms enterprise-broadcast integrated-workplace
unified-communications|Unified communications|team|Connect room systems, personal devices and enterprise calling.|Video and audio meetings, SIP and session border controllers, Cloud telephony, Collaboration endpoints, Device management|Check signalling and media paths separately. A successful dial can still leave one participant without audio.|SIP, RTP, certified room systems and authorised device APIs.|unified-communications meeting-rooms managed-services
network-infrastructure|IT & network infrastructure|rack|Engineer capacity, segmentation and recovery for office and real-time workloads.|Wired and wireless networks, Multicast and timing, PoE budgets, Virtualisation, Cloud and edge, Recovery|Check clock behaviour and multicast membership during a switch restart. Record how quickly audio and video return.|VLANs, IGMP, QoS, PTP and SNMP with supported network equipment.|it-network-cloud media-streaming integrated-workplace
digital-workplace|Digital workplace|team|Connect applications through a common identity and a defined access lifecycle.|Productivity suites, Document storage, Endpoint policy, Identity and workflows|Trace group membership from the identity provider to a shared document. Verify permissions again when the user changes role.|OIDC, SAML, Microsoft Graph and authorised application connectors.|digital-workplace software-platforms ai-automation
digital-signage|Digital signage|lobby|Manage content from publication through to playback on a physical display.|Displays and players, CMS, IPTV, Data feeds, Remote diagnostics|Define what a player should display if the network or an external feed stops responding.|CMS APIs, supported player interfaces and scheduled playback rules.|digital-signage media-streaming unified-management
enterprise-media|Enterprise media & broadcast|studio|Move synchronised sound and pictures between production, processing and delivery systems.|Studio production, Video transport, Encoding, Streaming, Media libraries|Calculate delay across contribution, switching, encoding and playback. Choose a separate low-delay return feed for live guests.|SDI, NDI, SMPTE ST 2110, SRT, WebRTC, HLS and MPEG-DASH.|enterprise-broadcast media-streaming digital-signage
ai-automation|AI & automation|desk|Link equipment events and business applications with controlled workflows.|AI assistants, Document retrieval, Device automation, Business workflows, Infrastructure as Code|Use a stable event identifier so a retry cannot repeat a completed action. Record approvals for changes to customer systems.|REST, webhooks, MQTT, Python and versioned playbooks.|ai-automation software-platforms unified-management
managed-operations|Managed operations|ops|Turn telemetry into incidents that engineers can investigate and close.|Monitoring, Observability, Ticketing, Asset records, Reporting|Distinguish a device failure from a loss of access to the monitoring platform. Display stale data as unknown.|SNMP, HTTP checks, vendor APIs and service desk connectors.|unified-management managed-services it-network-cloud`,
);
export const names = ["Solutions", "Services", "Technologies", "Industries"];

export const industries = parse(
  "industries",
  `
corporate|Corporate & enterprise|office|Give staff a familiar meeting experience across offices with different layouts.|Room standards, Network readiness, Central monitoring|Pilot a room standard in two buildings before a wider rollout.|A repeatable room kit and a site exception register.|integrated-workplace meeting-rooms managed-services
education|Education & training|team|Let remote learners hear questions from the back row and see shared material clearly.|Hybrid teaching, Lecture capture, Captioned replays|Test a session with a roaming trainer and participants on personal devices.|A teaching preset and a recording workflow.|meeting-rooms enterprise-broadcast media-streaming
government|Government & public sector|lobby|Define who can operate, update and support technology across public facilities.|Meeting spaces, Controlled hosting, Service reporting|Compare customer-hosted and cloud options against your procurement requirements.|A responsibility matrix and tender-ready specifications.|integrated-workplace software-platforms managed-services
healthcare|Healthcare|ops|Keep staff training and non-clinical communications available across facilities.|Staff briefings, Internal signage, Remote support|Test playback using approved training material and separate the service from clinical systems.|A publishing guide and escalation plan.|digital-signage media-streaming managed-services
hospitality|Hospitality|lobby|Help venue teams reset rooms between events with different production requirements.|Divisible spaces, Guest presentation, Live streaming|Rehearse a switch from one combined space to separate sessions.|Room presets and a changeover checklist.|meeting-rooms enterprise-broadcast digital-signage
retail|Retail|lobby|Coordinate screen content and technology support across stores.|Display fleets, Store networks, Remote diagnostics|Run an offline playback test before deploying the same campaign across locations.|A player register and campaign verification process.|digital-signage it-network-cloud unified-management
media|Media & entertainment|studio|Connect studio crews, remote contributors and audiences.|Contribution feeds, Production control, Cloud processing|Rehearse a remote guest feed with independent audio return and backup recording.|A production diagram and fallback rundown.|enterprise-broadcast media-streaming it-network-cloud
finance|Financial services|rack|Make application access and operational change visible to technology owners.|Identity, Endpoint policy, Change records|Test account removal and verify the resulting audit records across applications.|An access map and evidence of agreed tests.|digital-workplace unified-management managed-services
property|Property & commercial real estate|office|Coordinate workplace technology with building milestones and tenant handover.|Site readiness, Design assurance, Commissioning|Review power, equipment access and connection points before finishes are fixed.|A dependency register and signed room checks.|integrated-workplace meeting-rooms it-network-cloud
professional|Professional services|team|Help client teams present, call and share files across different customer platforms.|Guest meetings, Collaboration, Document control|Walk through a client invitation from an unmanaged laptop to a shared presentation.|Guest instructions and validated sharing policies.|meeting-rooms unified-communications digital-workplace`,
);
export const groups = [solutions, services, technologies, industries];
export const vendors = [
  "Q-SYS,Shure,Sennheiser,Biamp,Crestron,Extron,Audinate Dante,Yamaha,JBL Professional,Bose Professional,Barco,Samsung,LG,Sony,Panasonic,Epson,Lightware,Kramer,Atlona,Blackmagic Design",
  "Microsoft Teams,Cisco Webex,Zoom,Google Meet,Logitech,Neat,Poly,Yealink,AudioCodes,Jitsi,Asterisk",
  "Cisco,Aruba,Fortinet,NETGEAR,Ubiquiti,Dell,HPE,Lenovo,Synology,Proxmox VE,AWS,Microsoft Azure,Google Cloud,Ubuntu,Debian,Docker Engine,Kubernetes",
  "Microsoft 365,Google Workspace,Nextcloud,SharePoint,OneDrive,Intune,Entra ID,Keycloak,BookStack,Collabora Online,Bitwarden",
  "BrightSign,Appspace,Xibo,Xibo Pro,Samsung VXT,LG SuperSign,SpinetiX,Anthias",
  "Blackmagic Design,AJA,Ross Video,Haivision,AWS Elemental,OBS Studio,vMix,FFmpeg,GStreamer,MediaMTX,NDI,SRT,LiveKit,Bitfocus Companion",
  "OpenAI API,Amazon Bedrock,Microsoft Foundry,Ollama,vLLM,Node-RED,n8n,Power Automate,Ansible,OpenTofu,Python,FastAPI,LangChain,Qdrant",
  "Zabbix,Grafana,GLPI,NetBox,Prometheus,Loki,ServiceNow,Jira Service Management,Freshservice,Snipe-IT,NinjaOne,Q-SYS Reflect,Logitech Sync,Cisco Control Hub",
].map((s) => s.split(","));
export function classify(n: string) {
  const has = (s: string) => s.split(",").includes(n);
  if (has("n8n")) return "Source-available · Self-hosted · Cloud · Hybrid";
  if (has("Xibo,Nextcloud,GLPI,Grafana,NetBox,LiveKit,Bitwarden"))
    return "Open-source core · Self-hosted · Commercial cloud · Hybrid";
  if (
    has(
      "Jitsi,Asterisk,Proxmox VE,Debian,Ubuntu,Docker Engine,Kubernetes,Keycloak,BookStack,Collabora Online,Anthias,OBS Studio,FFmpeg,GStreamer,MediaMTX,SRT,Bitfocus Companion,Ollama,vLLM,Node-RED,Ansible,OpenTofu,Python,FastAPI,LangChain,Qdrant,Zabbix,Prometheus,Loki,Snipe-IT",
    )
  )
    return "Open-source · Self-hosted";
  if (has("Xibo Pro,Appspace,SharePoint"))
    return "Commercial · Cloud · Self-hosted · Hybrid";
  if (has("vMix,NDI")) return "Commercial · Self-hosted";
  if (
    has(
      "Microsoft Teams,Cisco Webex,Zoom,Google Meet,AWS,Microsoft Azure,Google Cloud,Microsoft 365,Google Workspace,OneDrive,Intune,Entra ID,Samsung VXT,AWS Elemental,OpenAI API,Amazon Bedrock,Microsoft Foundry,Power Automate,ServiceNow,Jira Service Management,Freshservice,NinjaOne,Q-SYS Reflect,Logitech Sync,Cisco Control Hub",
    )
  )
    return "Commercial · Cloud";
  return "Manufacturer";
}
export const articles = parse(
  "resources/insights",
  `
meeting-room-design|Designing a modern enterprise meeting room|office|Begin with the hardest conversation the room needs to support. A presentation to colleagues is a different design problem from a negotiation with a remote client.|Seating plan, Pickup zones, Far-end test|Draw every seat, the nearest microphone and the camera angle. Ask a remote listener to identify a quiet speaker at the far end while another person shares a detailed spreadsheet. If the listener struggles, check room reflections and microphone placement before adding gain.|Repeat the call with the partitions open and closed. Record which preset works in each mode, then let a first-time visitor start the meeting unaided. Their first hesitation belongs on the commissioning list.|meeting-rooms unified-communications integrated-workplace
av-over-ip|Understanding AV over IP and networked audio|rack|Bandwidth and timing answer different questions. A link can have spare capacity while audio receivers lose synchronisation.|Sources, Switch uplink, Receivers|Map each source to its receivers. Six 100 Mb/s unicast copies require roughly 600 Mb/s before overhead on a shared link. A multicast design can send one copy across that link when switching and group membership are configured correctly.|Check receiver subscriptions, clock leader selection and packet loss under actual viewing combinations. Disconnect a receiver and verify traffic stops on its port. Record the result before adding more sources.|it-network-cloud meeting-rooms enterprise-broadcast
software-cost|Commercial vs open-source software for modern workplaces|team|A subscription quote is easy to compare. The cost of a restore at midnight is often missing from the comparison.|User scope, Service hours, Exit cost|Price both options against identical retention, support hours and recovery targets. Include upgrades, integration testing and the time to restore a failed database. Count the labour your own staff will still provide.|Ask each supplier for a usable data export. Restore a sample in a clean environment and record any missing history. Add migration effort to the comparison before choosing a platform.|software-platforms digital-workplace managed-services
monitoring|Building a centralised monitoring environment|ops|An unavailable meeting room can generate several alarms. The service desk needs one incident with enough information to act.|Device event, Correlation, Ticket|Give every endpoint a stable site and room identifier. If a switch goes offline, associate downstream alarms with the parent fault. Preserve individual observations for troubleshooting.|Test two failures separately. Disconnect a device, then expire the monitoring credentials. The second case should flag an unknown state. Use the same incident identifier when reporting recovery.|unified-management managed-services ai-automation
live-streaming|Designing an enterprise live streaming architecture|studio|A presenter needs an immediate return feed. An audience member needs uninterrupted playback. Those goals often require different media paths.|Contribution, Encoding, Distribution|Send a low-delay return to the guest and create separate playback variants for viewers. For 200 viewers at 3 Mb/s each, plan for about 600 Mb/s at a shared site connection before overhead if every viewer receives a separate stream.|Rehearse a lost contribution feed. Record how long viewers see an interruption and verify the backup recording includes audio. Check captions again on the final replay.|media-streaming enterprise-broadcast it-network-cloud
automation|Where AI and automation fit into workplace technology|desk|Start with a ticket that engineers handle every week. Separate steps that follow a rule from those that require interpretation.|Event, Draft summary, Human approval|Use a deterministic lookup for the room ID, device and owner. Let a model draft a summary from approved ticket fields. Keep the source record visible so the engineer can spot omissions before forwarding it.|Compare a sample of assisted tickets with the original process. Count incorrect summaries and time spent correcting them. Test a user with limited permissions before adding further document sources.|ai-automation unified-management software-platforms`,
);
export const references = [
  [
    "Microsoft room devices",
    "https://learn.microsoft.com/en-us/microsoftteams/rooms/certified-hardware",
  ],
  [
    "Dante documentation",
    "https://support.getdante.com/hc/en-gb/articles/6530356477599-What-do-network-administrators-need-to-know-about-Dante",
  ],
  ["Grafana licensing", "https://grafana.com/licensing/"],
  ["Zabbix API", "https://www.zabbix.com/documentation/current/en/manual/api"],
  [
    "AWS MediaLive input specifications",
    "https://docs.aws.amazon.com/medialive/latest/ug/input-specification.html",
  ],
  [
    "Amazon Bedrock knowledge bases",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
  ],
];
export const other: Record<string, string> = {
  "technology-ecosystem": "Technology ecosystem",
  "our-approach": "Our approach",
  "open-source-solutions": "Open-source solutions",
  about: "About UnifiedLive",
  contact: "Contact UnifiedLive",
  privacy: "Privacy",
  terms: "Terms",
  resources: "Resources",
  "resources/insights": "Insights",
  "resources/guides": "Technical guides",
  "solution-finder": "Find a solution",
};
export const entries = [...groups.flat(), ...articles];
export const routes = [
  ...Object.keys(other),
  ...names.map((n) => n.toLowerCase()),
  ...entries.map((e) => e.path.slice(1)),
];

export const bySolution = Object.fromEntries(
  solutions.map((s) => [s.id, s]),
) as Record<string, Entry>;
export const familyIds: string[][] = [
  ["integrated-workplace", "meeting-rooms", "unified-communications"],
  ["it-network-cloud", "digital-workplace", "software-platforms"],
  ["digital-signage", "enterprise-broadcast", "media-streaming"],
  ["ai-automation", "unified-management", "managed-services"],
];
