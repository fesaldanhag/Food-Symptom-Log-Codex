import React from "react";
import { View } from "react-native";
import { timeline } from "../data/mockData";
import { appStyles } from "../theme/styles";
import { ActionBanner } from "../components/ActionBanner";
import { ScreenFrame } from "../components/ScreenFrame";
import { SectionHeader } from "../components/SectionHeader";
import { SegmentedRow } from "../components/SegmentedRow";
import { TagChip } from "../components/TagChip";
import { TimelineCard } from "../components/TimelineCard";

export function HomeScreen({ screenTitle }: { screenTitle: string }) {
  return (
    <ScreenFrame screenTitle={screenTitle}>
      <SegmentedRow options={["Today", "Week", "Month"]} activeOption="Today" />
      <ActionBanner leftText="new entry" rightText="12:45 pm" />

      <View style={appStyles.sectionStack}>
        {timeline.map((entry) => (
          <TimelineCard entry={entry} key={entry.id} />
        ))}
      </View>

      <SectionHeader title="Quick moods" />
      <View style={appStyles.tagRow}>
        <TagChip label="low stress" accent="mint" />
        <TagChip label="slept okay" accent="sky" />
        <TagChip label="hydrated" accent="butter" />
      </View>
    </ScreenFrame>
  );
}
