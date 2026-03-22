export type TabKey = "home" | "log" | "summary" | "profile";

export type Accent = "pink" | "mint" | "butter" | "sky" | "paper";

export type LogType = "Food" | "Symptoms" | "Poop";

export type SummaryRange = "Last week" | "Last month" | "Custom";

export type TimelineEntry = {
  id: string;
  time: string;
  label: string;
  foods?: string[];
  symptoms?: string[];
  note?: string;
  accent: Accent;
};

export type SymptomOption = {
  id: string;
  label: string;
  short: string;
  accent: Accent;
};

export type SummaryBar = {
  label: string;
  count: number;
  width: string;
  accent: Accent;
};
