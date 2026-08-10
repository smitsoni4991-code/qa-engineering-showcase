# Defect Triage Process

**Author:** Smit Soni, Sr. Quality Assurance Analyst  
**Version:** 1.0 | **Last Updated:** August 2026

---

## 1. Overview

This document defines the defect triage process used to classify, prioritize, assign, and track defects through resolution. Efficient triage ensures critical issues are resolved within SLA while maintaining team velocity.

---

## 2. Defect Lifecycle

```
┌──────────┐    ┌──────────┐    ┌───────────┐    ┌──────────┐    ┌──────────┐
│   NEW    │───▶│  TRIAGED │───▶│ ASSIGNED  │───▶│ IN FIX   │───▶│ FIXED    │
└──────────┘    └──────────┘    └───────────┘    └──────────┘    └──────────┘
                     │                                                │
                     ▼                                                ▼
                ┌──────────┐                                   ┌──────────┐
                │ DEFERRED │                                   │ VERIFIED │
                └──────────┘                                   └──────────┘
                     │                                                │
                     ▼                                                ▼
                ┌──────────┐                                   ┌──────────┐
                │ REJECTED │                                   │  CLOSED  │
                └──────────┘                                   └──────────┘
```

---

## 3. Severity Classification

| Severity | Definition | Examples | SLA |
|----------|-----------|----------|-----|
| **P1 — Critical** | System down, data loss, security breach, complete feature failure | Payment processing failure, user data exposure, application crash | 4 hours |
| **P2 — High** | Major feature broken with limited/no workaround, significant user impact | Checkout flow blocked for subset of users, incorrect billing calculations | 24 hours |
| **P3 — Medium** | Feature partially working, workaround available, moderate user impact | Sort function incorrect, UI alignment issue on specific browser | 3 business days |
| **P4 — Low** | Cosmetic issue, enhancement request, minimal user impact | Font inconsistency, tooltip text improvement, minor spacing | Next sprint |

---

## 4. Priority Matrix

|  | **Critical Impact** | **High Impact** | **Medium Impact** | **Low Impact** |
|--|--------------------|-----------------|--------------------|----------------|
| **High Frequency** | P1 — Immediate | P1 — Immediate | P2 — Same day | P3 — Sprint |
| **Medium Frequency** | P1 — Immediate | P2 — Same day | P3 — Sprint | P4 — Backlog |
| **Low Frequency** | P2 — Same day | P3 — Sprint | P4 — Backlog | P4 — Backlog |

---

## 5. Triage Meeting Process

### 5.1 Cadence
- **Daily Triage:** 15-minute standup (QA Lead + Dev Lead + PM)
- **Sprint Triage Review:** 30 minutes during sprint planning
- **Emergency Triage:** Ad-hoc for P1 defects (immediate)

### 5.2 Triage Meeting Agenda
1. **New Defects Review** (5 min)
   - Review all newly logged defects since last triage
   - Confirm severity classification
   - Validate reproduction steps and evidence

2. **Assignment & Prioritization** (5 min)
   - Assign to appropriate developer/team
   - Confirm priority relative to sprint capacity
   - Identify blockers and dependencies

3. **Aging Defect Review** (5 min)
   - Review defects exceeding SLA
   - Escalate if necessary
   - Re-prioritize deferred items

### 5.3 Roles & Responsibilities

| Role | Responsibility |
|------|---------------|
| **QA Lead (Smit Soni)** | Facilitate triage, validate severity, track metrics |
| **Dev Lead** | Assign to developers, estimate fix effort |
| **Product Manager** | Business impact assessment, priority override authority |
| **QA Analyst** | Present defect details, validate fixes |

---

## 6. Defect Logging Standards

Every defect must include:

| Field | Required | Format |
|-------|----------|--------|
| **Title** | ✅ | `[Component] Brief description of the issue` |
| **Severity** | ✅ | P1 / P2 / P3 / P4 |
| **Environment** | ✅ | QA / Staging / UAT / Production |
| **Steps to Reproduce** | ✅ | Numbered steps with preconditions |
| **Expected Result** | ✅ | What should happen |
| **Actual Result** | ✅ | What actually happened |
| **Screenshots/Video** | ✅ | Visual evidence attached |
| **Browser/Device** | ✅ | Chrome 120 / iOS 17 / etc. |
| **Component** | ✅ | Login, Checkout, API, etc. |
| **Linked Test Case** | ⬜ | TC-XXX reference |
| **Log/Error Trace** | ⬜ | Console/server logs |

### Example Defect Report

```
Title: [Checkout] Subtotal calculation incorrect when cart has >10 items

Severity: P2 — High
Environment: QA (qa-env.company.com)
Browser: Chrome 125 / macOS Ventura 13.5

Steps to Reproduce:
1. Login with standard_user / secret_sauce
2. Add 11 different items to cart
3. Proceed to checkout
4. Fill in customer information and continue
5. Observe subtotal on checkout overview page

Expected Result: Subtotal should be the sum of all 11 item prices ($XXX.XX)
Actual Result: Subtotal shows $0.00

Impact: Users cannot verify order totals, leading to trust issues and potential revenue loss

Screenshot: [attached]
Console Error: TypeError: Cannot read property 'reduce' of undefined at cart.js:142
```

---

## 7. Escalation Path

| Level | Trigger | Action | Notified |
|-------|---------|--------|----------|
| **L1** | P1 defect logged | Immediate Slack alert + triage | QA Lead, Dev Lead |
| **L2** | P1 unresolved > 4 hours | Escalation to Engineering Manager | Eng Manager, PM |
| **L3** | P1 unresolved > 8 hours | Executive escalation | Director, VP Engineering |
| **L4** | P1 in production > 12 hours | Incident response team activated | All stakeholders |

---

## 8. Metrics Tracked

| Metric | Target | Review Cadence |
|--------|--------|----------------|
| Avg. time to triage | < 4 hours | Weekly |
| Avg. time to resolution (P1) | < 4 hours | Per incident |
| Avg. time to resolution (P2) | < 24 hours | Weekly |
| Defect reopen rate | < 5% | Sprint |
| Defect aging (> SLA) | 0 | Daily |
| Defect density per component | Trending down | Sprint |

---

*Document maintained by Smit Soni — Sr. Quality Assurance Analyst*
