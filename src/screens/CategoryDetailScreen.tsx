import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { CategoryTop, CategoryTabs, Nav } from './CategoryParts';

type Category = 'Food' | 'Transport' | 'Groceries';

interface Props {
  category: Category;
  navigation: Nav;
}

interface Tx {
  title: string;
  time: string;
  amount: string;
}

interface Section {
  month: string;
  items: Tx[];
}

const ICONS: Record<Category, string> = {
  Food: '🍽️',
  Transport: '🚌',
  Groceries: '🛒',
};

const DATA: Record<Category, Section[]> = {
  Food: [
    {
      month: 'April',
      items: [
        { title: 'Dinner', time: '18:27 - April 30', amount: '-$26,00' },
        { title: 'Delivery Pizza', time: '15:00 - April 24', amount: '-$18,35' },
        { title: 'Lunch', time: '12:30 - April 15', amount: '-$15,40' },
        { title: 'Brunch', time: '9:30 - April 08', amount: '-$12,13' },
      ],
    },
    {
      month: 'March',
      items: [{ title: 'Dinner', time: '20:50 - March 31', amount: '-$27,20' }],
    },
  ],
  Transport: [
    {
      month: 'March',
      items: [
        { title: 'Fuel', time: '18:27 - March 30', amount: '-$3,53' },
        { title: 'Car Parts', time: '15:00 - March 30', amount: '-$26,75' },
      ],
    },
    {
      month: 'February',
      items: [
        { title: 'New Tires', time: '12:47 - February 10', amount: '-$373,99' },
        { title: 'Car Wash', time: '9:30 - February 09', amount: '-$9,74' },
        { title: 'Public Transport', time: '7:50 - February 01', amount: '-$1,24' },
      ],
    },
  ],
  Groceries: [
    {
      month: 'March',
      items: [
        { title: 'Pantry', time: '18:27 - March 10', amount: '-$53,59' },
        { title: 'Snacks', time: '15:00 - March 01', amount: '-$35,03' },
      ],
    },
    {
      month: 'February',
      items: [
        { title: 'Canned Food', time: '10:47 - February 20', amount: '-$11,82' },
        { title: 'Veggies', time: '7:30 - February 20', amount: '-$14,79' },
        { title: 'Groceries', time: '18:50 - February 01', amount: '-$175,35' },
      ],
    },
  ],
};

export default function CategoryDetailScreen({ category, navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <CategoryTop title={category} navigation={navigation} />

      <View style={styles.bottom}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 10 }}>
          {DATA[category].map((section, index) => (
            <View key={section.month}>
              <View style={styles.monthRow}>
                <Text style={styles.monthTitle}>{section.month}</Text>
                {index === 0 && (
                  <TouchableOpacity style={styles.calendarBtn} onPress={() => navigation.navigate('Calendar')}>
                    <Text style={{ fontSize: 14 }}>📅</Text>
                  </TouchableOpacity>
                )}
              </View>

              {section.items.map((t, i) => (
                <View key={section.month + i} style={styles.item}>
                  <View style={styles.iconBox}>
                    <Text style={{ fontSize: 18 }}>{ICONS[category]}</Text>
                  </View>
                  <View style={styles.info}>
                    <Text style={styles.itemTitle}>{t.title}</Text>
                    <Text style={styles.itemTime}>{t.time}</Text>
                  </View>
                  <Text style={styles.amount}>{t.amount}</Text>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.addBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AddExpense', { category })}
        >
          <Text style={styles.addText}>Add Expenses</Text>
        </TouchableOpacity>

        <CategoryTabs navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00D09E' },
  bottom: { flex: 1, backgroundColor: '#F1FFF3', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, marginBottom: 12 },
  monthTitle: { fontSize: 14, fontWeight: '600', color: '#093030' },
  calendarBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#00D09E', justifyContent: 'center', alignItems: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconBox: { width: 46, height: 46, borderRadius: 16, backgroundColor: '#6DB6FF', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  info: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '600', color: '#093030' },
  itemTime: { fontSize: 11, color: '#0B5FFF', marginTop: 2 },
  amount: { fontSize: 14, fontWeight: '600', color: '#0B5FFF' },
  addBtn: { alignSelf: 'center', backgroundColor: '#00D09E', borderRadius: 20, paddingHorizontal: 28, paddingVertical: 8, marginTop: 6, marginBottom: 6 },
  addText: { fontSize: 12, fontWeight: '600', color: '#093030' },
});