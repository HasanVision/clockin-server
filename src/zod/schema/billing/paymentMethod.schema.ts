import { z } from 'zod';
import { CurrencyEnum } from '../employee/employee-details/compensation.schema';
import { CurrencyConfigSchema } from '../employee/employee-details/currency.schema';

// ✅ Enum for PaymentType (matches your Prisma enum)
export const PaymentTypeEnum = z.enum([
  'CREDIT_CARD',
  'DEBIT_CARD',
  'PAYPAL',
  'BANK_TRANSFER',
  'STRIPE',
  'OTHER',
]);

export const PaymentStatusEnum = z.enum([
  'FREE',
  'PENDING',
  'SUCCESS',
  'FAILED',
  'REFUNDED',
  'OTHER',
]);

// ✅ Individual payment method schema
export const PaymentMethodSchema = z.object({
  id: z.string().cuid(),
  branchId: z.string(),
  type: PaymentTypeEnum,
  provider: z.string().default('stripe'),
  stripeCustomerId: z.string(),

  paymentMethodId: z.string(),
  fingerprint: z.string().nullable().optional(),

  brand: z.string().nullable().optional(),
  last4: z.string().nullable().optional(),
  expMonth: z.number().nullable().optional(),
  expYear: z.number().nullable().optional(),
  country: z.string().nullable().optional(),

  billingAddressLine1: z.string().nullable().optional(),
  billingAddressLine2: z.string().nullable().optional(),
  billingAddressCity: z.string().nullable().optional(),
  billingAddressState: z.string().nullable().optional(),
  billingAddressPostalCode: z.string().nullable().optional(),
  billingAddressCountry: z.string().default('US').nullable().optional(),

  isDefault: z.boolean().default(false),
  isActive: z.boolean().default(true),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),

  // Optional nested relations
  payments: z.array(z.unknown()).optional(),
});

// ✅ Full API response schema
export const PaymentMethodsResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    paymentMethods: z.array(PaymentMethodSchema),
  }),
});

// ✅ TypeScript types inferred from schemas
export type PaymentType = z.infer<typeof PaymentTypeEnum>;
export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;
export type PaymentMethodsResponse = z.infer<typeof PaymentMethodsResponseSchema>;

export const InvoiceBreakdownSchema = z.object({
  description: z.string(),
  quantity: z.number(),
  unitPrice: z.number(),
  total: z.number(),
});

export const StripeGatewayResponseSchema = z
  .object({
    id: z.string().optional(),
    object: z.string().optional(),
    amount_due: z.number().optional(),
    amount_paid: z.number().optional(),
    amount_remaining: z.number().optional(),
    application: z.string().nullable().optional(),
    billing_reason: z.string().optional(),
    collection_method: z.string().optional(),
    created: z.number().optional(),
    currency: z.string().optional(),
    customer: z.string().optional(),
    customer_email: z.string().optional(),
    customer_name: z.string().optional(),
    hosted_invoice_url: z.string().optional(),
    invoice_pdf: z.string().optional(),
    number: z.string().optional(),
    status: z.string().optional(),
    livemode: z.boolean().optional(),
    metadata: z.record(z.string(), z.any()).optional(),
    status_transitions: z
      .object({
        paid_at: z.number().nullable().optional(),
        voided_at: z.number().nullable().optional(),
        finalized_at: z.number().nullable().optional(),
        marked_uncollectible_at: z.number().nullable().optional(),
      })
      .optional(),
    lines: z
      .object({
        url: z.string(),
        object: z.string(),
        has_more: z.boolean(),
        total_count: z.number(),
        data: z.array(z.record(z.string(), z.any())),
      })
      .optional(),
    rendering: z
      .object({
        pdf: z.record(z.string(), z.any()).optional(),
        template: z.string().nullable().optional(),
        template_version: z.string().nullable().optional(),
      })
      .optional(),
  })
  .passthrough(); // Allow any extra Stripe fields

export const InvoiceSchema = z.object({
  id: z.string(),
  subscriptionId: z.string(),
  invoiceNumber: z.string(),
  issueDate: z.string(),
  dueDate: z.string().nullable().optional(),
  paidAt: z.string().nullable().optional(),
  paymentDueDate: z.string().nullable().optional(),
  pdfUrl: z.string().nullable().optional(),
  status: z.string(),
  subtotalAmount: z.string(),
  taxAmount: z.string(),
  taxRate: z.string().nullable().optional(),
  totalAmount: z.string(),
  discountAmount: z.string().optional(),
  period: z.string().optional(),
  currency: z.string(),
  country: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string(),
  stripeInvoiceId: z.string().nullable().optional(),
  lineItems: z
    .object({
      branch: z.string().optional(),
      currency: CurrencyEnum,
      breakdown: z.array(InvoiceBreakdownSchema).optional(),
    })
    .optional(),
  gatewayResponse: StripeGatewayResponseSchema.optional(),
});

export const PaymentSchema = z.object({
  id: z.string(),
  subscriptionId: z.string(),
  paymentDate: z.string(),
  paymentGateway: z.string(),
  paymentMethodId: z.string().nullable(),
  referenceId: z.string().nullable(),
  refundAmount: z.string().nullable(),
  refundReason: z.string().nullable(),
  refundedAt: z.string().nullable(),
  amount: z.string(),
  currencyCode: z.string(),
  status: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  failureReason: z.string().nullable(),
  gatewayResponse: StripeGatewayResponseSchema.optional(),
});

export const BranchInvoiceSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  planId: z.string(),
  billingCycle: z.string(),
  autoRenew: z.boolean(),
  isActive: z.boolean(),
  totalAmount: z.string(),
  discountPercentage: z.string().nullable(),
  extraEmployeeTotalFee: z.string(),
  extraEmployeesCount: z.number(),
  employeesCovered: z.number(),
  lastPaymentDate: z.string().nullable(),
  lastPaymentStatus: PaymentStatusEnum,
  nextBillingDate: z.string().nullable(),
  currentPeriodStart: z.string(),
  currentPeriodEnd: z.string(),
  canceledAt: z.string().nullable(),
  cancellationReason: z.string().nullable(),
  trialEndsAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  invoices: z.array(InvoiceSchema),
  payments: z.array(PaymentSchema),
});

export const LoadBillingHistoryResponseSchema = z.object({
  branchInvoice: BranchInvoiceSchema,
});

// ✅ Infer types directly
export type InvoiceBreakdown = z.infer<typeof InvoiceBreakdownSchema>;
export type StripeGatewayResponse = z.infer<typeof StripeGatewayResponseSchema>;
export type Invoice = z.infer<typeof InvoiceSchema>;
export type Payment = z.infer<typeof PaymentSchema>;
export type BranchInvoice = z.infer<typeof BranchInvoiceSchema>;
export type LoadBillingHistoryResponse = z.infer<typeof LoadBillingHistoryResponseSchema>;

export const CountrySchema = z.object({
  code: z.string(),
  name: z.string(),
});

export const PricingSchema = z.object({
  id: z.string(),
  country: CountrySchema,
  currency: CurrencyConfigSchema,
  extraEmployeeFee: z.string(),
  extraEmployeesCount: z.number(),
  formattedTotal: z.string(),
  totalMonthlyCost: z.string(),
});

export const CheckBillingEligibilityDataSchema = z.object({
  branchId: z.string(),
  billableEmployees: z.number(),
  totalEmployees: z.number(),
  freeTierLimit: z.number(),
  extraEmployees: z.number(),
  gracePeriodEmployees: z.number(),
  planName: z.string(),
  isEligibleForBilling: z.boolean(),
  hasActiveSubscription: z.boolean(),
  isInTrial: z.boolean(),
  isCurrentPeriodActive: z.boolean(),
  exceedsFreeTier: z.boolean(),
  currentPeriodEnd: z.string().datetime(),
  trialEndsAt: z.string().nullable(),
  message: z.string(),
  pricing: PricingSchema,
});

export const CheckBillingEligibilityResponseSchema = z.object({
  success: z.boolean(),
  data: CheckBillingEligibilityDataSchema,
});

// ✅ Export inferred types
export type Country = z.infer<typeof CountrySchema>;

export type Pricing = z.infer<typeof PricingSchema>;
export type CheckBillingEligibilityData = z.infer<typeof CheckBillingEligibilityDataSchema>;
export type CheckBillingEligibilityResponse = z.infer<typeof CheckBillingEligibilityResponseSchema>;
