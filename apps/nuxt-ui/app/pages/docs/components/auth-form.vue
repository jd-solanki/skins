<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import AuthFormExample from "~/docs/examples/auth-form/AuthFormExample.vue";
import AuthFormPageExample from "~/docs/examples/auth-form/AuthFormPageExample.vue";
const demo1 = {
  fields: [
    {
      name: "email",
      type: "email",
      label: "Email",
      placeholder: "Enter your email",
      required: true,
    },
    {
      name: "password",
      type: "password",
      label: "Password",
      placeholder: "Enter your password",
      required: true,
    },
    {
      name: "country",
      type: "select",
      label: "Country",
      placeholder: "Select country",
      items: [
        { label: "United States", value: "us" },
        { label: "France", value: "fr" },
        { label: "United Kingdom", value: "uk" },
        { label: "Australia", value: "au" },
      ],
    },
    { name: "otp", type: "otp", label: "OTP", length: 6, placeholder: "○" },
    {
      name: "remember",
      type: "checkbox",
      label: "Remember me",
      description: "You will be logged in for 30 days.",
    },
  ],
  class: "max-w-sm",
};
const demo2 = {
  title: "Login",
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  class: "max-w-md",
};
const demo3 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  class: "max-w-md",
};
const demo4 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  icon: "i-lucide-user",
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  class: "max-w-md",
};
const demo5 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  icon: "i-lucide-user",
  providers: [
    { label: "Google", icon: "i-simple-icons-google", color: "neutral", variant: "subtle" },
    { label: "GitHub", icon: "i-simple-icons-github", color: "neutral", variant: "subtle" },
  ],
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  class: "max-w-md",
};
const demo6 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  icon: "i-lucide-user",
  providers: [
    { label: "Google", icon: "i-simple-icons-google", color: "neutral", variant: "subtle" },
    { label: "GitHub", icon: "i-simple-icons-github", color: "neutral", variant: "subtle" },
  ],
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  separator: "Providers",
  class: "max-w-md",
};
const demo7 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  icon: "i-lucide-user",
  providers: [
    { label: "Google", icon: "i-simple-icons-google", color: "neutral", variant: "subtle" },
    { label: "GitHub", icon: "i-simple-icons-github", color: "neutral", variant: "subtle" },
  ],
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  separator: { icon: "i-lucide-user" },
  class: "max-w-md",
};
const demo8 = {
  title: "Login",
  description: "Enter your credentials to access your account.",
  icon: "i-lucide-user",
  fields: [
    { name: "email", type: "text", label: "Email" },
    { name: "password", type: "password", label: "Password" },
  ],
  submit: { label: "Submit", color: "error", variant: "subtle" },
  class: "max-w-md",
};
</script>
<template>
  <DocsPage slug="auth-form">
    <DocsSection title="Usage">
      <DocsDemo v-slot="{ props }">
        <AuthFormExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Fields">
      <DocsDemo theme="authForm" :props="demo1" v-slot="{ props }">
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="authForm"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="authForm"
        :props="demo3"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="authForm"
        :props="demo4"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Providers">
      <DocsDemo theme="authForm" :props="demo5" v-slot="{ props }">
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Separator">
      <DocsDemo
        theme="authForm"
        :props="demo6"
        :controls="[{ key: 'separator', label: 'separator' }]"
        v-slot="{ props }"
      >
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
      <DocsDemo
        theme="authForm"
        :props="demo7"
        :controls="[{ key: 'separator.icon', label: 'separator.icon' }]"
        v-slot="{ props }"
      >
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Submit">
      <DocsDemo theme="authForm" :props="demo8" v-slot="{ props }">
        <UAuthForm v-bind="props"></UAuthForm>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Within a page">
      <DocsDemo v-slot="{ props }">
        <AuthFormPageExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
