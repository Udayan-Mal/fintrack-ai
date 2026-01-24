# Quick Fixes Checklist - Finora

## ✅ COMPLETED FIXES (January 23, 2026)

### 1. ✅ Fixed Typo: "Unknow" → "Unknown"
**File:** `backend/src/middlewares/errorHandler.middleware.ts`
- Changed `"Unknow error occurred"` to `"Unknown error occurred"`

### 2. ✅ Fixed Typo: "transations" → "transactions"
**File:** `backend/src/services/transaction.service.ts`
- Changed error message `"No transations found"` to `"No transactions found"`

### 3. ✅ Fixed Typos: "reciept" → "receipt" (3 instances)
**File:** `backend/src/services/transaction.service.ts`
- `"Could not read reciept  content"` → `"Could not read receipt content"`
- `"Reciept missing required information"` → `"Receipt missing required information"`
- `"Reciept scanning  service unavailable"` → `"Receipt scanning service unavailable"`

### 4. ✅ Fixed Typo: "calulateNextReportDate" → "calculateNextReportDate"
**Files Updated:**
- `backend/src/utils/helper.ts` - Function definition
- `backend/src/services/report.service.ts` - Import + usage
- `backend/src/services/auth.service.ts` - Import + usage
- `backend/src/cron/jobs/report.job.ts` - Import + 2 usages

### 5. ✅ Fixed Filename Typo
**Renamed:** `client/src/features/analytics/anayticsType.ts`
**To:** `client/src/features/analytics/analyticsType.ts`

---

## 🔴 Critical Fixes Still Needed

### 7. Add Database Indexes
**File:** `backend/src/models/transaction.model.ts`
Add before `const TransactionModel`:
```typescript
// Performance indexes
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ userId: 1, type: 1 });
transactionSchema.index({ userId: 1, isRecurring: 1, nextRecurringDate: 1 });
```

### 1. Remove/Replace Console Logs
**Files to update:**
- `backend/src/services/analytics.service.ts`
- `backend/src/services/report.service.ts`
- `backend/src/utils/date.ts`

Replace with proper logging or remove:
```typescript
// BEFORE:
console.log(current, "current");

// AFTER:
// Remove or use: logger.debug("Current summary:", current);
```

---

### 2. Add Webhook Error Logging
**File:** `backend/src/webhooks/stripe.webhook.ts` (Line ~53)
```typescript
// BEFORE:
} catch (error: any) {}

// AFTER:
} catch (error: any) {
  console.error("Stripe webhook processing error:", error);
}
```

---

### 3. Fix Password Select Default
**File:** `backend/src/models/user.model.ts`
```typescript
// BEFORE:
password: {
  type: String,
  select: true,  // <-- Should be false
  required: true,
},

// AFTER:
password: {
  type: String,
  select: false,  // Prevents accidental exposure
  required: true,
},
```

---

### 4. Remove Default JWT Secret
**File:** `backend/src/config/env.config.ts`
```typescript
// BEFORE:
JWT_SECRET: getEnv("JWT_SECRET", "secert_jwt"),

// AFTER:
JWT_SECRET: getEnv("JWT_SECRET"),  // Will throw if not set
```

---

## 🟡 Important Fixes (This Week)

### 5. Add Helmet Security Middleware
**File:** `backend/src/index.ts`
```typescript
import helmet from "helmet";

// Add after app initialization:
app.use(helmet());
```

---

### 6. Consider Removing Percentage Change Capping
**File:** `backend/src/services/analytics.service.ts`

The function `calculatePercentageChange` caps results to -100 to +100. Consider if this is desired behavior or if you want full percentage range.

---

### 7. Add Input Sanitization
Install: `npm install mongo-sanitize` or `express-mongo-sanitize`

**File:** `backend/src/index.ts`
```typescript
import mongoSanitize from 'express-mongo-sanitize';

// Add after body parsers:
app.use(mongoSanitize());
```

---

## 🟢 Nice to Have (This Month)

### 11. Add Rate Limiting
Install: `npm install express-rate-limit`

**File:** `backend/src/index.ts`
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

app.use(`${BASE_PATH}/`, limiter);
```

---

### 12. Consistent API Response Format
Create helper:
**File:** `backend/src/utils/response.ts`
```typescript
export const successResponse = (res: Response, data: any, message = "Success") => {
  return res.status(200).json({
    success: true,
    message,
    data
  });
};

export const createdResponse = (res: Response, data: any, message = "Created") => {
  return res.status(201).json({
    success: true,
    message,
    data
  });
};
```

---

## Verification Commands

After fixes, run these to verify:

```bash
# Backend
cd backend
npm run build  # Check for TypeScript errors

# Frontend
cd client
npm run build  # Check for build errors
npm run lint   # Check for linting errors
```

---

## Notes

- Always backup database before schema changes
- Test locally before deploying
- Update API documentation after response format changes
- Notify frontend team about any contract changes
