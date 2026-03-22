import React, { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { appStyles } from "../theme/styles";

type ScreenFrameProps = {
  screenTitle: string;
  children: ReactNode;
};

export function ScreenFrame({ screenTitle, children }: ScreenFrameProps) {
  return (
    <>
      <View style={appStyles.phoneHeader}>
        <View>
          <Text style={appStyles.screenName}>{screenTitle}</Text>
          <Text style={appStyles.screenSubheading}>black + white + pastel pixel UI</Text>
        </View>
        <View style={appStyles.tinyBadge}>
          <Text style={appStyles.tinyBadgeText}>beta</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={appStyles.scrollContent}>
        {children}
      </ScrollView>
    </>
  );
}
