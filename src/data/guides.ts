// A worked example and a field check accompany each article in site.ts.
export const guides: Record<
  string,
  { discipline: string; sections: string[][] }
> = {
  "meeting-room-design": {
    discipline: "audiovisual",
    sections: [
      [
        "Design from the remote seat",
        "Mark the chairs on a floor plan and identify the person furthest from the camera. If the room is long and narrow, a wide shot that includes everyone can leave the far speaker too small to read. Compare a tighter preset with a second camera before deciding on equipment. Test the view with the blinds open at the time of day the team usually meets.",
      ],
      [
        "Separate speech from presentation audio",
        "Run a call with the air conditioning operating. Let the remote listener hear speech from the ends and sides of the table. Then play a video with sound and ask someone in the room to interrupt. If the far end hears their own voice returning, have the engineer trace the echo reference and loudspeaker path. Raising every microphone level can also raise room noise.",
      ],
      [
        "Specify a room people can use",
        "Choose a native room system, a laptop connection or both. Confirm the exact platform, peripheral and firmware combination against the current equipment list. Leave a labelled guest cable within reach, test the path back to the room system and record a known working configuration. Put an owner and a review date on the quick-start sheet.",
      ],
    ],
  },
  "av-over-ip": {
    discipline: "network-infrastructure",
    sections: [
      [
        "Count traffic at the bottleneck",
        "Draw the switch ports on both sides of each uplink. Record stream rate, direction and the maximum number of simultaneous destinations beyond that link. A feed consumed by six screens on the source switch has a different effect from six screens across a building. Add overhead and other traffic before deciding how much capacity is left.",
      ],
      [
        "A clock problem can sound like a network problem",
        "Audio devices need a shared sense of time. In a Dante installation, check which device leads the clock and whether the others remain synchronised. Watch the receiver during a controlled change of leader. A steady utilisation chart alone cannot tell you if samples arrived inside the receiver’s timing window.",
      ],
      [
        "Prove multicast behaviour",
        "Ask the network team to identify where group membership is tracked and which device sends membership queries. In a lab, subscribe two receivers, then remove one. Verify traffic on the receiver ports and the shared path before and after the change. Document the normal state so support can compare it with a future incident.",
      ],
    ],
  },
  "software-cost": {
    discipline: "digital-workplace",
    sections: [
      [
        "Separate the licence from the operating model",
        "A supplier can charge to host an open-source application. Commercial software can also run in your own environment. Write down the exact edition, the extensions in use and the organisation responsible for patches. For example, Grafana publishes different licensing terms for parts of its software. Check the components you intend to deploy.",
      ],
      [
        "Build a comparable baseline",
        "Give both proposals the same users, sites, data volumes and recovery expectations. Put implementation, hardware and migration costs in one column. Put subscriptions, administration, backup, hosting and support in another. Multiply only the recurring column by the comparison period. Change one assumption at a time to find which costs could reverse the decision.",
      ],
      [
        "Rehearse a change of supplier",
        "Export a small team’s files, permissions, comments and audit history. Import the result elsewhere and ask the team to find an old decision. A directory of files may look complete while the context needed to interpret them is missing. Budget for the person who will reconcile those records and agree who deletes the old copy.",
      ],
    ],
  },
  monitoring: {
    discipline: "managed-operations",
    sections: [
      [
        "Start with a useful incident",
        "Imagine a board meeting starting in ten minutes. A dashboard showing a green computer icon does little for the organiser if the camera is disconnected. Define what a ready room means, which components expose those signals and when a human needs to check the room.",
      ],
      [
        "Make ownership part of the inventory",
        "Tie the physical room, meeting account, switch port and service contract to one record. For each signal, document its source, last update, normal range and support owner. An authorised Zabbix API connection can supply monitoring records to a service desk. Validate permissions and field mappings against the installed version before enabling ticket updates.",
      ],
      [
        "Avoid a flood of tickets",
        "Give each incident a stable reference that follows it from detection to recovery. During a planned switch restart, gather the downstream camera and display observations under the network incident. Check those devices again when the switch returns. A camera that stays offline still needs attention.",
      ],
    ],
  },
  "live-streaming": {
    discipline: "enterprise-media",
    sections: [
      [
        "Follow two people through the event",
        "A remote guest needs cues quickly enough to answer the presenter. A viewer on a congested connection needs a stream that can tolerate short interruptions. Give the guest a separate return path with their own microphone removed. Let the audience player buffer and select a suitable rendition.",
      ],
      [
        "Write down every handover",
        "Record the programme format at the mixer, the encoder input, the contribution feed and the distribution service. Match codec, resolution and bitrate to the receiving channel. A high quality studio monitor cannot show you a missing audio track downstream. Assign a person outside the production network to watch the audience player.",
      ],
      [
        "Plan for the busiest site",
        "Estimate viewers per office as well as total attendance. Compare the busiest office demand with available bandwidth during ordinary working hours. Test a second viewing quality and, where supported, local distribution. Include captions, sign-in and the recording in the rehearsal so the backup experience is usable.",
      ],
    ],
  },
  automation: {
    discipline: "ai-automation",
    sections: [
      [
        "Choose the smallest useful task",
        "Consider an engineer reading a long incident history before calling a site. The room identifier and warranty status should come from the asset system. A draft summary of previous symptoms may save reading time. Keep those two operations separate so the engineer can see which statements need checking.",
      ],
      [
        "Constrain retrieval before drafting",
        "Select an approved set of service records and documents. Search within the permissions of the person making the request. A retrieval system such as a Bedrock knowledge base can provide source material, but the workflow still needs to handle stale documents, conflicting instructions and missing evidence. Show source links beside the draft.",
      ],
      [
        "Define when to stop",
        "If the incident has no asset match, send it to a person for identification. If the model suggests an action, require review before the system changes a device or contacts a customer. Compare a trial with the current process on time to resolution, corrections and missed escalations. Keep the manual route available.",
      ],
    ],
  },
};
export const deployment: Record<string, string> = {
  "integrated-workplace":
    "Stage room profiles locally and use the chosen collaboration cloud for meetings. Compare vendor monitoring with a Zabbix installation for network devices that expose health data.",
  "meeting-rooms":
    "Compare a Teams or Zoom room with a laptop connection and a self-hosted Jitsi meeting. Test screen sharing, camera control and guest access separately for each mode.",
  "unified-communications":
    "Compare cloud calling with a managed Asterisk deployment. Check number portability, carrier support and how calls are routed if a site loses its connection.",
  "it-network-cloud":
    "Keep latency-sensitive media on site. Compare a Proxmox VE cluster with hosted compute on AWS or Azure for applications that can tolerate a remote dependency.",
  "digital-workplace":
    "Compare a Microsoft 365 tenant with Nextcloud and Collabora Online. Pilot a shared folder with external users, then test permission changes and recovery.",
  "software-platforms":
    "Run a representative process on managed software and a self-hosted alternative. Compare an existing SharePoint site with a BookStack knowledge base for publishing controlled documentation.",
  "digital-signage":
    "Compare a managed signage platform with an Anthias player for local content. Test the required media formats and how an operator replaces an offline player.",
  "enterprise-broadcast":
    "Compare a vMix workstation with OBS Studio for a portable production. Test camera inputs, guest audio and recording on the hardware that will travel.",
  "media-streaming":
    "A local FFmpeg process can prepare a recording while a hosted encoder produces audience streams. Test compatibility and capacity at the handover between them.",
  "ai-automation":
    "Compare a managed model API with local inference through vLLM. Check model licences, where document text travels and how a reviewer can reject a draft.",
  "unified-management":
    "Combine vendor portals with Zabbix checks or Grafana views. Remote control depends on device interfaces, permissions and licensing. Agree which tool owns each incident.",
  "managed-services":
    "Compare a hosted service desk with a managed GLPI installation. Confirm who maintains the platform, owns the asset records and receives escalation calls.",
};
export const engineering: Record<string, string> = {
  audiovisual:
    "Supply a signal drawing, rack elevations and a record of the room settings. Check each input through to the display, including the return audio path, assistive listening and the default state after a restart.",
  "unified-communications":
    "Record the number plan and call routes. Test inbound, outbound, transferred and forwarded calls across the carrier boundary. Keep signalling traces separate from the media checks and document a rollback route for the migration window.",
  "network-infrastructure":
    "Record port roles, power demand, multicast subscriptions and clock sources. Compare link utilisation with the busiest intended mix of meetings and media streams. Rehearse a controlled failover and confirm how long each service takes to recover.",
  "digital-workplace":
    "Map user groups to application roles, device policy and file access. Run a join, role change and departure with a test identity. Capture evidence of which sessions and sharing permissions persist after access changes.",
  "digital-signage":
    "Map each screen to its player, content group, orientation and fallback playlist. Disconnect a test player from its feed. Record what remains visible and when the latest programme returns after reconnection.",
  "enterprise-media":
    "Document source formats, audio channel assignments, timing references and the encoding ladder. Measure the presenter return and audience playback separately. Include a short recorded segment with captions as an acceptance sample.",
  "ai-automation":
    "Document the trigger, data sources, permitted actions and approval owner. Test expired authorisation, missing records, conflicting documents and duplicate events. Compare a sample of proposed actions with the result a reviewer expected.",
  "managed-operations":
    "Deliver a device inventory, signal definitions, escalation rules and the service desk mapping. Verify recovery against the original incident. Confirm how an operator distinguishes a failed collector from a widespread equipment outage.",
};
