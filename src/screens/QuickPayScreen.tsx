import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { mockPaymentMethods, PaymentMethod } from '../utils/mockData';
import { Order } from '../types';

interface QuickPayScreenProps {
  navigation: any;
  route: {
    params: {
      order: Order;
    };
  };
}

export const QuickPayScreen: React.FC<QuickPayScreenProps> = ({
  navigation,
  route,
}) => {
  const { order } = route.params;
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethod>(
      mockPaymentMethods.find(pm => pm.isSelected) || mockPaymentMethods[0],
    );

  const handlePaymentMethodSelect = (paymentMethod: PaymentMethod) => {
    setSelectedPaymentMethod(paymentMethod);
  };

  const handlePayment = () => {
    Alert.alert(
      'Payment Processing',
      `Processing payment of $${(order.total + order.taxes).toFixed(2)} via ${
        selectedPaymentMethod.name
      }`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm Payment',
          onPress: () => {
            Alert.alert(
              'Payment Successful!',
              'Your order has been placed successfully.',
              [
                {
                  text: 'Continue',
                  onPress: () => {
                    // Navigate back to home and clear cart
                    navigation.navigate('Home');
                  },
                },
              ],
            );
          },
        },
      ],
    );
  };

  const renderPaymentMethod = (paymentMethod: PaymentMethod) => (
    <TouchableOpacity
      key={paymentMethod.id}
      style={[
        styles.paymentMethodButton,
        selectedPaymentMethod.id === paymentMethod.id &&
          styles.paymentMethodSelected,
      ]}
      onPress={() => handlePaymentMethodSelect(paymentMethod)}
    >
      <View style={styles.paymentMethodContent}>
        <Text style={styles.paymentMethodIcon}>
          {paymentMethod.icon === 'credit-card' && '💳'}
          {paymentMethod.icon === 'wifi' && '📶'}
          {paymentMethod.icon === 'wallet' && '👛'}
          {paymentMethod.icon === 'qr-code' && '📱'}
        </Text>
        <Text
          style={[
            styles.paymentMethodText,
            selectedPaymentMethod.id === paymentMethod.id &&
              styles.paymentMethodTextSelected,
          ]}
        >
          {paymentMethod.name}
        </Text>
      </View>

      {selectedPaymentMethod.id === paymentMethod.id && (
        <View style={styles.selectedIndicator}>
          <Text style={styles.selectedCheckmark}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Quick Pay"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.orderInfo}>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <View style={styles.orderDivider} />
        <Text style={styles.orderDate}>
          Bill created at {new Date(order.createdAt).toLocaleDateString()} |{' '}
          {new Date(order.createdAt).toLocaleTimeString()}
        </Text>
      </View>
      <ScrollView>
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Amount</Text>
          <Text style={styles.amountValue}>
            ${(order.total + order.taxes).toFixed(2)}
          </Text>
        </View>

        <View style={styles.paymentMethodsSection}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>
          <View style={styles.paymentMethodsGrid}>
            {mockPaymentMethods.map(paymentMethod =>
              renderPaymentMethod(paymentMethod),
            )}
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button
          title="Pay Now"
          onPress={handlePayment}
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
    height: 2,
    backgroundColor: '#007AFF',
    marginBottom: 8,
  },
  orderDate: {
    fontSize: 14,
    color: '#8E8E93',
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  amountLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FF3B30',
  },
  paymentMethodsSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 20,
    textAlign: 'center',
  },
  paymentMethodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  paymentMethodButton: {
    aspectRatio: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    padding: 8,
  },
  paymentMethodSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  paymentMethodContent: {
    alignItems: 'center',
  },
  paymentMethodIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  paymentMethodText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
  paymentMethodTextSelected: {
    color: '#FFFFFF',
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCheckmark: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
});
