# ContextSentinel AI — Autonomous Pre-Flight & Architecture Auditor

> **Official Atlassian Codegeist 2026 Submission**  
> **Track:** Apps for Software Teams  
> **Bonus Categories:** Best app with Atlassian MCP (`rovo:mcp`) & Best Agents (Rovo / Assignable Agents)  
> **App ID:** `ari:cloud:ecosystem::app/2c9d65f8-b96d-480c-9e36-17f1ee8fe103`  
> **Devpost Project:** [ContextSentinel AI on Devpost](https://devpost.com/software/contextsentinel-ai-pre-flight-architecture-auditor)  
> **Demo Video:** [Watch Official 1080p Demo on YouTube](https://youtu.be/W9LFVsa_hRI)

---

## 🌟 Overview

**ContextSentinel AI** is an autonomous, context-aware pre-flight architecture and security auditing agent natively built on **Atlassian Forge** for Jira Cloud, Confluence Cloud, and Atlassian Rovo.

Modern engineering teams move fast, but velocity without context leads to architectural drift, repeated post-mortems, and compliance blind spots. ContextSentinel connects directly into Atlassian's **Teamwork Graph (TWG)** to serve as an active gatekeeper that gives software teams the collective organizational memory to ship with confidence.

---

## 🚀 Key Capabilities

1. **Autonomous Pre-Flight Confidence Scoring:**  
   The moment a Jira issue or epic is drafted, ContextSentinel evaluates requirement clarity, checks for architectural contradictions against existing Confluence Architecture Decision Records (ADRs), and flags compliance/OWASP security risks.
2. **Associative Teamwork Graph Traversal:**  
   Traverses linked epics, organizational goals, Confluence documentation, and past incident root-cause logs via GraphQL to surface relevant context directly inside the Jira Issue Panel.
3. **Enterprise Atlassian MCP Server (`rovo:mcp`):**  
   Exposes standardized Model Context Protocol tools (`get_issue_context`, `audit_architecture_drift`, `verify_security_invariants`) along with an open-source `skill.md` for consumption by both **Atlassian Rovo** and external AI coding agents (Antigravity, Cursor, Claude Code).
4. **Automated Confluence Knowledge Sync:**  
   One-click generation of Pre-Flight Audit summaries and automatic synchronization into project Confluence spaces.

---

## 🏗️ Architecture & Tech Stack

```
   ┌───────────────────────────────────────────────────────────────┐
   │                    ATLASSIAN WORKSPACE                        │
   │  ┌──────────────┐   ┌─────────────────┐   ┌─────────────────┐ │
   │  │  Jira Cloud  │   │ Confluence Cloud│   │ Teamwork Graph  │ │
   │  │ (User Issues)│   │   (ADRs & Specs)│   │ (Context Memory)│ │
   │  └──────┬───────┘   └────────┬────────┘   └────────┬────────┘ │
   └─────────┼────────────────────┼─────────────────────┼──────────┘
             │                    │                     │
             ▼                    ▼                     ▼
   ┌───────────────────────────────────────────────────────────────┐
   │             CONTEXTSENTINEL FORGE CORE (SERVERLESS)           │
   │                                                               │
   │  • Teamwork Graph Resolver (GraphQL)                          │
   │  • Pre-Flight Scoring Engine (0-100% Metric)                  │
   │  • Architectural Drift Gate & AST Heuristics                  │
   │  • Security Invariant Auditor (Zero-Trust / OWASP)            │
   └──────────────────────────────┬────────────────────────────────┘
                                  │
          ┌───────────────────────┴───────────────────────┐
          ▼                                               ▼
┌───────────────────┐                         ┌──────────────────────┐
│  JIRA ISSUE PANEL │                         │  ATLASSIAN ROVO MCP  │
│  (Native UI Kit)  │                         │ (rovo:mcp & skill.md)│
└───────────────────┘                         └──────────┬───────────┘
                                                         │
                                                         ▼
                                              ┌──────────────────────┐
                                              │ EXTERNAL AGENTS & IDE│
                                              │(Cursor / Antigravity)│
                                              └──────────────────────┘
```

* **Runtime:** Atlassian Forge Node.js 24 runtime (ARM64 serverless).
* **Frontend:** Atlassian Forge UI Kit (`jira:issuePanel`).
* **Protocol:** Model Context Protocol via `rovo:mcp`.
* **API:** Teamwork Graph GraphQL API.

---

## 🛠️ Testing Instructions for Judges

1. **Install App:** Use the shared installation link provided in the Devpost submission to install ContextSentinel into your Jira Cloud evaluation site.
2. **Open a Jira Issue:** Navigate to any issue in a Jira Software project.
3. **Inspect the Panel:** Observe the **ContextSentinel** panel rendering real-time Pre-Flight Confidence analysis and linked Confluence decisions.
4. **Query via MCP:** Connect your MCP-compatible client or Atlassian Rovo to discover and execute ContextSentinel tools.

---

## 📄 License

Licensed under the [Apache License, Version 2.0](LICENSE).
