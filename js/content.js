/* ==========================================================================
   CONTENT FILE — the only file you need to edit to update your portfolio.
   --------------------------------------------------------------------------
   • Edit the text between the quotes. Keep the quotes, commas and brackets.
   • To add an item to a list (a job, a project, a skill group), copy an
     existing { ... } block, paste it after a comma, then change the text.
   • To remove an item, delete its whole { ... } block (and its comma).
   • Wrap a word in *asterisks* to highlight it (works in headline fields).
   • Save the file, then refresh index.html in your browser.
   • Leave a value as "" to hide that item (e.g. phone, resume).
   ========================================================================== */

window.SITE = {

  /* ---------- Browser tab + link previews ---------- */
  meta: {
    title: "Mark Jason Efe — Platform Engineer & AI Developer",
    description:
      "Platform Engineer at Five9. I connect contact-center platforms, CRMs and AI assistants into one working flow, and stay through UAT and go-live.",
    siteUrl: "" // after you publish, put the full address here, e.g. "https://markjasonefe.com"
  },

  /* ---------- You ---------- */
  person: {
    name: "Mark Jason T. Efe",
    shortName: "MJ Efe",
    role: "Platform Engineer",
    company: "Five9",
    location: "Metro Manila, Philippines",
    email: "jaysonefe1125@gmail.com",
    phone: "",            // e.g. "+63 930 000 0000" — leave "" to keep it off the public page
    photo: "assets/mark-jason-efe.jpg",
    resume: ""            // e.g. "assets/Mark-Jason-Efe-CV.pdf" — add the PDF to /assets, then set this
  },

  links: {
    linkedin: "https://www.linkedin.com/in/mark-jason-efe-6a42191b9/",
    github: "https://github.com/jaysonefe1125"
  },

  /* ---------- Top of the page ---------- */
  hero: {
    eyebrow: "Platform Engineer · Five9",
    headline: "I make the call, the CRM and the *AI* agree — then stay through go-live.",
    lead:
      "I lead requirements, configuration, training, UAT and rollout for enterprise contact-center customers. On my own time I build LLM assistants that take real actions instead of only answering questions.",
    primaryCta: "See the work",
    secondaryCta: "Email me",
    employers: "Now: Five9   ·   Before: Laivly (IntouchCX), Amdocs"
  },

  /* ---------- The animated trace in the hero ----------
     Each step lights up in turn.
       label  = small tag      title = step name     detail = explanation
       t      = left-hand tag in the dark terminal   log    = monospace line
       isHuman: true  = draws a person icon instead of a dot (optional)
     The same format is used for the KMC project trace further down.         */
  trace: {
    heading: "How a project moves, start to finish",
    tag: "Five9 PS",
    caption: "Five9's six implementation phases, and where I work in each. Terminal lines are illustrative.",
    steps: [
      {
        label: "Initiation",
        title: "Get the right people aligned",
        detail: "Kickoff, project roles and resources, and discovery sessions on the calendar.",
        t: "01",
        log: "kickoff ✓  discovery scheduled"
      },
      {
        label: "Definition",
        title: "Turn goals into requirements",
        detail: "Discovery with the customer, then a business requirements document and call-flow designs they approve.",
        t: "02",
        log: "brd ✓  call flows documented"
      },
      {
        label: "Configuration",
        title: "Build it and test it",
        detail: "IVR, chat, email and SMS channels and CRM integrations configured, then functional testing, training and UAT.",
        t: "03",
        log: "uat ✓  training complete"
      },
      {
        label: "Deployment",
        title: "Go live",
        detail: "A go-live readiness check, then production activation with support while the team takes its first live traffic.",
        t: "04",
        log: "production ✓  go-live support active"
      },
      {
        label: "Adoption",
        title: "Make it stick",
        detail: "Review how the solution performs in production and close gaps in process, training or configuration.",
        t: "05",
        log: "gaps reviewed  adoption ongoing"
      },
      {
        label: "Closing",
        title: "Hand over cleanly",
        detail: "Acceptance, lessons learned, and knowledge transfer to the account and support teams.",
        t: "06",
        log: "acceptance ✓  handed to account team"
      }
    ]
  },

  /* ---------- Selected work ---------- */
  work: {
    heading: "Selected work",
    intro: "Two things I built end to end, and where the rest lives.",

    featured: {
      kicker: "Freelance · 2026 · In active use",
      title: "Kabayan, an AI assistant for Kababayan Multicultural Centre",
      summary:
        "A multilingual support chatbot for a Toronto newcomer-services nonprofit. It answers from the centre's own knowledge base, shows live events, resources, staff and volunteer roles from their Wix site, and hands off to a person — with the full conversation — when it shouldn't answer alone.",
      /* Animated path of one message through the chatbot (same format as hero trace).
         There is no CRM here: the handoff is an email to the centre's staff. */
      trace: {
        heading: "What happens to each message",
        tag: "Kabayan",
        caption: "Simplified from the production message pipeline.",
        steps: [
          {
            label: "Visitor",
            title: "Asks a question on the site",
            detail: "Typed into the chat widget on kababayan.org, in English, Tagalog/Taglish, Spanish or French. Rate limits and length caps apply first.",
            t: "00:00",
            log: "msg.in  lang=tl  len=48"
          },
          {
            label: "Intent check",
            title: "Live content skips the model",
            detail: "Asks about events, resources or volunteering return cards straight from the centre's Wix CMS: no model call, no cost. Crisis keywords go straight to staff.",
            t: "00:01",
            log: "intent=events → wix.cms  model=skipped"
          },
          {
            label: "Retrieval",
            title: "Only relevant knowledge is sent",
            detail: "Scores 18 knowledge sections and sends the 2–6 most relevant, cutting prompt size by up to 87%.",
            t: "00:02",
            log: "rag.select  sections=3"
          },
          {
            label: "AI assistant",
            title: "A grounded answer, with guardrails",
            detail: "Claude by default; OpenAI, Gemini, DeepSeek, Llama or Grok can be swapped in from the admin panel. Hard rules: no legal advice, no invented event dates.",
            t: "00:03",
            log: "llm.answer  provider=anthropic"
          },
          {
            label: "Staff handoff",
            title: "A person gets the whole conversation",
            detail: "If a visitor wants a person, they fill in a short form. Staff receive an email with an AI summary and the transcript, and can reply straight to the visitor.",
            t: "00:04",
            log: "escalate → email  summary+transcript",
            isHuman: true
          }
        ]
      },
      specs: [
        { k: "Languages",  v: "English, Tagalog / Taglish, Spanish, French" },
        { k: "Stack",      v: "Vanilla JS widget · Node.js serverless on Vercel · Vercel KV · Wix CMS APIs · Resend" },
        { k: "Handover",   v: "No-code admin panel, written admin guide, and walkthrough for the client's team" },
        { k: "Guardrails", v: "No immigration legal advice. No invented event dates. Hard rules in every prompt." }
      ],
      links: [
        { label: "See it live on kababayan.org", url: "https://kababayan.org" }
      ]
    },

    others: [
      {
        kicker: "Personal project",
        title: "Self-hosted AI assistant",
        summary:
          "An open-source agent (OpenClaw) running on a Mac mini, powered by my Claude subscription and operated from Telegram. I use it to collect use cases and have it build web apps on request.",
        tags: ["OpenClaw", "Claude", "Telegram", "Agentic development"],
        links: []
      },
      {
        kicker: "GitHub · TypeScript",
        title: "Garage Management System",
        summary: "A garage management web app, deployed on Vercel.",
        tags: ["TypeScript", "Vercel"],
        links: [
          { label: "Live demo", url: "https://garage-management-syste.vercel.app" },
          { label: "Source", url: "https://github.com/jaysonefe1125/Garage-Management-Syste" }
        ]
      },
      {
        kicker: "More",
        title: "Everything else is on GitHub",
        summary: "Smaller experiments and learning projects.",
        tags: [],
        links: [{ label: "github.com/jaysonefe1125", url: "https://github.com/jaysonefe1125" }]
      }
    ]
  },

  /* ---------- Experience (newest first) ---------- */
  experience: {
    heading: "Experience",
    intro: "Support, then SRE-style automation, then implementation of AI and contact-center platforms.",
    jobs: [
      {
        role: "Platform Engineer, Professional Services",
        company: "Five9",
        period: "Jun 2026 – Present",
        summary: "Technical lead on customer implementations, working as Platform Engineer or Solution Architect as PS management assigns.",
        points: [
          "Lead requirements gathering, configuration, product training, UAT and production rollout, on several customer and internal projects at once.",
          "Integrate Five9 with Salesforce, NetSuite and Velocity: API POST/GET to external CRMs, data dips (queries), and integrations that go beyond screen-pops.",
          "Configure Chat, Email and SMS channels, complex IVR flows, and advanced agent scripts with HTML formatting.",
          "Take on escalated implementations that need deeper technical expertise or customer management."
        ]
      },
      {
        role: "Enterprise Configuration Specialist",
        company: "Laivly (IntouchCX)",
        period: "Feb 2024 – Jun 2026",
        summary: "Client-facing implementation of AI-powered agent-assist, translating business workflows into configuration.",
        points: [
          "Planned, configured, tested and deployed AI workflows for case routing, escalation handling, ticket resolution and agent assistance.",
          "Integrated with Salesforce and Zendesk for transcript summaries, AI-generated responses and structured case-note population.",
          "Ran API tests to validate data flow between the AI platform, CRMs and enterprise applications. Tuned prompts and workflow logic per client.",
          "Owned each rollout from requirements through UAT, go-live and post-launch stabilisation, plus Tier 3 configuration support."
        ]
      },
      {
        role: "Software Developer / L2 Application Support",
        company: "Amdocs Philippines",
        period: "Mar 2022 – Feb 2024",
        summary: "Production support for large-scale enterprise applications, with an SRE focus on removing repeat incidents.",
        points: [
          "Held availability and SLA targets: worked incidents with L3 engineering, shipped patches and hotfixes.",
          "Wrote shell scripts and cron jobs for data extraction, config updates, reporting and deployments, plus self-healing processes to cut incident volume.",
          "Built Grafana and Splunk dashboards and alerts on business, service and application KPIs to catch problems before outages.",
          "Wrote and tuned SQL across MySQL, PostgreSQL and Oracle for incident analysis and reporting."
        ]
      },
      {
        role: "IT Support",
        company: "Majestic Press Inc. / Majestic Press Packaging Corp",
        period: "Earlier career",
        summary: "All-round IT for a print and packaging business.",
        points: [
          "Designed and built internal systems, including a QR-based asset management tool for tracking and accountability.",
          "Ran the service desk and administered servers, NAS, LAN/WAN, firewall, VPN and Active Directory. Delivered cybersecurity awareness training."
        ]
      }
    ]
  },

  /* ---------- Skills, grouped ---------- */
  skills: {
    heading: "What I work with",
    intro: "Grouped by the job they do, not by how often they appear on a résumé.",
    groups: [
      {
        title: "AI & LLM engineering",
        items: ["RAG", "AI agents & tool/API triggers", "Prompt engineering", "Multi-provider model layers", "Token & context management", "Claude Code · Anthropic API", "OpenAI · Gemini", "Ollama (local models)"]
      },
      {
        title: "Contact center & CRM",
        items: ["Five9", "IVR & call routing", "Chat · Email · SMS", "Agent scripts (HTML)", "Salesforce", "NetSuite · Velocity", "Zendesk", "Astute · Inconcert"]
      },
      {
        title: "Integration & APIs",
        items: ["REST APIs", "API POST / GET design", "Data dips (queries)", "Postman", "CRM integrations", "Webhooks & Telegram bots"]
      },
      {
        title: "Delivery & process",
        items: ["Requirements gathering", "UAT coordination", "Go-live readiness", "Customer training", "Stakeholder communication", "Process documentation", "Agile", "Jira · ServiceNow · Monday"]
      },
      {
        title: "Automation & development",
        items: ["JavaScript · HTML · CSS", "PHP · C#", "Shell scripting · cron", "Power Automate", "CI/CD pipelines", "Git"]
      },
      {
        title: "Systems, data & observability",
        items: ["Linux (Ubuntu, CentOS, Alpine, Debian ARM)", "Windows Server · Active Directory", "AWS · Vercel · Firebase", "Fortigate · SSH", "Grafana · Splunk", "MySQL · PostgreSQL · Oracle"]
      }
    ]
  },

  /* ---------- About + education ---------- */
  about: {
    heading: "About",
    paragraphs: [
      "I'm an implementation and platform engineer who started in production support and kept moving closer to the customer. That path shows in how I work: I read the logs, write the scripts, and also sit in the requirements call.",
      "Today I turn business requirements into working configuration for Five9 customers, connect it to the CRMs they already use, and run UAT and go-live with them. Outside work I build LLM-based assistants, from RAG chatbots to a self-hosted agent, using AI-assisted development throughout."
    ],
    principles: [
      { title: "Requirements first",  text: "Most integration problems start as unclear requirements. I pin down what 'done' looks like before I configure anything." },
      { title: "Test like the user",  text: "UAT scripts mirror what agents and customers actually do, so go-live has few surprises." },
      { title: "Leave it documented", text: "Every handover includes the guide I'd want to receive: what it does, how to change it, what not to touch." }
    ],
    education: {
      school: "The National Teachers College",
      degree: "BS Information Technology",
      notes: ["Dean's Lister (2nd year)", "3rd place, Android app project", "Software Development and Research Group member (2019)"]
    }
  },

  /* ---------- Bottom of the page ---------- */
  contact: {
    heading: "Have a platform to wire up, or an assistant to build?",
    text: "Email is the fastest way to reach me. Tell me what you're connecting and what 'working' needs to look like.",
    footerNote: "Built by hand with HTML, CSS and one content file."
  }
};
