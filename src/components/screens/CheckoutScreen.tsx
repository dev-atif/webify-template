import React, { useMemo, useState } from "react";

import {
  Stack,
  Row,
  Card,
  Heading,
  Body,
  Button,
  Image,
  Input,
  Box,
  Pressable,
  useTheme,
  BottomTabNavHelper,
  Divider,
} from "@groooh/react-native-webify";

import Svg, { Path } from "react-native-svg";
import {
  BasketUserIcon,
  ChevronLeftIcon,
} from "@groooh/react-native-webify/icons";

type CartScreenProps = {
  nav: BottomTabNavHelper;
};

type CartItem = {
  id: string;
  name: string;
  category: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
};

const INITIAL_CART: CartItem[] = [
  {
    id: "1",
    name: "Puffer Jacket",
    category: "Men",
    size: "L",
    price: 92.5,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=400",
  },
  {
    id: "2",
    name: "Pantsuit",
    category: "Women",
    size: "L",
    price: 85.5,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1664893876000-9c2c980860fc?w=400",
  },
];

const DELIVERY_FEE = 8;

const formatPrice = (amount: number) => `$ ${amount.toFixed(2)}`;

function QuantityButton({
  type,
  onPress,
  color,
}: {
  type: "plus" | "minus";
  onPress: () => void;
  color: string;
  borderColor: string;
}) {
  return (
    <Pressable onPress={onPress}>
      <Box width={34} height={34} radius="md" align="center" justify="center">
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Path
            d={type === "plus" ? "M12 5v14M5 12h14" : "M5 12h14"}
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      </Box>
    </Pressable>
  );
}

export function CartScreen({ nav }: CartScreenProps) {
  const { bg, text, border } = useTheme();

  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const total = subtotal + DELIVERY_FEE;

  const updateQuantity = (itemId: string, change: number) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== itemId) return item;

        return {
          ...item,
          quantity: Math.max(1, item.quantity + change),
        };
      }),
    );
  };

  const applyCoupon = () => {
    const code = couponCode.trim();

    if (!code) return;

    setAppliedCoupon(code);
  };

  return (
    <Stack flex={1} padding="md" gap="lg">
      {/* Header */}
      <Row align="center" justify="between">
        <Pressable onPress={() => nav.pop()}>
          <Box padding="xs">
            <ChevronLeftIcon color={text.primary} />
          </Box>
        </Pressable>

        <Heading variant="h1" size="2xl" color={text.primary}>
          My Cart
        </Heading>

        <Box padding="xs">
          <BasketUserIcon color={text.primary} />
        </Box>
      </Row>

      {/* Cart items */}
      <Stack gap="md">
        {cartItems.map((item) => (
          <Card
            key={item.id}
            bg={bg.surface}
            radius="2xl"
            padding="md"
            elevation={0}
          >
            <Row align="center" gap="sm">
              {/* Product image */}
              <Image
                source={{ uri: item.image }}
                resizeMode="cover"
                style={{
                  width: 95,
                  height: 105,
                  borderRadius: 16,
                  backgroundColor: "#E8D8C7",
                }}
              />

              {/* Product information */}
              <Stack flex={1} gap="xs">
                <Heading variant="h1" size="lg" color={text.primary}>
                  {item.name}
                </Heading>

                <Body color={text.primary}>{item.category}</Body>

                <Body color={text.secondary}>Size : {item.size}</Body>

                <Heading variant="h1" size="lg" color={text.primary}>
                  ${item.price.toFixed(1)}
                </Heading>
              </Stack>

              {/* Quantity controls */}
              <Stack align="center" justify="center" gap="xs">
                <QuantityButton
                  type="plus"
                  color={text.primary}
                  borderColor={text.brand}
                  onPress={() => updateQuantity(item.id, 1)}
                />

                <Heading variant="h1" size="lg" color={text.primary}>
                  {item.quantity}
                </Heading>

                <QuantityButton
                  type="minus"
                  color={text.primary}
                  borderColor={text.brand}
                  onPress={() => updateQuantity(item.id, -1)}
                />
              </Stack>
            </Row>
          </Card>
        ))}
      </Stack>

      <Box flex={1} />

      {/* Coupon */}
      <Row align="center" gap="sm">
        <Box flex={1}>
          <Input
            value={couponCode}
            onChangeText={setCouponCode}
            placeholder="Enter your code"
            height={40}
            borderColor={border.default}
          />
        </Box>

        <Button
          backgroundColor={text.brand}
          textColor="#FFFFFF"
          radius="lg"
          onPress={applyCoupon}
        >
          Apply
        </Button>
      </Row>

      {appliedCoupon ? (
        <Body color={text.success}>Code entered: {appliedCoupon}</Body>
      ) : null}

      {/* Price summary */}
      <Stack gap="md">
        <Row align="center" justify="between">
          <Body color={text.primary}>Subtotal</Body>

          <Heading variant="h1" size="lg" color={text.primary}>
            {formatPrice(subtotal)}
          </Heading>
        </Row>

        <Row align="center" justify="between">
          <Body color={text.primary}>Delivery fee</Body>

          <Heading variant="h1" size="lg" color={text.primary}>
            {formatPrice(DELIVERY_FEE)}
          </Heading>
        </Row>

        {/* Dashed divider */}
        <Row align="center" gap="xs">
          {Array.from({ length: 35 }).map((_, index) => (
            <Box key={index} flex={1} height={1} bg={"white"} />
          ))}
        </Row>

        <Row align="center" justify="between">
          <Body color={text.primary}>Total</Body>

          <Heading variant="h1" size="xl" color={text.primary}>
            {formatPrice(total)}
          </Heading>
        </Row>
      </Stack>

      {/* Checkout */}
      <Button
        backgroundColor={text.brand}
        textColor="#FFFFFF"
        radius="lg"
        onPress={() => nav.push("PaymentScreen")}
      >
        Checkout
      </Button>
    </Stack>
  );
}

export default CartScreen;
