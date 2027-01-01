import React, { useMemo, useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";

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
  Input,
  Checkbox,
} from "@groooh/react-native-webify";
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const RED = "#DC4545";

type PaymentMethod = "cod" | "card" | "bank";
type DeliveryMethod = "standard" | "express";

type CheckoutProduct = {
  id: number;
  name: string;
  brand: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
};

const initialProducts: CheckoutProduct[] = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    brand: "HealthPlus",
    description: "60 Tablets",
    price: 850,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
  },
  {
    id: 2,
    name: "Daily Multivitamin",
    brand: "Wellness Care",
    description: "30 Tablets",
    price: 1250,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
  },
  {
    id: 3,
    name: "Vitamin E Capsules",
    brand: "Nature Health",
    description: "30 Capsules",
    price: 950,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
  },
];

const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-PK")}`;

function CheckoutStepper() {
  const steps = [
    { number: "1", title: "Cart" },
    { number: "2", title: "Checkout" },
    { number: "3", title: "Confirmation" },
  ];

  return (
    <Stack gap="sm">
      <Row align="center" gap="xs">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <Box
              width={32}
              height={32}
              radius="full"
              backgroundColor={index <= 1 ? GREEN : BORDER}
              align="center"
              justify="center"
            >
              <Body color={index <= 1 ? WHITE : MUTED} weight="semibold">
                {index < 1 ? "✓" : step.number}
              </Body>
            </Box>

            {index < steps.length - 1 && (
              <Box
                flex={1}
                height={3}
                radius="full"
                backgroundColor={index === 0 ? GREEN : BORDER}
              />
            )}
          </React.Fragment>
        ))}
      </Row>

      <Row justify="between">
        {steps.map((step, index) => (
          <Caption key={step.number} color={index === 1 ? GREEN : MUTED}>
            {step.title}
          </Caption>
        ))}
      </Row>
    </Stack>
  );
}

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Row align="center" gap="sm">
      <Box
        width={36}
        height={36}
        radius="full"
        backgroundColor={LIGHT_GREEN}
        align="center"
        justify="center"
      >
        <Body color={GREEN} weight="bold">
          {number}
        </Body>
      </Box>

      <Stack flex={1} gap="2xs">
        <Heading variant="h3" color={DARK}>
          {title}
        </Heading>
        <Caption color={MUTED}>{subtitle}</Caption>
      </Stack>
    </Row>
  );
}

function FormField({
  label,
  placeholder,
  value,
  onChangeText,
  type = "text",
  required = false,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  type?: "text" | "email" | "number" | "tel";
  required?: boolean;
}) {
  return (
    <Stack flex={1} gap="xs">
      <Body color={DARK} weight="semibold">
        {label}
        {required ? <Body color={RED}> *</Body> : null}
      </Body>

      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        type={type}
        required={required}
        focusBorderColor={GREEN}
      />
    </Stack>
  );
}

function RadioOption({
  selected,
  title,
  description,
  price,
  onPress,
}: {
  selected: boolean;
  title: string;
  description: string;
  price?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      width="100%"
      padding="md"
      radius="md"
      backgroundColor={selected ? LIGHT_GREEN : BG}
      onPress={onPress}
    >
      <Row align="center" gap="sm">
        <Box
          width={20}
          height={20}
          radius="full"
          borderWidth={selected ? 6 : 1}
          borderColor={selected ? GREEN : "#C8D1CA"}
        />

        <Stack flex={1} gap="2xs">
          <Body color={DARK} weight="semibold">
            {title}
          </Body>
          <Caption color={MUTED}>{description}</Caption>
        </Stack>

        {price ? (
          <Body color={DARK} weight="semibold">
            {price}
          </Body>
        ) : null}
      </Row>
    </Pressable>
  );
}

function ProductSummary({ item }: { item: CheckoutProduct }) {
  return (
    <Row align="center" gap="sm">
      <Box width={68} radius="md">
        <Image
          source={{ uri: item.image }}
          width="100%"
          height={68}
          resizeMode="cover"
        />
      </Box>

      <Stack flex={1} gap="2xs">
        <Body color={DARK} weight="semibold">
          {item.name}
        </Body>
        <Caption color={MUTED}>{item.brand}</Caption>
        <Caption color={MUTED}>
          {item.description} · Qty: {item.quantity}
        </Caption>
      </Stack>

      <Body color={DARK} weight="semibold">
        {formatPrice(item.price * item.quantity)}
      </Body>
    </Row>
  );
}

export default function CheckoutPage({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;
  const isMobile = width < 600;

  const [products] = useState(initialProducts);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  const [sameBillingAddress, setSameBillingAddress] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("standard");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = useMemo(
    () =>
      products.reduce((total, item) => total + item.price * item.quantity, 0),
    [products],
  );

  const deliveryFee = deliveryMethod === "express" ? 350 : 150;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + deliveryFee - discount;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "HEALTH10") {
      setPromoApplied(true);
      setPromoMessage("Promo code applied! You saved 10%.");
    } else {
      setPromoApplied(false);
      setPromoMessage("Invalid promo code. Try HEALTH10.");
    }
  };

  if (orderPlaced) {
    return (
      <View
        flex={1}
        backgroundColor={BG}
        padding="xl"
        align="center"
        justify="center"
      >
        <Box
          width="100%"
          backgroundColor={WHITE}
          radius="lg"
          padding="2xl"
          align="center"
        >
          <Box
            width={76}
            height={76}
            radius="full"
            backgroundColor={LIGHT_GREEN}
            align="center"
            justify="center"
          >
            <Heading variant="h1" color={GREEN}>
              ✓
            </Heading>
          </Box>

          <Stack align="center" gap="sm">
            <Heading variant="h2" color={DARK}>
              Order placed!
            </Heading>

            <Body color={MUTED} textAlign="center">
              Thank you for your order. Your order has been successfully
              submitted.
            </Body>

            <Box width="100%" backgroundColor={BG} radius="md" padding="lg">
              <Caption color={MUTED}>Order total</Caption>
              <Heading variant="h2" color={GREEN}>
                {formatPrice(total)}
              </Heading>
              <Caption color={MUTED}>
                Payment:{" "}
                {paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : paymentMethod === "card"
                    ? "Credit / Debit Card"
                    : "Bank Transfer"}
              </Caption>
            </Box>

            <Pressable
              backgroundColor={GREEN}
              radius="md"
              padding="md"
              onPress={() => setOrderPlaced(false)}
            >
              <Body color={WHITE} weight="semibold">
                Continue shopping
              </Body>
            </Pressable>
          </Stack>
        </Box>
      </View>
    );
  }

  return (
    <View flex={1} backgroundColor={BG} marginTop={20}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Stack
          width="100%"
          alignSelf="center"
          padding={isMobile ? "md" : "xl"}
          gap="xl"
        >
          {/* Page Header */}
          <Stack gap="md">
            <Heading variant="h1" color={DARK}>
              Checkout
            </Heading>

            <Caption color={MUTED}>
              Complete your details to place your order.
            </Caption>

            <CheckoutStepper />
          </Stack>

          <Divider color={BORDER} />

          <Row width="100%" align="start" gap="lg" wrap>
            {/* Left Column */}
            <Stack flex={isDesktop ? 1.7 : 1} gap="lg">
              {/* Contact Information */}
              <Box
                width="100%"
                backgroundColor={WHITE}
                radius="md"
                padding={isMobile ? "md" : "lg"}
              >
                <Stack gap="lg">
                  <SectionHeading
                    number="1"
                    title="Contact Information"
                    subtitle="Where we can send your order updates."
                  />

                  <FormField
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChangeText={setFullName}
                    required
                  />

                  <Row gap="md" wrap>
                    <FormField
                      label="Email Address"
                      placeholder="example@email.com"
                      value={email}
                      onChangeText={setEmail}
                      type="email"
                      required
                    />

                    <FormField
                      label="Phone Number"
                      placeholder="03XX XXXXXXX"
                      value={phone}
                      onChangeText={setPhone}
                      type="tel"
                      required
                    />
                  </Row>
                </Stack>
              </Box>

              {/* Shipping Address */}
              <Box
                width="100%"
                backgroundColor={WHITE}
                radius="md"
                padding={isMobile ? "md" : "lg"}
              >
                <Stack gap="lg">
                  <SectionHeading
                    number="2"
                    title="Shipping Address"
                    subtitle="Where should we deliver your order?"
                  />

                  <FormField
                    label="Street Address"
                    placeholder="House number, street, area"
                    value={address}
                    onChangeText={setAddress}
                    required
                  />

                  <Row gap="md" wrap>
                    <FormField
                      label="City"
                      placeholder="Enter your city"
                      value={city}
                      onChangeText={setCity}
                      required
                    />

                    <FormField
                      label="Postal Code"
                      placeholder="e.g. 38000"
                      value={postalCode}
                      onChangeText={setPostalCode}
                      type="number"
                    />
                  </Row>

                  <Stack gap="xs">
                    <Body color={DARK} weight="semibold">
                      Order Notes (Optional)
                    </Body>

                    <Input
                      value={orderNotes}
                      onChangeText={setOrderNotes}
                      placeholder="Any special delivery instructions?"
                      focusBorderColor={GREEN}
                    />
                  </Stack>

                  <Checkbox
                    checked={sameBillingAddress}
                    onChange={setSameBillingAddress}
                    label="Billing address is the same as shipping address"
                    checkedColor={GREEN}
                  />
                </Stack>
              </Box>

              {/* Delivery Method */}
              <Box
                width="100%"
                backgroundColor={WHITE}
                radius="md"
                padding={isMobile ? "md" : "lg"}
              >
                <Stack gap="lg">
                  <SectionHeading
                    number="3"
                    title="Delivery Method"
                    subtitle="Choose your preferred delivery option."
                  />

                  <Stack gap="sm">
                    <RadioOption
                      selected={deliveryMethod === "standard"}
                      title="Standard Delivery"
                      description="Estimated delivery in 3–5 business days"
                      price="Rs. 150"
                      onPress={() => setDeliveryMethod("standard")}
                    />

                    <RadioOption
                      selected={deliveryMethod === "express"}
                      title="Express Delivery"
                      description="Estimated delivery in 1–2 business days"
                      price="Rs. 350"
                      onPress={() => setDeliveryMethod("express")}
                    />
                  </Stack>
                </Stack>
              </Box>

              {/* Payment Method */}
              <Box
                width="100%"
                backgroundColor={WHITE}
                radius="md"
                padding={isMobile ? "md" : "lg"}
              >
                <Stack gap="lg">
                  <SectionHeading
                    number="4"
                    title="Payment Method"
                    subtitle="Select your preferred payment method."
                  />

                  <Stack gap="sm">
                    <RadioOption
                      selected={paymentMethod === "cod"}
                      title="Cash on Delivery"
                      description="Pay when your order arrives."
                      onPress={() => setPaymentMethod("cod")}
                    />

                    <RadioOption
                      selected={paymentMethod === "card"}
                      title="Credit / Debit Card"
                      description="Pay securely using your bank card."
                      onPress={() => setPaymentMethod("card")}
                    />

                    <RadioOption
                      selected={paymentMethod === "bank"}
                      title="Bank Transfer"
                      description="Transfer payment directly to our bank."
                      onPress={() => setPaymentMethod("bank")}
                    />
                  </Stack>

                  {paymentMethod === "card" && (
                    <Box backgroundColor={BG} radius="md" padding="md">
                      <Caption color={MUTED}>
                        Card payment is currently a demo option. Connect a
                        payment gateway to process card payments.
                      </Caption>
                    </Box>
                  )}

                  {paymentMethod === "bank" && (
                    <Box backgroundColor={BG} radius="md" padding="md">
                      <Caption color={MUTED}>
                        Bank transfer instructions will be provided after order
                        confirmation.
                      </Caption>
                    </Box>
                  )}
                </Stack>
              </Box>
            </Stack>

            {/* Right Column */}
            <Stack width={isDesktop ? "36%" : "100%"} gap="lg">
              <Box
                width="100%"
                backgroundColor={WHITE}
                radius="md"
                padding={isMobile ? "md" : "lg"}
              >
                <Stack gap="lg">
                  <Heading variant="h3" color={DARK}>
                    Order Summary
                  </Heading>

                  <Stack gap="md">
                    {products.map((item) => (
                      <ProductSummary key={item.id} item={item} />
                    ))}
                  </Stack>

                  <Divider color={BORDER} />

                  {/* Promo Code */}
                  <Stack gap="sm">
                    <Body color={DARK} weight="semibold">
                      Promo Code
                    </Body>

                    <Row align="center" gap="sm">
                      <Box flex={1}>
                        <Input
                          value={promoCode}
                          onChangeText={setPromoCode}
                          placeholder="Enter promo code"
                          focusBorderColor={GREEN}
                        />
                      </Box>

                      <Pressable
                        backgroundColor={GREEN}
                        radius="md"
                        padding="md"
                        onPress={applyPromo}
                      >
                        <Body color={WHITE} weight="semibold">
                          Apply
                        </Body>
                      </Pressable>
                    </Row>

                    {promoMessage !== "" && (
                      <Caption color={promoApplied ? GREEN : RED}>
                        {promoMessage}
                      </Caption>
                    )}

                    {promoApplied && (
                      <Pressable
                        onPress={() => {
                          setPromoApplied(false);
                          setPromoCode("");
                          setPromoMessage("");
                        }}
                      >
                        <Caption color={RED}>Remove promo code</Caption>
                      </Pressable>
                    )}
                  </Stack>

                  <Divider color={BORDER} />

                  {/* Price Details */}
                  <Stack gap="md">
                    <Row justify="between">
                      <Body color={MUTED}>Subtotal</Body>
                      <Body color={DARK} weight="semibold">
                        {formatPrice(subtotal)}
                      </Body>
                    </Row>

                    <Row justify="between">
                      <Body color={MUTED}>Delivery Fee</Body>
                      <Body color={DARK} weight="semibold">
                        {formatPrice(deliveryFee)}
                      </Body>
                    </Row>

                    {promoApplied && (
                      <Row justify="between">
                        <Body color={MUTED}>Promo Discount</Body>
                        <Body color={GREEN} weight="semibold">
                          -{formatPrice(discount)}
                        </Body>
                      </Row>
                    )}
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

                  <Checkbox
                    checked={acceptedTerms}
                    onChange={setAcceptedTerms}
                    label="I agree to the terms and conditions."
                    checkedColor={GREEN}
                  />

                  {errorMessage !== "" && (
                    <Box backgroundColor="#FDECEC" radius="md" padding="sm">
                      <Caption color={RED}>{errorMessage}</Caption>
                    </Box>
                  )}

                  <Pressable
                    width="100%"
                    backgroundColor={GREEN}
                    radius="md"
                    padding="md"
                    align="center"
                    onPress={() => nav.push("ConfirmCheckout")}
                  >
                    <Body color={WHITE} weight="semibold">
                      Place Order · {formatPrice(total)}
                    </Body>
                  </Pressable>

                  <Caption color={MUTED} textAlign="center">
                    Your order details will be confirmed before processing.
                  </Caption>
                </Stack>
              </Box>

              {/* Trust Information */}
              <Box
                width="100%"
                backgroundColor={LIGHT_GREEN}
                radius="md"
                padding="lg"
              >
                <Stack gap="md">
                  <Row align="center" gap="sm">
                    <Body color={GREEN} weight="bold">
                      ✓
                    </Body>
                    <Stack flex={1} gap="2xs">
                      <Body color={DARK} weight="semibold">
                        Secure Checkout
                      </Body>
                      <Caption color={MUTED}>
                        Your information is handled securely.
                      </Caption>
                    </Stack>
                  </Row>

                  <Divider color="#D5E7D5" />

                  <Row align="center" gap="sm">
                    <Body color={GREEN} weight="bold">
                      ✓
                    </Body>
                    <Stack flex={1} gap="2xs">
                      <Body color={DARK} weight="semibold">
                        Quality Products
                      </Body>
                      <Caption color={MUTED}>
                        Carefully selected pharmacy products.
                      </Caption>
                    </Stack>
                  </Row>

                  <Divider color="#D5E7D5" />

                  <Row align="center" gap="sm">
                    <Body color={GREEN} weight="bold">
                      ✓
                    </Body>
                    <Stack flex={1} gap="2xs">
                      <Body color={DARK} weight="semibold">
                        Customer Support
                      </Body>
                      <Caption color={MUTED}>
                        We're here to help with your order.
                      </Caption>
                    </Stack>
                  </Row>
                </Stack>
              </Box>
            </Stack>
          </Row>
        </Stack>
      </ScrollView>
    </View>
  );
}
