import React from "react";
import { Pressable, Text, View } from "react-native";
import { appStyles } from "../theme/styles";

type SegmentedRowProps = {
  options: string[];
  activeOption: string;
  onChange?: (value: string) => void;
};

export function SegmentedRow({ options, activeOption, onChange }: SegmentedRowProps) {
  return (
    <View style={appStyles.segmentedRow}>
      {options.map((option) => (
        <Pressable
          key={option}
          onPress={() => onChange?.(option)}
          style={[appStyles.segment, activeOption === option && appStyles.segmentActive]}
        >
          <Text style={appStyles.segmentText}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}
