import React from "react";
import { Text, View } from "react-native";
import { summaryBars } from "../data/mockData";
import { accentStyle } from "../theme/accent";
import { appStyles } from "../theme/styles";

export function SummaryBars() {
  return (
    <View style={appStyles.barList}>
      {summaryBars.map((bar) => (
        <View key={bar.label} style={appStyles.barRow}>
          <Text style={appStyles.barLabel}>{bar.label}</Text>
          <View style={appStyles.barTrack}>
            <View style={[appStyles.barFill, { width: bar.width }, accentStyle(bar.accent)]} />
          </View>
          <Text style={appStyles.barCount}>{bar.count}x</Text>
        </View>
      ))}
    </View>
  );
}
