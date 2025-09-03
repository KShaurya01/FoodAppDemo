import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface AddToCartScreenProps {
  navigation: any;
  route: {
    params: {
      scannedProduct: Product;
    };
  };
}

export const AddToCartScreen: React.FC<AddToCartScreenProps> = ({
  navigation,
  route,
}) => {
  const { scannedProduct } = route.params;
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addItem(scannedProduct, quantity);
    Alert.alert('Success', 'Scanned item added to cart!', [
      {
        text: 'Continue Shopping',
        onPress: () => navigation.navigate('Home'),
      },
      {
        text: 'View Cart',
        onPress: () => navigation.navigate('Cart'),
      },
    ]);
  };

  const updateQuantity = (increment: boolean) => {
    const newQuantity = increment ? quantity + 1 : quantity - 1;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleScanAnother = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header
        title="Add to Cart"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.scanSuccess}>
          <Text style={styles.scanIcon}>✅</Text>
          <Text style={styles.scanTitle}>Product Scanned Successfully!</Text>
          <Text style={styles.scanSubtitle}>
            We found the following product in our database
          </Text>
        </View>

        <View style={styles.productCard}>
          <Image
            source={{ uri: scannedProduct.image }}
            style={styles.productImage}
          />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{scannedProduct.name}</Text>
            <Text style={styles.productId}>#{scannedProduct.id}</Text>
            <Text style={styles.productDescription}>
              {scannedProduct.description}
            </Text>
            <Text style={styles.productPrice}>
              ${scannedProduct.price.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => updateQuantity(false)}
            >
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.quantityText}>{quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => updateQuantity(true)}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalAmount}>
            ${(scannedProduct.price * quantity).toFixed(2)}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.actionButtons}>
          <Button
            title="Scan Another"
            onPress={handleScanAnother}
            variant="outline"
            size="large"
            style={styles.scanAnotherButton}
          />
          <Button
            title="Add to Cart"
            onPress={handleAddToCart}
            variant="primary"
            size="large"
            style={styles.addToCartButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  scanSuccess: {
    alignItems: 'center',
    marginBottom: 32,
  },
  scanIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  scanTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  scanSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
  productCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 16,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  productId: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  productDescription: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 12,
    lineHeight: 20,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF3B30',
  },
  quantitySection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000000',
  },
  quantityText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    minWidth: 40,
    textAlign: 'center',
  },
  totalSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  totalLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FF3B30',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  scanAnotherButton: {
    flex: 1,
  },
  addToCartButton: {
    flex: 2,
  },
});
