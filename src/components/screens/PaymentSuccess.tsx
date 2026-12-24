import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

import {
  Box,
  Stack,
  Heading,
  Body,
  Button,
  useTheme,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";

// --------------------------------------------------
// SUCCESS ICON
// --------------------------------------------------

const PaymentSuccessIcon = () => {
  const { text } = useTheme();

  return (
    <Box width={190} height={190} align="center" justify="center">
      <Svg width="190" height="190" viewBox="0 0 190 190">
        {/* Dashed outer circle */}
        <Circle
          cx="95"
          cy="95"
          r="90"
          stroke={text.primary}
          strokeWidth="1"
          strokeDasharray="7 8"
          fill="none"
        />

        {/* Filled success circle */}
        <Circle cx="95" cy="95" r="67" fill={text.brand} />

        {/* Check mark */}
        <Path
          d="M57 91 L87 115 L130 69"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    </Box>
  );
};

// --------------------------------------------------
// PAYMENT SUCCESS SCREEN
// --------------------------------------------------

type PaymentSuccessScreenProps = {
  nav: BottomTabNavHelper;
  onSeeInvoice?: () => void;
};

const PaymentSuccessScreen = ({
  nav,
  onSeeInvoice,
}: PaymentSuccessScreenProps) => {
  const { bg, text } = useTheme();

  const handleBackToHome = () => {
    nav.popToTop();
  };

  const handleSeeInvoice = () => {
    if (onSeeInvoice) {
      onSeeInvoice();
    } else {
      nav.push("Invoice");
    }
  };

  return (
    <Box flex={1} padding="lg">
      <Stack flex={1} justify="between" align="center">
        {/* SUCCESS CONTENT */}

        <Stack flex={1} justify="center" align="center" gap="lg">
          <PaymentSuccessIcon />

          <Stack align="center" gap="md">
            <Heading variant="h1" color={text.primary}>
              Payment Complete!
            </Heading>

            <Body color={text.primary} size="lg">
              Thanks for shopping with us! Your order is confirmed, and your
              fashion upgrade is on its way.
            </Body>
          </Stack>
        </Stack>

        <Stack gap="md">
          <Button
            onPress={handleBackToHome}
            backgroundColor={text.brand}
            textColor="#FFFFFF"
            radius="lg"
            size="lg"
            fullWidth
          >
            Back to Home
          </Button>

          <Button
            variant="outline"
            onPress={handleSeeInvoice}
            backgroundColor="transparent"
            borderColor={text.primary}
            textColor={text.primary}
            radius="lg"
            fullWidth
            size="lg"
          >
            See Invoice
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PaymentSuccessScreen;
