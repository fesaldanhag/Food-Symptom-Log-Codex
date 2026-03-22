import React from "react";
import { Text, View } from "react-native";
import type { TimelineEntry } from "../types";
import { appStyles } from "../theme/styles";
import { TagChip } from "./TagChip";

export function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <View style={appStyles.card}>
      <View style={appStyles.cardMeta}>
        <Text style={appStyles.metaText}>{entry.time}</Text>
        <Text style={appStyles.metaText}>{entry.label}</Text>
      </View>

      <View style={appStyles.tagRow}>
        {entry.foods?.map((food) => (
          <TagChip key={food} label={food} accent="butter" />
        ))}
        {entry.symptoms?.map((symptom) => (
          <TagChip key={symptom} label={symptom} accent={entry.accent} />
        ))}
      </View>

      {entry.note ? <Text style={appStyles.cardText}>{entry.note}</Text> : null}
    </View>
  );
}
