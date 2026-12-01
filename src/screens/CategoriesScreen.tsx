import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { CategoryTop, CategoryTabs, Nav } from './CategoryParts';

interface Props {
  navigation: Nav;
}

const ITEMS = [
  { name: 'Food', icon: '🍽️', route: 'Food' },
  { name: 'Transport', icon: '🚌', route: 'Transport' },
  { name: 'Medicine', icon: '💊', route: '' },
  { name: 'Groceries', icon: '🛒', route: 'Groceries' },
  { name: 'Rent', icon: '🔑', route: '' },
  { name: 'Gifts', icon: '🎁', route: '' },
  { name: 'Savings', icon: '🏦', route: '' },
  { name: 'Entertainment', icon: '🎟️', route: '' },
  { name: 'More', icon: '➕', route: '' },
];

export default function CategoriesScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <CategoryTop title="Categories" navigation={navigation} />

      <View style={styles.bottom}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.grid}>
          {ITEMS.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={styles.tile}
              activeOpacity={0.8}
              onPress={() => {
                if (item.route) navigation.navigate(item.route);
              }}
            >
              <View style={[styles.box, item.name === 'Food' && styles.boxActive]}>
                <Text style={{ fontSize: 26 }}>{item.icon}</Text>
              </View>
              <Text style={styles.label}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <CategoryTabs navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00D09E' },
  bottom: { flex: 1, backgroundColor: '#F1FFF3', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tile: { width: '30%', alignItems: 'center', marginBottom: 22 },
  box: { width: 66, height: 66, borderRadius: 20, backgroundColor: '#6DB6FF', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  boxActive: { backgroundColor: '#0B5FFF' },
  label: { fontSize: 11, color: '#093030' },
});