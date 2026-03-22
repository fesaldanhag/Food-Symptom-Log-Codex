import React from "react";
import { Text, View } from "react-native";
import type { SymptomOption } from "../types";
import { accentStyle } from "../theme/accent";
import { appStyles } from "../theme/styles";

type PixelSymptomChipProps = {
  option: SymptomOption;
  selected: boolean;
};

export function PixelSymptomChip({ option, selected }: PixelSymptomChipProps) {
  return (
    <View style={[appStyles.symptomChip, accentStyle(option.accent), selected && appStyles.symptomChipSelected]}>
      <View style={appStyles.symptomGlyph}>
        <Text style={appStyles.symptomGlyphText}>{option.short}</Text>
      </View>
      <Text style={appStyles.symptomChipText}>{option.label}</Text>
    </View>
  );
}
