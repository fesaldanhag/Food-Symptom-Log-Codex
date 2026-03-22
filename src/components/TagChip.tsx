import React from "react";
import { Text, View } from "react-native";
import type { Accent } from "../types";
import { accentStyle } from "../theme/accent";
import { appStyles } from "../theme/styles";

export function TagChip({ label, accent }: { label: string; accent: Accent }) {
  return (
    <View style={[appStyles.tagChip, accentStyle(accent)]}>
      <Text style={appStyles.tagChipText}>{label}</Text>
    </View>
  );
}
