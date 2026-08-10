# 🧪 Enterprise QA Engineering Showcase

[![Playwright Tests](https://github.com/smitsoni4991-code/qa-engineering-showcase/actions/workflows/qa-pipeline.yml/badge.svg)](https://github.com/smitsoni4991-code/qa-engineering-showcase/actions/workflows/qa-pipeline.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.48-green?logo=playwright)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **A comprehensive, portfolio-grade quality engineering project** demonstrating Sr. QA Analyst competencies across test automation, quality dashboards, and governance frameworks.

Built by [**Smit Soni**](https://linkedin.com/in/smitsoni1) — Sr. Quality Assurance Analyst

---

## 📁 Project Structure

```
qa-engineering-showcase/
│
├── automation/                     # Playwright E2E Automation Framework
│   ├── pages/                      # Page Object Model (POM) classes
│   │   ├── BasePage.ts             # Abstract base class with shared utilities
│   │   ├── LoginPage.ts            # Login page interactions & assertions
│   │   ├── InventoryPage.ts        # Product listing & sorting
│   │   ├── CartPage.ts             # Shopping cart management
│   │   └── CheckoutPage.ts         # Checkout flow (info → overview → complete)
│   ├── tests/
│   │   ├── e2e/                    # End-to-end test specifications
│   │   │   ├── login.spec.ts       # 12 login scenarios (positive, negative, DDT)
│   │   │   ├── inventory.spec.ts   # 13 product & sorting tests
│   │   │   ├── cart.spec.ts        # 9 cart management tests
│   │   │   ├── checkout.spec.ts    # 14 checkout + full E2E journey
│   │   │   └── navigation.spec.ts  # 10 navigation & UI structure tests
│   │   ├── api/
│   │   │   └── api-validation.spec.ts  # 14 REST API tests (CRUD, auth, perf)
│   │   └── visual/
│   │       └── visual-regression.spec.ts  # 7 screenshot comparison tests
│   ├── fixtures/
│   │   └── test-data.json          # Parameterized test data (data-driven)
│   ├── utils/
│   │   └── helpers.ts              # Reusable utilities (quick login, retry, etc.)
│   ├── playwright.config.ts        # Multi-browser + mobile config
│   ├── package.json
│   └── tsconfig.json
│
├── dashboard/                      # Interactive QA Metrics Dashboard
│   ├── index.html                  # Dashboard page
│   ├── style.css                   # Premium dark-mode styling
│   └── dashboard.js                # Chart.js visualizations & interactivity
│
├── governance/                     # QA Governance & Strategy Documents
│   ├── TEST_STRATEGY.md            # Enterprise test strategy
│   ├── TEST_PLAN_TEMPLATE.md       # Reusable test plan template
│   ├── RTM.md                      # Requirements Traceability Matrix
│   ├── RELEASE_READINESS_CHECKLIST.md  # Go/No-Go assessment
│   ├── DEFECT_TRIAGE_PROCESS.md    # Defect classification & escalation
│   └── RISK_ASSESSMENT_MATRIX.md   # Risk-based test prioritization
│
├── .github/workflows/
│   └── qa-pipeline.yml             # CI/CD with multi-browser quality gates
│
├── RESUME_BULLETS.md               # Ready-to-use resume & LinkedIn content
└── README.md                       # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & Run

```bash
# Navigate to automation directory
cd automation

# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install --with-deps

# Run all tests
npx playwright test

# Run specific test suite
npx playwright test tests/e2e/login.spec.ts

# Run tests in headed mode (see the browser)
npx playwright test --headed

# Run tests with UI mode (interactive)
npx playwright test --ui

# Run only Chromium tests
npx playwright test --project=chromium

# Run API tests only
npx playwright test tests/api/

# View HTML report
npx playwright show-report
```

---

## 🎯 Key Demonstrations

### Test Automation Framework
| Feature | Implementation |
|---------|---------------|
| **Page Object Model** | 5 POM classes with shared base class |
| **Data-Driven Testing** | External JSON fixtures with parameterized tests |
| **Cross-Browser Testing** | Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari |
| **API Testing** | 14 REST API tests (GET, POST, PUT, PATCH, DELETE) |
| **Visual Regression** | 7 screenshot comparison tests with diff thresholds |
| **Parallel Execution** | Fully parallelized for CI pipeline speed |
| **CI/CD Integration** | GitHub Actions quality gate with artifact publishing |

### QA Metrics Dashboard
| Visualization | Description |
|--------------|-------------|
| **KPI Cards** | Animated counters for test cases, pass rate, automation coverage, defect leakage, cycle time |
| **Defect Trends** | Line chart showing defects found vs. escaped over sprints |
| **Severity Distribution** | Doughnut chart of open defects by severity |
| **Test Coverage Heatmap** | Module-level automation coverage with color coding |
| **Automation ROI** | Manual vs. automated execution time comparison |
| **Sprint Velocity** | Planned vs. executed test cases per sprint |
| **Release Readiness** | Traffic-light Go/No-Go scorecard |
| **Defect Aging Table** | Open defects with severity, age, and status tracking |

### Governance Documents
| Document | Purpose |
|----------|---------|
| **Test Strategy** | Enterprise-level testing approach, automation targets, and quality gates |
| **Test Plan Template** | Reusable template with scope, approach, entry/exit criteria |
| **RTM** | 22 requirements traced to 79+ test cases with 100% coverage |
| **Release Readiness** | 35-point Go/No-Go checklist across 9 categories |
| **Defect Triage** | Severity classification, SLAs, escalation paths |
| **Risk Matrix** | 13-component risk assessment with mitigation strategies |

---

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| **Automation** | Playwright, TypeScript |
| **CI/CD** | GitHub Actions |
| **Dashboard** | HTML, CSS, JavaScript, Chart.js |
| **Testing Patterns** | Page Object Model, Data-Driven, BDD |
| **Reports** | Playwright HTML Reporter |

---

## 📊 Test Coverage Summary

| Module | Test Files | Test Cases | Type |
|--------|-----------|------------|------|
| Login | login.spec.ts | 12 | E2E |
| Inventory | inventory.spec.ts | 13 | E2E |
| Cart | cart.spec.ts | 9 | E2E |
| Checkout | checkout.spec.ts | 14 | E2E |
| Navigation | navigation.spec.ts | 10 | E2E |
| API | api-validation.spec.ts | 14 | API |
| Visual | visual-regression.spec.ts | 7 | Visual |
| **Total** | **7 files** | **79 tests** | — |

---

## 🔧 CI/CD Pipeline

The GitHub Actions workflow (`qa-pipeline.yml`) runs on every push and PR:

1. **Multi-Browser Matrix** — Tests execute in parallel across Chromium, Firefox, and WebKit
2. **API Validation** — Separate job for REST API tests
3. **Quality Gate** — Final job that blocks merge if any tests fail
4. **Artifact Publishing** — HTML reports and failure traces uploaded automatically

---

## 👤 About the Author

**Smit Soni** — Sr. Quality Assurance Analyst with 7+ years of experience leading quality engineering programs across Telecom, Healthcare, and Retail.

- 🔗 [LinkedIn](https://linkedin.com/in/smitsoni1)
- 🌐 [Portfolio](https://smits-portfolio-lilac.vercel.app)
- 💻 [GitHub](https://github.com/smitsoni4991-code)
- 📧 smitsoni4991@gmail.com

---

## 📄 License

This project is licensed under the MIT License.

---

*Built with ♥ by Smit Soni — Quality is My Craft*
# qa-engineering-showcase
