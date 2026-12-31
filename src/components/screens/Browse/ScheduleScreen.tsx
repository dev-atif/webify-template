import React, { useState } from "react";
import { Platform, useWindowDimensions } from "react-native";

import {
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Button,
  Divider,
  Calendar,
  Switch,
  Grid,
  BottomTabNavHelper,
  useTheme,
  FlatList,
  View,
} from "@groooh/react-native-webify";

import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";

const availableTimes = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export default function ScheduleScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { bg, colors, text, border } = useTheme();
  const { width, height } = useWindowDimensions();

  const isLargeScreen = Platform.OS === "web" && width >= 763;

  const [selectedDate, setSelectedDate] = useState("2026-12-30");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [pickupDelivery, setPickupDelivery] = useState(true);

  const unavailableTimes = ["12:00 PM"];

  return (
    <View bg={bg.surface} padding={"md"} radius="lg" marginTop={20}>
      {/* MAIN SCHEDULE CONTENT */}
      <Stack
        width="100%"
        height={isLargeScreen ? Math.max(height - 200, 0) : undefined}
        align={isLargeScreen ? "center" : "stretch"}
        justify={isLargeScreen ? "center" : "start"}
      >
        <Box width={isLargeScreen ? 1100 : "100%"}>
          <Stack gap="md" padding={isLargeScreen ? "lg" : "none"} width="100%">
            {/* Back button */}
            <Pressable onPress={() => nav.pop()}>
              <ChevronLeftIcon color={text.primary} />
            </Pressable>

            {/* Calendar and scheduling options */}
            <Grid columns={{ base: 1, lg: 2 }} gap="lg">
              {/* Calendar */}
              <Box>
                <Calendar
                  variant="inline"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  backgroundColor={bg.surface}
                  selectedDayColor={colors.primary[500]}
                  todayColor={colors.primary[500]}
                  headerColor={text.primary}
                />
              </Box>

              {/* Available time and options */}
              <Stack gap="2xl" width="100%">
                <Stack gap="md" width="100%">
                  <Heading variant="h4" color={text.primary}>
                    Available Time
                  </Heading>

                  <FlatList
                    horizontal
                    gap="sm"
                    showsHorizontalScrollIndicator={false}
                    data={availableTimes}
                    keyExtractor={(item) => item}
                    renderItem={({ item: time }) => {
                      const selected = selectedTime === time;
                      const unavailable = unavailableTimes.includes(time);

                      return (
                        <Pressable
                          disabled={unavailable}
                          onPress={() => setSelectedTime(time)}
                        >
                          <Box
                            width={125}
                            paddingX="sm"
                            paddingY="sm"
                            radius="full"
                            borderWidth={1}
                            align="center"
                            borderColor={
                              selected ? colors.primary[500] : border.default
                            }
                            bg={selected ? colors.primary[500] : bg.surface}
                          >
                            <Caption
                              color={
                                selected
                                  ? colors.light
                                  : unavailable
                                    ? text.secondary
                                    : text.brand
                              }
                            >
                              {time.replace(" ", "\u00A0")}
                            </Caption>
                          </Box>
                        </Pressable>
                      );
                    }}
                  />
                </Stack>

                <Stack gap="md">
                  <Heading variant="h4" color={text.primary}>
                    Option
                  </Heading>

                  <Row align="center" justify="between">
                    <Body color={text.primary}>Use pickup and delivery</Body>

                    <Switch
                      checked={pickupDelivery}
                      onChange={setPickupDelivery}
                      thumbColor={colors.light}
                    />
                  </Row>

                  <Divider />
                </Stack>
              </Stack>
            </Grid>
          </Stack>
        </Box>
      </Stack>

      {/* NEXT BUTTON */}
      <Box padding="lg" width="100%" align="center">
        <Box width={isLargeScreen ? "30%" : "100%"}>
          <Button
            variant="primary"
            size="lg"
            radius="md"
            onPress={() => {
              nav.push("ReviewBookingScreen");
            }}
          >
            Next
          </Button>
        </Box>
      </Box>
    </View>
  );
}
