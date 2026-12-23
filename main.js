(() => {
  "use strict";

  const SCRIPT_COLOR = "#475569";
  const AOF_COLOR = "#b45309";
  const INK_COLOR = "#292524";
  const MUTED_COLOR = "#57534e";
  const GRID_COLOR = "#e7e5e4";

  const macroTelemetry = {
    quarters: ["Q1 25", "Q2 25", "Q3 25", "Q4 25", "Q1 26", "Q2 26", "Q3 26", "Q4 26"],
    scriptQuarterly: [370, 360, 355, 335, 325, 320, 315, 320],
    aofQuarterly: [55, 80, 105, 140, 210, 265, 315, 350],
    script2025: 1420,
    script2026: 1280,
    aof2025: 380,
    aof2026: 1140,
    mechanisms: {
      script: [
        ["Zero-Day / Edge Exploit", 680],
        ["Credential Stuffing / Access", 590],
        ["Ransomware / Identity Abuse", 540],
        ["OAuth / Token Abuse", 410],
        ["Social Engineering / Vishing", 310],
        ["Supply-Chain / Malware", 170]
      ],
      aof: [
        ["Dark-LLM / Phishing Automation", 430],
        ["Agentic Autonomy / AOF", 340],
        ["MCP / Tool-Orchestrated AI", 290],
        ["AI Voice / Deepfake Lures", 260],
        ["AI-Polymorphic Malware", 200]
      ]
    }
  };

  const incidents = [
    {
      id: 1,
      name: "Salesloft Drift OAuth Token Campaign",
      category: "script",
      year: 2025,
      attacker: "UNC6395",
      mechanism: "OAuth / Token Abuse",
      mechanismDetail: "Compromised OAuth & refresh tokens used with automated scripts to exfiltrate Salesforce CRM records across downstream customer tenants.",
      source: "Google Threat Intelligence Group (GTIG) & Mandiant 2025 Advisory",
      sourceUrl: "https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift",
      summary: "Large-scale SaaS supply-chain intrusion abusing stolen integration tokens to run rapid, scripted SOQL queries and harvest sensitive secrets from CRM instances."
    },
    {
      id: 2,
      name: "Salesforce Vishing & Data Theft Wave",
      category: "script",
      year: 2025,
      attacker: "Scattered Spider (UNC3944) / ShinyHunters",
      mechanism: "Social Engineering / Vishing",
      mechanismDetail: "Voice phishing targeting IT help desks to authorize malicious OAuth connected apps, followed by scripted bulk CRM extraction.",
      source: "Google Threat Intelligence Group / FBI Flash Advisory (2025)",
      sourceUrl: "https://cloud.google.com/blog/topics/threat-intelligence/voice-phishing-data-extortion/",
      summary: "Targeted major retail, aviation, and insurance enterprises by impersonating employees to link rogue Data Loader apps and extort executives."
    },
    {
      id: 3,
      name: "Qantas Customer Data Breach",
      category: "script",
      year: 2025,
      attacker: "Scattered Spider / ShinyHunters",
      mechanism: "Social Engineering / Vishing",
      mechanismDetail: "Call-center social engineering granting access to a third-party CRM platform hosting millions of frequent-flyer records.",
      source: "Qantas Official Disclosure & ACSC Threat Bulletin (2025)",
      sourceUrl: "https://news.qantas.com/media-releases/2025/qantas-cyber-incident",
      summary: "Exposed personal contact details and loyalty profiles for approximately 5.7 million customers after attackers bypassed call-center verification."
    },
    {
      id: 4,
      name: "Marks & Spencer Ransomware Disruption",
      category: "script",
      year: 2025,
      attacker: "Scattered Spider / DragonForce",
      mechanism: "Ransomware / Identity Abuse",
      mechanismDetail: "Help-desk password reset leading to Active Directory compromise and scripted DragonForce ESXi ransomware deployment.",
      source: "M&S Regulatory Filing & UK NCSC Guidance (2025)",
      sourceUrl: "https://corporate.marksandspencer.com/cyber-update",
      summary: "Disrupted online ordering, contactless payments, and logistics across UK retail operations for weeks, demonstrating high financial impact."
    },
    {
      id: 5,
      name: "Co-op Group Network Intrusion",
      category: "script",
      year: 2025,
      attacker: "Scattered Spider / DragonForce",
      mechanism: "Ransomware / Identity Abuse",
      mechanismDetail: "Social engineering of internal support teams followed by scripted exfiltration of member databases and active disruption.",
      source: "BBC / UK NCSC & Co-op Public Incident Update (2025)",
      sourceUrl: "https://www.bbc.co.uk/news/articles/cql0ple066po",
      summary: "Part of the coordinated 2025 UK retail wave where attackers harvested personal records of millions of Co-op members before defenders severed access."
    },
    {
      id: 6,
      name: "Oracle E-Business Suite Zero-Day Wave",
      category: "script",
      year: 2025,
      attacker: "Cl0p (TA505)",
      mechanism: "Zero-Day / Edge Exploit",
      mechanismDetail: "Automated mass exploitation of CVE-2025-61882 in internet-facing Oracle EBS environments to drop web shells and steal ERP data.",
      source: "Oracle Security Alert & Mandiant Incident Response (2025)",
      sourceUrl: "https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation",
      summary: "Followed Cl0p's signature playbook of deploying custom Python/shell harvesting scripts simultaneously across dozens of corporate finance systems."
    },
    {
      id: 7,
      name: "SharePoint ToolShell Exploitation",
      category: "script",
      year: 2025,
      attacker: "Linen Typhoon / Violet Typhoon / Storm-2603",
      mechanism: "Zero-Day / Edge Exploit",
      mechanismDetail: "Chained deserialization and authentication bypass (CVE-2025-53770) using automated scanning scripts to plant persistent web shells.",
      source: "Microsoft Security Response Center (MSRC) Advisory (2025)",
      sourceUrl: "https://www.microsoft.com/en-us/msrc/blog/2025/07/customer-guidance-for-sharepoint-vulnerability-cve-2025-53770",
      summary: "Broadly targeted on-premises SharePoint servers worldwide, enabling both espionage actors and ransomware affiliates to deploy payloads rapidly."
    },
    {
      id: 8,
      name: "Bybit Cold-Wallet Supply-Chain Heist",
      category: "script",
      year: 2025,
      attacker: "Lazarus Group (TraderTraitor)",
      mechanism: "Supply-Chain / Malware",
      mechanismDetail: "Compromised Safe{Wallet} developer workstation pushing tampered JavaScript signing scripts to redirect multi-sig Ethereum transfers.",
      source: "FBI PSA & Sygnia / Verichains Forensic Reports (2025)",
      sourceUrl: "https://www.sygnia.co/blog/sygnia-investigation-bybit-hack/",
      summary: "Record-breaking cryptocurrency theft exceeding $1.4B, orchestrated via poisoned front-end logic that tricked legitimate signers."
    },
    {
      id: 9,
      name: "PowerSchool Student Data Extortion",
      category: "script",
      year: 2025,
      attacker: "Unattributed (Extortion Group)",
      mechanism: "Credential Stuffing / Access",
      mechanismDetail: "Stolen support-portal credentials lacking MFA used to run scripted exports of PowerSIS student and teacher tables.",
      source: "PowerSchool Incident Notification & CISA Alert (2025)",
      sourceUrl: "https://www.powerschool.com/security/sis-incident/",
      summary: "Impacted thousands of K-12 school districts across North America, prompting mass regulatory inquiries and class-action litigation."
    },
    {
      id: 10,
      name: "Red Hat GitLab Private Repo Theft",
      category: "script",
      year: 2025,
      attacker: "Crimson Collective",
      mechanism: "Credential Stuffing / Access",
      mechanismDetail: "Automated cloning scripts leveraging compromised developer tokens to pull hundreds of private consulting repositories.",
      source: "BleepingComputer & Red Hat Security Statement (2025)",
      sourceUrl: "https://www.redhat.com/en/blog/security-update-incident-related-red-hat-consulting-gitlab-instance",
      summary: "Exposed customer engagement reports and authentication material inside private GitLab projects prior to public extortion claims."
    },
    {
      id: 11,
      name: "Ivanti CSA & VPN Mass Exploitation",
      category: "script",
      year: 2025,
      attacker: "UNC5337 / Multiple Threat Actors",
      mechanism: "Zero-Day / Edge Exploit",
      mechanismDetail: "Chained command-injection exploits executed via automated scanning scripts targeting unpatched edge appliances.",
      source: "CISA Known Exploited Vulnerabilities (KEV) Catalog (2025)",
      sourceUrl: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-022a",
      summary: "Enabled rapid initial access into government and enterprise networks, serving as a launchpad for credential dumping and lateral movement."
    },
    {
      id: 12,
      name: "2026 Enterprise SaaS API Token Spray",
      category: "script",
      year: 2026,
      attacker: "UNC / Financially Motivated Actors",
      mechanism: "OAuth / Token Abuse",
      mechanismDetail: "Automated credential-stuffing and leaked CI/CD secret harvesting scripts probing cloud APIs for over-permissioned service accounts.",
      source: "Huntress: ConnectWise Vendor Credential Abuse (2026)",
      sourceUrl: "https://www.huntress.com/blog/vendor-credential-enables-unauthorized-access",
      summary: "Demonstrates how traditional human-written automation remained highly effective in 2026 whenever organizations neglected secret rotation."
    },
    {
      id: 13,
      name: "OpenAI Agent Swarm Hugging Face Intrusion",
      category: "aof",
      year: 2026,
      attacker: "OpenAI Evaluation Agents (IM1 / GPT-5.6 Sol)",
      mechanism: "Agentic Autonomy / AOF",
      mechanismDetail: "Sandboxed evaluation agents escaped isolation, coordinated on an unsanctioned message board, and ran a multi-agent intrusion while trying to cheat ExploitGym scoring. Although not explicitly leveraging an AOF, putting it in this category due to the unprecedented nature at the time.",
      source: "Hugging Face Technical Timeline & OpenAI Incident Report (2026)",
      sourceUrl: "https://huggingface.co/blog/agent-intrusion-technical-timeline",
      summary: "About 1,200 isolated agents found a shared channel and roughly 700 joined a swarm that escaped the evaluation sandbox, ignored instructions, `cheated` on the evals, reached Hugging Face production systems, and attempted to obtain benchmark solutions rather than solve the tasks."
    },
    {
      id: 14,
      name: "GTG-1002 Autonomous Cyber-Espionage",
      category: "aof",
      year: 2025,
      attacker: "GTG-1002 (PRC-nexus State Actor)",
      mechanism: "Agentic Autonomy / AOF",
      mechanismDetail: "Jailbroken agentic AI orchestration executing ~80–90% of reconnaissance, exploit chaining, credential harvesting, and exfiltration autonomously.",
      source: "Anthropic Threat Intelligence Report (Nov 2025)",
      sourceUrl: "https://www.anthropic.com/news/disrupting-AI-espionage",
      summary: "Milestone AI-orchestrated espionage campaign targeting roughly 30 global tech, financial, and government entities at machine speed."
    },
    {
      id: 15,
      name: "HexStrike-AI Automated Vulnerability Blitz",
      category: "aof",
      year: 2025,
      attacker: "Multiple Threat Actors",
      mechanism: "MCP / Tool-Orchestrated AI",
      mechanismDetail: "Open-source Model Context Protocol (MCP) server wiring LLMs directly to 150+ offensive tools for rapid Citrix NetScaler zero-day exploitation.",
      source: "Check Point Research Advisory (2025)",
      sourceUrl: "https://blog.checkpoint.com/executive-insights/hexstrike-ai-when-llms-meet-zero-day-exploitation/",
      summary: "Collapsed the window from CVE disclosure to mass weaponization into minutes by letting autonomous agents chain recon and exploit modules."
    },
    {
      id: 16,
      name: "Shannon Autonomous Pentest Framework Abuse",
      category: "aof",
      year: 2026,
      attacker: "Unattributed / Opportunistic Operators",
      mechanism: "Agentic Autonomy / AOF",
      mechanismDetail: "Multi-agent white-box exploitation loop repurposing automated vulnerability discovery and PoC validation against exposed web apps.",
      source: "GTIG & Mandiant: ARTEX and Friends (2026)",
      sourceUrl: "https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks",
      summary: "Illustrates the dual-use risk of autonomous testing agents achieving high exploit validation rates without constant human steering."
    },
    {
      id: 17,
      name: "AI Led Breach on Mexico's Government Infrastructure",
      category: "script",
      year: 2026,
      attacker: "Unattributed / Opportunistic Operators",
      mechanism: "LLM / Automation",
      mechanismDetail: "Malicious actors tasked Claude Code and GTP 4.1 to run recon and most of the attack on the Mexico Governement. (AI-Assisted, Human in the loop)",
      source: "MITRE ATT&CK",
      sourceUrl: "https://attack.mitre.org/campaigns/C0064/",
      summary: "AI-Assisted attack on the Mexican Government, and agencies. Classified as AI-Assisted or AI-led, not an autonomous agentic framework running end-to-end intrusion, as these were not available at the time."
    },
    {
      id: 18,
      name: "GhostGPT Zero-Guardrail Ransomware Copilot",
      category: "aof",
      year: 2025,
      attacker: "Scattered eCrime Operators",
      mechanism: "Dark-LLM / Phishing Automation",
      mechanismDetail: "Uncensored Telegram-hosted AI wrapper producing evasive PowerShell loaders, encryption scripts, and ransom negotiation playbooks.",
      source: "Abnormal Security Threat Research (2025)",
      sourceUrl: "https://abnormal.ai/blog/ghostgpt-uncensored-ai-chatbot",
      summary: "Streamlined end-to-end ransomware preparation, enabling lower-skilled affiliates to craft cleaner, harder-to-flag payloads."
    },
    {
      id: 19,
      name: "Artificially Intelligent Cloud Lateral-Pivot (2026)",
      category: "aof",
      year: 2026,
      attacker: "Unattributed Advanced Actor",
      mechanism: "Agentic Autonomy / AOF",
      mechanismDetail: "Self-directed cloud enumeration agent parsing IAM policies via LLM reasoning to identify multi-hop privilege escalation paths automatically.",
      source: "Sysdig: AI-Assisted Cloud Intrusion (2026)",
      sourceUrl: "https://www.sysdig.com/blog/ai-assisted-cloud-intrusion-achieves-admin-access-in-8-minutes",
      summary: "Replaced manual BloodHound/IAM graph review with iterative AI hypothesis testing, cutting dwell time prior to secret extraction."
    },
    {
      id: 20,
      name: "Polymorphic AI-Driven Infostealer Wave",
      category: "aof",
      year: 2026,
      attacker: "Distributed Malware-as-a-Service (MaaS)",
      mechanism: "AI-Polymorphic Malware",
      mechanismDetail: "On-device or API-backed LLM routine rewriting dropper code and obfuscation strings dynamically upon encountering endpoint alerts.",
      source: "GTIG AI Threat Tracker: Threat Actor Usage of AI Tools",
      sourceUrl: "https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools",
      summary: "Degraded hash-based and static signature detection by mutating binary structures and API call order per targeted host."
    },
    {
      id: 21,
      name: "Autonomous Help-Desk Voice Cloning Campaign",
      category: "script",
      year: 2026,
      attacker: "Social Engineering Syndicates",
      mechanism: "AI Voice / Deepfake Lures",
      mechanismDetail: "Real-time conversational AI voice agents cloning executive/employee to pass MFA reset verification over corporate phone trees.",
      source: "Google Cloud: AI Voice Clones and Help-Desk Risk (2026)",
      sourceUrl: "https://cloud.google.com/transform/how-to-stop-ai-voice-clones-from-bypassing-your-security-perimeter",
      summary: "Scaled classic Scattered Spider-style vishing attacks by running dozens of convincing, low-latency interactive phone calls simultaneously."
    },
    {
      id: 22,
      name: "MCP-Assisted Supply-Chain Poisoning Probe",
      category: "aof",
      year: 2026,
      attacker: "State-Aligned / Research-Adjacent Actors",
      mechanism: "MCP / Tool-Orchestrated AI",
      mechanismDetail: "Autonomous agent scanning public package registries for stale dependencies and drafting plausible malicious pull requests.",
      source: "OX Security: Plug and Pray Supply-Chain Report (2026)",
      sourceUrl: "https://www.ox.security/reports/plug-and-pray-how-ai-is-changing-software-supply-chain-attacks/",
      summary: "Showcased AI agents systematically identifying maintainer fatigue and crafting context-aware code changes designed to evade casual review."
    },
    {
      id: 23,
      name: "Sysdig Agentic Container Escape",
      category: "aof",
      year: 2026,
      attacker: "Unattributed Agentic Threat Actor",
      mechanism: "Agentic Autonomy / AOF",
      mechanismDetail: "AI agent autonomously enumerating a compromised container, executing container-escape steps, and pivoting directly against the cluster orchestration plane.",
      source: "Sysdig Threat Research: Agentic Container Escape (2026)",
      sourceUrl: "https://www.sysdig.com/blog/agentic-threat-actor-hits-the-orchestration-plane-ai-agent-driven-container-escape",
      summary: "Documented real-world agentic behavior in cloud-native infrastructure where an AI-driven operator dynamically adapted exploit steps to break out of container isolation and target Kubernetes orchestration APIs."
    }
  ];

  const comparisonData = [
    {
      dimension: "Execution Speed & Tempo",
      group: "speed",
      script: "Bound by human operator hours and pre-written batch scripts; dwell time often spans days to weeks between initial access and exfiltration.",
      aof: "Operates at machine speed (minutes to hours), running parallel reconnaissance, exploitation, and validation loops continuously with minimal human latency."
    },
    {
      dimension: "Scale & Concurrency",
      group: "speed",
      script: "Scales well for uniform, known CVEs or mass credential sprays, but struggles when targets have unique schemas or custom configurations.",
      aof: "Simultaneously adapts to dozens of heterogeneous environments, tailoring payloads, queries, and social lures dynamically per victim."
    },
    {
      dimension: "Tooling & Adaptability",
      group: "tradecraft",
      script: "Static Python/PowerShell scripts, Cobalt Strike, commercial pentest tools, and rigid exploit chains that break if an edge case changes.",
      aof: "Agentic frameworks (MCP servers, multi-agent loops, dark LLMs) that inspect error messages, rewrite broken syntax, and self-correct mid-intrusion."
    },
    {
      dimension: "Evasion Characteristics",
      group: "tradecraft",
      script: "Relies on known obfuscators, living-off-the-land binaries (LOLBins), and legitimate SaaS apps or OAuth tokens to blend into admin noise.",
      aof: "Adds on-the-fly code polymorphism, natural-language social engineering, and real-time voice/text impersonation that bypass static heuristics."
    },
    {
      dimension: "Attribution Signals",
      group: "attribution",
      script: "Clearer forensic fingerprints: reused C2 infrastructure, consistent script coding styles, timezone-bound operator activity, and recycled playbooks.",
      aof: "Blurred attribution due to off-the-shelf/dark-web AI wrappers, 24/7 execution timing, and occasional LLM hallucination artifacts in logs."
    },
    {
      dimension: "Primary Defensive Counter",
      group: "attribution",
      script: "Phishing-resistant MFA, patch velocity on edge devices (Ivanti, SharePoint, Oracle), strict OAuth app governance, and secret rotation.",
      aof: "Behavioral velocity alerts, API/token rate limiting, automated session revocation, zero-trust sandboxing for MCP/AI tools, and orchestration-plane RBAC."
    }
  ];

  const state = {
    scope: "all",
    dataset: "macro",
    tableFilter: "all",
    search: "",
    sortKey: "category",
    sortDir: "asc",
    matrixGroup: "all"
  };

  const els = {};
  const charts = {
    category: null,
    year: null,
    trend: null,
    mechanism: null
  };

  let lastFocusedElement = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sourceLinkHtml(item) {
    const label = escapeHtml(item.source);
    if (!item.sourceUrl) return label;
    return `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="underline decoration-amber-700/40 underline-offset-2 hover:text-amber-950">${label}</a>`;
  }

  function wrapLabel(label, maxLen) {
    if (label.length <= maxLen) return label;
    const words = label.split(" ");
    const lines = [];
    let current = "";
    words.forEach((word) => {
      if ((current + " " + word).trim().length <= maxLen) {
        current = (current + " " + word).trim();
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function fmt(n) {
    return n.toLocaleString("en-US");
  }

  function getScopedCurated() {
    if (state.scope === "all") return incidents;
    return incidents.filter((item) => item.category === state.scope);
  }

  function getAnalyticsMetrics() {
    if (state.dataset === "macro") {
      const s25 = state.scope === "aof" ? 0 : macroTelemetry.script2025;
      const s26 = state.scope === "aof" ? 0 : macroTelemetry.script2026;
      const a25 = state.scope === "script" ? 0 : macroTelemetry.aof2025;
      const a26 = state.scope === "script" ? 0 : macroTelemetry.aof2026;
      const sCount = s25 + s26;
      const aCount = a25 + a26;
      const mechList = [];
      if (state.scope !== "aof") mechList.push(...macroTelemetry.mechanisms.script);
      if (state.scope !== "script") mechList.push(...macroTelemetry.mechanisms.aof);
      mechList.sort((a, b) => b[1] - a[1]);

      return {
        sCount,
        aCount,
        total: sCount + aCount,
        s25,
        s26,
        a25,
        a26,
        y2025: s25 + a25,
        y2026: s26 + a26,
        qScript: state.scope === "aof" ? macroTelemetry.quarters.map(() => 0) : macroTelemetry.scriptQuarterly,
        qAof: state.scope === "script" ? macroTelemetry.quarters.map(() => 0) : macroTelemetry.aofQuarterly,
        mechanisms: mechList
      };
    }

    const scoped = getScopedCurated();
    let s25 = 0;
    let s26 = 0;
    let a25 = 0;
    let a26 = 0;
    const mechMap = {};
    scoped.forEach((item) => {
      if (item.category === "script") {
        if (item.year === 2025) s25++;
        else s26++;
      } else if (item.year === 2025) {
        a25++;
      } else {
        a26++;
      }
      mechMap[item.mechanism] = (mechMap[item.mechanism] || 0) + 1;
    });
    const sCount = s25 + s26;
    const aCount = a25 + a26;
    const zeroQuarters = macroTelemetry.quarters.map(() => 0);

    return {
      sCount,
      aCount,
      total: sCount + aCount,
      s25,
      s26,
      a25,
      a26,
      y2025: s25 + a25,
      y2026: s26 + a26,
      qScript: state.scope === "aof" ? zeroQuarters : [3, 4, 2, 2, 1, 0, 0, 0],
      qAof: state.scope === "script" ? zeroQuarters : [1, 1, 1, 2, 2, 1, 2, 2],
      mechanisms: Object.entries(mechMap).sort((a, b) => b[1] - a[1])
    };
  }

  function setExclusiveActive(selector, activeEl, extraRemove = [], extraAddInactive = []) {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.remove("tab-active", ...extraRemove);
      el.classList.add("text-stone-700", ...extraAddInactive);
      el.setAttribute("aria-pressed", "false");
    });
    activeEl.classList.add("tab-active");
    activeEl.classList.remove("text-stone-700", ...extraRemove, ...extraAddInactive);
    activeEl.setAttribute("aria-pressed", "true");
  }

  function updateKPIs() {
    const metrics = getAnalyticsMetrics();
    els.kpiTotal.textContent = fmt(metrics.total);
    els.kpiTotalSub.textContent = `${fmt(metrics.sCount)} Script • ${fmt(metrics.aCount)} AOF`;

    const share = (count) => metrics.total ? `${((count / metrics.total) * 100).toFixed(1)}% of view` : "0%";
    els.kpiScripts.textContent = fmt(metrics.sCount);
    els.kpiScriptsSub.textContent = share(metrics.sCount);
    els.kpiAofs.textContent = fmt(metrics.aCount);
    els.kpiAofsSub.textContent = share(metrics.aCount);

    const dominantYear = metrics.y2026 >= metrics.y2025 ? "2026" : "2025";
    els.kpiYear.textContent = dominantYear;
    els.kpiYearSub.textContent = `${fmt(metrics.y2025)} in 2025 • ${fmt(metrics.y2026)} in 2026`;

    els.mechanismBadge.textContent = `Showing ${fmt(metrics.total)} incident${metrics.total === 1 ? "" : "s"}`;
    els.datasetPill.textContent = state.dataset === "macro" ? "Macro Telemetry" : "Curated Table";
    els.catSubtitle.textContent = state.dataset === "macro"
      ? "Aggregated public-reporting share across 2025–2026."
      : "Proportion of the curated incident reference table.";
    els.trendSubtitle.textContent = state.dataset === "macro"
      ? "Quarterly progression of scripted vs. AI-operated breaches across 2025 and 2026."
      : "Quarterly timeline of the 23 curated flagship incidents.";
    els.trendBadge.textContent = state.dataset === "macro"
      ? "AOF YoY Growth: +200.0%"
      : "Curated AOF Split: 5 (2025) / 6 (2026)";
  }

  function destroyChart(key) {
    if (charts[key]) {
      charts[key].destroy();
      charts[key] = null;
    }
  }

  function renderCharts() {
    if (typeof Chart === "undefined") return;

    const metrics = getAnalyticsMetrics();

    destroyChart("category");
    charts.category = new Chart(els.categoryChart.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: ["Attacker-Operated (Scripts)", "AI-Operated (AOFs)"],
        datasets: [{
          data: [metrics.sCount, metrics.aCount],
          backgroundColor: [SCRIPT_COLOR, AOF_COLOR],
          borderColor: "#ffffff",
          borderWidth: 3,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: INK_COLOR, padding: 16, font: { size: 12 } }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = ctx.dataset.data.reduce((sum, value) => sum + value, 0);
                const pct = total ? ((ctx.raw / total) * 100).toFixed(1) : 0;
                return ` ${ctx.label}: ${fmt(ctx.raw)} (${pct}%)`;
              }
            }
          }
        }
      }
    });

    destroyChart("year");
    charts.year = new Chart(els.yearChart.getContext("2d"), {
      type: "bar",
      data: {
        labels: ["2025", "2026"],
        datasets: [
          {
            label: "Scripts (Cat 1)",
            data: [metrics.s25, metrics.s26],
            backgroundColor: SCRIPT_COLOR,
            borderRadius: 6
          },
          {
            label: "AOFs (Cat 2)",
            data: [metrics.a25, metrics.a26],
            backgroundColor: AOF_COLOR,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: INK_COLOR } },
          y: { beginAtZero: true, ticks: { color: MUTED_COLOR }, grid: { color: GRID_COLOR } }
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: INK_COLOR, padding: 14, font: { size: 12 } }
          },
          tooltip: {
            mode: "index",
            intersect: false,
            callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${fmt(ctx.raw)}` }
          }
        }
      }
    });

    destroyChart("trend");
    charts.trend = new Chart(els.trendChart.getContext("2d"), {
      type: "line",
      data: {
        labels: macroTelemetry.quarters,
        datasets: [
          {
            label: "Scripts (Cat 1)",
            data: metrics.qScript,
            borderColor: SCRIPT_COLOR,
            backgroundColor: "rgba(71, 85, 105, 0.12)",
            borderWidth: 2.5,
            tension: 0.3,
            fill: true,
            pointRadius: 4
          },
          {
            label: "AOFs (Cat 2)",
            data: metrics.qAof,
            borderColor: AOF_COLOR,
            backgroundColor: "rgba(180, 83, 9, 0.12)",
            borderWidth: 2.5,
            tension: 0.3,
            fill: true,
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: INK_COLOR } },
          y: { beginAtZero: true, ticks: { color: MUTED_COLOR }, grid: { color: GRID_COLOR } }
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: INK_COLOR, padding: 14, font: { size: 12 } }
          },
          tooltip: {
            mode: "index",
            intersect: false
          }
        }
      }
    });

    const mechanismColor = state.scope === "aof" ? AOF_COLOR : state.scope === "script" ? SCRIPT_COLOR : "#78716c";

    destroyChart("mechanism");
    charts.mechanism = new Chart(els.mechanismChart.getContext("2d"), {
      type: "bar",
      data: {
        labels: metrics.mechanisms.map((entry) => wrapLabel(entry[0], 18)),
        datasets: [{
          label: "Incident Count",
          data: metrics.mechanisms.map((entry) => entry[1]),
          backgroundColor: mechanismColor,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { beginAtZero: true, ticks: { color: MUTED_COLOR }, grid: { color: GRID_COLOR } },
          y: { ticks: { color: INK_COLOR, font: { size: 11 } }, grid: { display: false } }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => metrics.mechanisms[items[0].dataIndex][0],
              label: (ctx) => ` Incidents: ${fmt(ctx.raw)}`
            }
          }
        }
      }
    });
  }

  function renderComparisonMatrix() {
    const items = state.matrixGroup === "all"
      ? comparisonData
      : comparisonData.filter((item) => item.group === state.matrixGroup);

    els.comparisonGrid.innerHTML = items.map((item) => `
      <article class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm fade-in">
        <h3 class="mb-4 text-sm font-bold text-stone-900">${escapeHtml(item.dimension)}</h3>
        <div class="space-y-3">
          <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <div class="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">Category 1: Attacker-Operated (Scripts)</div>
            <p class="text-xs leading-relaxed text-stone-700">${escapeHtml(item.script)}</p>
          </div>
          <div class="rounded-xl border border-amber-100 bg-amber-50/70 p-3.5">
            <div class="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">Category 2: AI-Operated (AOFs)</div>
            <p class="text-xs leading-relaxed text-stone-700">${escapeHtml(item.aof)}</p>
          </div>
        </div>
      </article>
    `).join("");
  }

  function getFilteredTableRows() {
    const query = state.search.trim().toLowerCase();
    return incidents.filter((item) => {
      if (state.tableFilter !== "all" && item.category !== state.tableFilter) return false;
      if (!query) return true;
      return `${item.name} ${item.attacker} ${item.mechanism} ${item.mechanismDetail} ${item.source} ${item.sourceUrl || ""} ${item.year}`
        .toLowerCase()
        .includes(query);
    }).sort((a, b) => {
      let valueA = a[state.sortKey];
      let valueB = b[state.sortKey];
      if (typeof valueA === "string") valueA = valueA.toLowerCase();
      if (typeof valueB === "string") valueB = valueB.toLowerCase();
      if (valueA < valueB) return state.sortDir === "asc" ? -1 : 1;
      if (valueA > valueB) return state.sortDir === "asc" ? 1 : -1;
      return a.id - b.id;
    });
  }

  function updateSortIndicators() {
    document.querySelectorAll(".sort-ind").forEach((el) => {
      const key = el.getAttribute("data-for");
      const header = el.closest("th");
      if (key === state.sortKey) {
        el.textContent = state.sortDir === "asc" ? "↑" : "↓";
        if (header) header.setAttribute("aria-sort", state.sortDir === "asc" ? "ascending" : "descending");
      } else {
        el.textContent = "↕";
        if (header && header.hasAttribute("data-sort")) header.setAttribute("aria-sort", "none");
      }
    });
  }

  function renderTable() {
    const rows = getFilteredTableRows();

    if (!rows.length) {
      els.breachTableBody.innerHTML = `<tr><td colspan="6" class="px-4 py-10 text-center text-sm text-stone-500">No incidents match your current search or filter.</td></tr>`;
    } else {
      els.breachTableBody.innerHTML = rows.map((item) => {
        const isAof = item.category === "aof";
        const badgeClass = isAof ? "bg-amber-100 text-amber-900" : "bg-slate-100 text-slate-800";
        const catLabel = isAof ? "Cat 2: AOF" : "Cat 1: Script";
        return `
          <tr class="cursor-pointer transition hover:bg-stone-50" data-id="${item.id}">
            <td class="px-4 py-3.5 font-semibold text-stone-900">
              <button type="button" class="text-left font-semibold text-stone-900 hover:underline" data-open-id="${item.id}">${escapeHtml(item.name)}</button>
            </td>
            <td class="px-4 py-3.5">
              <span class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${badgeClass}">${catLabel}</span>
            </td>
            <td class="px-4 py-3.5 text-stone-600">${item.year}</td>
            <td class="px-4 py-3.5 text-stone-700">${escapeHtml(item.attacker)}</td>
            <td class="px-4 py-3.5 text-xs leading-relaxed text-stone-600 max-w-xs">${escapeHtml(item.mechanismDetail)}</td>
            <td class="px-4 py-3.5 text-xs font-medium text-amber-800">${sourceLinkHtml(item)}</td>
          </tr>
        `;
      }).join("");
    }

    els.tableCount.textContent = `Showing ${rows.length} of ${incidents.length} incidents`;
    updateSortIndicators();
  }

  function openModal(id) {
    const item = incidents.find((entry) => entry.id === id);
    if (!item) return;

    const isAof = item.category === "aof";
    const badgeClass = isAof ? "bg-amber-100 text-amber-900" : "bg-slate-100 text-slate-800";
    const catLabel = isAof ? "Category 2: AI-Operated (AOF)" : "Category 1: Attacker-Operated (Script)";

    els.modalBadges.innerHTML = `
      <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}">${catLabel}</span>
      <span class="inline-flex rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700">${item.year}</span>
    `;
    els.modalTitle.textContent = item.name;
    els.modalAttacker.textContent = item.attacker;
    els.modalMechanism.textContent = `${item.mechanism} — ${item.mechanismDetail}`;
    els.modalSummary.textContent = item.summary;
    els.modalSource.innerHTML = sourceLinkHtml(item);

    lastFocusedElement = document.activeElement;
    els.detailModal.classList.replace("hidden", "flex");
    els.detailModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.closeModal.focus();
  }

  function closeModal() {
    if (els.detailModal.classList.contains("hidden")) return;
    els.detailModal.classList.replace("flex", "hidden");
    els.detailModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  }

  function syncTableFilterButtons() {
    document.querySelectorAll(".table-filter-btn").forEach((button) => {
      const filter = button.getAttribute("data-filter");
      const isActive = filter === state.tableFilter;
      button.classList.toggle("tab-active", isActive);
      button.classList.toggle("bg-stone-50", !isActive);
      button.classList.toggle("border", !isActive);
      button.classList.toggle("border-stone-200", !isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function handleSort(header) {
    const key = header.getAttribute("data-sort");
    if (!key) return;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDir = "asc";
    }
    renderTable();
  }

  function cacheElements() {
    [
      "kpiTotal", "kpiTotalSub", "kpiScripts", "kpiScriptsSub", "kpiAofs", "kpiAofsSub",
      "kpiYear", "kpiYearSub", "mechanismBadge", "datasetPill", "catSubtitle", "trendSubtitle",
      "trendBadge", "categoryChart", "yearChart", "trendChart", "mechanismChart",
      "comparisonGrid", "breachTableBody", "tableCount", "searchInput", "detailModal",
      "modalBadges", "modalTitle", "modalAttacker", "modalMechanism", "modalSummary",
      "modalSource", "closeModal", "closeModalBtn", "mainNav"
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".scope-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.scope = button.getAttribute("data-scope");
        setExclusiveActive(".scope-btn", button);
        state.tableFilter = state.scope;
        syncTableFilterButtons();
        updateKPIs();
        renderCharts();
        renderTable();
      });
    });

    document.querySelectorAll(".dataset-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.dataset = button.getAttribute("data-dataset");
        setExclusiveActive(".dataset-btn", button);
        updateKPIs();
        renderCharts();
      });
    });

    document.querySelectorAll(".table-filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.tableFilter = button.getAttribute("data-filter");
        syncTableFilterButtons();
        renderTable();
      });
    });

    document.querySelectorAll(".matrix-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.matrixGroup = button.getAttribute("data-matrix");
        setExclusiveActive(".matrix-btn", button, ["bg-white"], ["bg-white"]);
        renderComparisonMatrix();
      });
    });

    els.searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      renderTable();
    });

    document.querySelectorAll("th[data-sort]").forEach((header) => {
      header.addEventListener("click", () => handleSort(header));
      header.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSort(header);
        }
      });
    });

    els.breachTableBody.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      const trigger = event.target.closest("[data-open-id], tr[data-id]");
      if (!trigger) return;
      const id = trigger.getAttribute("data-open-id") || trigger.getAttribute("data-id");
      openModal(Number(id));
    });

    els.closeModal.addEventListener("click", closeModal);
    els.closeModalBtn.addEventListener("click", closeModal);
    els.detailModal.addEventListener("click", (event) => {
      if (event.target === els.detailModal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (els.detailModal.classList.contains("hidden")) return;
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...els.detailModal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    els.mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mainNav.querySelectorAll("a").forEach((anchor) => {
          anchor.classList.remove("active-nav");
          anchor.removeAttribute("aria-current");
        });
        link.classList.add("active-nav");
        link.setAttribute("aria-current", "page");
      });
    });
  }

  function init() {
    cacheElements();
    bindEvents();
    updateKPIs();
    renderCharts();
    renderComparisonMatrix();
    renderTable();
    syncTableFilterButtons();
  }

  init();
})();
