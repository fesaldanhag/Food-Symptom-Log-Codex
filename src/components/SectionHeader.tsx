import React from "react";
import { Text } from "react-native";
import { appStyles } from "../theme/styles";

export function SectionHeader({ title }: { title: string }) {
  return <Text style={appStyles.sectionHeader}>{title}</Text>;
}
