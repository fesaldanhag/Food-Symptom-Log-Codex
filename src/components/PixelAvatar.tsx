import React from "react";
import { View } from "react-native";
import { appStyles } from "../theme/styles";

export function PixelAvatar() {
  return (
    <View style={appStyles.avatarWrap}>
      <View style={appStyles.avatarFace}>
        <View style={appStyles.avatarEyeRow}>
          <View style={appStyles.avatarEye} />
          <View style={appStyles.avatarEye} />
        </View>
        <View style={appStyles.avatarMouth} />
      </View>
    </View>
  );
}
