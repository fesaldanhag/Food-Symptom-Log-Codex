import React from "react";
import { Text, View } from "react-native";
import { appStyles } from "../theme/styles";
import type { SummaryRange } from "../types";
import { ActionBanner } from "../components/ActionBanner";
import { ScreenFrame } from "../components/ScreenFrame";
import { SegmentedRow } from "../components/SegmentedRow";
import { SummaryBars } from "../components/SummaryBars";
import { TagChip } from "../components/TagChip";

type SummaryScreenProps = {
  screenTitle: string;
  selectedRange: SummaryRange;
  onRangeChange: (value: SummaryRange) => void;
};

export function SummaryScreen({
  screenTitle,
  selectedRange,
  onRangeChange,
}: SummaryScreenProps) {
  return (
    <ScreenFrame screenTitle={screenTitle}>
      <SegmentedRow
        options={["Last week", "Last month", "Custom"]}
        activeOption={selectedRange}
        onChange={(option) => onRangeChange(option as SummaryRange)}
      />

      <View style={[appStyles.card, appStyles.inverseCard]}>
        <Text style={appStyles.inverseCardTitle}>Summary</Text>
        <Text style={appStyles.inverseCardText}>
          Symptoms appeared most often after dairy-heavy meals and late dinners. Migraines were
          strongest on Tuesday and Thursday.
        </Text>
      </View>

      <View style={appStyles.card}>
        <Text style={appStyles.cardTitle}>Most common symptoms</Text>
        <SummaryBars />
      </View>

      <View style={appStyles.card}>
        <Text style={appStyles.cardTitle}>Potential triggers</Text>
        <View style={appStyles.tagRow}>
          <TagChip label="dairy" accent="butter" />
          <TagChip label="fried food" accent="pink" />
          <TagChip label="late snacks" accent="sky" />
        </View>
      </View>

      <ActionBanner leftText="share summary" rightText="doctor pdf" />
    </ScreenFrame>
  );
}
