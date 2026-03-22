import React from "react";
import { Text, View } from "react-native";
import type { Accent } from "../types";
import { appStyles } from "../theme/styles";
import { PixelBlock } from "./PixelBlock";

type PickerCardProps = {
  title: string;
  subtitle: string;
  accent: Accent;
};

export function PickerCard({ title, subtitle, accent }: PickerCardProps) {
  return (
    <View style={appStyles.pickerCard}>
      <PixelBlock accent={accent} />
      <Text style={appStyles.pickerTitle}>{title}</Text>
      <Text style={appStyles.pickerText}>{subtitle}</Text>
    </View>
  );
}
