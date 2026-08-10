# Requirements Traceability Matrix (RTM)

**Project:** Enterprise E-Commerce Platform  
**Author:** Smit Soni, Sr. Quality Assurance Analyst  
**Version:** 1.0 | **Last Updated:** August 2026

---

## Purpose

This RTM ensures every business requirement is mapped to test cases, providing full traceability from requirements → test design → execution → defects. It serves as the single source of truth for coverage validation during release readiness reviews.

---

## Traceability Matrix

| Req ID | Requirement Description | Priority | Test Case IDs | Test Type | Automated | Status | Defect IDs |
|--------|------------------------|----------|---------------|-----------|-----------|--------|------------|
| REQ-001 | User shall be able to log in with valid credentials | P1 | TC-LOGIN-001, TC-LOGIN-002, TC-LOGIN-003 | Functional, E2E | ✅ | ✅ Pass | — |
| REQ-002 | System shall reject invalid login credentials with appropriate error | P1 | TC-LOGIN-004, TC-LOGIN-005, TC-LOGIN-006, TC-LOGIN-007 | Functional, Negative | ✅ | ✅ Pass | — |
| REQ-003 | Locked-out users shall see a descriptive error message | P2 | TC-LOGIN-004 | Functional | ✅ | ✅ Pass | — |
| REQ-004 | Users shall be able to dismiss login error messages | P3 | TC-LOGIN-008 | Functional | ✅ | ✅ Pass | — |
| REQ-005 | Inventory page shall display all available products | P1 | TC-INV-001, TC-INV-002, TC-INV-003 | Functional | ✅ | ✅ Pass | — |
| REQ-006 | Users shall be able to sort products (A-Z, Z-A, Price ↑, Price ↓) | P2 | TC-INV-004, TC-INV-005, TC-INV-006, TC-INV-007 | Functional | ✅ | ✅ Pass | — |
| REQ-007 | Users shall be able to add products to shopping cart | P1 | TC-INV-008, TC-INV-009, TC-INV-010, TC-INV-011 | Functional | ✅ | ✅ Pass | — |
| REQ-008 | Shopping cart shall display added items with correct details | P1 | TC-CART-001, TC-CART-002, TC-CART-003 | Functional | ✅ | ✅ Pass | — |
| REQ-009 | Users shall be able to remove items from shopping cart | P1 | TC-CART-004, TC-CART-005 | Functional | ✅ | ✅ Pass | — |
| REQ-010 | Cart items shall persist across page navigation | P2 | TC-CART-006 | Functional | ✅ | ✅ Pass | — |
| REQ-011 | Checkout shall require valid customer information | P1 | TC-CHK-001 through TC-CHK-005 | Functional, Negative | ✅ | ✅ Pass | — |
| REQ-012 | Checkout shall display order summary with correct price calculations | P1 | TC-CHK-006, TC-CHK-007 | Functional, Data Validation | ✅ | ✅ Pass | — |
| REQ-013 | Users shall receive order confirmation after successful purchase | P1 | TC-CHK-008, TC-CHK-009 | E2E | ✅ | ✅ Pass | — |
| REQ-014 | Full purchase journey shall work end-to-end | P1 | TC-E2E-001 | E2E | ✅ | ✅ Pass | — |
| REQ-015 | Navigation menu shall provide access to all sections | P2 | TC-NAV-001 through TC-NAV-006 | Functional | ✅ | ✅ Pass | — |
| REQ-016 | Logout shall clear session and return to login page | P1 | TC-NAV-007 | Functional, Security | ✅ | ✅ Pass | — |
| REQ-017 | Unauthorized users shall not access protected pages | P1 | TC-NAV-010 | Security | ✅ | ✅ Pass | — |
| REQ-018 | REST API shall return correct user data with valid schema | P1 | TC-API-001 through TC-API-004 | API | ✅ | ✅ Pass | — |
| REQ-019 | REST API shall support CRUD operations | P1 | TC-API-005 through TC-API-012 | API | ✅ | ✅ Pass | — |
| REQ-020 | API shall handle authentication errors correctly | P1 | TC-API-007, TC-API-009 | API, Negative | ✅ | ✅ Pass | — |
| REQ-021 | API response times shall be within SLA (< 5s) | P2 | TC-API-013 | Performance | ✅ | ✅ Pass | — |
| REQ-022 | UI shall match visual baselines across pages | P3 | TC-VIS-001 through TC-VIS-007 | Visual Regression | ✅ | ✅ Pass | — |

---

## Coverage Summary

| Category | Total Requirements | Tested | Automated | Pass Rate |
|----------|--------------------|--------|-----------|-----------|
| Functional | 14 | 14 (100%) | 14 (100%) | 100% |
| Security | 2 | 2 (100%) | 2 (100%) | 100% |
| API | 4 | 4 (100%) | 4 (100%) | 100% |
| Visual | 1 | 1 (100%) | 1 (100%) | 100% |
| Performance | 1 | 1 (100%) | 1 (100%) | 100% |
| **Total** | **22** | **22 (100%)** | **22 (100%)** | **100%** |

---

## Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Complete / Pass |
| ⚠️ | Partial / Warning |
| ❌ | Fail / Blocked |
| 🔲 | Not Started |
| — | Not Applicable |

---

*Document maintained by Smit Soni — Sr. Quality Assurance Analyst*
