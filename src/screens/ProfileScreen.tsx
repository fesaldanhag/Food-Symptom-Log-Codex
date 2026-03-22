import React from "react";
import { Text, View } from "react-native";
import { ScreenFrame } from "../components/ScreenFrame";
import { appStyles } from "../theme/styles";

export function ProfileScreen({ screenTitle }: { screenTitle: string }) {
  return (
    <ScreenFrame screenTitle={screenTitle}>
      <View style={appStyles.sectionStack}>
        <View style={appStyles.card}>
          <Text style={appStyles.cardTitle}>Reminders</Text>
          <Text style={appStyles.cardText}>
            Gentle prompts after meals, before bed, and every Sunday.
          </Text>
        </View>
        <View style={appStyles.card}>
          <Text style={appStyles.cardTitle}>Export</Text>
          <Text style={appStyles.cardText}>
            PDF summary, plain-text notes, and doctor-friendly timeline export.
          </Text>
        </View>
        <View style={appStyles.card}>
          <Text style={appStyles.cardTitle}>Custom symptom list</Text>
          <Text style={appStyles.cardText}>
            Add bloating, nausea, reflux, dizziness, or cycle-related symptoms.
          </Text>
        </View>
      </View>
    </ScreenFrame>
  );
}
