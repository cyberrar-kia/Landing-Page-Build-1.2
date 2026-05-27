/**
 * Paystack Inline Payment Handler
 *
 * HOW TO SETUP:
 * 1. Replace PAYSTACK_PUBLIC_KEY with your actual Paystack public key
 *    - Get it from: https://dashboard.paystack.com/#/settings/developer
 *    - It starts with "pk_live_" (production) or "pk_test_" (testing)
 *
 * 2. Replace COURSE_PRICE_KOBO with the price in kobo (multiply naira by 100)
 *    - e.g., ₦25,000 = 2500000 kobo
 *
 * 3. Make sure the script is loaded in layout.js:
 *    <script src="https://js.paystack.co/v1/inline.js" async></script>
 */

// ✅ Set this in Vercel → Settings → Environment Variables:
// Variable name:  NEXT_PUBLIC_PAYSTACK_KEY
// Value:          pk_live_XXXXXXXXXXXXXXXXXXXX  (your real Paystack public key)
export const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_KEY || ''
export const COURSE_PRICE_KOBO = 25000 * 100 // ₦25,000 in kobo
export const COURSE_NAME = 'TikTok Ads Mastery Course'
export const SUCCESS_URL = '/success' // redirect after payment

/**
 * Opens Paystack payment modal
 * @param {Object} options
 * @param {string} options.email - Customer email
 * @param {string} options.name  - Customer name (optional)
 * @param {Function} options.onSuccess - Called on successful payment
 * @param {Function} options.onClose   - Called when modal is closed
 */
export function openPaystack({ email, name = '', onSuccess, onClose }) {
  if (typeof window === 'undefined') return

  const PaystackPop = window.PaystackPop
  if (!PaystackPop) {
    alert('Payment system is loading. Please try again in a moment.')
    return
  }

  const handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email,
    amount: COURSE_PRICE_KOBO,
    currency: 'NGN',
    ref: `tktk_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    metadata: {
      custom_fields: [
        {
          display_name: 'Course',
          variable_name: 'course',
          value: COURSE_NAME,
        },
        {
          display_name: 'Customer Name',
          variable_name: 'name',
          value: name,
        },
      ],
    },
    callback: function (response) {
      // Payment successful
      // response.reference — you can verify this on your backend
      if (onSuccess) onSuccess(response)
    },
    onClose: function () {
      if (onClose) onClose()
    },
  })

  handler.openIframe()
}
