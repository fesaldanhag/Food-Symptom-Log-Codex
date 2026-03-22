import React from "react";
import { Text, View } from "react-native";
import { PixelAvatar } from "./PixelAvatar";
import { appStyles } from "../theme/styles";

export function AppHeader() {
  return (
    <View style={appStyles.heroPanel}>
      <View style={appStyles.heroTopRow}>
        <PixelAvatar />
        <View style={appStyles.pixelButton}>
          <Text style={appStyles.pixelButtonText}>+</Text>
        </View>
      </View>
      <Text style={appStyles.eyebrow}>PIXEL HEALTH DIARY</Text>
      <Text style={appStyles.heroTitle}>Food + symptom tracker</Text>
      <Text style={appStyles.heroText}>
        Cute daily logging for meals, bowel movements, and body symptoms, with a soft pixel-journal
        look.
      </Text>
    </View>
  );
}
