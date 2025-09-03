import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { CartItem } from '../types';

interface OrderSummaryScreenProps {
  navigation: any;
}

export const OrderSummaryScreen: React.FC<OrderSummaryScreenProps> = ({
  navigation,
}) => {
  const { state, removeItem, updateQuantity } = useCart();

  const handleRemoveItem = (productId: string) => {
    Alert.alert('Remove Item', 'Are you sure you want to remove this item?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => removeItem(productId),
      },
    ]);
  };

  const handleApplyCoupon = () => {
    navigation.navigate('ApplyCoupon');
  };

  const handleProceedToPayment = () => {
    if (state.items.length === 0) {
      Alert.alert(
        'Empty Order',
        'Please add items to your order before proceeding',
      );
      return;
    }

    // Create order object
    const order = {
      id: `#${Math.floor(Math.random() * 1000)}`,
      items: state.items,
      total: state.total,
      taxes: state.taxes,
      createdAt: new Date().toISOString(),
      status: 'pending' as const,
    };

    navigation.navigate('QuickPay', { order });
  };

  const renderOrderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.orderItem}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemNumber}>1. {item.product.name}</Text>
        <View style={styles.quantityControls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {item.selectedOptions && (
        <Text style={styles.itemOptions}>
          {item.selectedOptions.size && `${item.selectedOptions.size}`}
          {item.selectedOptions.size && item.selectedOptions.color && ' • '}
          {item.selectedOptions.color && `${item.selectedOptions.color}`}
        </Text>
      )}

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveItem(item.product.id)}
        >
          <Text style={styles.removeButtonText}>🗑️ Remove Item</Text>
        </TouchableOpacity>
        <Text style={styles.itemPrice}>
          ${(item.product.price * item.quantity).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  if (state.items.length === 0) {
    return (
      <View style={styles.container}>
        <Header
          title="Order Summary"
          showBack={true}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>No items in order</Text>
          <Text style={styles.emptySubtitle}>
            Add items to your cart to see order summary
          </Text>
          <Button
            title="Start Shopping"
            onPress={() => navigation.navigate('Home')}
            variant="primary"
            size="large"
            style={styles.startShoppingButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Order Summary"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.orderInfo}>
        <Text style={styles.orderId}>
          Order #{Math.floor(Math.random() * 1000)}
        </Text>
        <View style={styles.orderDivider} />
        <Text style={styles.orderDate}>
          Bill created at {new Date().toLocaleDateString()} |{' '}
          {new Date().toLocaleTimeString()}
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Order Info</Text>

        <FlatList
          data={state.items}
          renderItem={renderOrderItem}
          keyExtractor={item =>
            `${item.product.id}-${JSON.stringify(item.selectedOptions)}`
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.orderList}
        />

        <View style={styles.savingsSection}>
          <Text style={styles.sectionTitle}>Savings Corner</Text>
          <TouchableOpacity
            style={styles.couponButton}
            onPress={handleApplyCoupon}
          >
            <View style={styles.couponContent}>
              <Text style={styles.couponIcon}>🏷️</Text>
              <Text style={styles.couponText}>Apply Coupon</Text>
              <Text style={styles.couponArrow}>›</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.totalSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>${state.total.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Taxes</Text>
            <Text style={styles.totalAmount}>${state.taxes.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.actionButtons}>
          <Button
            title="Back to Cart"
            onPress={() => navigation.goBack()}
            variant="outline"
            size="large"
            style={styles.backButton}
          />
          <Button
            title="Proceed to Payment"
            onPress={handleProceedToPayment}
            variant="primary"
            size="large"
            style={styles.proceedButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 32,
    textAlign: 'center',
  },
  startShoppingButton: {
    width: 200,
  },
  orderInfo: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  orderId: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  orderDivider: {
    height: 2,
    backgroundColor: '#007AFF',
    marginBottom: 8,
  },
  orderDate: {
    fontSize: 14,
    color: '#8E8E93',
  },
  content: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  orderList: {
    marginBottom: 24,
  },
  orderItem: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginHorizontal: 8,
    minWidth: 20,
    textAlign: 'center',
  },
  itemOptions: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 12,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  removeButton: {
    alignSelf: 'flex-start',
  },
  removeButtonText: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  savingsSection: {
    marginBottom: 24,
  },
  couponButton: {
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
    padding: 16,
  },
  couponContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  couponIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  couponText: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
  },
  couponArrow: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  totalSection: {
    marginBottom: 24,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF3B30',
  },
  footer: {
    padding: 20,
    backgroundColor: '#000000',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    flex: 1,
  },
  proceedButton: {
    flex: 2,
  },
});
