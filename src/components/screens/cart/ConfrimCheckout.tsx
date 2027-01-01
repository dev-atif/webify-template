import React from "react";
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

const orderItems = [
  {
    id: "1",
    name: "Vitamin C 1000mg",
    subtitle: "60 Tablets",
    price: 850,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300",
  },
  {
    id: "2",
    name: "Daily Multivitamin",
    subtitle: "30 Capsules",
    price: 1200,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=300",
  },
  {
    id: "3",
    name: "Vitamin E Capsules",
    subtitle: "30 Softgels",
    price: 650,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300",
  },
];

const orderNumber = "PH-2027-001248";
const subtotal = orderItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0,
);
const deliveryFee = 0;
const discount = 270;
const total = subtotal + deliveryFee - discount;

function CheckIcon({ size = 30, color = WHITE }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12.5L9.5 17L19 7"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PackageIcon({ size = 22, color = GREEN }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 7L12 2.5L21 7V17L12 21.5L3 17V7Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Path
        d="M3.5 7.2L12 11.5L20.5 7.2M12 11.5V21"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Path d="M7.5 4.8L16.5 9.2" stroke={color} strokeWidth={1.5} />
    </Svg>
  );
}

function LocationIcon({ size = 22, color = GREEN }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 10C20 15.5 12 22 12 22S4 15.5 4 10C4 5.58 7.58 2 12 2S20 5.58 20 10Z"
        stroke={color}
        strokeWidth={1.7}
      />
      <Circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth={1.7} />
    </Svg>
  );
}

function ReceiptIcon({ size = 22, color = GREEN }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 3H18V21L15 19L12 21L9 19L6 21V3Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Path
        d="M9 8H15M9 12H15M9 16H13"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ArrowRightIcon({ size = 17, color = WHITE }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12H19M12 5L19 12L12 19"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SectionTitle({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <Row align="center" gap="xs">
      {icon}
      <Heading variant="h4" color={DARK}>
        {title}
      </Heading>
    </Row>
  );
}

function SummaryRow({
  label,
  value,
  valueColor = DARK,
  bold = false,
}: {
  label: string;
  value: string;
  valueColor?: string;
  bold?: boolean;
}) {
  return (
    <Row align="center" justify="between">
      <Body color={MUTED}>{label}</Body>
      <Body color={valueColor} weight={bold ? "bold" : "medium"}>
        {value}
      </Body>
    </Row>
  );
}

function ProductItem({ item }: { item: any }) {
  return (
    <Row align="center" gap="sm">
      <Box width={68} height={68} radius="md" backgroundColor={BG} padding={1}>
        <Image
          source={{ uri: item.image }}
          width="100%"
          height="100%"
          resizeMode="contain"
        />
      </Box>

      <Stack flex={1} gap="2xs">
        <Body color={DARK} weight="semibold">
          {item.name}
        </Body>
        <Caption color={MUTED}>{item.subtitle}</Caption>
        <Caption color={MUTED}>Qty: {item.quantity}</Caption>
      </Stack>

      <Body color={DARK} weight="semibold">
        Rs. {(item.price * item.quantity).toLocaleString()}
      </Body>
    </Row>
  );
}

export default function ConfirmPage({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  return (
    <View flex={1} backgroundColor={BG}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 35 }}
      >
        <Stack
          width="100%"
          alignSelf="center"
          padding={isWide ? "xl" : "md"}
          gap="lg"
        >
          {/* Success Header */}
          <Stack align="center" gap="sm" paddingTop="lg">
            <Box
              width={82}
              height={82}
              radius="full"
              backgroundColor={GREEN}
              align="center"
              justify="center"
            >
              <CheckIcon size={42} />
            </Box>

            <Stack align="center" gap="2xs">
              <Heading variant="h2" color={GREEN}>
                Order Confirmed!
              </Heading>
              <Body color={MUTED} textAlign="center">
                Thank you for your purchase. Your order has been successfully
                placed.
              </Body>
            </Stack>

            <Box
              backgroundColor={LIGHT_GREEN}
              radius="full"
              paddingX="md"
              paddingY="xs"
            >
              <Body color={GREEN} weight="semibold">
                Order successfully placed
              </Body>
            </Box>
          </Stack>

          {/* Order Number */}
          <Box
            backgroundColor={WHITE}
            radius="lg"
            borderWidth={1}
            borderColor={BORDER}
            padding="md"
          >
            <Row justify="between" align="center">
              <Stack gap="2xs">
                <Caption color={MUTED}>ORDER NUMBER</Caption>
                <Heading variant="h4" color={DARK}>
                  {orderNumber}
                </Heading>
              </Stack>

              <Box backgroundColor={LIGHT_GREEN} radius="md" padding="sm">
                <ReceiptIcon />
              </Box>
            </Row>

            <Divider color={BORDER} />

            <Row align="center" justify="between">
              <Stack gap="2xs">
                <Caption color={MUTED}>ORDER DATE</Caption>
                <Body color={DARK} weight="medium">
                  January 1, 2027
                </Body>
              </Stack>

              <Stack align="end" gap="2xs">
                <Caption color={MUTED}>PAYMENT METHOD</Caption>
                <Body color={DARK} weight="medium">
                  Cash on Delivery
                </Body>
              </Stack>
            </Row>
          </Box>

          {/* Delivery Information */}
          <Box
            backgroundColor={WHITE}
            radius="lg"
            borderWidth={1}
            borderColor={BORDER}
            padding="md"
            gap="md"
          >
            <SectionTitle
              title="Delivery Information"
              icon={<LocationIcon />}
            />

            <Box
              backgroundColor={LIGHT_GREEN}
              radius="md"
              padding="md"
              gap="xs"
            >
              <Row align="center" gap="xs">
                <PackageIcon />
                <Body color={GREEN} weight="semibold">
                  Estimated Delivery
                </Body>
              </Row>
              <Heading variant="h3" color={GREEN}>
                January 3 – 4, 2027
              </Heading>
              <Caption color={MUTED}>
                Your order is being prepared for shipment.
              </Caption>
            </Box>

            <Stack gap="xs">
              <Body color={DARK} weight="semibold">
                Shipping Address
              </Body>
              <Body color={MUTED}>Muhammad Ali</Body>
              <Body color={MUTED}>House 24, Street 5, Model Town</Body>
              <Body color={MUTED}>Faisalabad, Punjab, Pakistan</Body>
              <Body color={MUTED}>+92 300 1234567</Body>
            </Stack>
          </Box>

          {/* Ordered Products */}
          <Box
            backgroundColor={WHITE}
            radius="lg"
            borderWidth={1}
            borderColor={BORDER}
            padding="md"
            gap="md"
          >
            <Row align="center" justify="between">
              <SectionTitle title="Order Items" icon={<PackageIcon />} />
              <Caption color={MUTED}>{orderItems.length} products</Caption>
            </Row>

            {orderItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <ProductItem item={item} />
                {index !== orderItems.length - 1 && <Divider color={BORDER} />}
              </React.Fragment>
            ))}
          </Box>

          {/* Order Summary */}
          <Box
            backgroundColor={WHITE}
            radius="lg"
            borderWidth={1}
            borderColor={BORDER}
            padding="md"
            gap="md"
          >
            <SectionTitle title="Order Summary" icon={<ReceiptIcon />} />

            <SummaryRow
              label="Subtotal"
              value={`Rs. ${subtotal.toLocaleString()}`}
            />

            <SummaryRow
              label="Delivery Fee"
              value={deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}
              valueColor={GREEN}
            />

            <SummaryRow
              label="Discount"
              value={`- Rs. ${discount.toLocaleString()}`}
              valueColor={GREEN}
            />

            <Divider color={BORDER} />

            <Row align="center" justify="between">
              <Heading variant="h4" color={DARK}>
                Total Paid
              </Heading>
              <Heading variant="h3" color={GREEN}>
                Rs. {total.toLocaleString()}
              </Heading>
            </Row>

            <Caption color={MUTED}>
              Payment will be collected when your order is delivered.
            </Caption>
          </Box>

          {/* Support Note */}
          <Box backgroundColor={LIGHT_GREEN} radius="lg" padding="md" gap="xs">
            <Body color={GREEN} weight="semibold">
              Need help with your order?
            </Body>
            <Body color={DARK}>
              If you have any questions, our support team is here to help you.
            </Body>
            <Pressable
              onPress={() => nav?.push("support")}
              alignSelf="flex-start"
              paddingY="xs"
            >
              <Body color={GREEN} weight="bold">
                Contact Support →
              </Body>
            </Pressable>
          </Box>

          {/* Actions */}
          <Stack gap="sm">
            <Pressable
              backgroundColor={GREEN}
              radius="md"
              padding="md"
              onPress={() => nav?.push("orders")}
            >
              <Row align="center" justify="center" gap="sm">
                <Body color={WHITE} weight="semibold">
                  View My Orders
                </Body>
                <ArrowRightIcon />
              </Row>
            </Pressable>

            <Pressable
              backgroundColor={WHITE}
              borderWidth={1}
              borderColor={GREEN}
              radius="md"
              padding="md"
              onPress={() => nav?.push("Home")}
            >
              <Body color={GREEN} weight="semibold" textAlign="center">
                Continue Shopping
              </Body>
            </Pressable>
          </Stack>

          <Caption color={MUTED} textAlign="center">
            Thank you for choosing us for your healthcare needs.
          </Caption>
        </Stack>
      </ScrollView>
    </View>
  );
}
