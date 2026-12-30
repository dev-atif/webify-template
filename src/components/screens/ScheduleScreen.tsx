import React, { useState } from "react";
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
  Calendar,
  Switch,
  Grid,
  BottomTabNavHelper,
  useTheme,
  FlatList,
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

  const [selectedDate, setSelectedDate] = useState("2026-12-30");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [pickupDelivery, setPickupDelivery] = useState(true);

  const unavailableTimes = ["12:00 PM"];

  return (
    <Screen padding="none">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Stack paddingX="lg" gap="lg">
          {/* Back button */}
          <Pressable onPress={() => nav.pop()}>
            <ChevronLeftIcon color={text.primary} />
          </Pressable>

          {/* Responsive content */}
          <Grid columns={{ base: 1, lg: 2 }} gap="lg">
            {/* Left column: Calendar */}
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

            {/* Right column: Available time and options */}
            <Stack gap="2xl">
              {/* Available time */}
              <Stack gap="md">
                <Heading variant="h4" color={text.primary}>
                  Available Time
                </Heading>

                <FlatList
                  horizontal
                  gap={"sm"}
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
                          paddingX="md"
                          paddingY="sm"
                          radius="full"
                          borderWidth={1}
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
                            {time}
                          </Caption>
                        </Box>
                      </Pressable>
                    );
                  }}
                />
              </Stack>

              {/* Options */}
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
      </ScrollView>

      {/* Bottom button */}
      <Box padding="lg">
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
    </Screen>
  );
}
