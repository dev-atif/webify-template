import React from "react";
import {
  Screen,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Button,
  Divider,
  BottomTabNavHelper,
  useTheme,
  View,
} from "@groooh/react-native-webify";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@groooh/react-native-webify/icons";

export default function PaymentMethodScreen({
  nav,
}: {
  nav: BottomTabNavHelper;
}) {
  const { bg, colors, text, border } = useTheme();

  const handleConfirm = () => {
    console.log("Payment confirmed");
  };

  return (
    <View backgroundColor={colors.primary[500]}>
      <Stack flex={1} gap="none" paddingY="lg">
        {/* Payment card details */}
        <Stack paddingX="lg" gap="lg" >
          {/* Back button */}
          <Pressable onPress={() => nav.pop()}>
            <ChevronLeftIcon color={colors.light} />
          </Pressable>

          <Heading variant="h1" color={colors.light}>
            Payment Method
          </Heading>

          {/* Card type */}
          <Stack gap="md" paddingY="md">
            <Row align="center" justify="between">
              <Body color={colors.light} weight="semibold">
                Mastercard
              </Body>

              <Pressable onPress={() => console.log("Change payment method")}>
                <Box
                  paddingX="md"
                  paddingY="2xs"
                  radius="full"
                  borderWidth={1}
                  borderColor={colors.light}
                >
                  <Caption color={colors.light}>Change</Caption>
                </Box>
              </Pressable>
            </Row>

            {/* Card number */}
            <Stack gap="sm">
              <Row align="center" justify="between">
                <Body color={colors.light}>Card Number</Body>
                <Body color="#A8BCD0">8364 9375 0930 7302</Body>
              </Row>
              <Divider />
            </Stack>

            {/* Card holder */}
            <Stack gap="sm">
              <Row align="center" justify="between">
                <Body color={colors.light}>Card Holder</Body>
                <Body color="#A8BCD0">Zubaedah Valcova</Body>
              </Row>
              <Divider />
            </Stack>

            {/* Expiry and CVC */}
            <Row gap="md">
              <Box flex={1}>
                <Stack gap="sm" flex={1}>
                  <Row align="center" justify="between">
                    <Body color={colors.light}>Expires</Body>
                    <Body color="#A8BCD0">22 / 20</Body>
                  </Row>
                  <Divider />
                </Stack>
              </Box>

              <Box flex={1}>
                <Stack gap="sm" flex={1}>
                  <Row align="center" justify="between">
                    <Body color={colors.light}>CVC</Body>
                    <Body color="#A8BCD0">847</Body>
                  </Row>
                  <Divider />
                </Stack>
              </Box>
            </Row>
          </Stack>
        </Stack>

        {/* Customer information and total */}
        <Box flex={1} bg={bg.surface} radius="lg" padding="lg">
          <Stack flex={1} gap="none">
            {/* Your Information */}
            <Stack gap="md">
              <Body color={text.primary} weight="bold">
                Your Information
              </Body>

              <Row align="center" justify="between">
                <Body color={text.primary}>Full Name</Body>
                <Body color={text.secondary}>Bruno Malik</Body>
              </Row>

              <Divider />

              <Row align="center" justify="between">
                <Body color={text.primary}>Phone Number</Body>
                <Body color={text.secondary}>0822 3344 5768</Body>
              </Row>

              <Divider />

              <Row align="center" justify="between">
                <Body color={text.primary}>Email</Body>
                <Body color={text.secondary}>bruno@mail.com</Body>
              </Row>

              <Divider />
            </Stack>

            <Box flex={1} />

            {/* Total summary */}
            <Box padding="md" radius="md" bg={bg.canvas}>
              <Row align="center" justify="between">
                <Body color={text.primary}>Total</Body>
                <Body color={text.primary} weight="bold">
                  $15.75
                </Body>
              </Row>

              <Caption color={text.secondary}>4 services</Caption>
            </Box>

            {/* Confirm button */}
            <Box marginTop={10}>
              <Button
                variant="primary"
                size="lg"
                radius="md"
                onPress={handleConfirm}
              >
                Confirm
              </Button>
            </Box>
          </Stack>
        </Box>
      </Stack>
    </View>
  );
}
