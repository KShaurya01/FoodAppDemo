import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductDetailScreenProps {
  navigation: any;
  route: {
    params: {
      product: Product;
    };
  };
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { product } = route.params;
  const { addItem } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('Small');
  const [selectedColor, setSelectedColor] = useState('Blue');
  const [quantity, setQuantity] = useState(1);

  const sizeOptions = ['Small', 'Medium', 'Large', 'Extra Large'];
  const colorOptions = [
    { name: 'Blue', additionalCost: 0 },
    { name: 'Black', additionalCost: 20 },
  ];

  const handleAddToCart = () => {
    const options = {
      size: selectedSize,
      color: selectedColor,
    };

    addItem(product, quantity, options);
    Alert.alert('Success', 'Item added to cart!', [
      {
        text: 'Continue Shopping',
        onPress: () => navigation.goBack(),
      },
      {
        text: 'View Cart',
        onPress: () => navigation.navigate('Cart'),
      },
    ]);
  };

  const handleClose = () => {
    navigation.goBack();
  };

  const updateQuantity = (increment: boolean) => {
    const newQuantity = increment ? quantity + 1 : quantity - 1;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const getTotalPrice = () => {
    const colorCost = colorOptions.find(c => c.name === selectedColor)?.additionalCost || 0;
    return (product.price + colorCost) * quantity;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{product.name}</Text>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} />
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>$ {getTotalPrice().toFixed(2)}</Text>
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Choose any one (0/1)*</Text>
          <View style={styles.optionsGrid}>
            {sizeOptions.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.optionButton,
                  selectedSize === size && styles.optionButtonSelected,
                ]}
                onPress={() => setSelectedSize(size)}
              >
                <View style={styles.optionContent}>
                  <View style={[
                    styles.radioButton,
                    selectedSize === size && styles.radioButtonSelected,
                  ]} />
                  <Text style={[
                    styles.optionText,
                    selectedSize === size && styles.optionTextSelected,
                  ]}>
                    {size}
                  </Text>
                  <Text style={styles.additionalCost}>+ $0</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Choose any one (0/1)*</Text>
          <View style={styles.optionsGrid}>
            {colorOptions.map((color) => (
              <TouchableOpacity
                key={color.name}
                style={[
                  styles.optionButton,
                  selectedColor === color.name && styles.optionButtonSelected,
                ]}
                onPress={() => setSelectedColor(color.name)}
              >
                <View style={styles.optionContent}>
                  <View style={[
                    styles.radioButton,
                    selectedColor === color.name && styles.radioButtonSelected,
                  ]} />
                  <Text style={[
                    styles.optionText,
                    selectedColor === color.name && styles.optionTextSelected,
                  ]}>
                    {color.name}
                  </Text>
                  <Text style={styles.additionalCost}>+ ${color.additionalCost}</Text>
                </View>
              </TouchableOpacity>
            ))}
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
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Add to Cart"
          onPress={handleAddToCart}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    flex: 1,
    textAlign: 'center',
  },
  closeButton: {
    padding: 8,
  },
  closeIcon: {
    fontSize: 24,
    color: '#FF3B30',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF3B30',
  },
  optionsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
  },
  optionsGrid: {
    gap: 12,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 16,
  },
  optionButtonSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  optionText: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  additionalCost: {
    fontSize: 14,
    color: '#8E8E93',
  },
  quantitySection: {
    marginBottom: 24,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    minWidth: 30,
    textAlign: 'center',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
});
