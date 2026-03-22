import React, { useMemo, useState } from "react";
import { SafeAreaView, StatusBar, View } from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import {
  SourceCodePro_400Regular,
  SourceCodePro_600SemiBold,
  SourceCodePro_700Bold,
} from "@expo-google-fonts/source-code-pro";
import { AppHeader } from "./src/components/AppHeader";
import { BottomTabs } from "./src/components/BottomTabs";
import { HomeScreen } from "./src/screens/HomeScreen";
import { LogScreen } from "./src/screens/LogScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { SummaryScreen } from "./src/screens/SummaryScreen";
import { appStyles } from "./src/theme/styles";
import type { LogType, SummaryRange, TabKey } from "./src/types";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [selectedType, setSelectedType] = useState<LogType>("Food");
  const [selectedRange, setSelectedRange] = useState<SummaryRange>("Last week");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(["migraine", "tummy-ache"]);

  const [fontsLoaded] = useFonts({
    SourceCodePro_400Regular,
    SourceCodePro_600SemiBold,
    SourceCodePro_700Bold,
  });

  const screenTitle = useMemo(() => {
    switch (activeTab) {
      case "home":
        return "today.log";
      case "log":
        return "add_entry.exe";
      case "summary":
        return "summary.ai";
      case "profile":
        return "profile.cfg";
    }
  }, [activeTab]);

  if (!fontsLoaded) {
    return <View style={appStyles.loadingScreen} />;
  }

  return (
    <SafeAreaView style={appStyles.safeArea}>
      <ExpoStatusBar style="dark" />
      <StatusBar barStyle="dark-content" />
      <View style={appStyles.appShell}>
        <AppHeader />

        <View style={appStyles.phoneShell}>
          {activeTab === "home" ? <HomeScreen screenTitle={screenTitle} /> : null}
          {activeTab === "log" ? (
            <LogScreen
              screenTitle={screenTitle}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              selectedSymptoms={selectedSymptoms}
              onToggleSymptom={(value) => {
                setSelectedSymptoms((current) =>
                  current.includes(value)
                    ? current.filter((item) => item !== value)
                    : [...current, value],
                );
              }}
            />
          ) : null}
          {activeTab === "summary" ? (
            <SummaryScreen
              screenTitle={screenTitle}
              selectedRange={selectedRange}
              onRangeChange={setSelectedRange}
            />
          ) : null}
          {activeTab === "profile" ? <ProfileScreen screenTitle={screenTitle} /> : null}

          <BottomTabs activeTab={activeTab} onChange={setActiveTab} />
        </View>
      </View>
    </SafeAreaView>
  );
}
