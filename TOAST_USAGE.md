# Toast Component and Function Usage

This document provides a comprehensive list of all toast components and functions being used throughout the codebase.

## Toast Component

The root Toast component is rendered in `app/_layout.tsx`.

- **File:** `app/_layout.tsx`
- **Line:** 88
- **Code:**
```tsx
<Toast config={toastConfig} />
```

## Toast Function (`Toast.show`)

The `Toast.show()` function is used to trigger toasts. Here are all the locations where it is used:

### `app/_layout.tsx`

- **Line:** 50
- **Context:** Used to show a "You are offline" message when the device has no internet connectivity.

### `app/signup.tsx`

- **Line:** 119
- **Context:** Shows an error if the user tries to sign up with an existing email.
- **Line:** 130
- **Context:** Shows an error if the password and confirm password do not match.
- **Line:** 144
- **Context:** Shows an error if the signup fails.
- **Line:** 152
- **Context:** Shows a success message when the user successfully signs up.

### `app/update-password.tsx`

- **Line:** 48
- **Context:** Shows an error if the password update fails.

### `app/verify-otp.tsx`

- **Line:** 26
- **Context:** Shows an error if the user does not enter an OTP.
- **Line:** 36
- **Context:** Shows a success message when the OTP is verified.
- **Line:** 44
- **Context:** Shows an error if the OTP is invalid.
- **Line:** 51
- **Context:** Shows an error if the OTP verification fails.
- **Line:** 59
- **Context:** Shows an error if the OTP resend fails.

### `components/customer/checkout/ui/CheckoutFooter.tsx`

- **Line:** 36
- **Context:** Shows an error if the user has not selected a delivery address.
- **Line:** 45
- **Context:** Shows an error if the user has not selected a payment method.
- **Line:** 54
- **Context:** Shows an error if the user has not selected a delivery option.
- **Line:** 63
- **Context:** Shows an error if the user has not selected a delivery schedule.
- **Line:** 115
- **Context:** Shows an error if the checkout fails.

### `hooks/useAddToCart.ts`

- **Line:** 42
- **Context:** Shows a success message when an item is added to the cart.
- **Line:** 52
- **Context:** Shows an error if the item fails to be added to the cart.
- **Line:** 64
- **Context:** Shows an error if the user is not logged in.
- **Line:** 85
- **Context:** Shows an error if the user tries to add an item from a different branch.
- **Line:** 115
- **Context:** Shows a success message when an item is added to the cart.
- **Line:** 125
- **Context:** Shows an error if the item fails to be added to the cart.
- **Line:** 137
- **Context:** Shows an error if the user is not logged in.
