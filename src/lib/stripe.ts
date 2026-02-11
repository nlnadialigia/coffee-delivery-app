import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27.acacia' as any, // Using latest stable or compatible
  appInfo: {
    name: 'Coffee Delivery',
    version: '0.1.0',
  },
});
