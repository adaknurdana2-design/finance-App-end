import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { CategoryTop, CategoryTabs, Nav } from './CategoryParts';

interface Props {
  category?: string;
  navigation: Nav;
}

export default function AddExpenseScreen({ category, navigation }: Props) {
  const [date, setDate] = useState('April 30, 2024');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <CategoryTop title="Add Expenses" navigation={navigation} showStats={false} />

      <View style={styles.bottom}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 10 }}
        >
          <Text style={styles.label}>Date</Text>
          <View style={styles.fieldRow}>
            <TextInput
              style={styles.fieldInput}
              value={date}
              onChangeText={setDate}
              placeholderTextColor="#7AA89A"
            />
            <Text style={{ fontSize: 14 }}>📅</Text>
          </View>

          <Text style={styles.label}>Category</Text>
          <View style={styles.fieldRow}>
            <Text style={[styles.fieldText, !category && styles.placeholder]}>
              {category ?? 'Select the category'}
            </Text>
            <Text style={styles.arrow}>⌄</Text>
          </View>

          <Text style={styles.label}>Amount</Text>
          <TextInput
            style={styles.field}
            value={amount}
            onChangeText={setAmount}
            placeholder="$0.00"
            placeholderTextColor="#7AA89A"
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Expense Title</Text>
          <TextInput
            style={styles.field}
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            placeholderTextColor="#7AA89A"
          />

          <TextInput
            style={[styles.field, styles.messageField]}
            value={message}
            onChangeText={setMessage}
            placeholder="Enter Message"
            placeholderTextColor="#00D09E"
            multiline
            textAlignVertical="top"
          />
        </ScrollView>

        <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>

        <CategoryTabs navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00D09E' },
  bottom: { flex: 1, backgroundColor: '#F1FFF3', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 12 },
  label: { fontSize: 12, fontWeight: '600', color: '#093030', marginBottom: 6, marginTop: 10 },
  field: { backgroundColor: '#DFF7E2', borderRadius: 14, paddingHorizontal: 14, height: 42, fontSize: 13, color: '#093030' },
  fieldRow: { backgroundColor: '#DFF7E2', borderRadius: 14, paddingHorizontal: 14, height: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  fieldInput: { flex: 1, fontSize: 13, color: '#093030' },
  fieldText: { fontSize: 13, color: '#093030' },
  placeholder: { color: '#7AA89A' },
  arrow: { fontSize: 16, color: '#093030' },
  messageField: { height: 110, paddingTop: 12, marginTop: 14 },
  saveBtn: { alignSelf: 'center', backgroundColor: '#00D09E', borderRadius: 20, paddingHorizontal: 40, paddingVertical: 9, marginTop: 6, marginBottom: 6 },
  saveText: { fontSize: 13, fontWeight: '600', color: '#093030' },
});