import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { mockCoupons } from '../utils/mockData';
import { Coupon } from '../types';

interface ApplyCouponScreenProps {
  navigation: any;
}

export const ApplyCouponScreen: React.FC<ApplyCouponScreenProps> = ({
  navigation,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const { applyCoupon } = useCart();

  const handleApplyCoupon = (coupon: Coupon) => {
    if (coupon.minOrderAmount && coupon.minOrderAmount > 0) {
      Alert.alert(
        'Minimum Order Required',
        `This coupon requires a minimum order of $${coupon.minOrderAmount}`,
        [{ text: 'OK' }],
      );
      return;
    }

    applyCoupon(coupon.discount);
    Alert.alert('Coupon Applied!', `You saved $${coupon.discount}!`, [
      {
        text: 'Continue',
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  const handleManualApply = () => {
    if (!couponCode.trim()) {
      Alert.alert('Error', 'Please enter a coupon code');
      return;
    }

    const coupon = mockCoupons.find(c => c.code === couponCode.toUpperCase());
    if (coupon) {
      handleApplyCoupon(coupon);
    } else {
      Alert.alert('Invalid Coupon', 'The coupon code you entered is not valid');
    }
  };

  const renderCouponItem = ({ item }: { item: Coupon }) => (
    <View style={styles.couponCard}>
      <View style={styles.couponLeft}>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}% OFF</Text>
        </View>
      </View>

      <View style={styles.couponContent}>
        <Text style={styles.couponCode}>{item.code}</Text>
        <Text style={styles.couponDescription}>{item.description}</Text>
        <Text style={styles.couponDetails}>{item.detailedDescription}</Text>
        <TouchableOpacity style={styles.moreInfoButton}>
          <Text style={styles.moreInfoText}>+ MORE</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => handleApplyCoupon(item)}
      >
        <Text style={styles.applyButtonText}>APPLY</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Apply Coupon"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.orderInfo}>
        <Text style={styles.orderId}>
          Order #{Math.floor(Math.random() * 1000)}
        </Text>
        <View style={styles.orderDivider} />
      </View>

      <View style={styles.manualEntry}>
        <TextInput
          style={styles.couponInput}
          placeholder="Enter Coupon Code"
          value={couponCode}
          onChangeText={setCouponCode}
          placeholderTextColor="#8E8E93"
          autoCapitalize="characters"
        />
        <TouchableOpacity
          style={styles.manualApplyButton}
          onPress={handleManualApply}
        >
          <Text style={styles.manualApplyText}>APPLY</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.orderDivider} />

      <View style={styles.couponsList}>
        <FlatList
          data={mockCoupons}
          renderItem={renderCouponItem}
          keyExtractor={item => item.code}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.couponsContainer}
        />
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={() => navigation.goBack()}
          variant="primary"
          size="large"
          fullWidth
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  orderInfo: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  orderId: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  orderDivider: {
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  manualEntry: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
  },
  couponInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000000',
    marginRight: 12,
  },
  manualApplyButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  manualApplyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  couponsList: {
    flex: 1,
  },
  couponsContainer: {
    padding: 20,
  },
  couponCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    overflow: 'hidden',
  },
  couponLeft: {
    width: 80,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountBadge: {
    transform: [{ rotate: '-90deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  couponContent: {
    flex: 1,
    padding: 16,
  },
  couponCode: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  couponDescription: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 8,
  },
  couponDetails: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 20,
  },
  moreInfoButton: {
    alignSelf: 'flex-start',
  },
  moreInfoText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  applyButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
});
