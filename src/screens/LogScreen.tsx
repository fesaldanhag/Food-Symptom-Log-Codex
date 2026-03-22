import React from "react";
import { Pressable, TextInput, View } from "react-native";
import { symptomOptions } from "../data/mockData";
import { appStyles } from "../theme/styles";
import type { LogType } from "../types";
import { ActionBanner } from "../components/ActionBanner";
import { PickerCard } from "../components/PickerCard";
import { PixelSymptomChip } from "../components/PixelSymptomChip";
import { ScreenFrame } from "../components/ScreenFrame";
import { SectionHeader } from "../components/SectionHeader";
import { SegmentedRow } from "../components/SegmentedRow";

type LogScreenProps = {
  screenTitle: string;
  selectedType: LogType;
  onTypeChange: (value: LogType) => void;
  selectedSymptoms: string[];
  onToggleSymptom: (value: string) => void;
};

export function LogScreen({
  screenTitle,
  selectedType,
  onTypeChange,
  selectedSymptoms,
  onToggleSymptom,
}: LogScreenProps) {
  return (
    <ScreenFrame screenTitle={screenTitle}>
      <SectionHeader title="Choose category" />
      <SegmentedRow
        options={["Food", "Symptoms", "Poop"]}
        activeOption={selectedType}
        onChange={(option) => onTypeChange(option as LogType)}
      />

      <View style={appStyles.grid}>
        <PickerCard title="Food item" subtitle="Search, recent foods, or custom entry" accent="butter" />
        <PickerCard title="Time" subtitle="Now, backdate, or meal reminder" accent="sky" />
        <PickerCard title="Intensity" subtitle="Mild, medium, or strong symptoms" accent="pink" />
        <PickerCard title="Notes" subtitle="Stress, meds, sleep, cycle, context" accent="mint" />
      </View>

      <SectionHeader title="Symptom icons" />
      <View style={appStyles.tagRow}>
        {symptomOptions.map((option) => {
          const isSelected = selectedSymptoms.includes(option.id);
          return (
            <Pressable key={option.id} onPress={() => onToggleSymptom(option.id)}>
              <PixelSymptomChip option={option} selected={isSelected} />
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="Quick note" />
      <TextInput
        editable={false}
        multiline
        value="Had grilled cheese for lunch. Headache started about 30 minutes later."
        style={appStyles.noteInput}
      />

      <ActionBanner leftText="save entry" rightText="pixel bounce" />
    </ScreenFrame>
  );
}
