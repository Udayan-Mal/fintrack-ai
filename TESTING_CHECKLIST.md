# 📋 Finora AI - Manual Testing Checklist
**Tester Name:** ________________  
**Date:** ________________  
**Environment:** ☐ Local  ☐ Staging  ☐ Production

---

## ✅ How to Use
- Mark each test: **✓** = Pass, **✗** = Fail, **⊘** = Skipped
- Add notes for any failures

---

## 1. Authentication Flow

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 1.1 | Sign Up | Go to `/sign-up`, fill form, submit | Account created, redirected to dashboard | ☐ | |
| 1.2 | Sign In | Go to `/sign-in`, enter credentials | Login successful, see dashboard | ☐ | |
| 1.3 | Invalid Login | Enter wrong password | Error message shown | ☐ | |
| 1.4 | Logout | Click profile → Logout | Redirected to login page | ☐ | |
| 1.5 | Protected Routes | Access `/overview` without login | Redirected to login | ☐ | |
| 1.6 | Session Persistence | Refresh page after login | Still logged in | ☐ | |

---

## 2. Dashboard/Overview

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 2.1 | Load Dashboard | Navigate to Overview | Summary cards display | ☐ | |
| 2.2 | Income Card | Check Income card | Shows correct total | ☐ | |
| 2.3 | Expense Card | Check Expense card | Shows correct total | ☐ | |
| 2.4 | Net Card | Check Net card | Shows Income - Expense | ☐ | |
| 2.5 | Date Filter | Change date range | Data updates accordingly | ☐ | |
| 2.6 | Charts Render | Scroll to charts | Charts display correctly | ☐ | |
| 2.7 | Recent Transactions | Check bottom section | Shows latest transactions | ☐ | |

---

## 3. Transactions (CRITICAL ⚠️)

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 3.1 | View Table | Go to Transactions | Table loads with data | ☐ | |
| 3.2 | **Create Income** | Add → Type=Income → Save | New income in table | ☐ | |
| 3.3 | **Create Expense** | Add → Type=Expense → Save | New expense in table | ☐ | |
| 3.4 | **Edit Pre-fill** | Click ⋮ → Edit any row | ALL fields pre-filled | ☐ | |
| 3.5 | **Edit Type Check** | Edit an EXPENSE | Type shows "Expense" not "Income" | ☐ | |
| 3.6 | Edit Save | Modify & save | Changes reflected | ☐ | |
| 3.7 | **Delete Single** | Click ⋮ → Delete → Confirm | Row removed, no error | ☐ | |
| 3.8 | **Bulk Delete** | Select 3+ rows → Delete | All removed, no 400 error | ☐ | |
| 3.9 | Duplicate | Click ⋮ → Duplicate | New row with same data | ☐ | |
| 3.10 | Filter by Type | Use Type dropdown | Table filters correctly | ☐ | |
| 3.11 | Filter by Frequency | Use Frequency dropdown | Table filters correctly | ☐ | |
| 3.12 | Search | Type keyword | Matching results shown | ☐ | |
| 3.13 | Pagination Next | Click Next | Shows next page | ☐ | |
| 3.14 | Pagination Size | Change rows per page | Table updates | ☐ | |
| 3.15 | **CSV Export** | Click Export button | CSV file downloads | ☐ | |
| 3.16 | CSV Content | Open downloaded CSV | Contains correct data | ☐ | |

---

## 4. Receipt Scanner (AI)

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 4.1 | Scan Receipt | Add Transaction → Scan Receipt | AI fills form fields | ☐ | |
| 4.2 | Invalid Image | Upload non-receipt | Graceful error message | ☐ | |

---

## 5. Reports

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 5.1 | View Reports | Navigate to Reports | Table loads | ☐ | |
| 5.2 | Report Settings | Click "Report Settings" | Drawer opens | ☐ | |
| 5.3 | Enable Reports | Toggle ON | Shows "Reports activated" | ☐ | |
| 5.4 | Disable Reports | Toggle OFF | Shows "Reports deactivated" | ☐ | |
| 5.5 | Save Settings | Click Save changes | Success toast | ☐ | |

---

## 6. Settings

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 6.1 | Account Page | Settings → Account | Form loads | ☐ | |
| 6.2 | Update Name | Change name → Save | Success, name updated | ☐ | |
| 6.3 | Profile Picture | Upload image | Preview shows, saves | ☐ | |
| 6.4 | Remove Picture | Click Remove | Picture removed | ☐ | |
| 6.5 | Appearance Tab | Click Appearance | Theme options shown | ☐ | |
| 6.6 | Theme Light | Select Light | App turns light mode | ☐ | |
| 6.7 | Theme Dark | Select Dark | App turns dark mode | ☐ | |
| 6.8 | Theme System | Select System | Follows OS preference | ☐ | |
| 6.9 | **Theme via Navbar** | Profile dropdown → Theme | Sub-menu works | ☐ | |

---

## 7. Mobile Responsiveness

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 7.1 | Mobile Menu | Resize browser to mobile | Hamburger menu appears | ☐ | |
| 7.2 | Nav Links | Click hamburger → navigate | Links work | ☐ | |
| 7.3 | Table Scroll | View transactions on mobile | Horizontal scroll works | ☐ | |
| 7.4 | Forms on Mobile | Open Add Transaction | Form is fully usable | ☐ | |
| 7.5 | Dashboard Mobile | View Overview on mobile | Cards stack properly | ☐ | |

---

## 8. Error Handling

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 8.1 | Empty Title | Submit transaction without title | Validation error | ☐ | |
| 8.2 | Invalid Amount | Enter "abc" in amount | Validation error | ☐ | |
| 8.3 | Negative Amount | Enter -100 | Validation error (or accepts?) | ☐ | |
| 8.4 | Network Error | Disconnect WiFi, try action | Error toast shown | ☐ | |

---

## 9. Edge Cases

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 9.1 | Empty State | Delete all transactions | "No transactions found" | ☐ | |
| 9.2 | Large Amount | Enter $999,999,999.99 | Displays correctly | ☐ | |
| 9.3 | Special Chars | Title with emoji 🎉 | Saves and displays | ☐ | |
| 9.4 | Long Title | 100+ characters | Handles (truncates?) | ☐ | |
| 9.5 | Unicode | Title in Japanese/Hindi | Saves correctly | ☐ | |

---

## 10. Performance

| # | Test Case | Steps | Expected Result | Status | Notes |
|---|-----------|-------|-----------------|--------|-------|
| 10.1 | Page Load | Open Overview fresh | Loads < 3 seconds | ☐ | |
| 10.2 | Table Load | Open Transactions (100+ rows) | Loads < 2 seconds | ☐ | |
| 10.3 | No Memory Leaks | Navigate between pages | No slowdown | ☐ | |

---

## 🔴 Summary

**Total Tests:** 60  
**Passed:** ____  
**Failed:** ____  
**Skipped:** ____  

### Critical Failures (if any):
1. ___________________________________
2. ___________________________________
3. ___________________________________

### Notes:
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

**Tested By:** ________________ **Date:** ________________

**Sign-off:** ☐ Ready for Production  ☐ Needs Fixes
