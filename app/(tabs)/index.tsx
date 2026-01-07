import { useState } from 'react';
import { ScrollView, StyleSheet, View, Text, Alert } from 'react-native';
import Header12 from '@/components/Header12';

import BalanceCard from '@/components/BalanceCard';
import QuickActionCard from '@/components/QuickActionCard';
import TransactionItem from '@/components/TransactionItem';


export default function HomeScreen() {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  return (
    <View style={styles.container}>
      <Header12
        userName="Rajesh Kumar" 
        onNotificationPress={() => Alert.alert('Notifications', 'you get 10000rs bonus free today')}
      />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Card */}
        <BalanceCard 
          balance={124500}
          percentageChange={12.5}
          onEyePress={() => setIsBalanceVisible(!isBalanceVisible)}
          isVisible={isBalanceVisible}
        />

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <QuickActionCard 
              icon="send" 
              title="Send Money" 
              color="#4F46E5"
              onPress={() => Alert.alert('Send Money', 'Feature coming soon')}
            />
            <QuickActionCard 
              icon="download" 
              title="Request" 
              color="#10B981"
              onPress={() => Alert.alert('Request Money', 'Feature coming soon')}
            />
            <QuickActionCard 
              icon="trending-up" 
              title="Invest" 
              color="#F59E0B"
              onPress={() => Alert.alert('Invest', 'Feature coming soon')}
            />
            <QuickActionCard 
              icon="wallet" 
              title="My Wallet" 
              color="#EF4444"
              onPress={() => Alert.alert('Wallet', 'Feature coming soon')}
            />
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          
          <TransactionItem 
           icon="briefcase"
            title="Netflix Subscription"
            date="Today, 2:30 PM"
            amount={649}
            type="expense"
          />
          <TransactionItem 
            icon="briefcase"
            title="Salary Credit"
            date="Jan 1, 2026"
            amount={50000}
            type="income"
          />
          <TransactionItem 
            icon="cart"
            title="Grocery Shopping"
            date="Yesterday, 11:20 AM"
            amount={2350}
            type="expense"
          />
          <TransactionItem 
            icon="gift"
            title="Cashback Received"
            date="Dec 30, 2025"
            amount={150}
            type="income"
          />
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});