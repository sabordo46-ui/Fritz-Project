# Pour N Mix Mobile Design System

## Table of Contents
1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Component Patterns](#component-patterns)
6. [Loading States](#loading-states)
7. [Accessibility Standards](#accessibility-standards)
8. [Performance Guidelines](#performance-guidelines)
9. [Component Library](#component-library)
10. [Implementation Examples](#implementation-examples)

---

## Design Philosophy

### Core Principles
- **Mobile-First**: Every design decision prioritizes mobile experience
- **Performance-Oriented**: Fast and responsive UI
- **Accessibility-Ready**: WCAG AA compliant with proper touch targets
- **Modular Architecture**: Reusable, composable components
- **Visual Hierarchy**: Clear information prioritization
- **User-Centric**: Intuitive interactions with immediate feedback

### Design Values
- **Clarity over Cleverness**: Clear communication over complex interactions
- **Consistency**: Predictable patterns across the entire app
- **Efficiency**: Minimal cognitive load for users
- **Delight**: Subtle micro-interactions
- **Inclusivity**: Accessible to users of all abilities

---

## Color System

### Primary Brand Colors
```css
/* Pour N Mix Brand Colors (from tailwind.config.js) */
--accent: #F3BB24      /* Brand background */
--primary: #D52A28     /* Primary actions */
--secondary: #F68B46   /* Secondary actions */
--tertiary: #FFD967    /* Accent dark */
--background: #FFFBEB  /* Light background */
--textMain: #343132    /* Primary text */
--textSecondary: #6B7280 /* Secondary text (gray-500) */
```

### Semantic Colors
```css
/* Success */
--green-500: #10B981
--green-600: #059669

/* Warning */
--yellow-500: #F59E0B
--yellow-600: #D97706

/* Error */
--red-500: #EF4444
--red-600: #DC2626

/* Info */
--blue-500: #3B82F6
--blue-600: #2563EB

/* Premium */
--purple-500: #A855F7
--purple-600: #9333EA
```

### Neutral Palette
```css
/* Grays */
--gray-50: #F9FAFB   /* Background */
--gray-100: #F3F4F6  /* Card backgrounds */
--gray-300: #D1D5DB  /* Dividers */
--disabled: #A55251   /* Disabled elements */
--gray-400: #9CA3AF  /* Placeholder text */
--gray-500: #6B7280  /* Secondary text */
--gray-600: #4B5563  /* Primary text light */
--gray-700: #374151  /* Primary text */
--gray-800: #1F2937  /* Headers */
--gray-900: #111827  /* Hero text */
```

### Usage Guidelines
- **Primary Actions**: `bg-primary` (#D52A28) backgrounds with white text
- **Secondary Actions**: `bg-background` (#FFFBEB) with `text-textMain` (#343132)
- **Text Hierarchy**: `text-textMain` for primary, `text-textSecondary` for secondary
- **Brand Background**: `bg-accent` (#F3BB24) for hero/brand elements
- **Success States**: Green-500 for confirmations and completed states
- **Warning States**: Yellow-500 for cautions and pending states
- **Premium Features**: Purple-500 for special/premium indicators

---

## Typography

### Type Scale & Font Families
```css
/* Font Families (from tailwind.config.js) */
/* Primary Font - Nunito */
font-primary           /* Nunito-Regular */
font-primary-light     /* Nunito-Light */
font-primary-medium    /* Nunito-Medium */
font-primary-semibold  /* Nunito-SemiBold */
font-primary-bold      /* Nunito-Bold */
font-primary-extrabold /* Nunito-ExtraBold */
font-primary-black     /* Nunito-Black */

/* Secondary Font - M PLUS Rounded 1c */
font-secondary         /* MPLUSRounded1c-Regular */
font-secondary-light   /* MPLUSRounded1c-Light */
font-secondary-medium  /* MPLUSRounded1c-Medium */
font-secondary-semibold/* MPLUSRounded1c-Bold */
font-secondary-bold    /* MPLUSRounded1c-Bold */

/* Font Sizes */
--text-xs: 12px      /* Badges, labels */
--text-sm: 14px      /* Secondary info */
--text-base: 16px    /* Body text */
--text-lg: 18px      /* Prominent labels */
--text-xl: 20px      /* Component titles */
--text-2xl: 24px     /* Section headers */
--text-3xl: 30px     /* Hero titles */
```

### Typography Hierarchy
1. **Hero Text**: text-3xl, font-bold, leading-tight
2. **Page Headers**: text-2xl, font-bold, leading-snug
3. **Section Headers**: text-xl, font-semibold, leading-normal
4. **Body Text**: text-base, font-normal, leading-relaxed
5. **Secondary Text**: text-sm, font-medium, leading-normal
6. **Captions/Labels**: text-xs, font-semibold, leading-tight

### Typography Usage Examples
- **Hero Titles**: `text-2xl font-primary-bold text-textMain`
- **Section Headers**: `text-lg font-primary-semibold text-textMain`
- **Body Text**: `text-textSecondary font-secondary leading-6`
- **Meta Data**: `text-textSecondary text-sm font-secondary`
- **Tags/Badges**: `text-primary text-xs font-primary-medium`
- **Large Numbers**: `text-2xl font-secondary-bold text-textMain`

---

## Spacing & Layout

### Spacing Scale
```css
--space-1: 4px    /* xs - Tight spacing */
--space-2: 8px    /* sm - Small spacing */
--space-4: 16px   /* md - Standard spacing (PRIMARY) */
--space-8: 32px   /* xl - Extra large spacing */
```

### Border Radius Scale
```css
--radius-xl: 20px   /* Prominent cards */
--radius-2xl: 24px  /* Major containers */
--radius-3xl: 32px  /* Hero elements */
--radius-full: 9999px /* Circular elements */
```

### Layout Patterns
```jsx
// Card container
<View className="bg-white rounded-3xl p-4 mb-4 shadow-lg">

// Section spacing
<View className="px-4 py-8">

// Grid layout
<View className="flex-row flex-wrap justify-between">
  <View className="w-[48%] mb-4">
```

---

## Component Patterns

### Button Patterns
- **Primary Actions**: `bg-primary rounded-full py-4` with white text + icons
  - Full width: `w-full` for main actions
  - Text: `text-white text-base font-primary-bold`
  - Touch target: Minimum 44px height (py-4 achieves this)
  - Example: `<TouchableOpacity className="bg-primary rounded-full py-4 items-center w-full">`
- **Secondary Actions**: `bg-gray-50 rounded-full p-4` with chevron indicators
- **Disabled State**: `bg-disabled rounded-full py-4` with `text-gray-300`
- **Icon Buttons**: `w-10 h-10 rounded-full bg-gray-100` for headers
- **Quantity Controls**: `w-10 h-10 rounded-full` with plus/minus icons, no background
- **Modal Actions**: `bg-primary rounded-full py-4` for modal buttons (same as primary)

### Button Design Notes
- **Border Radius**: Use `rounded-full` for ALL buttons throughout the application
- **Consistency**: All buttons should use `rounded-full` for visual consistency
- **Height**: `py-4` provides minimum 44px touch target for accessibility
- **Universal Rule**: No button should use `rounded-xl` - always use `rounded-full`

### Card Patterns
```jsx
// Standard Card (Details sections)
<View className="bg-white rounded-xl p-4">
  {/* Card content */}
</View>

// Info Card (Nutrition section)
<View className="bg-gray-50 rounded-xl p-4">
  <View className="flex-row justify-between items-center">
    {/* Grid content */}
  </View>
</View>

// Hero Image Card
<View className="relative">
  <Image style={{ width, height: width * 0.75 }} resizeMode="cover" />
  <View className="absolute bottom-4 left-4 bg-black/70 rounded-lg px-3 py-1">
    {/* Overlay content */}
  </View>
</View>

// Selection Card (Interactive)
<TouchableOpacity className="bg-gray-50 rounded-xl p-4 mb-6 active:bg-gray-100">
  <View className="flex-row items-center justify-between">
    {/* Selection content */}
  </View>
</TouchableOpacity>
```

### Tab Bar Patterns
```jsx
// Tab Bar Configuration
const tabBarOptions = {
  tabBarActiveTintColor: '#FE8403', // Primary color from design system
  tabBarInactiveTintColor: '#9CA3AF', // Gray-400 from design system
  tabBarStyle: {
    height: 80 + insets.bottom, // Standard height + safe area
    paddingBottom: Math.max(insets.bottom, 16), // Minimum 16px padding
    paddingTop: 12, // Better visual balance
    paddingHorizontal: 16, // px-4 from design system
    borderTopLeftRadius: 20, // radius-xl from design system
    borderTopRightRadius: 20, // radius-xl from design system
    backgroundColor: '#FFFFFF',
    elevation: 8, // Increased shadow for better depth
    shadowOffset: { width: 0, height: -2 }, // Upward shadow
    shadowOpacity: 0.1, // Subtle shadow
  },
  tabBarLabelStyle: {
    fontSize: 12, // text-xs from design system
    fontFamily: 'Raleway-Medium', // font-primary-medium
    marginTop: 4, // Better spacing from icon
  },
};

// Tab Icon Pattern (24px Lucide icons with consistent stroke width)
tabBarIcon: ({ color }) => (
  <UtensilsCrossed size={24} color={color} strokeWidth={2} />
)

// Tab Icon Mapping
Customer Tabs:
- Meal Kits: UtensilsCrossed (food/cooking theme)
- Orders: ClipboardList (list/tracking theme)  
- Cart: ShoppingCart (shopping theme)
- Subscription: CreditCard (payment/subscription theme)
- Account: User (profile/user theme)

Staff Tabs:
- Orders: ClipboardList (same as customer for consistency)
- Account: User (same as customer for consistency)
```

### Badge Patterns
```jsx
// Status Badge
<View className="bg-green-100 px-3 py-1 rounded-full">
  <Text className="text-green-700 text-xs font-bold">Ready</Text>
</View>

// Count Badge
<View className="bg-red-500 rounded-full w-6 h-6 justify-center items-center">
  <Text className="text-white text-xs font-bold">3</Text>
</View>
```

### Segmented Control

A horizontal control made of multiple segments, used to switch between different views or options.

#### Structure
- A container `View` with a `bg-gray-200` background, `p-1` padding, and `rounded-xl`.
- Each segment is a `TouchableOpacity` button.

#### States
- **Selected Segment**: `bg-primary` background with `text-white` text.
- **Unselected Segment**: `bg-gray-200` background (matching the container) with `text-textSecondary` text.

#### Example Implementation
```jsx
// Container
<View className="flex-row space-x-2 bg-gray-200 p-1 rounded-xl">
  {/* Segments */}
  <TouchableOpacity 
      className={`flex-1 items-center justify-center py-3 rounded-lg ${'isSelected' /* boolean */ ? 'bg-primary' : 'bg-gray-200'}`}
      onPress={'handleSelect'}
  >
      <Text className={`text-sm font-primary-semibold ${'isSelected' ? 'text-white' : 'text-textSecondary'}`}>
        Option 1
      </Text>
  </TouchableOpacity>
</View>
```

---

## Loading States

### Skeleton Loading Patterns

#### Implementation
- Use skeleton placeholders during data fetching to improve perceived performance
- Each skeleton should match the layout of the actual content it will replace

#### Color Scheme
- **Background**: `bg-gray-50` for main skeleton elements
- **Secondary Elements**: `bg-gray-100` for inner elements that need visual distinction

#### Animation
<!-- react-native-reanimated commented out
- Skeletons should use a subtle pulsing animation to indicate that content is loading.
- The animation should be a loop of fading the opacity from 0.5 to 0.8 and back.
- The duration of one cycle of the animation should be 1000ms.
- Use `react-native-reanimated` for performance.

##### Example Animation Implementation
```tsx
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

// ...

const opacity = useSharedValue(0.5);

useEffect(() => {
  opacity.value = withRepeat(
    withTiming(0.8, { duration: 1000 }),
    -1, // Infinite repetition
    true // Reverse the animation
  );
}, []);

const animatedStyle = useAnimatedStyle(() => ({
  opacity: opacity.value,
}));

// ...

<Animated.View style={[animatedStyle]}>
  {/* Skeleton content */}
</Animated.View>
```
-->

#### Example Implementation
```tsx
function ExampleSkeleton() {
  return (
    <View 
      className="bg-white rounded-2xl p-4 mb-4"
      accessibilityLabel="Loading content"
    >
      <View 
        className="h-6 bg-gray-50 rounded-lg mb-2 w-3/4"
        importantForAccessibility="no"
      />
      <View 
        className="h-4 bg-gray-50 rounded-full w-1/2 mb-4"
        importantForAccessibility="no"
      />
      <View 
        className="h-32 bg-gray-100 rounded-lg"
        importantForAccessibility="no"
      />
    </View>
  );
}
```

#### Implementation Guidelines
1. **Component Structure**
   - Create separate skeleton components for each major UI component
   - Place them in the same directory as their corresponding component
   - Naming: `{ComponentName}Skeleton.tsx`
   - Match the exact layout of the actual component being loaded

2. **Accessibility**
   - Add `accessibilityLabel="Loading content"` to the main container
   - Use `importantForAccessibility="no"` for individual skeleton elements
   - Ensure proper contrast for skeleton elements

3. **Performance**
   - Keep skeleton components lightweight
   - Avoid complex layouts
   - Use `useCallback` and `useMemo` for optimized performance

4. **State Management**
   - Control skeleton visibility using loading states from your state management solution
   - Example with Zustand: `const { isLoading } = useMealkitStore();`
   - Consider using React Query's `isLoading` or similar flags from your data fetching library

---

## Accessibility Standards

### Touch Targets
- **Minimum Size**: 44px × 44px for all interactive elements
- **Spacing**: 8px minimum between adjacent touch targets
- **Visual Feedback**: Clear pressed states for all buttons

### Screen Reader Support
```jsx
// Proper accessibility labels
<TouchableOpacity 
  accessibilityLabel="Add to cart"
  accessibilityHint="Adds this meal kit to your shopping cart"
  accessibilityRole="button"
>

// Semantic headings
<Text 
  accessibilityRole="header"
  className="text-xl font-bold"
>
  Section Title
</Text>
```

---

## Performance Guidelines

### Image Optimization
```jsx
// Lazy loading with error handling
<Image 
  source={{ uri: imageUrl }}
  className="w-full h-44"
  resizeMode="cover"
  onLoad={() => setImageLoaded(true)}
  onError={() => setImageLoaded(true)}
/>

// Loading states
{!imageLoaded && (
  <View className="absolute inset-0 bg-gray-200" />
)}
```

### Memory Management
```jsx
// Proper cleanup
useEffect(() => {
  return () => {
    // Clean up timers
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };
}, []);
```

---

## Component Library

### Navigation Components
- **Header**: App navigation with user context
- **SearchBar**: Product search with filters
- **FilterBar**: Advanced filtering interface

### Content Components
- **MealKitCard**: Product display with actions
- **SubcategoryIcons**: Category navigation with images
- **PendingOrders**: Order status with progress
- **FeaturedCarousel**: Featured content showcase
- **ProductSection**: Product grid with sorting

### Form Components
- **CustomInput**: Text input with validation
- **CustomBtn**: Primary, secondary, and icon variants
- **DatePicker**: Date selection interface

### Feedback Components
- **Badge**: Status and count indicators
- **Progress**: Loading and completion states
- **SkeletonLoader**: Loading placeholders

### Skeleton Loaders

### Overview
Skeleton loaders provide a low-power, content-aware placeholder that mimics the layout of the content being loaded. They improve perceived performance and provide visual feedback during data fetching.

### Implementation Guidelines
### Key Design Patterns
- **Detail Screen Layout**: Fixed header + scrollable content + fixed bottom action
- **Modal Selection**: Transparent overlay with centered white card (`bg-black/50`)
- **Quantity Control**: Horizontal layout with minus/plus buttons (`w-10 h-10`)
- **Hero Image**: Full-width image with overlay badges (`bg-black/70`)
- **Tag Pills**: Rounded pills with brand background (`bg-primary/10`)
- **Nutrition Grid**: Equal-width columns with large numbers + small labels
- **List Items**: Dot indicator + content + right-aligned meta info

---

## MealKit Component Specific Patterns

### Proven Design Choices from MealKit Components

#### 1. Auto-scroll with User Control
```jsx
// SubcategoryIcons pattern
const [isAutoScrolling, setIsAutoScrolling] = useState(true);
const [isPaused, setIsPaused] = useState(false);

// 3-second intervals with pause/resume controls
// Smart resume after 8 seconds of inactivity
```

#### 2. Smart Badges and Indicators
```jsx
// Dynamic popularity badges (4.7+ rating)
{item.rating >= 4.7 && (
  <View className="absolute top-2 left-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full px-2 py-1">
    <Text className="text-xs font-bold text-white">POPULAR</Text>
  </View>
)}
```

#### 3. Status Color Communication
```jsx
// PendingOrders pattern
const statusConfig = {
  'Preparing': { color: 'orange-600', progress: 30 },
  'Ready to Pickup': { color: 'green-600', progress: 100 }
};
```

#### 4. Expandable Interfaces
```jsx
// PendingOrders expandable pattern
const [isExpanded, setIsExpanded] = useState(false);

<View style={{
  maxHeight: isExpanded ? 1000 : 0,
  opacity: isExpanded ? 1 : 0,
}}>
```

---

## Implementation Examples

### Screen Layout Pattern
```jsx
export default function ScreenTemplate() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Fixed Header */}
      <View className="bg-white">
        <Header />
        <SearchBar />
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Section title="Section 1">
          <ProductGrid />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}
```

### State Management Pattern
```jsx
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [data, setData] = useState([]);

// Loading state
if (loading) {
  return <SkeletonLoader />;
}

// Error state
if (error) {
  return <ErrorState onRetry={() => fetchData()} />;
}

// Success state
return <ContentView data={data} />;
```

---

## Usage Guidelines

### When Creating New Screens
1. Start with the screen layout pattern
2. Use established color and typography scales
3. Follow spacing and component patterns
4. Implement proper loading and error states
5. Add accessibility labels and hints

### When Adding New Components
1. Follow existing component patterns
2. Use design tokens for consistency
3. Implement proper touch targets
4. Add loading and error states
5. Test across different screen sizes

---
