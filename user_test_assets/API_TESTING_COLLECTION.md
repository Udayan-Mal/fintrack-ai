# API Testing Collection - Finora

## Base URL
```
http://localhost:8000/api
```

## Authentication

### 1. Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "SecurePass123!"
}
```

### 2. Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "testuser@example.com",
  "password": "SecurePass123!"
}
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "testuser@example.com"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "expiresAt": 1706000000000
}
```

---

## Transactions

### 3. Create Transaction (Income)
```http
POST /transaction/create
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "title": "Monthly Salary",
  "amount": 5000,
  "type": "INCOME",
  "category": "Salary",
  "date": "2026-01-23T00:00:00.000Z",
  "paymentMethod": "BANK_TRANSFER",
  "description": "January 2026 salary",
  "isRecurring": true,
  "recurringInterval": "MONTHLY"
}
```

### 4. Create Transaction (Expense)
```http
POST /transaction/create
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "title": "Grocery Shopping",
  "amount": 150.50,
  "type": "EXPENSE",
  "category": "Food",
  "date": "2026-01-23T00:00:00.000Z",
  "paymentMethod": "CARD",
  "description": "Weekly groceries",
  "isRecurring": false
}
```

### 5. Get All Transactions
```http
GET /transaction/all?pageNumber=1&pageSize=20
Authorization: Bearer {{accessToken}}
```

### 6. Get All Transactions with Filters
```http
GET /transaction/all?pageNumber=1&pageSize=20&type=EXPENSE&keyword=coffee
Authorization: Bearer {{accessToken}}
```

### 7. Get Single Transaction
```http
GET /transaction/{{transactionId}}
Authorization: Bearer {{accessToken}}
```

### 8. Update Transaction
```http
PUT /transaction/update/{{transactionId}}
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "title": "Updated Title",
  "amount": 175.00,
  "category": "Dining"
}
```

### 9. Duplicate Transaction
```http
PUT /transaction/duplicate/{{transactionId}}
Authorization: Bearer {{accessToken}}
```

### 10. Delete Transaction
```http
DELETE /transaction/delete/{{transactionId}}
Authorization: Bearer {{accessToken}}
```

### 11. Bulk Delete Transactions
```http
DELETE /transaction/bulk-delete
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "transactionIds": [
    "65abc123def456789012abc1",
    "65abc123def456789012abc2"
  ]
}
```

### 12. Bulk Import Transactions
```http
POST /transaction/bulk-transaction
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "transactions": [
    {
      "title": "Coffee",
      "amount": 5.00,
      "type": "EXPENSE",
      "category": "Food",
      "date": "2026-01-23T00:00:00.000Z",
      "paymentMethod": "CASH"
    },
    {
      "title": "Freelance Payment",
      "amount": 500.00,
      "type": "INCOME",
      "category": "Income",
      "date": "2026-01-23T00:00:00.000Z",
      "paymentMethod": "BANK_TRANSFER"
    }
  ]
}
```

### 13. Scan Receipt (AI)
```http
POST /transaction/scan-receipt
Authorization: Bearer {{accessToken}}
Content-Type: multipart/form-data

receipt: [FILE - image/jpeg or image/png]
```

---

## Analytics

### 14. Summary Analytics (Last 30 Days)
```http
GET /analytics/summary?preset=LAST_30_DAYS
Authorization: Bearer {{accessToken}}
```

### 15. Summary Analytics (All Time)
```http
GET /analytics/summary?preset=ALL_TIME
Authorization: Bearer {{accessToken}}
```

### 16. Summary Analytics (Custom Range)
```http
GET /analytics/summary?from=2026-01-01&to=2026-01-31
Authorization: Bearer {{accessToken}}
```

### 17. Chart Analytics
```http
GET /analytics/chart?preset=LAST_30_DAYS
Authorization: Bearer {{accessToken}}
```

### 18. Expense Breakdown
```http
GET /analytics/expense-breakdown?preset=LAST_30_DAYS
Authorization: Bearer {{accessToken}}
```

---

## User Management

### 19. Get Current User
```http
GET /user/current
Authorization: Bearer {{accessToken}}
```

### 20. Update User Profile
```http
PUT /user/update
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "name": "Updated Name"
}
```

### 21. Upload Profile Picture
```http
PUT /user/profile-picture
Authorization: Bearer {{accessToken}}
Content-Type: multipart/form-data

profilePicture: [FILE - image/jpeg or image/png]
```

---

## Reports

### 22. Get All Reports
```http
GET /report/all?pageNumber=1&pageSize=10
Authorization: Bearer {{accessToken}}
```

### 23. Update Report Settings
```http
PUT /report/setting
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "isEnabled": true
}
```

---

## Billing & Subscription

### 24. Get Subscription Status
```http
GET /billing/subscription-status
Authorization: Bearer {{accessToken}}
```

### 25. Upgrade to Pro (Monthly)
```http
POST /billing/upgrade
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "plan": "MONTHLY",
  "callbackUrl": "http://localhost:5173/settings"
}
```

### 26. Upgrade to Pro (Yearly)
```http
POST /billing/upgrade
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "plan": "YEARLY",
  "callbackUrl": "http://localhost:5173/settings"
}
```

### 27. Switch Plan
```http
POST /billing/switch-plan
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "newPlan": "YEARLY"
}
```

### 28. Manage Subscription (Billing Portal)
```http
POST /billing/manage-subscription
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "callbackUrl": "http://localhost:5173/settings"
}
```

---

## Error Response Examples

### 401 Unauthorized
```json
{
  "message": "Unauthorized"
}
```

### 400 Validation Error
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "field": "amount",
      "message": "Amount must be positive"
    }
  ],
  "errorCode": "VALIDATION_ERROR"
}
```

### 404 Not Found
```json
{
  "message": "Transaction not found",
  "errorCode": "RESOURCE_NOT_FOUND"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal Server Error",
  "error": "Unknown error occurred"
}
```

---

## Testing Notes

### Stripe Test Cards
- **Success:** 4242424242424242
- **Decline:** 4000000000000002
- **Requires Auth:** 4000002500003155
- **Insufficient Funds:** 4000000000009995

### Environment Variables Required
```env
MONGO_URI=mongodb://localhost:27017/finora
JWT_SECRET=your-super-secret-jwt-key
STRIPE_SECRET_KEY=sk_test_...
STRIPE_MONTHLY_PLAN_PRICE_ID=price_...
STRIPE_YEARLY_PLAN_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
GEMINI_API_KEY=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

### Date Range Presets
- `LAST_30_DAYS`
- `THIS_MONTH`
- `LAST_MONTH`
- `LAST_3_MONTHS`
- `THIS_YEAR`
- `LAST_YEAR`
- `ALL_TIME`
- `CUSTOM` (requires `from` and `to` parameters)

### Payment Methods
- `CARD`
- `BANK_TRANSFER`
- `MOBILE_PAYMENT`
- `AUTO_DEBIT`
- `CASH`
- `OTHER`

### Transaction Types
- `INCOME`
- `EXPENSE`

### Recurring Intervals
- `DAILY`
- `WEEKLY`
- `MONTHLY`
- `YEARLY`
