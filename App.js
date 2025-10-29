import { useState, useMemo } from "react";
import { SafeAreaView, View, Text, TextInput, StyleSheet } from "react-native";

export default function App() {
  const [age, setAge] = useState("");


  const isNumeric = /^\d+$/.test(age);

  const { lower, upper } = useMemo(() => {
    if (!isNumeric) return { lower: 0, upper: 0 };
    const ageNum = parseInt(age, 10);
    const max = 220 - ageNum;
    return {
      lower: max * 0.65,
      upper: max * 0.85,
    };
  }, [age, isNumeric]);

 
  const fmtBpm = (n) => `${n.toFixed(2)} bpm`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Heart Rate Limits Calculator</Text>

        <Text style={styles.label}>Enter your age</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          placeholder="Enter your age"
          keyboardType="number-pad"
          inputMode="numeric"
          maxLength={3}
        />

        <View style={styles.results}>
          <Text style={styles.resultRow}>
            <Text style={styles.resultLabel}>Lower limit:</Text>{" "}
            <Text style={styles.resultValue}>{fmtBpm(lower)}</Text>
          </Text>
          <Text style={styles.resultRow}>
            <Text style={styles.resultLabel}>Upper limit:</Text>{" "}
            <Text style={styles.resultValue}>{fmtBpm(upper)}</Text>
          </Text>
        </View>

        {!isNumeric && age.length > 0 && (
          <Text style={styles.helper}>
            Syötä vain numeroita (esim. 25). Ei-numeerinen syöte näyttää 0.00 bpm.
          </Text>
        )}
      </View>

      <Text style={styles.footer}>
        Formula: (220 - age) × 0.65 … (220 - age) × 0.85
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16, textAlign: "center" },
  label: { fontSize: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  results: { marginTop: 20, gap: 8 },
  resultRow: { fontSize: 18 },
  resultLabel: { fontWeight: "600" },
  resultValue: { fontVariant: ["tabular-nums"] },
  helper: { marginTop: 12, color: "#666", fontSize: 13 },
  footer: { marginTop: 18, color: "#888", fontSize: 12, textAlign: "center" },
});


