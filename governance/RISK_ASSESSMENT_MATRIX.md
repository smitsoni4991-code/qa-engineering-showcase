# Risk Assessment Matrix

**Project:** Enterprise E-Commerce Platform  
**Author:** Smit Soni, Sr. Quality Assurance Analyst  
**Version:** 1.0 | **Last Updated:** August 2026

---

## 1. Purpose

This Risk Assessment Matrix identifies, evaluates, and prioritizes quality risks to guide test effort allocation. Higher-risk components receive deeper testing coverage and more automation investment.

---

## 2. Risk Scoring Methodology

### Risk Score = Probability × Impact

| Score | Level | Action |
|-------|-------|--------|
| **15-25** | 🔴 Critical | Mandatory comprehensive testing, automated regression, dedicated QA resource |
| **8-14** | 🟡 High | Thorough testing, automation priority, daily monitoring |
| **4-7** | 🟢 Medium | Standard testing coverage, automation as bandwidth allows |
| **1-3** | ⚪ Low | Basic validation, exploratory testing |

### Probability Scale
| Score | Level | Definition |
|-------|-------|-----------|
| 5 | Very High | Almost certain to occur (>80%) |
| 4 | High | Likely to occur (60-80%) |
| 3 | Medium | Possible (40-60%) |
| 2 | Low | Unlikely (20-40%) |
| 1 | Very Low | Rare (<20%) |

### Impact Scale
| Score | Level | Definition |
|-------|-------|-----------|
| 5 | Critical | System down, data loss, revenue loss, security breach |
| 4 | High | Major feature failure, significant UX degradation |
| 3 | Medium | Feature partially impacted, workaround available |
| 2 | Low | Minor inconvenience, cosmetic issues |
| 1 | Negligible | No user-facing impact |

---

## 3. Component Risk Assessment

| # | Component | Prob | Impact | Risk Score | Risk Level | Test Strategy |
|---|-----------|------|--------|------------|------------|---------------|
| 1 | **Payment / Billing** | 4 | 5 | **20** | 🔴 Critical | Full E2E automation, load testing, security scans, manual edge cases |
| 2 | **User Authentication** | 3 | 5 | **15** | 🔴 Critical | Automated security tests, session management, brute force protection |
| 3 | **Checkout Flow** | 4 | 4 | **16** | 🔴 Critical | E2E automation (POM), data-driven validation, cross-browser |
| 4 | **Data Migration** | 3 | 5 | **15** | 🔴 Critical | SQL validation, row-count reconciliation, integrity checks |
| 5 | **API Gateway** | 3 | 4 | **12** | 🟡 High | Contract testing, schema validation, error handling |
| 6 | **Product Inventory** | 3 | 3 | **9** | 🟡 High | Functional automation, sorting/filtering, pagination |
| 7 | **Shopping Cart** | 3 | 4 | **12** | 🟡 High | State persistence, concurrent access, price accuracy |
| 8 | **BI Dashboards** | 2 | 4 | **8** | 🟡 High | Wiiisdom Ops automation, SQL validation, data accuracy |
| 9 | **User Account** | 2 | 3 | **6** | 🟢 Medium | Functional testing, profile CRUD, preferences |
| 10 | **Search & Filtering** | 2 | 3 | **6** | 🟢 Medium | Functional testing, relevance, performance |
| 11 | **Notifications** | 2 | 2 | **4** | 🟢 Medium | Delivery verification, template validation |
| 12 | **Admin Panel** | 2 | 2 | **4** | 🟢 Medium | Role-based access, CRUD operations |
| 13 | **Static Pages** | 1 | 1 | **1** | ⚪ Low | Visual regression, content verification |

---

## 4. Risk Heatmap

```
         │  Negligible  │    Low     │   Medium   │    High    │  Critical  │
         │     (1)      │    (2)     │    (3)     │    (4)     │    (5)     │
─────────┼──────────────┼───────────┼────────────┼────────────┼────────────│
Very High│              │           │            │            │            │
  (5)    │      5       │    10     │     15     │     20     │     25     │
─────────┼──────────────┼───────────┼────────────┼────────────┼────────────│
High     │              │           │            │ Checkout   │ Payment    │
  (4)    │      4       │     8     │     12     │ Cart       │            │
─────────┼──────────────┼───────────┼────────────┼────────────┼────────────│
Medium   │              │           │ Inventory  │ API GW     │ Auth       │
  (3)    │      3       │     6     │ Search     │ BI Dash    │ Data Migr  │
─────────┼──────────────┼───────────┼────────────┼────────────┼────────────│
Low      │              │ Notif     │ Account    │            │            │
  (2)    │      2       │ Admin     │            │            │            │
─────────┼──────────────┼───────────┼────────────┼────────────┼────────────│
Very Low │ Static Pages │           │            │            │            │
  (1)    │      1       │     2     │      3     │      4     │      5     │
─────────┴──────────────┴───────────┴────────────┴────────────┴────────────│
```

---

## 5. Risk Mitigation Strategies

### 🔴 Critical Risks

| Component | Risk | Mitigation | Owner |
|-----------|------|-----------|-------|
| Payment / Billing | Transaction failures, incorrect charges | Full E2E automation with Playwright, load testing (500+ concurrent), sandbox testing, reconciliation scripts | QA Lead |
| User Authentication | Session hijacking, credential stuffing | Security-focused test suite, OWASP ZAP scans, token expiry validation, rate limiting tests | QA + Security |
| Checkout Flow | Cart data loss, pricing errors | Data-driven POM tests, cross-browser matrix, mobile device testing, price calculation validation | QA Team |
| Data Migration | Data corruption, missing records | SQL row-count reconciliation, referential integrity checks, rollback verification, parallel run comparison | QA Lead |

### 🟡 High Risks

| Component | Risk | Mitigation | Owner |
|-----------|------|-----------|-------|
| API Gateway | Contract breaks, schema changes | Contract-first testing, OpenAPI validation, versioning checks | QA Automation |
| Shopping Cart | State persistence issues | Session state tests, concurrent access scenarios, cache invalidation | QA Team |
| BI Dashboards | Incorrect KPIs, stale data | Wiiisdom Ops automation, SQL source-to-target validation | QA Lead |

---

## 6. Test Effort Allocation (Risk-Based)

| Risk Level | % of Total QA Effort | Focus |
|------------|---------------------|-------|
| 🔴 Critical | 45% | Deep testing, full automation, performance, security |
| 🟡 High | 30% | Thorough testing, automation priority |
| 🟢 Medium | 20% | Standard coverage, selective automation |
| ⚪ Low | 5% | Basic validation, exploratory |

---

## 7. Review Cadence

| Activity | Frequency | Owner |
|----------|-----------|-------|
| Risk matrix review | Every sprint | QA Lead |
| Risk score adjustment | Post-incident, post-release | QA Lead + PM |
| New component risk assessment | When adding new modules | QA Lead + Dev Lead |
| Annual comprehensive review | Yearly | QA Lead + Engineering |

---

*Document maintained by Smit Soni — Sr. Quality Assurance Analyst*
