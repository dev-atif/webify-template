import React, { useState } from "react";
import { useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

import {
  Screen,
  Stack,
  Row,
  Grid,
  Box,
  Heading,
  Body,
  Caption,
  Image,
  Pressable,
  Divider,
  Checkbox,
  Toast,
  useTheme,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

// --------------------------------------------------
// DATA
// --------------------------------------------------

const toppings = [
  { id: "guacamole", name: "Guacamole", price: 2.99 },
  { id: "jalapenos", name: "Jalapeños", price: 3.99 },
  { id: "beef", name: "Ground Beef", price: 3.99 },
  { id: "pico", name: "Pico de Gallo", price: 2.99 },
];

const product = {
  name: "Tortilla Chips With Toppins",
  category: "Mexican Appetizer",
  rating: "5.0",
  reviews: "120 Reviews",
  price: 50,
  description:
    "Crispy golden tortilla chips served with fresh ingredients and delicious toppings. A perfect snack for sharing with friends and family.",
  image:
    "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=1000&q=85",
};

// --------------------------------------------------
// ICON
// --------------------------------------------------

function AppIcon({
  name,
  color = "#FFFFFF",
  size = 22,
}: {
  name: string;
  color?: string;
  size?: number;
}) {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "back" && <Path d="M15 18l-6-6 6-6" {...common} />}

      {name === "heart" && (
        <Path
          d="M20.8 8.8c0 5.1-8.8 10-8.8 10S3.2 13.9 3.2 8.8A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 8.8 1.7Z"
          {...common}
        />
      )}

      {name === "plus" && <Path d="M12 5v14M5 12h14" {...common} />}

      {name === "minus" && <Path d="M5 12h14" {...common} />}

      {name === "star" && (
        <Path
          d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2l-5-4.9 6.9-1L12 2Z"
          fill={color}
          stroke={color}
          strokeLinejoin="round"
        />
      )}

      {name === "bag" && (
        <>
          <Path d="M5 8h14l1 13H4L5 8Z" {...common} />
          <Path d="M9 8V6a3 3 0 0 1 6 0v2" {...common} />
        </>
      )}
    </Svg>
  );
}

// --------------------------------------------------
// HEADER
// --------------------------------------------------

function ProductHeader({
  nav,
  isMobile,
}: {
  nav?: BottomTabNavHelper;
  isMobile: boolean;
}) {
  const { colors, text } = useTheme();

  return (
    <Box bg={colors.secondary[500]} paddingX="lg" paddingY="lg" flex={1}>
      <Row align="center" justify="between">
        <Pressable onPress={() => nav?.pop()}>
          <Box
            width={42}
            height={42}
            radius="full"
            bg="#FFFFFF"
            align="center"
            justify="center"
          >
            <AppIcon name="back" color={colors.primary[500]} />
          </Box>
        </Pressable>

        <Stack align="center" gap="xs">
          <Heading
            variant="h2"
            color={text.primary}
            size={isMobile ? "lg" : "xl"}
          >
            Product Details
          </Heading>

          <Caption color={text.secondary}>Discover delicious food</Caption>
        </Stack>

        <Pressable>
          <Box
            width={42}
            height={42}
            radius="full"
            bg="#FFFFFF"
            align="center"
            justify="center"
          >
            <AppIcon name="cart" color={colors.primary[500]} size={22} />
          </Box>
        </Pressable>
      </Row>
    </Box>
  );
}

// --------------------------------------------------
// PRODUCT IMAGE
// --------------------------------------------------

function ProductImage({ imageHeight }: { imageHeight: number }) {
  const { colors } = useTheme();

  return (
    <Box
      width="100%"
      height={imageHeight}
      radius="2xl"
      bg={colors.secondary[500]}
    >
      <Image
        source={{ uri: product.image }}
        width="100%"
        height="100%"
        resizeMode="cover"
        radius="2xl"
      />
    </Box>
  );
}

// --------------------------------------------------
// RATING
// --------------------------------------------------

function ProductRating() {
  const { colors, text } = useTheme();

  return (
    <Row align="center" gap="xs">
      <AppIcon name="star" color={colors.warning[500] || "#F4B942"} size={17} />

      <Body color={text.primary} weight="bold" size="sm">
        {product.rating}
      </Body>

      <Caption color={text.secondary}>({product.reviews})</Caption>
    </Row>
  );
}

// --------------------------------------------------
// QUANTITY
// --------------------------------------------------

function QuantitySelector({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (value: number) => void;
}) {
  const { colors, text } = useTheme();

  return (
    <Row align="center" gap="lg" padding="xs">
      <Pressable onPress={() => onChange(Math.max(1, quantity - 1))}>
        <Box
          width={36}
          height={36}
          radius="full"
          bg="#FFFFFF"
          align="center"
          justify="center"
        >
          <AppIcon name="minus" color={colors.primary[500]} size={17} />
        </Box>
      </Pressable>

      <Heading variant="h3" color={text.primary}>
        {quantity}
      </Heading>

      <Pressable onPress={() => onChange(quantity + 1)}>
        <Box
          width={36}
          height={36}
          radius="full"
          bg={colors.primary[500]}
          align="center"
          justify="center"
        >
          <AppIcon name="plus" color="#FFFFFF" size={17} />
        </Box>
      </Pressable>
    </Row>
  );
}

// --------------------------------------------------
// TOPPING ITEM - WEBIFY CHECKBOX
// --------------------------------------------------

function ToppingRow({
  item,
  selected,
  onToggle,
}: {
  item: (typeof toppings)[number];
  selected: boolean;
  onToggle: (checked: boolean) => void;
}) {
  const { text, border } = useTheme();

  return (
    <Box
      width="100%"
      padding="md"
      radius="lg"
      bg={selected ? "#FFF8F2" : "#FFFFFF"}
    >
      <Row align="center" justify="between" gap="sm">
        <Box flex={1}>
          <Checkbox label={item.name} checked={selected} onChange={onToggle} />
        </Box>

        <Body color="#E6532A" weight="bold" size="sm">
          +${item.price.toFixed(2)}
        </Body>
      </Row>
    </Box>
  );
}

// --------------------------------------------------
// PRODUCT INFORMATION
// --------------------------------------------------

function ProductInformation({
  quantity,
  setQuantity,
  selectedToppings,
  toggleTopping,
  onAddToCart,
}: {
  quantity: number;
  setQuantity: (value: number) => void;
  selectedToppings: string[];
  toggleTopping: (id: string, checked: boolean) => void;
  onAddToCart: () => void;
}) {
  const { colors, text ,bg} = useTheme();

  const toppingsPrice = toppings
    .filter((item) => selectedToppings.includes(item.id))
    .reduce((total, item) => total + item.price, 0);

  const totalPrice = (product.price + toppingsPrice) * quantity;

  return (
    <Stack gap="lg" bg={bg.surface}>
      {/* Category and rating */}

      <Stack gap="sm">
        <Caption color={colors.primary[500]} weight="bold">
          {product.category.toUpperCase()}
        </Caption>

        <Heading variant="h1" color={text.primary} size="2xl">
          {product.name}
        </Heading>

        <ProductRating />
      </Stack>

      <Divider />

      {/* Description */}

      <Stack gap="xs">
        <Heading variant="h3" color={text.primary}>
          Description
        </Heading>

        <Body color={text.secondary} size="sm">
          {product.description}
        </Body>
      </Stack>

      <Divider />

      {/* Toppings */}

      <Stack gap="sm">
        <Row align="center" justify="between">
          <Heading variant="h3" color={text.primary}>
            Choose Your Toppings
          </Heading>

          <Caption color={text.secondary}>Optional</Caption>
        </Row>

        <Stack gap="sm">
          {toppings.map((item) => (
            <ToppingRow
              key={item.id}
              item={item}
              selected={selectedToppings.includes(item.id)}
              onToggle={(checked) => toggleTopping(item.id, checked)}
            />
          ))}
        </Stack>
      </Stack>

      <Divider />

      {/* Quantity and total */}

      <Row align="center" justify="between" wrap gap="md">
        <Stack gap="xs">
          <Caption color={text.secondary}>Quantity</Caption>

          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </Stack>

        <Stack align="end" gap="xs">
          <Caption color={text.secondary}>Total Price</Caption>

          <Heading variant="h1" color={colors.primary[500]}>
            ${totalPrice.toFixed(2)}
          </Heading>
        </Stack>
      </Row>

      {/* Add to cart */}

      <Pressable onPress={onAddToCart}>
        <Box
          width="100%"
          bg={colors.primary[500]}
          radius="full"
          padding="md"
          align="center"
          justify="center"
        >
          <Row align="center" justify="center" gap="sm">
            <AppIcon name="bag" size={21} />

            <Body color="#FFFFFF" weight="bold">
              Add to Cart
            </Body>
          </Row>
        </Box>
      </Pressable>
    </Stack>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function SnackDetailScreen({
  nav,
}: {
  nav?: BottomTabNavHelper;
}) {
  const { width } = useWindowDimensions();
  const { bg, colors } = useTheme();

  const [quantity, setQuantity] = useState(1);

  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    "guacamole",
  ]);

  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const isMobile = width < 768;
  const isDesktop = width >= 1024;
  const isLargeScreen = width >= 1440;

  const imageHeight = isMobile
    ? 280
    : isLargeScreen
      ? 560
      : isDesktop
        ? 480
        : 380;

  const toggleTopping = (id: string, checked: boolean) => {
    setSelectedToppings((current) =>
      checked ? [...current, id] : current.filter((item) => item !== id),
    );
  };

  // --------------------------------------------------
  // ADD TO CART - TEST FUNCTIONALITY
  // --------------------------------------------------

  const handleAddToCart = () => {
    const selectedItems = toppings
      .filter((item) => selectedToppings.includes(item.id))
      .map((item) => item.name);

    const toppingsText = selectedItems.length
      ? selectedItems.join(", ")
      : "No extra toppings";

    setToastMessage(
      `${product.name} × ${quantity} added to cart! Toppings: ${toppingsText}`,
    );

    setShowToast(true);
  };

  return (
    <Screen backgroundColor={bg.canvas} scrollable>
      <Stack gap="lg">
        <ProductHeader nav={nav} isMobile={isMobile} />

        <Box padding={isMobile ? "md" : "xl"} align="center">
          <Box>
            <Grid columns={isDesktop ? 2 : 1} gap={"lg"}>
              {/* IMAGE COLUMN */}

              <Stack gap="md">
                <ProductImage imageHeight={imageHeight} />
              </Stack>

              {/* DETAILS COLUMN */}

              <Box bg={colors.primary[100]} radius="2xl" padding="lg">
                <ProductInformation
                  quantity={quantity}
                  setQuantity={setQuantity}
                  selectedToppings={selectedToppings}
                  toggleTopping={toggleTopping}
                  onAddToCart={handleAddToCart}
                />
              </Box>
            </Grid>
          </Box>
        </Box>
      </Stack>

      {/* SUCCESS TOAST */}

      {showToast && (
        <Toast
          message={toastMessage}
          variant="success"
          position="bottom"
          duration={3000}
          onClose={() => setShowToast(false)}
          backgroundColor={colors.primary[500]}
        />
      )}
    </Screen>
  );
}
