<script setup lang="ts">
const demoItems = [
  {
    value: "shipping",
    label: "What are your shipping options?",
    content:
      "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.",
  },
  {
    value: "returns",
    label: "What is your return policy?",
    content:
      "Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.",
  },
  {
    value: "support",
    label: "How can I contact customer support?",
    content:
      "Reach us via email, live chat, or phone. We respond within 24 hours during business days.",
  },
];

const basicItems = [
  {
    value: "item-1",
    label: "How do I reset my password?",
    content:
      "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours.",
  },
  {
    value: "item-2",
    label: "Can I change my subscription plan?",
    content:
      "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.",
  },
  {
    value: "item-3",
    label: "What payment methods do you accept?",
    content:
      "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
  },
];

const multipleItems = [
  {
    value: "notifications",
    label: "Notification Settings",
    content:
      "Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.",
  },
  {
    value: "privacy",
    label: "Privacy & Security",
    content:
      "Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.",
  },
  {
    value: "billing",
    label: "Billing & Subscription",
    content:
      "View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.",
  },
];

const disabledItems = [
  {
    value: "item-1",
    label: "Can I access my account history?",
    content:
      "Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.",
  },
  {
    value: "item-2",
    label: "Premium feature information",
    content:
      "This section contains information about premium features. Upgrade your plan to access this content.",
    disabled: true,
  },
  {
    value: "item-3",
    label: "How do I update my email address?",
    content:
      "You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.",
  },
];

const bordersItems = [
  {
    value: "billing",
    label: "How does billing work?",
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.",
  },
  {
    value: "security",
    label: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.",
  },
  {
    value: "integration",
    label: "What integrations do you support?",
    content:
      "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
  },
];

const cardItems = [
  {
    value: "plans",
    label: "What subscription plans do you offer?",
    content:
      "We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.",
  },
  {
    value: "billing",
    label: "How does billing work?",
    content:
      "Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers. You'll receive an invoice via email after each payment.",
  },
  {
    value: "cancel",
    label: "How do I cancel my subscription?",
    content:
      "You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.",
  },
];

const longLabel = [
  {
    value: "move",
    label:
      "Can I move my subscription to another workspace after the current billing cycle has started?",
    content: "Yes, from the workspace settings.",
  },
];
const shipping = [{ value: "shipping", label: "What are your shipping options?" }];
</script>

<template>
  <ParityPage slug="accordion">
    <ParityExample name="Demo" docs="accordion-demo">
      <UAccordion :items="demoItems" default-value="shipping" class="max-w-lg" />
    </ParityExample>
    <ParityExample name="Basic" docs="accordion-basic">
      <UAccordion :items="basicItems" default-value="item-1" class="max-w-lg" />
    </ParityExample>
    <ParityExample name="Multiple" docs="accordion-multiple">
      <UAccordion
        type="multiple"
        :items="multipleItems"
        :default-value="['notifications']"
        class="max-w-lg"
      />
    </ParityExample>
    <ParityExample name="Disabled" docs="accordion-disabled">
      <UAccordion :items="disabledItems" class="w-full" />
    </ParityExample>
    <ParityExample name="Borders" docs="accordion-borders">
      <UAccordion
        :items="bordersItems"
        default-value="billing"
        class="max-w-lg rounded-lg border"
        :ui="{ item: 'border-b px-4 last:border-b-0' }"
      />
    </ParityExample>
    <ParityExample name="Card" docs="accordion-card">
      <UCard
        class="w-full max-w-sm"
        title="Subscription & Billing"
        description="Common questions about your account, plans, payments and cancellations."
      >
        <UAccordion :items="cardItems" default-value="plans" />
      </UCard>
    </ParityExample>
    <ParityExample name="Long Label">
      <UAccordion :items="longLabel" default-value="move" class="max-w-xs" />
    </ParityExample>
    <ParityExample name="Rich Content">
      <UAccordion :items="shipping" default-value="shipping" class="max-w-lg">
        <template #body>
          <p>We offer standard, express and overnight shipping.</p>
          <p>Read the <a href="#shipping">shipping policy</a> for prices.</p>
        </template>
      </UAccordion>
    </ParityExample>
  </ParityPage>
</template>
