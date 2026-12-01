import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export interface Nav {
  goBack: () => void;
  navigate: (screen: string, params?: { category?: string }) => void;
}

interface TopProps {
  title: string;
  navigation: Nav;
  showStats?: boolean;
}

export function CategoryTop({ title, navigation, showStats = true }: TopProps) {
  return (
    <View style={s.top}>
      <View style={s.header}>
        <TouchableOpacity style={s.iconBtn} onPress={() => navigation.goBack()}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>{title}</Text>
        <TouchableOpacity style={s.iconBtn} onPress={() => navigation.navigate('Notification')}>
          <Text style={{ fontSize: 16 }}>🔔</Text>
        </TouchableOpacity>
      </View>

      {showStats && (
        <View>
          <View style={s.statsRow}>
            <View style={s.statItem}>
              <Text style={s.statLabel}>↗ Total Balance</Text>
              <Text style={s.statPositive}>$7,783.00</Text>
            </View>
            <View style={s.divider} />
            <View style={s.statItem}>
              <Text style={s.statLabel}>↘ Total Expense</Text>
              <Text style={s.statNegative}>-$1.187.40</Text>
            </View>
          </View>

          <View style={s.progress}>
            <View style={s.progressBadge}>
              <Text style={s.progressBadgeText}>30%</Text>
            </View>
            <View style={s.progressWhite}>
              <Text style={s.progressGoal}>$20,000.00</Text>
            </View>
          </View>

          <Text style={s.note}>☑ 30% Of Your Expenses, Looks Good.</Text>
        </View>
      )}
    </View>
  );
}

export function CategoryTabs({ navigation }: { navigation: Nav }) {
  return (
    <View style={s.tabBar}>
      <TouchableOpacity style={s.tabItem} onPress={() => navigation.navigate('Home')}>
        <Text style={s.tabIcon}>🏠</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.tabItem} onPress={() => navigation.navigate('Analysis')}>
        <Text style={s.tabIcon}>📊</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.tabItem} onPress={() => navigation.navigate('Transactions')}>
        <Text style={s.tabIcon}>🔄</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.activeTab} onPress={() => navigation.navigate('Categories')}>
        <Text style={{ fontSize: 18 }}>📦</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.tabItem} onPress={() => navigation.navigate('AccountBalance')}>
        <Text style={s.tabIcon}>👤</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  top: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 22, backgroundColor: '#00D09E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  back: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#093030' },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  statItem: { flex: 1 },
  divider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.6)', marginHorizontal: 15 },
  statLabel: { fontSize: 12, color: '#093030', marginBottom: 2 },
  statPositive: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  statNegative: { fontSize: 18, fontWeight: 'bold', color: '#0B5FFF' },
  progress: { flexDirection: 'row', height: 28, borderRadius: 14, overflow: 'hidden', backgroundColor: '#FFFFFF', marginBottom: 10 },
  progressBadge: { width: '30%', backgroundColor: '#093030', justifyContent: 'center', alignItems: 'center' },
  progressBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  progressWhite: { flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingRight: 12 },
  progressGoal: { color: '#093030', fontSize: 12, fontWeight: '600' },
  note: { color: '#093030', fontSize: 12, fontWeight: '500' },
  tabBar: { height: 66, backgroundColor: '#DFF7E2', borderRadius: 28, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 10, marginTop: 8 },
  tabItem: { padding: 10 },
  tabIcon: { fontSize: 18, opacity: 0.6 },
  activeTab: { width: 46, height: 46, borderRadius: 16, backgroundColor: '#00D09E', justifyContent: 'center', alignItems: 'center' },
});