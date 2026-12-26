<script setup lang="ts">
const questions = [
  {
    value: "billing",
    label: "How does billing work?",
    content:
      "We offer monthly and annual plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups and unlimited team members.",
  },
  {
    value: "security",
    label: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption and regular third-party security audits. All data is encrypted at rest and in transit.",
  },
  {
    value: "integration",
    label: "What integrations do you support?",
    content:
      "We integrate with popular tools including Slack, Zapier and HubSpot. You can also build your own with our API.",
  },
];

const questionsWithDisabled = questions.map((question) => ({
  ...question,
  disabled: question.value === "security",
}));
const borderedQuestions = questions.map((question) => ({
  ...question,
  class: "border-b px-4 last:border-b-0",
}));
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
  <ComponentPage slug="accordion">
    <Example name="Basic">
      <UAccordion :items="questions" default-value="billing" class="max-w-lg" />
    </Example>
    <Example name="Multiple">
      <UAccordion
        type="multiple"
        :items="questions"
        :default-value="['billing', 'integration']"
        class="max-w-lg"
      />
    </Example>
    <Example name="Borders">
      <UAccordion
        :items="borderedQuestions"
        default-value="billing"
        class="max-w-lg rounded-lg border"
      />
    </Example>
    <Example name="Disabled">
      <UAccordion :items="questionsWithDisabled" class="max-w-lg" />
    </Example>
    <Example name="Long Label">
      <UAccordion :items="longLabel" default-value="move" class="max-w-xs" />
    </Example>
    <Example name="Rich Content">
      <UAccordion :items="shipping" default-value="shipping" class="max-w-lg">
        <template #body>
          <p>We offer standard, express and overnight shipping.</p>
          <p>Read the <a href="#shipping">shipping policy</a> for prices.</p>
        </template>
      </UAccordion>
    </Example>
  </ComponentPage>
</template>
