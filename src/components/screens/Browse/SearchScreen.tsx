import React, { useMemo, useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  View,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Image,
  Divider,
  Grid,
  Breadcrumb,
  Badge,
} from "@groooh/react-native-webify";

import { Footer } from "./HomeScreen";
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";

// Keep your existing Header and Footer components in scope.

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";

type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type SortOrder = "default" | "low" | "high";

type AllProductsPageProps = {
  nav: BottomTabNavHelper;
  showToast: (message: string) => void;
};

const products: Product[] = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    category: "Vitamins",
    description: "Daily immune support",
    price: 850,
    oldPrice: 1050,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Omega 3 Fish Oil",
    category: "Vitamins",
    description: "Heart and brain support",
    price: 1450,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
  },
  {
    id: 3,
    name: "Blood Glucose Monitor",
    category: "Diabetes Care",
    description: "Easy home monitoring",
    price: 3200,
    oldPrice: 3600,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=600",
    badge: "Sale",
  },
  {
    id: 4,
    name: "Digital Thermometer",
    category: "Medical Devices",
    description: "Fast temperature reading",
    price: 650,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
  },
  {
    id: 5,
    name: "Pain Relief Cream",
    category: "Pain Relief",
    description: "Targeted muscle relief",
    price: 520,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
  },
  {
    id: 6,
    name: "Multivitamin Complex",
    category: "Vitamins",
    description: "Complete daily nutrition",
    price: 1250,
    oldPrice: 1500,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
  },
  {
    id: 7,
    name: "Respiratory Support",
    category: "Respiratory",
    description: "Everyday respiratory care",
    price: 980,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600",
  },
  {
    id: 8,
    name: "First Aid Kit",
    category: "Medical Devices",
    description: "Essential home first aid",
    price: 1850,
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600",
    badge: "Popular",
  },
];

const categories = [
  "All Products",
  "Vitamins",
  "Pain Relief",
  "Diabetes Care",
  "Respiratory",
  "Medical Devices",
];

const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under Rs. 1,000", value: "under1000" },
  { label: "Rs. 1,000 - 2,000", value: "1000to2000" },
  { label: "Rs. 2,000 - 5,000", value: "2000to5000" },
  { label: "Above Rs. 5,000", value: "above5000" },
];

// ------------------------------------------------------
// SVG ICONS
// ------------------------------------------------------

type IconProps = {
  size?: number;
  color?: string;
  filled?: boolean;
};

function HeartIcon({ size = 18, color = MUTED, filled = false }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? color : "none"}
      />
    </Svg>
  );
}

function CheckIcon({ size = 15, color = GREEN }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="m5 12 4 4L19 6"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronDownIcon({ size = 16, color = GREEN }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="m6 9 6 6 6-6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function FilterIcon({ size = 18, color = GREEN }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 7h16M7 12h10m-7 5h4"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Circle
        cx="8"
        cy="7"
        r="2"
        fill={WHITE}
        stroke={color}
        strokeWidth={1.5}
      />
      <Circle
        cx="15"
        cy="12"
        r="2"
        fill={WHITE}
        stroke={color}
        strokeWidth={1.5}
      />
    </Svg>
  );
}

// ------------------------------------------------------
// PRODUCT CARD
// ------------------------------------------------------

function ProductCard({
  product,
  isDesktop,
  onAddToCart,
  nav
}: {
  product: Product;
  isDesktop: boolean;
  onAddToCart: (product: Product) => void;
  nav: BottomTabNavHelper;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Box
      width="100%"
      backgroundColor={WHITE}
      borderWidth={1}
      borderColor={BORDER}
      radius="lg"
      padding="sm"
      gap="sm"
    >
      <Box
        width="100%"
        height={isDesktop ? 190 : 150}
        backgroundColor="#F5F8F5"
        radius="md"
        position="relative"
        align="center"
        justify="center"
      >
        <Pressable onPress={() => nav.push("productDetail")} width="100%" height="100%">
          <Image
            source={{ uri: product.image }}
            width="100%"
            height="100%"
            resizeMode="cover"
            position="relative"
          />

          <Box position="absolute" top={8} left={8}>
            {product.badge && (
              <Badge label={product.badge} backgroundColor={LIGHT_GREEN} />
            )}
          </Box>
        </Pressable>
        <Pressable
          position="absolute"
          top={8}
          right={8}
          width={34}
          height={34}
          radius="full"
          backgroundColor={WHITE}
          align="center"
          justify="center"
          onPress={() => setIsFavorite((value) => !value)}
        >
          <HeartIcon
            size={19}
            color={isFavorite ? "#D94B64" : MUTED}
            filled={isFavorite}
          />
        </Pressable>
      </Box>

      <Stack gap="xs">
        <Caption color={MUTED}>{product.category}</Caption>

        <Heading variant="h5" color={DARK}>
          {product.name}
        </Heading>

        <Caption color={MUTED}>{product.description}</Caption>

        <Row align="center" gap="xs" wrap>
          <Heading variant="h4" color={GREEN}>
            Rs. {product.price.toLocaleString()}
          </Heading>

          {product.oldPrice && (
            <Caption color={MUTED}>
              Rs. {product.oldPrice.toLocaleString()}
            </Caption>
          )}
        </Row>

        <Pressable
          width="100%"
          backgroundColor={GREEN}
          radius="md"
          padding="sm"
          align="center"
          justify="center"
          onPress={() => onAddToCart(product)}
        >
          <Body color={WHITE}>Add to Cart</Body>
        </Pressable>
      </Stack>
    </Box>
  );
}

// ------------------------------------------------------
// CATEGORY FILTER
// ------------------------------------------------------

function CategoryFilter({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (category: string) => void;
}) {
  return (
    <Stack gap="sm">
      <Heading variant="h4" color={DARK}>
        Categories
      </Heading>

      {categories.map((category) => {
        const active = selected === category;

        return (
          <Pressable
            key={category}
            backgroundColor={active ? LIGHT_GREEN : WHITE}
            radius="md"
            padding="sm"
            onPress={() => onSelect(category)}
          >
            <Row align="center" justify="between">
              <Body color={active ? GREEN : DARK}>{category}</Body>

              {active && <CheckIcon size={17} />}
            </Row>
          </Pressable>
        );
      })}
    </Stack>
  );
}

// ------------------------------------------------------
// PRODUCTS SIDEBAR
// ------------------------------------------------------

function ProductsSidebar({
  selected,
  onSelect,
  priceRange,
  onPriceRangeChange,
  saleOnly,
  onSaleOnlyChange,
  onClear,
}: {
  selected: string;
  onSelect: (category: string) => void;
  priceRange: string;
  onPriceRangeChange: (range: string) => void;
  saleOnly: boolean;
  onSaleOnlyChange: (value: boolean) => void;
  onClear: () => void;
}) {
  return (
    <Box
      width="100%"
      backgroundColor={WHITE}
      borderWidth={1}
      borderColor={BORDER}
      radius="lg"
      padding="lg"
      gap="lg"
    >
      <Row align="center" justify="between">
        <Row align="center" gap="sm">
          <FilterIcon size={20} />

          <Heading variant="h3" color={DARK}>
            Filters
          </Heading>
        </Row>

        <Pressable onPress={onClear}>
          <Caption color={GREEN}>Clear all</Caption>
        </Pressable>
      </Row>

      <Divider color={BORDER} />

      <CategoryFilter selected={selected} onSelect={onSelect} />

      <Divider color={BORDER} />

      <Stack gap="sm">
        <Heading variant="h4" color={DARK}>
          Price Range
        </Heading>

        {priceRanges.map((range) => {
          const active = priceRange === range.value;

          return (
            <Pressable
              key={range.value}
              padding="sm"
              radius="md"
              backgroundColor={active ? LIGHT_GREEN : WHITE}
              onPress={() => onPriceRangeChange(range.value)}
            >
              <Row align="center" justify="between">
                <Body color={active ? GREEN : DARK}>{range.label}</Body>

                {active && <CheckIcon size={17} />}
              </Row>
            </Pressable>
          );
        })}
      </Stack>

      <Divider color={BORDER} />

      <Stack gap="sm">
        <Heading variant="h4" color={DARK}>
          Special Offers
        </Heading>

        <Pressable
          padding="sm"
          radius="md"
          backgroundColor={saleOnly ? LIGHT_GREEN : WHITE}
          onPress={() => onSaleOnlyChange(!saleOnly)}
        >
          <Row align="center" justify="between">
            <Body color={saleOnly ? GREEN : DARK}>
              Discounted products only
            </Body>

            {saleOnly && <CheckIcon size={17} />}
          </Row>
        </Pressable>
      </Stack>

      <Divider color={BORDER} />

      <Stack gap="sm">
        <Heading variant="h4" color={DARK}>
          Why shop with us?
        </Heading>

        <Body color={MUTED}>Verified pharmacy products</Body>
        <Body color={MUTED}>Convenient home delivery</Body>
        <Body color={MUTED}>Trusted customer support</Body>
      </Stack>
    </Box>
  );
}

// ------------------------------------------------------
// PRODUCTS TOOLBAR
// ------------------------------------------------------

function ProductsToolbar({
  count,
  sortOrder,
  onSort,
}: {
  count: number;
  sortOrder: SortOrder;
  onSort: () => void;
}) {
  const sortLabel =
    sortOrder === "default"
      ? "Featured"
      : sortOrder === "low"
        ? "Price: Low to High"
        : "Price: High to Low";

  return (
    <Row align="center" justify="between" gap="sm">
      <Stack gap="xs">
        <Heading variant="h4" color={DARK}>
          Showing Products
        </Heading>

        <Caption color={MUTED}>{count} products available</Caption>
      </Stack>

      <Pressable
        backgroundColor={WHITE}
        borderWidth={1}
        borderColor={BORDER}
        radius="md"
        padding="sm"
        onPress={onSort}
      >
        <Row align="center" gap="sm">
          <Caption color={MUTED}>Sort:</Caption>
          <Body color={DARK}>{sortLabel}</Body>
          <ChevronDownIcon size={16} color={GREEN} />
        </Row>
      </Pressable>
    </Row>
  );
}

// ------------------------------------------------------
// EMPTY STATE
// ------------------------------------------------------

function EmptyProducts() {
  return (
    <Box
      width="100%"
      padding="2xl"
      backgroundColor={LIGHT_GREEN}
      radius="lg"
      align="center"
      gap="sm"
    >
      <Heading variant="h4" color={DARK}>
        No products found
      </Heading>

      <Body color={MUTED}>Try changing your filters to see more products.</Body>
    </Box>
  );
}

// ------------------------------------------------------
// ALL PRODUCTS PAGE
// ------------------------------------------------------

export default function AllProductsPage({
  nav,
  showToast,
}: AllProductsPageProps) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;
  const isTablet = width >= 700;

  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const [priceRange, setPriceRange] = useState("all");

  const [saleOnly, setSaleOnly] = useState(false);

  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  // CART STATE
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // ADD TO CART
  const handleAddToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          product,
          quantity: 1,
        },
      ];
    });

    showToast(`${product.name} added to cart`);
  };

  // CART SUMMARY
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const clearFilters = () => {
    setSelectedCategory("All Products");
    setPriceRange("all");
    setSaleOnly(false);
    setSortOrder("default");
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      let matchesPrice = true;

      if (priceRange === "under1000") {
        matchesPrice = product.price < 1000;
      } else if (priceRange === "1000to2000") {
        matchesPrice = product.price >= 1000 && product.price <= 2000;
      } else if (priceRange === "2000to5000") {
        matchesPrice = product.price > 2000 && product.price <= 5000;
      } else if (priceRange === "above5000") {
        matchesPrice = product.price > 5000;
      }

      const matchesSale = !saleOnly || Boolean(product.oldPrice);

      return matchesCategory && matchesPrice && matchesSale;
    });

    if (sortOrder === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, priceRange, saleOnly, sortOrder]);

  const handleSort = () => {
    setSortOrder((current) => {
      if (current === "default") return "low";
      if (current === "low") return "high";
      return "default";
    });
  };

  const renderProductGrid = (desktop: boolean) => {
    if (filteredProducts.length === 0) {
      return <EmptyProducts />;
    }

    return (
      <Grid columns={{ base: 1, sm: 1, md: 2, lg: 3 }} gap="lg">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isDesktop={desktop}
            onAddToCart={handleAddToCart}
            nav={nav}
          />
        ))}
      </Grid>
    );
  };

  return (
    <View
      width="100%"
      flex={1}
      backgroundColor={WHITE}
      paddingX={isDesktop ? "xl" : "md"}
      paddingY="lg"
      radius="lg"
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Stack width="100%" gap="none">
          {/* EXISTING HEADER */}

          {/* PAGE INTRODUCTION */}

          <Box
            width="100%"
            backgroundColor={LIGHT_GREEN}
            padding="xl"
            radius="lg"
            marginBottom="lg"
          >
            <Stack width="100%" align="start" gap="sm">
              <Caption color={GREEN}>YOUR HEALTH, OUR PRIORITY</Caption>

              <Heading variant="h1" color={DARK}>
                All Products
              </Heading>

              <Body color={MUTED}>
                Explore trusted healthcare products, vitamins and everyday
                essentials.
              </Body>

              <Breadcrumb
                items={[
                  {
                    id: "home",
                    label: "Home",
                    onPress: () => nav.push("Home"),
                  },
                  {
                    id: "products",
                    label: "All Products",
                    current: true,
                  },
                ]}
                separator="/"
              />
            </Stack>
          </Box>

          {/* CART SUMMARY */}

          {cartCount > 0 && (
            <Box
              width="100%"
              backgroundColor={LIGHT_GREEN}
              padding="md"
              radius="lg"
              marginBottom="lg"
            >
              <Row align="center" justify="between" wrap gap="sm">
                <Stack gap="xs">
                  <Heading variant="h4" color={DARK}>
                    Shopping Cart
                  </Heading>

                  <Caption color={MUTED}>
                    {cartCount} {cartCount === 1 ? "item" : "items"} added
                  </Caption>
                </Stack>

                <Stack align="end" gap="xs">
                  <Heading variant="h4" color={GREEN}>
                    Rs. {cartTotal.toLocaleString()}
                  </Heading>

                  <Caption color={MUTED}>Cart subtotal</Caption>
                </Stack>
              </Row>
            </Box>
          )}

          {/* MAIN PRODUCTS SECTION */}

          <Box width="100%">
            <Stack width="100%" align="start" gap="xl">
              <Stack gap="xs">
                <Caption color={GREEN}>SHOP OUR COLLECTION</Caption>

                <Heading variant="h2" color={DARK}>
                  Healthcare Essentials
                </Heading>

                <Body color={MUTED}>
                  Find the products you need for your everyday wellness.
                </Body>
              </Stack>

              {isDesktop ? (
                // DESKTOP LAYOUT
                <Row width="100%" align="start" gap="xl">
                  <Box width="250px" position="sticky" top={20} align="start">
                    <ProductsSidebar
                      selected={selectedCategory}
                      onSelect={setSelectedCategory}
                      priceRange={priceRange}
                      onPriceRangeChange={setPriceRange}
                      saleOnly={saleOnly}
                      onSaleOnlyChange={setSaleOnly}
                      onClear={clearFilters}
                    />
                  </Box>

                  <Stack flex={1} gap="lg">
                    <ProductsToolbar
                      count={filteredProducts.length}
                      sortOrder={sortOrder}
                      onSort={handleSort}
                    />

                    {renderProductGrid(true)}
                  </Stack>
                </Row>
              ) : (
                // TABLET AND MOBILE LAYOUT
                <Stack width="100%" gap="lg">
                  <Stack gap="sm">
                    <Heading variant="h4" color={DARK}>
                      Browse Categories
                    </Heading>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      <Row gap="sm">
                        {categories.map((category) => {
                          const active = selectedCategory === category;

                          return (
                            <Pressable
                              key={category}
                              backgroundColor={active ? GREEN : LIGHT_GREEN}
                              padding="sm"
                              radius="full"
                              onPress={() => setSelectedCategory(category)}
                            >
                              <Body color={active ? WHITE : GREEN}>
                                {category}
                              </Body>
                            </Pressable>
                          );
                        })}
                      </Row>
                    </ScrollView>
                  </Stack>

                  {/* MOBILE FILTER SUMMARY */}

                  <Row align="center" justify="between" wrap gap="sm">
                    <ProductsToolbar
                      count={filteredProducts.length}
                      sortOrder={sortOrder}
                      onSort={handleSort}
                    />
                  </Row>

                  {/* MOBILE PRICE FILTERS */}

                  <Box
                    width="100%"
                    backgroundColor={WHITE}
                    borderWidth={1}
                    borderColor={BORDER}
                    radius="lg"
                    padding="md"
                    gap="sm"
                  >
                    <Row align="center" gap="sm">
                      <FilterIcon size={18} />

                      <Heading variant="h4" color={DARK}>
                        Price Range
                      </Heading>
                    </Row>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      <Row gap="sm">
                        {priceRanges.map((range) => {
                          const active = priceRange === range.value;

                          return (
                            <Pressable
                              key={range.value}
                              padding="sm"
                              radius="full"
                              backgroundColor={active ? GREEN : LIGHT_GREEN}
                              onPress={() => setPriceRange(range.value)}
                            >
                              <Body color={active ? WHITE : GREEN}>
                                {range.label}
                              </Body>
                            </Pressable>
                          );
                        })}
                      </Row>
                    </ScrollView>

                    <Pressable
                      padding="sm"
                      radius="md"
                      backgroundColor={saleOnly ? LIGHT_GREEN : WHITE}
                      onPress={() => setSaleOnly((value) => !value)}
                    >
                      <Row align="center" justify="between">
                        <Body color={saleOnly ? GREEN : DARK}>
                          Discounted products only
                        </Body>

                        {saleOnly && <CheckIcon size={17} />}
                      </Row>
                    </Pressable>

                    <Pressable onPress={clearFilters}>
                      <Caption color={GREEN}>Clear all filters</Caption>
                    </Pressable>
                  </Box>

                  {renderProductGrid(false)}
                </Stack>
              )}
            </Stack>
          </Box>

          {/* STORE BENEFITS */}

          <Box
            width="100%"
            backgroundColor={LIGHT_GREEN}
            padding="xl"
            radius="lg"
            marginTop="lg"
          >
            <Grid columns={isDesktop ? 3 : 1} gap="lg">
              <Stack gap="xs">
                <Heading variant="h4" color={GREEN}>
                  Verified Products
                </Heading>

                <Body color={MUTED}>
                  Shop with confidence from our curated healthcare range.
                </Body>
              </Stack>

              <Stack gap="xs">
                <Heading variant="h4" color={GREEN}>
                  Convenient Delivery
                </Heading>

                <Body color={MUTED}>
                  Get your healthcare essentials delivered to your doorstep.
                </Body>
              </Stack>

              <Stack gap="xs">
                <Heading variant="h4" color={GREEN}>
                  Customer Care
                </Heading>

                <Body color={MUTED}>
                  We're here to help you with your healthcare shopping.
                </Body>
              </Stack>
            </Grid>
          </Box>

          {/* EXISTING FOOTER */}

          <Footer isDesktop={isDesktop} />
        </Stack>
      </ScrollView>
    </View>
  );
}
