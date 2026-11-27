# Auto Order API - Complete Guide

## Overview
This API allows automatic order creation from payment gateway data. It will:
1. Auto-create a customer account with default password `test@123` if the email doesn't exist
2. Automatically select products to match the payment amount
3. Create an order with the provided order ID
4. Generate a receipt with UTR and Ref No
5. Mark the order as confirmed and paid

## API Endpoint

**URL:** `http://localhost:5000/api/auto-order/create`  
**Method:** `POST`  
**Content-Type:** `application/json`  
**Authentication:** None required (public endpoint)

## Request Format

```json
{
  "amount": 1000,
  "orderid": "93107952925922625",
  "payee_name": "Jagdish Bhai Kara",
  "payee_email": "jagdishbhaikara93915@gmail.com",
  "payee_mobile": "7247611201",
  "UTR": "306187614962",
  "Refno": "27157203825",
  "TimeStamp": "2024-01-15 10:30:00"
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| amount | number | Yes | Order amount in rupees |
| orderid | string | Yes | External order ID from payment gateway |
| payee_name | string | Yes | Customer's full name |
| payee_email | string | Yes | Customer's email address |
| payee_mobile | string | Yes | Customer's mobile number |
| UTR | string | Yes | Unique Transaction Reference from payment gateway |
| Refno | string | Yes | Reference number from payment gateway |
| TimeStamp | string | No | Transaction timestamp (format: YYYY-MM-DD HH:MM:SS or YYYY-MM-DDTHH:MM:SS) |

## Response Format

### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "order_number": "93107952925922625",
    "receipt_number": "R240115A3F2",
    "total_amount": 1000.0,
    "subtotal": 1000.0,
    "shipping_cost": 0.0,
    "status": "confirmed",
    "payment_method": "online",
    "payment_status": "paid",
    "shipping_address": {
      "id": 1,
      "full_name": "Jagdish Bhai Kara",
      "phone": "7247611201",
      "address_line1": "Auto-generated address",
      "address_line2": "",
      "city": "Not specified",
      "state": "Not specified",
      "pincode": "000000",
      "is_default": true
    },
    "order_items": [
      {
        "id": 1,
        "product_id": 5,
        "product_name": "Sample Product",
        "quantity": 2,
        "price": 500.0,
        "size": null,
        "color": null
      }
    ],
    "payment_details": {
      "id": 1,
      "payment_method": "online",
      "utr": "306187614962",
      "ref_no": "27157203825",
      "transaction_timestamp": "2024-01-15T10:30:00"
    },
    "user": {
      "id": 1,
      "name": "Jagdish Bhai Kara",
      "email": "jagdishbhaikara93915@gmail.com",
      "phone": "7247611201",
      "role": "customer"
    },
    "created_at": "2024-01-15T10:30:00",
    "updated_at": "2024-01-15T10:30:00"
  },
  "user_created": true,
  "default_password": "test@123"
}
```

### Error Responses

**400 Bad Request - Missing Fields**
```json
{
  "error": "Missing required field: amount"
}
```

**400 Bad Request - Invalid Data**
```json
{
  "error": "Invalid data format: could not convert string to float: 'abc'"
}
```

**400 Bad Request - No Products Available**
```json
{
  "error": "Could not select products for the given amount"
}
```

**500 Internal Server Error**
```json
{
  "error": "Failed to create order: <error details>"
}
```

## Setup Instructions

### 1. Run Database Migration

Before using the API, run the migration to add new fields to the database:

```bash
cd backend
python migrate_payment_details.py
```

### 2. Start the Backend Server

```bash
cd backend
python app.py
```

The server will start on `http://localhost:5000`

## Testing with Postman

### Step 1: Open Postman
- Launch Postman application
- Create a new request

### Step 2: Configure Request
1. **Method:** Select `POST` from the dropdown
2. **URL:** Enter `http://localhost:5000/api/auto-order/create`
3. **Headers:** 
   - Click on "Headers" tab
   - Add: `Content-Type: application/json`

### Step 3: Add Request Body
1. Click on "Body" tab
2. Select "raw" radio button
3. Select "JSON" from the dropdown (right side)
4. Paste this sample JSON:

```json
{
  "amount": 1000,
  "orderid": "93107952925922625",
  "payee_name": "Jagdish Bhai Kara",
  "payee_email": "jagdishbhaikara93915@gmail.com",
  "payee_mobile": "7247611201",
  "UTR": "306187614962",
  "Refno": "27157203825",
  "TimeStamp": "2024-01-15 10:30:00"
}
```

### Step 4: Send Request
- Click the blue "Send" button
- Check the response in the bottom panel

### Step 5: Verify Results

#### Check Response
- Status should be `201 Created`
- Response should contain order details with UTR and Ref No
- If `user_created` is `true`, note the `default_password: "test@123"`

#### Check Admin Panel
1. Login to admin panel at `http://localhost:5174/admin`
2. Navigate to Orders section
3. Find the order by order number
4. Verify:
   - Order status is "confirmed"
   - Payment status is "paid"
   - UTR and Ref No are displayed
   - Customer details are correct

#### Download Receipt
1. In admin panel, click on the order
2. Click "Download Receipt" button
3. Verify the PDF contains:
   - Order number (from API)
   - UTR number
   - Reference number
   - Transaction timestamp
   - Customer details
   - Selected products

## Test Cases

### Test Case 1: New Customer with Exact Amount Match
```json
{
  "amount": 500,
  "orderid": "TEST001",
  "payee_name": "Test User 1",
  "payee_email": "test1@example.com",
  "payee_mobile": "9876543210",
  "UTR": "UTR001",
  "Refno": "REF001",
  "TimeStamp": "2024-01-15 10:00:00"
}
```
**Expected:** Order created with one product of Rs 500

### Test Case 2: Existing Customer
```json
{
  "amount": 1500,
  "orderid": "TEST002",
  "payee_name": "Test User 1",
  "payee_email": "test1@example.com",
  "payee_mobile": "9876543210",
  "UTR": "UTR002",
  "Refno": "REF002",
  "TimeStamp": "2024-01-15 11:00:00"
}
```
**Expected:** Order created for existing user, no new user created

### Test Case 3: Multiple Products
```json
{
  "amount": 2500,
  "orderid": "TEST003",
  "payee_name": "Test User 2",
  "payee_email": "test2@example.com",
  "payee_mobile": "9876543211",
  "UTR": "UTR003",
  "Refno": "REF003",
  "TimeStamp": "2024-01-15 12:00:00"
}
```
**Expected:** Order created with multiple products totaling Rs 2500

### Test Case 4: Without Timestamp
```json
{
  "amount": 750,
  "orderid": "TEST004",
  "payee_name": "Test User 3",
  "payee_email": "test3@example.com",
  "payee_mobile": "9876543212",
  "UTR": "UTR004",
  "Refno": "REF004"
}
```
**Expected:** Order created with current timestamp

### Test Case 5: Missing Required Field
```json
{
  "amount": 1000,
  "orderid": "TEST005",
  "payee_name": "Test User 4",
  "payee_email": "test4@example.com"
}
```
**Expected:** Error 400 - Missing required field: payee_mobile

## Product Selection Logic

The API automatically selects products to match the payment amount using this strategy:

1. **Exact Match:** First tries to find a single product with exact price match
2. **Multiple Products:** If no exact match, combines multiple products
3. **Quantity Adjustment:** Uses multiple quantities of same product if needed
4. **Best Fit:** Selects products to get as close as possible to the target amount

## Customer Account Details

When a new customer is created:
- **Email:** From `payee_email` field
- **Password:** `test@123` (default)
- **Name:** From `payee_name` field
- **Phone:** From `payee_mobile` field
- **Role:** `customer`
- **Status:** Active and verified

The customer can login using:
- Email: `<payee_email>`
- Password: `test@123`

They should change their password after first login.

## Integration with Existing Flow

This API integrates seamlessly with the existing order system:

1. **Orders appear in admin panel** - Same as regular orders
2. **Receipt generation** - Uses same PDF generator with UTR/Ref No
3. **Customer management** - Auto-created customers can login and place regular orders
4. **Order tracking** - Orders can be tracked using order number
5. **Status updates** - Admin can update order status (shipped, delivered, etc.)

## Production Deployment

For production, update the URL to your production API:

**Production URL:** `https://api.trendoraventures.in/api/auto-order/create`

Make sure to:
1. Run the migration script on production database
2. Test with sample data before going live
3. Monitor logs for any errors
4. Set up proper error notifications

## Troubleshooting

### Issue: "No products available"
**Solution:** Ensure you have active products in the database with stock > 0

### Issue: "Failed to create order"
**Solution:** Check backend logs for detailed error message

### Issue: "Missing required field"
**Solution:** Verify all required fields are present in the request

### Issue: User already exists but order fails
**Solution:** Check if the user account is active in the database

## Support

For issues or questions:
- Email: support@trendoraventures.in
- Check backend logs: `backend/logs/trendora.log`
