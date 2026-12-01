import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';

interface Props {
  navigation: {
    goBack: () => void;
    navigate: (screen: string) => void;
  };
}

const SECTIONS = [
  {
    month: 'April',
    items: [
      { title: 'Salary', time: '18:27 - April 30', tag: 'Monthly', amount: '$4.000,00' },
      { title: 'Others', time: '17:00 - April 24', tag: 'Payments', amount: '$120,00' },
    ],
  },
  {
    month: 'March',
    items: [
      { title: 'Salary', time: '18:39 - March 31', tag: 'Monthly', amount: '$4.000,00' },
      { title: 'Others', time: '9:30 - April 12', tag: 'Upwork', amount: '$340,00' },
    ],
  },
  {
    month: 'February',
    items: [
      { title: 'Others', time: '19:30 - March 31', tag: 'Upwork', amount: '$340,00' },
    ],
  },
];

export default function IncomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.topSection}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transaction</Text>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={{ fontSize: 16 }}>🔔</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceValue}>$7,783.00</Text>
        </View>

        <View style={styles.filterRow}>
          {/* Income: активная (синяя), нажатие возвращает на Transaction */}
          <TouchableOpacity
            style={[styles.filterCard, styles.filterCardActive]}
            onPress={() => navigation.navigate('Transaction')}
            activeOpacity={0.85}
          >
            <Text style={[styles.filterIcon, styles.textWhite]}>↗</Text>
            <Text style={[styles.filterLabel, styles.textWhite]}>Income</Text>
            <Text style={[styles.filterValue, styles.textWhite]}>$4,120.00</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterCard} onPress={() => navigation.navigate('Expense')} activeOpacity={0.85}>
            <Text style={styles.filterIcon}>↘</Text>
            <Text style={styles.filterLabel}>Expense</Text>
            <Text style={[styles.filterValue, { color: '#0B5FFF' }]}>$1.187.40</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {SECTIONS.map((section, index) => (
            <View key={section.month}>
              <View style={styles.monthRow}>
                <Text style={styles.monthTitle}>{section.month}</Text>
                {index === 0 && (
                  <TouchableOpacity style={styles.calendarBtn}>
                    <Text style={{ fontSize: 14 }}>📅</Text>
                  </TouchableOpacity>
                )}
              </View>

              {section.items.map((t, i) => (
                <View key={section.month + i} style={styles.transactionItem}>
                  <View style={[styles.iconBox, { backgroundColor: '#7FB3FF' }]}>
                    <Text>💰</Text>
                  </View>
                  <View style={styles.transMainInfo}>
                    <Text style={styles.transTitle}>{t.title}</Text>
                    <Text style={styles.transTime}>{t.time}</Text>
                  </View>
                  <Text style={styles.transTag}>{t.tag}</Text>
                  <Text style={[styles.transAmount, { color: '#2B2B2B' }]}>{t.amount}</Text>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Dashboard')}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>📊</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.centerTabBtn} activeOpacity={0.8} onPress={() => navigation.navigate('Transaction')}>
          <Text style={{ fontSize: 18, color: '#FFFFFF' }}>🔄</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>📦</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>👤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00D09E' },
  topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 25, backgroundColor: '#00D09E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#093030' },
  balanceCard: { backgroundColor: '#F1FFF3', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginBottom: 12 },
  balanceLabel: { fontSize: 12, color: '#093030', marginBottom: 4 },
  balanceValue: { fontSize: 24, fontWeight: 'bold', color: '#093030' },

  filterRow: { flexDirection: 'row', justifyContent: 'space-between' },
  filterCard: { flex: 1, backgroundColor: '#F1FFF3', borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginHorizontal: 5 },
  filterCardActive: { backgroundColor: '#0B5FFF' },
  filterIcon: { fontSize: 16, color: '#00D09E', marginBottom: 2 },
  filterLabel: { fontSize: 12, color: '#093030', marginBottom: 2 },
  filterValue: { fontSize: 16, fontWeight: 'bold', color: '#093030' },
  textWhite: { color: '#FFFFFF' },

  bottomSection: { flex: 1, backgroundColor: '#F1FFF3', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 20, paddingTop: 20 },
  scrollContent: { paddingBottom: 100 },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, marginBottom: 12 },
  monthTitle: { fontSize: 14, fontWeight: '600', color: '#093030' },
  calendarBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#00D09E', justifyContent: 'center', alignItems: 'center' },

  transactionItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  transMainInfo: { flex: 1 },
  transTitle: { fontSize: 14, fontWeight: '600', color: '#093030' },
  transTime: { fontSize: 11, color: '#0B5FFF', marginTop: 2 },
  transTag: { fontSize: 12, color: '#093030', width: 80, textAlign: 'center', borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#00D09E', marginRight: 8 },
  transAmount: { fontSize: 14, fontWeight: '600', width: 80, textAlign: 'right' },

  tabBar: { position: 'absolute', bottom: 16, left: 16, right: 16, height: 70, backgroundColor: '#DFF7E2', borderRadius: 30, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 10 },
  tabItem: { padding: 10 },
  centerTabBtn: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#00D09E', justifyContent: 'center', alignItems: 'center' },
});