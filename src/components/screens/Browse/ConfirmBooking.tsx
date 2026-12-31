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
  ScrollView,
  Divider,
  useTheme,
  BottomTabNavHelper,
  Card,
  Grid,
  View,
} from "@groooh/react-native-webify";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@groooh/react-native-webify/icons";

const bookingServices = [
  { id: "tire-dressing", name: "Tire Dressing", price: 4.25 },
  { id: "dashboard-clean", name: "Dashboard Clean", price: 2.5 },
  { id: "trunk-vacuum", name: "Trunk Vacuum", price: 3.5 },
  { id: "rain-x-complete", name: "Rain-X Complete", price: 5.5 },
];

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export default function ReviewBookingScreen({
  nav,
}: {
  nav: BottomTabNavHelper;
}) {
  const { bg, colors, text, border } = useTheme();

  const total = bookingServices.reduce(
    (sum, service) => sum + service.price,
    0,
  );

  const handleConfirm = () => {
   nav.push("PaymentReview")
  };

  const ReviewSection = ({
    label,
    title,
    subtitle,
    onPress,
  }: {
    label: string;
    title: string;
    subtitle: string;
    onPress?: () => void;
  }) => (
    <Card
      onPress={onPress}
      elevation={0}
      padding="xs"
      backgroundColor="Transparent"
      borderWidth={0}
    >
      <Row align="center" justify="between" paddingY="md">
        <Stack gap="xs" flex={1}>
          <Caption color={text.secondary}>{label}</Caption>
          <Body color={text.primary} weight="semibold">
            {title}
          </Body>
          <Caption color={text.primary}>{subtitle}</Caption>
        </Stack>

        <ChevronRightIcon color={colors.gray[500]} />
      </Row>
    </Card>
  );

  return (
    <View marginTop={40} bg={bg.surface} radius="lg" paddingTop={10}>
      <Stack flex={1} gap="none">
        <ScrollView showsVerticalScrollIndicator={false}>
          <Stack paddingX="lg" gap="none">
            {/* Header */}
            <Pressable onPress={() => nav.pop()}>
              <ChevronLeftIcon color={text.primary} />
            </Pressable>

            <Box paddingY="md">
              <Heading variant="h1" color={text.primary}>
                Review Booking
              </Heading>
            </Box>

            {/* Date and Time */}
            <Grid columns={{ base: 1, sm: 1, md: 2, lg: 2 }} gap="md">
              {/* Date and Time */}
              <ReviewSection
                label="Date & Time"
                title="Monday, October 24"
                subtitle="10:00 AM"
                onPress={() => console.log("Edit date and time")}
              />

              {/* Car Wash */}
              <ReviewSection
                label="Car Wash"
                title="Newburgh Auto Spa"
                subtitle="Regular Car"
                onPress={() => console.log("Edit car wash")}
              />

              {/* Pickup Address */}
              <ReviewSection
                label="Pickup Address"
                title="Home"
                subtitle="43 Bourke Street, Newbridge NSW 837 Raffles ..."
                onPress={() => console.log("Edit pickup address")}
              />

              {/* Delivery Address */}
              <ReviewSection
                label="Delivery Address"
                title="Office"
                subtitle="842 Balona Street, Newbridge NSW 125 Rose P ..."
                onPress={() => console.log("Edit delivery address")}
              />
            </Grid>

            <Divider />

            {/* Payment Method */}
            <Pressable onPress={() => console.log("Edit payment method")}>
              <Row align="center" justify="between" paddingY="md">
                <Stack gap="xs" flex={1}>
                  <Caption color={text.secondary}>Payment Method</Caption>

                  <Row align="center" gap="md">
                    <Box
                      paddingX="sm"
                      paddingY="xs"
                      radius="md"
                      borderWidth={1}
                      borderColor={border.default}
                      bg={bg.surface}
                    >
                      <Body color={text.primary} weight="bold">
                         Pay
                      </Body>
                    </Box>

                    <Body color={text.primary} weight="semibold">
                      Apple Pay
                    </Body>
                  </Row>
                </Stack>

                <ChevronRightIcon />
              </Row>
            </Pressable>

            <Divider />

            {/* Services */}
            <Stack paddingY="md" gap="xs">
              <Caption color={text.secondary}>Services</Caption>

              <Body color={text.primary} weight="semibold">
                Washing Services
              </Body>

              {bookingServices.map((service) => (
                <Row
                  key={service.id}
                  align="center"
                  justify="between"
                  paddingY="2xs"
                >
                  <Body color={text.primary}>{service.name}</Body>

                  <Body color={text.primary}>{formatPrice(service.price)}</Body>
                </Row>
              ))}

              <Box>
                <Row align="center" justify="between">
                  <Body color={text.primary} weight="semibold">
                    Total
                  </Body>

                  <Body color={colors.primary[500]} weight="bold">
                    {formatPrice(total)}
                  </Body>
                </Row>
              </Box>
            </Stack>
          </Stack>
        </ScrollView>

        {/* Confirm button */}
        <Box padding="lg">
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
    </View>
  );
}
