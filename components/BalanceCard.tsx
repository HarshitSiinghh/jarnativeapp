import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface BalanceCardProps {
  balance: number;
  percentageChange: number;
  onEyePress: () => void;
  isVisible: boolean;
}

export default function BalanceCard({ 
  balance, 
  percentageChange, 
  onEyePress,
  isVisible 
}: BalanceCardProps) {
  return (
    <LinearGradient
      colors={['#4F46E5', '#7C3AED']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.label}>Total Balance</Text>
        <TouchableOpacity onPress={onEyePress}>
          <Ionicons 
            name={isVisible ? "eye-outline" : "eye-off-outline"} 
            size={20} 
            color="#FFFFFF" 
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.amount}>
        {isVisible ? `₹${balance.toLocaleString('en-IN')}` : '₹••••••'}
      </Text>

      <View style={styles.changeContainer}>
        <Ionicons 
          name={percentageChange >= 0 ? "trending-up" : "trending-down"} 
          size={16} 
          color="#10B981" 
        />
        <Text style={styles.changeText}>
          {percentageChange >= 0 ? '+' : ''}{percentageChange}% this month
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 24,
    borderRadius: 20,
    // Shadow for iOS
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    // Shadow for Android
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  amount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  changeText: {
    color: '#10B981',
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
  },
});