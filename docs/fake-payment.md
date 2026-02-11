# Fake Payment Guide 💳

This document explains how to use and test the simulated payment system in Coffee Delivery. As this is a demonstration environment, no real transactions are processed.

## 1. Credit/Debit Card (Stripe Test Mode) 💳

To simulate card payments, we use the **Stripe Test Mode** standard. You can use the following test card numbers:

| Brand | Card Number | Expiry | CVC |
| :--- | :--- | :--- | :--- |
| **Visa** | `4242 4242 4242 4242` | Any future date | `123` |
| **Mastercard** | `5555 5555 5555 4444` | Any future date | `123` |
| **Visa (Insufficient Funds)** | `4000 0000 0000 0002` | Any future date | `123` |

### How it works in the App:
1. At **Checkout**, select "Credit Card" or "Debit Card".
2. Currently, the system only records the choice. In a future integration with Stripe Elements, you would see the field to enter these numbers.

## 2. PIX (Mock Simulation) 📱

PIX simulation is done through a real, scannable QR Code that redirects to an explanatory page.

### Test Data:
- **PIX Key**: `coffee-delivery-fake-key-123`
- **QR Code**: Displayed on the PIX payment page (`/checkout/pix`).

### Test Flow:
1. Select "PIX" at checkout.
2. You will be redirected to the `/checkout/pix` page with:
   - **Scannable QR Code**: Point your phone's camera to be redirected to an explanatory page (`/pix-info`) informing that this is a study project.
   - **Copyable PIX Key**: Click the copy button to simulate payment via key.
3. Click "Confirm Payment (Simulated)" to complete.
4. The system will process the order as pending until it is marked as "Paid" in the **Admin Panel**.

## 3. Dashboard Management (Admin) 🛠️

You can manually control the payment flow:
1. Go to `/[locale]/admin/orders`.
2. Locate the desired order.
3. Click the **Clock** icon to mark as **Paid**.
4. Click the **Truck** icon to mark as **Delivered**.
5. Click the **X** icon to mark as **Cancelled** (only for pending orders).

## 4. Technical Integration (What's behind it?)

Currently, checkout uses **Server Actions** to save the order directly to the PostgreSQL database with `pending` status. There is no real gateway processing, only the recording of the **Payment Method** chosen by the user.

---

*Note: Never use real card data in this project.*
