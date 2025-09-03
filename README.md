# Food Ordering App

A complete React Native food ordering application built with TypeScript, featuring modern UI/UX design and comprehensive functionality.

## Features

### 🍽️ Core Functionality

- **User Authentication**: Login screen with mock validation
- **Product Catalog**: Browse products by category with search functionality
- **Shopping Cart**: Add/remove items, manage quantities
- **Order Management**: Complete order flow from cart to payment
- **Barcode Scanner**: Simulated scanner functionality for quick product addition
- **Coupon System**: Apply discounts and promotional codes
- **Payment Processing**: Multiple payment method selection

### 📱 Screens

1. **Login Screen** - User authentication
2. **Home Screen** - Product catalog with categories and search
3. **Product Detail** - Product information with options (size, color)
4. **Cart Screen** - Shopping cart management
5. **Order Summary** - Order review and coupon application
6. **Apply Coupon** - Browse and apply discount codes
7. **Quick Pay** - Payment method selection and processing
8. **Add to Cart** - Scanned product confirmation

### 🏗️ Architecture

- **TypeScript**: Full type safety throughout the application
- **React Context**: Global state management for cart and user data
- **Component-Based**: Reusable, modular components
- **Navigation**: Stack-based navigation with smooth transitions
- **Responsive Design**: Optimized for both iOS and Android

## Technical Requirements Met

✅ **Language**: TypeScript used for all code  
✅ **State Management**: Context API for global cart state management  
✅ **Styling**: Reusable, styled components  
✅ **Architecture**: Component-based architecture with proper separation  
✅ **Platform**: Runs on both iOS and Android  
✅ **Code Quality**: Clean, organized, and maintainable code  
✅ **Modularity**: Small, single-purpose, reusable components  
✅ **File Structure**: Logical and intuitive project organization  
✅ **Separation of Concerns**: Business logic separated from UI

## Installation

### Prerequisites

- Node.js (>= 20)
- Yarn package manager
- React Native development environment setup
- iOS Simulator (for iOS development)
- Android Emulator (for Android development)

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd foodApp
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **iOS Setup** (macOS only)

   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Start Metro bundler**

   ```bash
   yarn start
   ```

5. **Run on iOS**

   ```bash
   yarn ios
   ```

6. **Run on Android**
   ```bash
   yarn android
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Custom button component
│   ├── Header.tsx      # Navigation header
│   ├── ProductCard.tsx # Product display card
│   └── index.ts        # Component exports
├── context/            # Global state management
│   └── CartContext.tsx # Shopping cart context
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.ts # Local storage management
│   ├── useDebounce.ts     # Debounce values
│   ├── usePrevious.ts     # Track previous values
│   ├── useAppState.ts     # App state monitoring
│   ├── useNetworkStatus.ts # Network connectivity
│   └── index.ts           # Hook exports
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx # Main navigation stack
├── screens/            # Application screens
│   ├── LoginScreen.tsx
│   ├── HomeScreen.tsx
│   ├── ProductDetailScreen.tsx
│   ├── CartScreen.tsx
│   ├── OrderSummaryScreen.tsx
│   ├── ApplyCouponScreen.tsx
│   ├── QuickPayScreen.tsx
│   └── AddToCartScreen.tsx
├── types/              # TypeScript type definitions
│   └── index.ts        # App-wide types and interfaces
└── utils/              # Utility functions and data
    └── mockData.ts     # Mock data for development
```

## Usage

### Login

- **Username**: `Samuel10`
- **Password**: `password`

### Scanner Functionality

The scanner icon on the home screen simulates barcode scanning. Click it to simulate scanning a product and navigate to the "Add to Cart" screen.

### Logout Functionality

The logout button (🚪) is available only on the Home screen after login. It:

- **Clears the shopping cart** to ensure data privacy
- **Shows confirmation dialog** to prevent accidental logout
- **Resets navigation** back to the login screen

### Navigation Flow

1. Login → Home
2. Browse products and add to cart
3. View cart and proceed to checkout
4. Review order summary and apply coupons
5. Select payment method and complete purchase

## Key Components

### Custom Hooks

The app includes several custom React hooks for enhanced functionality:

- **useLocalStorage**: Persistent local storage with AsyncStorage
- **useDebounce**: Debounce values (used in search functionality)
- **usePrevious**: Track previous values for comparison
- **useAppState**: Monitor app state changes (foreground/background)
- **useNetworkStatus**: Track network connectivity and type

### Button Component

Highly customizable button with multiple variants:

- **Variants**: primary, secondary, outline, danger
- **Sizes**: small, medium, large
- **States**: loading, disabled
- **Customization**: full width, custom styles

### Header Component

Flexible navigation header with:

- Back button support
- User information display
- Cart icon with item count
- Logout button (when enabled)
- Custom title support

### ProductCard Component

Responsive product display with:

- Product image
- Name and ID
- Price display
- Touch interaction

## State Management

The app uses React Context API for global state management:

- **Cart State**: Items, quantities, totals, taxes
- **Actions**: Add, remove, update quantities, apply coupons
- **Persistence**: State maintained across navigation

## Custom Hooks Usage

### useDebounce in Search

The HomeScreen uses `useDebounce` to optimize search performance:

```typescript
const debouncedSearchQuery = useDebounce(searchQuery, 300);
```

This prevents excessive filtering while the user is typing.

### useLocalStorage for Persistence

Available for storing user preferences, cart data, or app settings:

```typescript
const { storedValue, setValue, removeValue } = useLocalStorage('cart', []);
```

### useNetworkStatus for Connectivity

Monitor network status for offline/online functionality:

```typescript
const { isConnected, connectionType } = useNetworkStatus();
```

## Mock Data

The app includes comprehensive mock data:

- **Products**: 6 sample products with images and descriptions
- **Categories**: 8 product categories
- **Coupons**: 3 discount codes with different conditions
- **Payment Methods**: 4 payment options

## Styling

- **Design System**: Consistent color palette and typography
- **Responsive**: Adapts to different screen sizes
- **Platform Specific**: iOS and Android specific styling
- **Accessibility**: Proper contrast and touch targets

## Testing

Run the test suite:

```bash
yarn test
```

## Building for Production

### Android

```bash
cd android
./gradlew assembleRelease
```

### iOS

```bash
cd ios
xcodebuild -workspace foodApp.xcworkspace -scheme foodApp -configuration Release
```
