import React from "react";
import { Pressable, Text, View } from "react-native";
import type { TabKey } from "../types";
import { appStyles } from "../theme/styles";

type BottomTabsProps = {
  activeTab: TabKey;
  onChange: (value: TabKey) => void;
};

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: "home", label: "Home" },
  { key: "log", label: "Log" },
  { key: "summary", label: "Summary" },
  { key: "profile", label: "Profile" },
];

export function BottomTabs({ activeTab, onChange }: BottomTabsProps) {
  return (
    <View style={appStyles.bottomTabs}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.key}
          onPress={() => onChange(tab.key)}
          style={[appStyles.bottomTab, activeTab === tab.key && appStyles.bottomTabActive]}
        >
          <Text style={appStyles.bottomTabText}>{tab.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
