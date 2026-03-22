import React from "react";
import { Text, View } from "react-native";
import { appStyles } from "../theme/styles";

type ActionBannerProps = {
  leftText: string;
  rightText: string;
};

export function ActionBanner({ leftText, rightText }: ActionBannerProps) {
  return (
    <View style={appStyles.actionBanner}>
      <Text style={appStyles.actionBannerText}>{leftText}</Text>
      <Text style={appStyles.actionBannerText}>{rightText}</Text>
    </View>
  );
}
