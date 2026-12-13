import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Step 7: hardcoded array of five favorite foods
const foods = [
  { id: "1", name: "Pizza", emoji: "🍕" },
  { id: "2", name: "Macaroni Salad", emoji: "🥗" },
  { id: "3", name: "Carbonara", emoji: "🍝" },
  { id: "4", name: "Buko Pie", emoji: "🥥" },
  { id: "5", name: "Ham", emoji: "🍖" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Step 5: colors change depending on the Dark Mode switch
  const theme = darkMode
    ? {
        bg: "#050E1F",
        card: "#0F2547",
        text: "#E8EEF9",
        muted: "#8FA3C7",
        border: "#24406E",
        primary: "#3B82F6",
        pressed: "#1E40AF",
        foodCard: "#14305C",
      }
    : {
        bg: "#E8EEF9",
        card: "#FFFFFF",
        text: "#0A1F44",
        muted: "#5B6B8C",
        border: "#C5D0E6",
        primary: "#0A1F44",
        pressed: "#2F5BB7",
        foodCard: "#FFFFFF",
      };

  const inputStyle = [
    styles.input,
    { borderColor: theme.border, color: theme.text, backgroundColor: theme.bg },
  ];
  const cardStyle = [styles.card, { backgroundColor: theme.card }];

  // Everything above the list goes in the FlatList header,
  // so the whole screen scrolls as one list (no FlatList inside ScrollView)
  const header = (
    <View>
      {/* Navy banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Input Lab</Text>
        <Text style={styles.bannerSubtitle}>Type, tap, toggle and explore</Text>
      </View>

      {/* Card 1: TextInputs (Steps 1 and 2) */}
      <View style={cardStyle}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>
          Your Details
        </Text>

        <Text style={[styles.label, { color: theme.muted }]}>Your name</Text>
        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Maria"
          placeholderTextColor={theme.muted}
        />
        <Text style={[styles.greeting, { color: theme.primary }]}>
          {name ? `Hello, ${name}!` : "Type your name above"}
        </Text>

        <Text style={[styles.label, { color: theme.muted }]}>
          Age (numeric keyboard)
        </Text>
        <TextInput
          style={inputStyle}
          value={age}
          onChangeText={setAge}
          placeholder="e.g. 19"
          placeholderTextColor={theme.muted}
          keyboardType="numeric"
        />

        <Text style={[styles.label, { color: theme.muted }]}>
          Password (secureTextEntry)
        </Text>
        <TextInput
          style={inputStyle}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          placeholderTextColor={theme.muted}
          secureTextEntry
        />

        <Text style={[styles.label, { color: theme.muted }]}>
          Notes (multiline)
        </Text>
        <TextInput
          style={[inputStyle, styles.multiline]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Write something..."
          placeholderTextColor={theme.muted}
          multiline
        />
      </View>

      {/* Card 2: Counter (Step 3) and Pressable (Step 4) */}
      <View style={cardStyle}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Counter</Text>
        <View style={styles.counterRow}>
          <View style={styles.counterButton}>
            <Button
              title="-"
              color={theme.primary}
              onPress={() => setCount(count - 1)}
            />
          </View>
          <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
          <View style={styles.counterButton}>
            <Button
              title="+"
              color={theme.primary}
              onPress={() => setCount(count + 1)}
            />
          </View>
        </View>

        {/* Pressable: style is a function of { pressed } */}
        <Pressable
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.pressable,
            { backgroundColor: pressed ? theme.pressed : theme.primary },
          ]}
        >
          <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
        </Pressable>
      </View>

      {/* Card 3: Switch (Step 5) and Alert (Step 6) */}
      <View style={cardStyle}>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>
            Dark Mode
          </Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#B8C4DC", true: "#3B82F6" }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.alertButton}>
          <Button
            title="SHOW ALERT"
            color={theme.primary}
            onPress={() =>
              Alert.alert("Hello!", "You pressed the alert button.", [
                { text: "OK" },
              ])
            }
          />
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    // SafeAreaView is navy so the area behind the status bar matches the banner
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Step 7: FlatList with data, renderItem, and keyExtractor */}
      <FlatList
        style={{ backgroundColor: theme.bg }}
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.foodItem,
              { backgroundColor: theme.foodCard, borderColor: theme.border },
            ]}
          >
            <Text style={styles.foodEmoji}>{item.emoji}</Text>
            <Text style={[styles.foodText, { color: theme.text }]}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A1F44", // navy
  },
  listContent: {
    paddingBottom: 30,
  },
  banner: {
    backgroundColor: "#0A1F44",
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  bannerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "#9DB8E8",
    marginTop: 4,
  },
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#0A1F44",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  multiline: {
    height: 80,
    textAlignVertical: "top",
  },
  greeting: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  counterButton: {
    width: 60,
  },
  count: {
    fontSize: 32,
    fontWeight: "bold",
  },
  pressable: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  pressableText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: "bold",
  },
  alertButton: {
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 16,
  },
  foodItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  foodEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  foodText: {
    fontSize: 16,
  },
});