import React, { useMemo, useState } from "react";
import { ScrollView, TextInput, useWindowDimensions } from "react-native";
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
  QuantitySelector,
} from "@groooh/react-native-webify";
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
const RED = "#DC4545";

type CartProduct = {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
  stock: string;
};

const initialCart: CartProduct[] = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    category: "Vitamins & Supplements",
    brand: "HealthPlus",
    price: 850,
    oldPrice: 1050,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
    quantity: 2,
    stock: "In Stock",
  },
  {
    id: 2,
    name: "Daily Multivitamin",
    category: "Vitamins & Supplements",
    brand: "Wellness Care",
    price: 1250,
    oldPrice: 1450,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
    quantity: 1,
    stock: "In Stock",
  },
  {
    id: 3,
    name: "Vitamin E Capsules",
    category: "Personal Care",
    brand: "Nature Health",
    price: 950,
    oldPrice: 1100,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
    quantity: 1,
    stock: "In Stock",
  },
];

const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-PK")}`;

function CartIcon({
  size = 24,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle
        cx="9"
        cy="21"
        r="1"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
      <Circle
        cx="20"
        cy="21"
        r="1"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
      <Path
        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TrashIcon({
  size = 18,
  color = RED,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function HeartIcon({
  size = 18,
  filled = false,
}: {
  size?: number;
  filled?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
        fill={filled ? RED : "none"}
        stroke={filled ? RED : GREEN}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TruckIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3 6h12v12H3zM15 10h4l3 3v5h-7"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle
        cx="7.5"
        cy="18"
        r="2"
        fill={WHITE}
        stroke={color}
        strokeWidth={1.7}
      />
      <Circle
        cx="18"
        cy="18"
        r="2"
        fill={WHITE}
        stroke={color}
        strokeWidth={1.7}
      />
    </Svg>
  );
}

function ShieldIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="m9 12 2 2 4-4"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function EmptyCartIcon() {
  return (
    <Svg width={76} height={76} viewBox="0 0 24 24">
      <Path
        d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"
        fill="none"
        stroke={GREEN}
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="10" cy="21" r="1.5" fill={GREEN} />
      <Circle cx="19" cy="21" r="1.5" fill={GREEN} />
    </Svg>
  );
}

function CartPage({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;
  const isTablet = width >= 700;

  const pagePadding = isDesktop || isTablet ? "xl" : "md";

  const [cartItems, setCartItems] = useState<CartProduct[]>(initialCart);
  const [savedItems, setSavedItems] = useState<CartProduct[]>([]);

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const originalTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.oldPrice * item.quantity,
        0,
      ),
    [cartItems],
  );

  const productDiscount = originalTotal - subtotal;

  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;

  const deliveryFee = subtotal === 0 || subtotal >= 2000 ? 0 : 150;

  const total = Math.max(0, subtotal - promoDiscount + deliveryFee);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const updateQuantity = (id: number, quantity: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, quantity),
            }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const saveForLater = (item: CartProduct) => {
    setSavedItems((items) => [...items, item]);

    setCartItems((items) =>
      items.filter((cartItem) => cartItem.id !== item.id),
    );
  };

  const moveToCart = (item: CartProduct) => {
    setCartItems((items) => [...items, item]);

    setSavedItems((items) => items.filter((saved) => saved.id !== item.id));
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "HEALTH10") {
      setPromoApplied(true);
      setPromoMessage("Promo code applied! You saved 10%.");
    } else {
      setPromoApplied(false);
      setPromoMessage("Invalid promo code. Try HEALTH10.");
    }
  };

  const removePromo = () => {
    setPromoApplied(false);
    setPromoCode("");
    setPromoMessage("");
  };

  const CartProductCard = ({ item }: { item: CartProduct }) => {
    const ProductDetails = () => (
      <Stack flex={1} gap="xs">
        <Caption color={MUTED}>{item.category}</Caption>

        <Body color={DARK} weight="semibold">
          {item.name}
        </Body>

        <Caption color={MUTED}>{item.brand}</Caption>

        <Row align="center" gap="sm" wrap>
          <Body color={GREEN} weight="semibold">
            {formatPrice(item.price)}
          </Body>

          <Body color={MUTED} style={{ textDecorationLine: "line-through" }}>
            {formatPrice(item.oldPrice)}
          </Body>
        </Row>

        <Caption color={GREEN}>{item.stock}</Caption>
      </Stack>
    );

    const ProductActions = () => (
      <Stack gap="sm" align="flex-end">
        <QuantitySelector
          value={item.quantity}
          min={1}
          max={99}
          onChange={(value) => updateQuantity(item.id, value)}
          variant="separated"
        />

        <Row align="center" gap="md">
          <Pressable onPress={() => saveForLater(item)}>
            <Row align="center" gap="xs">
              <HeartIcon size={16} />
              <Caption color={GREEN}>Save</Caption>
            </Row>
          </Pressable>

          <Pressable onPress={() => removeItem(item.id)}>
            <Row align="center" gap="xs">
              <TrashIcon size={16} />
              <Caption color={RED}>Remove</Caption>
            </Row>
          </Pressable>
        </Row>
      </Stack>
    );

    return (
      <Box
        width="100%"
        backgroundColor={WHITE}
        radius="md"
        padding="md"
        marginTop={20}
      >
        {isDesktop ? (
          <Row width="100%" align="center" gap="md">
            <Box width="20%" radius="md">
              <Image
                source={{ uri: item.image }}
                width="100%"
                height={125}
                resizeMode="cover"
              />
            </Box>

            <Box flex={1}>
              <ProductDetails />
            </Box>

            <Stack align="end" gap="md">
              <ProductActions />

              <Body color={DARK} weight="semibold">
                {formatPrice(item.price * item.quantity)}
              </Body>
            </Stack>
          </Row>
        ) : (
          <Stack width="100%" gap="md">
            <Row width="100%" align="start" gap="md">
              <Box width="30%" radius="md">
                <Image
                  source={{ uri: item.image }}
                  width="100%"
                  height={120}
                  resizeMode="cover"
                />
              </Box>

              <Box flex={1}>
                <ProductDetails />
              </Box>
            </Row>

            <Divider color={BORDER} />

            <Row align="center" justify="between" wrap gap="sm">
              <ProductActions />

              <Body color={DARK} weight="semibold">
                {formatPrice(item.price * item.quantity)}
              </Body>
            </Row>
          </Stack>
        )}
      </Box>
    );
  };

  const OrderSummary = () => (
    <Stack
      width="100%"
      backgroundColor={WHITE}
      radius="md"
      padding="lg"
      gap="lg"
    >
      <Heading variant="h3" color={DARK}>
        Order Summary
      </Heading>

      <Stack gap="md">
        <Row justify="between" align="center">
          <Body color={MUTED}>Subtotal ({totalItems} items)</Body>

          <Body color={DARK} weight="semibold">
            {formatPrice(subtotal)}
          </Body>
        </Row>

        <Row justify="between" align="center">
          <Body color={MUTED}>Product discount</Body>

          <Body color={GREEN} weight="semibold">
            -{formatPrice(productDiscount)}
          </Body>
        </Row>

        {promoApplied && (
          <Row justify="between" align="center">
            <Body color={MUTED}>Promo discount</Body>

            <Body color={GREEN} weight="semibold">
              -{formatPrice(promoDiscount)}
            </Body>
          </Row>
        )}

        <Row justify="between" align="center">
          <Body color={MUTED}>Delivery fee</Body>

          <Body color={GREEN} weight="semibold">
            {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
          </Body>
        </Row>
      </Stack>

      <Divider color={BORDER} />

      <Row justify="between" align="center">
        <Heading variant="h3" color={DARK}>
          Total
        </Heading>

        <Heading variant="h3" color={GREEN}>
          {formatPrice(total)}
        </Heading>
      </Row>

      <Pressable
        width="100%"
        backgroundColor={GREEN}
        radius="md"
        padding="md"
        align="center"
        onPress={() => {
          nav.push("checkout");
        }}
        disabled={cartItems.length === 0}
      >
        <Body color={WHITE} weight="semibold">
          Proceed to Checkout
        </Body>
      </Pressable>

      {checkoutMessage !== "" && (
        <Box backgroundColor={LIGHT_GREEN} padding="sm" radius="md">
          <Caption color={GREEN}>{checkoutMessage}</Caption>
        </Box>
      )}

      <Row align="center" justify="center" gap="xs">
        <ShieldIcon size={18} />
        <Caption color={MUTED}>Secure and safe checkout</Caption>
      </Row>
    </Stack>
  );

  const EmptyCart = () => (
    <Stack
      width="100%"
      align="center"
      justify="center"
      padding="2xl"
      backgroundColor={WHITE}
      radius="md"
      gap="md"
    >
      <Box
        width={120}
        height={120}
        radius="full"
        backgroundColor={LIGHT_GREEN}
        align="center"
        justify="center"
      >
        <EmptyCartIcon />
      </Box>

      <Heading variant="h2" color={DARK}>
        Your Cart is Empty
      </Heading>

      <Body color={MUTED} textAlign="center">
        Looks like you haven't added any products to your cart yet.
      </Body>

      <Pressable
        backgroundColor={GREEN}
        padding="md"
        radius="md"
        onPress={() => {
          setCartItems(initialCart);
          setCheckoutMessage("");
        }}
      >
        <Body color={WHITE} weight="semibold">
          Browse Products
        </Body>
      </Pressable>
    </Stack>
  );

  return (
    <View flex={1} backgroundColor={BG} marginTop={20}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
        }}
      >
        <Stack width="100%" alignSelf="center" padding={pagePadding} gap="xl">
          {/* Page Header */}
          <Stack gap="sm">
            <Heading variant="h1" color={DARK}>
              Shopping Cart
            </Heading>

            <Caption color={MUTED}>
              Review your items and complete your purchase.
            </Caption>

            <Row align="center" gap="sm">
              <CartIcon size={20} />

              <Body color={GREEN} weight="semibold">
                {totalItems} items in your cart
              </Body>
            </Row>
          </Stack>

          <Divider color={BORDER} />

          {cartItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <Stack width="100%" gap="lg">
              {isDesktop ? (
                <Row width="100%" align="start" gap="lg">
                  {/* Cart Items */}
                  <Stack flex={1} gap="md">
                    <Row align="center" justify="between">
                      <Heading variant="h3" color={DARK}>
                        Cart Items
                      </Heading>

                      <Caption color={MUTED}>{totalItems} products</Caption>
                    </Row>

                    {cartItems.map((item) => (
                      <CartProductCard key={item.id} item={item} />
                    ))}
                  </Stack>

                  {/* Order Summary */}
                  <Stack width="34%" gap="md">
                    <OrderSummary />

                    <Box backgroundColor={LIGHT_GREEN} radius="md" padding="md">
                      <Row align="center" gap="sm">
                        <TruckIcon />

                        <Stack flex={1} gap="2xs">
                          <Body color={DARK} weight="semibold">
                            Free Delivery
                          </Body>

                          <Caption color={MUTED}>
                            On orders above Rs. 2,000.
                          </Caption>
                        </Stack>
                      </Row>
                    </Box>
                  </Stack>
                </Row>
              ) : (
                <Stack width="100%" gap="lg">
                  <Stack gap="md">
                    <Heading variant="h3" color={DARK}>
                      Cart Items
                    </Heading>

                    {cartItems.map((item) => (
                      <CartProductCard key={item.id} item={item} />
                    ))}
                  </Stack>

                  <OrderSummary />

                  <Box backgroundColor={LIGHT_GREEN} radius="md" padding="md">
                    <Row align="center" gap="sm">
                      <TruckIcon />

                      <Stack flex={1} gap="2xs">
                        <Body color={DARK} weight="semibold">
                          Free Delivery
                        </Body>

                        <Caption color={MUTED}>
                          On orders above Rs. 2,000.
                        </Caption>
                      </Stack>
                    </Row>
                  </Box>
                </Stack>
              )}
            </Stack>
          )}

          {/* Saved for Later */}
          {savedItems.length > 0 && (
            <Stack width="100%" gap="md">
              <Divider color={BORDER} />

              <Heading variant="h3" color={DARK}>
                Saved for Later
              </Heading>

              {savedItems.map((item) => (
                <Box
                  key={item.id}
                  backgroundColor={WHITE}
                  radius="md"
                  padding="md"
                >
                  <Row align="center" gap="md">
                    <Box width="22%" radius="md">
                      <Image
                        source={{ uri: item.image }}
                        width="100%"
                        height={90}
                        resizeMode="cover"
                      />
                    </Box>

                    <Stack flex={1} gap="xs">
                      <Body color={DARK} weight="semibold">
                        {item.name}
                      </Body>

                      <Body color={GREEN} weight="semibold">
                        {formatPrice(item.price)}
                      </Body>

                      <Pressable onPress={() => moveToCart(item)}>
                        <Caption color={GREEN} weight="semibold">
                          Move to Cart
                        </Caption>
                      </Pressable>
                    </Stack>

                    <Pressable
                      padding="sm"
                      onPress={() =>
                        setSavedItems((items) =>
                          items.filter((saved) => saved.id !== item.id),
                        )
                      }
                    >
                      <TrashIcon />
                    </Pressable>
                  </Row>
                </Box>
              ))}
            </Stack>
          )}

          {/* Bottom Information */}
          <Divider color={BORDER} />

          <Row width="100%" justify="center" align="center" gap="sm" wrap>
            <ShieldIcon size={20} />

            <Caption color={MUTED}>
              Your health and shopping experience matter to us.
            </Caption>
          </Row>
        </Stack>
      </ScrollView>
    </View>
  );
}

export default CartPage;
