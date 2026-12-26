import type { PartSelectors } from "./spec.ts";

const monthHeader = 'aside [data-slot="header"]:has([role="combobox"])';

/** Both blocks open on the month of today, with its 12th selected. */
export const today = "2025-06-17";

/** The month and the lists of calendars below it, in the sidebar of two blocks. */
export const calendarBlockParts = {
  calendar: {
    reference: '[data-slot="calendar"]',
    skinned: '[data-slot="root"]:has(> [data-slot="header"] [role="combobox"])',
  },
  caption: { reference: ".rdp-caption_label", skinned: `${monthHeader} [role="combobox"]` },
  monthButton: {
    reference: ".rdp-button_previous, .rdp-button_next",
    skinned: `${monthHeader} > button`,
  },
  weekday: { reference: ".rdp-weekday", skinned: '[data-slot="headCell"]' },
  day: { reference: "td.rdp-day > button", skinned: '[data-slot="cellTrigger"]' },
  groupLabel: {
    reference: 'button[data-slot="sidebar-group-label"]',
    skinned: '.group\\/collapsible > [data-slot="base"]',
  },
  chevron: {
    reference: 'button[data-slot="sidebar-group-label"] > svg',
    skinned: '.group\\/collapsible > [data-slot="base"] > .iconify',
  },
  checkbox: { reference: ".group\\/calendar-item", skinned: ".group\\/calendar-item" },
  separator: {
    reference: '[data-slot="sidebar-separator"]',
    skinned: '[data-slot="body"] > [role="separator"] > [data-slot="border"]',
  },
} satisfies Record<string, PartSelectors>;

/** A cell of 2.1rem is not a whole number of pixels. */
export const calendarRounding = {
  parts: ["screenshot"],
  properties: ["pixels"],
  reason:
    "Nothing to see: the days are 33.6px wide in these blocks, and the browser shades a few pixels of one number another way.",
};
