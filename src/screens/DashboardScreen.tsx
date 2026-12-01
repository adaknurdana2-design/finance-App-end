import React, { useState } from 'react';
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

type Period = 'Daily' | 'Weekly' | 'Monthly';

const PERIODS: Period[] = ['Daily', 'Weekly', 'Monthly'];

const TRANSACTIONS = [
  { id: '1', icon: '💰', color: '#7FB3FF', title: 'Salary', time: '18:27 - April 30', tag: 'Monthly', amount: '$4.000,00', income: true },
  { id: '2', icon: '🛒', color: '#3B82F6', title: 'Groceries', time: '17:00 - April 24', tag: 'Pantry', amount: '-$100,00', income: false },
  { id: '3', icon: '🏠', color: '#0B5FFF', title: 'Rent', time: '8:30 - April 15', tag: 'Rent', amount: '-$674,40', income: false },
];

export default function DashboardScreen({ navigation }: Props) {
  const [period, setPeriod] = useState<Period>('Monthly');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Жоғарғы жасыл блок */}
      <View style={styles.topSection}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeTitle}>Hi, Welcome Back</Text>
            <Text style={styles.welcomeSub}>Good Morning</Text>
          </View>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={{ fontSize: 16 }}>🔔</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>↗ Total Balance</Text>
            <Text style={styles.statValuePositive}>$7,783.00</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>↘ Total Expense</Text>
            <Text style={styles.statValueNegative}>-$1.187.40</Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBadge}>
            <Text style={styles.progressBadgeText}>30%</Text>
          </View>
          <View style={styles.progressWhite}>
            <Text style={styles.progressGoal}>$20,000.00</Text>
          </View>
        </View>

        <Text style={styles.noteText}>☑ 30% Of Your Expenses, Looks Good.</Text>
      </View>

      {/* Төменгі ақ бөлім */}
      <View style={styles.bottomSection}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Savings / Revenue / Food */}
          <View style={styles.summaryCard}>
            <View style={styles.savingsBox}>
              <View style={styles.savingsRing}>
                <Text style={{ fontSize: 22 }}>🚗</Text>
              </View>
              <Text style={styles.savingsText}>Savings{'\n'}On Goals</Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRight}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryIcon}>
                  <Text style={{ fontSize: 14 }}>💵</Text>
                </View>
                <View>
                  <Text style={styles.summaryLabel}>Revenue Last Week</Text>
                  <Text style={styles.summaryValue}>$4,000.00</Text>
                </View>
              </View>

              <View style={styles.summaryLine} />

              <View style={styles.summaryRow}>
                <View style={styles.summaryIcon}>
                  <Text style={{ fontSize: 14 }}>🍴</Text>
                </View>
                <View>
                  <Text style={styles.summaryLabel}>Food Last Week</Text>
                  <Text style={[styles.summaryValue, { color: '#0B5FFF' }]}>-$100.00</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Daily / Weekly / Monthly */}
          <View style={styles.periodRow}>
            {PERIODS.map((p) => (
              <TouchableOpacity
                key={p}
                style={[styles.periodBtn, period === p && styles.periodBtnActive]}
                onPress={() => setPeriod(p)}
                activeOpacity={0.8}
              >
                <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Транзакциялар */}
          {TRANSACTIONS.map((t) => (
            <View key={t.id} style={styles.transactionItem}>
              <View style={[styles.iconBox, { backgroundColor: t.color }]}>
                <Text>{t.icon}</Text>
              </View>
              <View style={styles.transMainInfo}>
                <Text style={styles.transTitle}>{t.title}</Text>
                <Text style={styles.transTime}>{t.time}</Text>
              </View>
              <Text style={styles.transTag}>{t.tag}</Text>
              <Text style={[styles.transAmount, { color: t.income ? '#2B2B2B' : '#0B5FFF' }]}>
                {t.amount}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Төменгі навигация */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.centerTabBtn} activeOpacity={0.8}>
          <Text style={{ fontSize: 18, color: '#FFFFFF' }}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>📊</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Transaction')}>
          <Text style={{ fontSize: 18, opacity: 0.5 }}>🔄</Text>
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
  welcomeTitle: { fontSize: 18, fontWeight: 'bold', color: '#093030' },
  welcomeSub: { fontSize: 12, color: '#093030', marginTop: 2 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  statItem: { flex: 1 },
  divider: { width: 1, height: 30, backgroundColor: 'rgba(255, 255, 255, 0.6)', marginHorizontal: 15 },
  statLabel: { fontSize: 12, color: '#093030', marginBottom: 2 },
  statValuePositive: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  statValueNegative: { fontSize: 18, fontWeight: 'bold', color: '#0B5FFF' },

  progressContainer: { flexDirection: 'row', height: 30, borderRadius: 15, overflow: 'hidden', backgroundColor: '#FFFFFF', marginBottom: 10 },
  progressBadge: { width: '30%', backgroundColor: '#093030', justifyContent: 'center', alignItems: 'center' },
  progressBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  progressWhite: { flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingRight: 12 },
  progressGoal: { color: '#093030', fontSize: 12, fontWeight: '600' },
  noteText: { color: '#093030', fontSize: 12, fontWeight: '500' },

  bottomSection: { flex: 1, backgroundColor: '#F1FFF3', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 20, paddingTop: 20 },
  scrollContent: { paddingBottom: 100 },

  summaryCard: { backgroundColor: '#00D09E', borderRadius: 22, flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 18 },
  savingsBox: { alignItems: 'center', width: 90 },
  savingsRing: { width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: '#FFFFFF', borderRightColor: '#0B5FFF', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  savingsText: { fontSize: 11, color: '#093030', textAlign: 'center', fontWeight: '500' },
  summaryDivider: { width: 1, alignSelf: 'stretch', backgroundColor: '#FFFFFF', marginHorizontal: 14 },
  summaryRight: { flex: 1 },
  summaryRow: { flexDirection: 'row', alignItems: 'center' },
  summaryIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  summaryLabel: { fontSize: 10, color: '#093030' },
  summaryValue: { fontSize: 14, fontWeight: 'bold', color: '#093030' },
  summaryLine: { height: 1, backgroundColor: '#FFFFFF', marginVertical: 8 },

  periodRow: { flexDirection: 'row', backgroundColor: '#DFF7E2', borderRadius: 16, padding: 4, marginBottom: 18 },
  periodBtn: { flex: 1, paddingVertical: 8, borderRadius: 14, alignItems: 'center' },
  periodBtnActive: { backgroundColor: '#00D09E' },
  periodText: { fontSize: 12, color: '#093030', fontWeight: '500' },
  periodTextActive: { color: '#FFFFFF', fontWeight: 'bold' },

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