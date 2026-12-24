import React, { useState } from "react";
import Svg, { Path } from "react-native-svg";

import {
  Stack,
  Row,
  Card,
  Heading,
  Body,
  Button,
  Input,
  Box,
  Pressable,
  useTheme,
  BottomTabNavHelper,
  Modal,
  BottomSheet,
  Screen,
  Grid,
} from "@groooh/react-native-webify";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@groooh/react-native-webify/icons";

type PaymentScreenProps = {
  nav: BottomTabNavHelper;
};

type PaymentMethod = {
  id: string;
  name: string;
  description: string;
};

const INITIAL_METHODS: PaymentMethod[] = [
  {
    id: "cash",
    name: "Cash on Delivery",
    description: "Pay when your order arrives.",
  },
  {
    id: "card",
    name: "Credit Card",
    description: "Pay securely using your credit or debit card.",
  },
  {
    id: "paypal",
    name: "Paypal",
    description: "Pay using your PayPal account.",
  },
];

const SUBTOTAL = 374;
const DELIVERY_FEE = 8;
const TOTAL = SUBTOTAL + DELIVERY_FEE;

function BagIcon({ color }: { color: string }) {
  return (
    <Svg width={25} height={25} viewBox="0 0 24 24">
      <Path
        d="M5 8h14l1 13H4L5 8Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

function PlusIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M12 5v14M5 12h14"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function PaymentScreen({ nav }: PaymentScreenProps) {
  const { bg, text, border } = useTheme();
 
  const [methods, setMethods] = useState<PaymentMethod[]>(INITIAL_METHODS);

  const [selectedMethod, setSelectedMethod] = useState("cash");

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");

  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);

  const [sheetMode, setSheetMode] = useState<"details" | "add">("details");

  const [cardModalVisible, setCardModalVisible] = useState(false);

  const [confirmationVisible, setConfirmationVisible] = useState(false);

  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const selectedPayment = methods.find(
    (method) => method.id === selectedMethod,
  );

  const openPaymentDetails = (methodId: string) => {
    setSelectedMethod(methodId);
    setSheetMode("details");
    setBottomSheetVisible(true);
  };

  const openAddMethods = () => {
    setSheetMode("add");
    setBottomSheetVisible(true);
  };

  const addPaypal = () => {
    const exists = methods.some((method) => method.id === "paypal");

    if (!exists) {
      setMethods((current) => [
        ...current,
        {
          id: "paypal",
          name: "Paypal",
          description: "Pay using your PayPal account.",
        },
      ]);
    }

    setSelectedMethod("paypal");
    setBottomSheetVisible(false);
  };

  const saveCard = () => {
    if (
      !cardHolder.trim() ||
      !cardNumber.trim() ||
      !expiry.trim() ||
      !cvv.trim()
    ) {
      return;
    }

    const lastFour = cardNumber.replace(/\s/g, "").slice(-4);

    const newCard: PaymentMethod = {
      id: `card-${Date.now()}`,
      name: `Card ending ${lastFour}`,
      description: `Cardholder: ${cardHolder}`,
    };

    setMethods((current) => [
      ...current.filter((method) => method.id !== "card"),
      newCard,
    ]);

    setSelectedMethod(newCard.id);
    setCardModalVisible(false);
    setCardHolder("");
    setCardNumber("");
    setExpiry("");
    setCvv("");
  };

  const handleApplyCoupon = () => {
    if (!coupon.trim()) return;
    setAppliedCoupon(coupon.trim().toUpperCase());
  };
 const paymentMethods = [
   {
     title: "Credit / Debit Card",
     description: "Visa, Mastercard and other cards",
     onPress: () => {
       setBottomSheetVisible(false);
       setCardModalVisible(true);
     },
     background: text.brand,
   },
   {
     title: "Paypal",
     description: "Connect your PayPal payment",
     onPress: addPaypal,
     background: bg.surface,
   },
   {
     title: "Cash on Delivery",
     description: "Pay when your order arrives",
     onPress: () => {
       setBottomSheetVisible(false);
       setSelectedMethod("cash");
     },
     background: bg.surface,
   },
 ];

  return (
    <Screen>
      <Stack flex={1} padding="md" gap="lg">
        <Row align="center" justify="between">
          <Pressable onPress={() => nav.pop()}>
            <Box padding="xs">
              <ChevronLeftIcon color={text.primary} />
            </Box>
          </Pressable>

          <Heading variant="h1" size="2xl" color={text.primary}>
            Payment
          </Heading>

          <Box padding="xs">
            <BagIcon color={text.primary} />
          </Box>
        </Row>

        {/* Payment methods */}
        <Stack gap="md">
          {methods.map((method) => {
            const isSelected = selectedMethod === method.id;

            return (
              <Pressable
                key={method.id}
                onPress={() => openPaymentDetails(method.id)}
              >
                <Card
                  bg={isSelected ? text.brand : bg.surface}
                  radius="lg"
                  padding="md"
                  elevation={0}
                >
                  <Row align="center" justify="between">
                    <Body
                      color={isSelected ? "#FFFFFF" : text.primary}
                      weight="medium"
                    >
                      {method.name}
                    </Body>

                    <ChevronRightIcon
                      color={isSelected ? "#FFFFFF" : text.primary}
                    />
                  </Row>
                </Card>
              </Pressable>
            );
          })}

          <Button
            variant="outline"
            onPress={openAddMethods}
            borderColor={border.default}
            textColor={text.primary}
            radius="2xl"
            size="lg"
          >
            <Row align="center" justify="center" gap="sm">
              <Box
                width={30}
                height={30}
                radius="full"
                bg={text.brand}
                align="center"
                justify="center"
              >
                <PlusIcon color="#FFFFFF" />
              </Box>

              <Body color={text.primary} weight="medium">
                add new methods
              </Body>
            </Row>
          </Button>
        </Stack>

        {/* Push summary toward bottom */}
        <Box flex={1} />

        {/* Coupon input */}
        <Row align="center" gap="sm">
          <Box flex={1}>
            <Input
              value={coupon}
              onChangeText={setCoupon}
              placeholder="Enter your code"
              borderColor={border.default}
              height={45}
            />
          </Box>

          <Button
            backgroundColor={text.brand}
            textColor="#FFFFFF"
            radius="lg"
            onPress={handleApplyCoupon}
          >
            Apply
          </Button>
        </Row>

        {appliedCoupon ? (
          <Body color={text.success}>Coupon entered: {appliedCoupon}</Body>
        ) : null}

        {/* Order summary */}
        <Stack gap="md">
          <Row align="center" justify="between">
            <Body color={text.primary}>Subtotal</Body>

            <Heading variant="h1" size="lg" color={text.primary}>
              $ {SUBTOTAL.toFixed(2)}
            </Heading>
          </Row>

          <Row align="center" justify="between">
            <Body color={text.primary}>Delivery fee</Body>

            <Heading variant="h1" size="lg" color={text.primary}>
              $ {DELIVERY_FEE.toFixed(2)}
            </Heading>
          </Row>

          {/* Dashed divider */}
          <Row align="center" gap="xs">
            {Array.from({ length: 35 }).map((_, index) => (
              <Box key={index} flex={1} height={1} bg={border.default} />
            ))}
          </Row>

          <Row align="center" justify="between">
            <Body color={text.primary}>Total</Body>

            <Heading variant="h1" size="xl" color={text.primary}>
              $ {TOTAL.toFixed(2)}
            </Heading>
          </Row>
        </Stack>

        {/* Checkout */}
        <Button
          backgroundColor={text.brand}
          textColor="#FFFFFF"
          radius="lg"
          onPress={() => setConfirmationVisible(true)}
        >
          Checkout
        </Button>

        {/* Payment details / add method bottom sheet */}
        <BottomSheet
          visible={bottomSheetVisible}
          onClose={() => setBottomSheetVisible(false)}
          title={sheetMode === "add" ? "Add payment method" : "Payment details"}
        >
          {sheetMode === "details" ? (
            <Stack gap="lg">
              <Stack gap="xs">
                <Heading variant="h1" size="xl" color={text.primary}>
                  {selectedPayment?.name}
                </Heading>

                <Body color={text.secondary}>
                  {selectedPayment?.description}
                </Body>
              </Stack>

              <Card bg={bg.surface} radius="lg" padding="md" elevation={0}>
                <Row align="center" justify="between">
                  <Body color={text.secondary}>Order total</Body>

                  <Heading variant="h1" size="lg" color={text.primary}>
                    $ {TOTAL.toFixed(2)}
                  </Heading>
                </Row>
              </Card>

              <Button
                backgroundColor={text.brand}
                textColor="#FFFFFF"
                radius="lg"
                onPress={() => setBottomSheetVisible(false)}
              >
                Select this method
              </Button>
            </Stack>
          ) : (
            <Stack gap="md">
              <Body color={text.secondary}>
                Choose how you would like to pay for your order.
              </Body>

              <Grid columns={{ base: 1, md: 2, lg: 3 }} gap={12}>
                {paymentMethods.map((method) => (
                  <Pressable key={method.title} onPress={method.onPress}>
                    <Card
                      bg={text.brand}
                      radius="lg"
                      padding="md"
                      elevation={2}
                    >
                      <Row align="center" justify="between">
                        <Stack gap="xs">
                          <Body color={text.primary} weight="bold">
                            {method.title}
                          </Body>

                          <Body color={text.primary}>
                            {method.description}
                          </Body>
                        </Stack>

                        <ChevronRightIcon color={text.primary} />
                      </Row>
                    </Card>
                  </Pressable>
                ))}
              </Grid>
            </Stack>
          )}
        </BottomSheet>

        {/* Add card modal */}
        <Modal
          visible={cardModalVisible}
          onClose={() => setCardModalVisible(false)}
          title="Add new card"
        >
          <Stack gap="md">
            <Body color={text.secondary}>
              Enter your card details to add a new payment method.
            </Body>

            <Stack gap="xs">
              <Body color={text.primary}>Cardholder name</Body>
              <Input
                value={cardHolder}
                onChangeText={setCardHolder}
                placeholder="Name on card"
              />
            </Stack>

            <Stack gap="xs">
              <Body color={text.primary}>Card number</Body>
              <Input
                value={cardNumber}
                onChangeText={setCardNumber}
                placeholder="1234 5678 9012 3456"
              />
            </Stack>

            <Row gap="sm">
              <Box flex={1}>
                <Stack gap="xs">
                  <Body color={text.primary}>Expiry date</Body>
                  <Input
                    value={expiry}
                    onChangeText={setExpiry}
                    placeholder="MM/YY"
                  />
                </Stack>
              </Box>

              <Box flex={1}>
                <Stack gap="xs">
                  <Body color={text.primary}>CVV</Body>
                  <Input value={cvv} onChangeText={setCvv} placeholder="123" />
                </Stack>
              </Box>
            </Row>

            <Button
              backgroundColor={text.brand}
              textColor="#FFFFFF"
              radius="lg"
              onPress={saveCard}
            >
              Save Card
            </Button>
          </Stack>
        </Modal>

        {/* Order confirmation modal */}
        <Modal
          visible={confirmationVisible}
          onClose={() => setConfirmationVisible(false)}
          title="Confirm your order"
        >
          <Stack gap="md">
            <Heading variant="h1" size="xl" color={text.brand}>
              Ready to checkout?
            </Heading>

            <Body color={text.secondary}>
              Your selected payment method is{" "}
              {selectedPayment?.name ?? "your saved card"}.
            </Body>

            <Card bg={bg.surface} radius="lg" padding="md" elevation={0}>
              <Row align="center" justify="between">
                <Body color={text.primary}>Total amount</Body>

                <Heading variant="h1" size="xl" color={text.brand}>
                  $ {TOTAL.toFixed(2)}
                </Heading>
              </Row>
            </Card>

            <Button
              backgroundColor={text.brand}
              textColor="#FFFFFF"
              radius="lg"
              onPress={() => {
                setConfirmationVisible(false);
                nav.push("PaymentSuccess");
              }}
            >
              Place Order
            </Button>

            <Button
              variant="outline"
              onPress={() => setConfirmationVisible(false)}
            >
              Cancel
            </Button>
          </Stack>
        </Modal>
      </Stack>
    </Screen>
  );
}

export default PaymentScreen;
