import type { SummaryBar, SymptomOption, TimelineEntry } from "../types";

export const timeline: TimelineEntry[] = [
  {
    id: "1",
    time: "08:10 am",
    label: "Breakfast",
    foods: ["yogurt", "berries"],
    note: "Felt okay after eating.",
    accent: "butter",
  },
  {
    id: "2",
    time: "11:40 am",
    label: "Symptoms",
    symptoms: ["migraine", "tummy ache"],
    note: "Started after dairy-heavy snack.",
    accent: "pink",
  },
  {
    id: "3",
    time: "01:05 pm",
    label: "Poop log",
    symptoms: ["urgent", "soft"],
    note: "Logged within 45 minutes of lunch.",
    accent: "sky",
  },
];

export const symptomOptions: SymptomOption[] = [
  { id: "night-sweats", label: "Night Sweats", short: "NS", accent: "sky" },
  { id: "headache", label: "Headache", short: "HA", accent: "mint" },
  { id: "migraine", label: "Migraine", short: "MG", accent: "pink" },
  { id: "tummy-ache", label: "Tummy Ache", short: "TA", accent: "butter" },
];

export const summaryBars: SummaryBar[] = [
  { label: "Migraine", count: 7, width: "78%", accent: "pink" },
  { label: "Tummy", count: 5, width: "64%", accent: "mint" },
  { label: "Sweats", count: 3, width: "42%", accent: "butter" },
];
