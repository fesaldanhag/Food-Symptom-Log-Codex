import React from "react";
import { View } from "react-native";
import type { Accent } from "../types";
import { accentStyle } from "../theme/accent";
import { appStyles } from "../theme/styles";

export function PixelBlock({ accent }: { accent: Accent }) {
  return (
    <View style={[appStyles.pixelBlockOuter, accentStyle(accent)]}>
      <View style={appStyles.pixelBlockInner} />
    </View>
  );
}
