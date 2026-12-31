import React from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  Screen,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  ScrollView,
  BottomTabNavHelper,
  useTheme,
  Image,
  Badge,
  Button,
} from "@groooh/react-native-webify";

import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";

export default function BookingDetailsScreen({
  nav,
}: {
  nav: BottomTabNavHelper;
}) {
  const { text } = useTheme();
  const { width } = useWindowDimensions();

  const isDesktop = Platform.OS === "web" && width >= 768;

  const handleCancel = () => {
    console.log("Cancel booking");
  };

  const handleCall = () => {
    console.log("Call Newburgh Auto Spa");
  };

  const handleEdit = () => {
    console.log("Edit booking date and time");
  };

  const handleMore = () => {
    console.log("More booking options");
  };

  return (
    <Box backgroundColor="#FFFFFF">
      <Stack flex={1} gap="none" width="100%" align="center">
        <Stack flex={1} width="100%" gap="none">
          <ScrollView showsVerticalScrollIndicator={false}>
            <Stack
              width="100%"
              paddingX={isDesktop ? "xl" : "md"}
              paddingTop="md"
              paddingBottom="lg"
              gap="xl"
            >
              {/* Header */}
              <Row align="center" justify="between">
                <Pressable padding="xs" onPress={() => nav.pop()}>
                  <ChevronLeftIcon color={text.primary} size={25} />
                </Pressable>

                <Pressable
                  padding="xs"
                  onPress={handleMore}
                  align="center"
                  justify="center"
                >
                  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                    <Circle cx="5" cy="12" r="1.7" fill="#333333" />
                    <Circle cx="12" cy="12" r="1.7" fill="#333333" />
                    <Circle cx="19" cy="12" r="1.7" fill="#333333" />
                  </Svg>
                </Pressable>
              </Row>

              {/* Business Information */}
              <Row align="center" gap="md">
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=300&h=300&fit=crop",
                  }}
                  width={72}
                  height={72}
                  resizeMode="cover"
                  radius="md"
                />

                <Stack flex={1} gap="xs">
                  <Heading variant="h3" color={text.primary}>
                    Newburgh Auto Spa
                  </Heading>

                  {/* Status Tag */}
                  <Row align="center">
                    <Box
                      backgroundColor="#E4F8EA"
                      radius="full"
                      paddingX="sm"
                      paddingY="2xs"
                    >
                      <Badge label="Active" variant="success" size="sm" />
                    </Box>
                  </Row>
                </Stack>

                {/* Call Button */}
                <Pressable
                  onPress={handleCall}
                  width={44}
                  height={44}
                  radius="full"
                  backgroundColor="#F0F6F8"
                  align="center"
                  justify="center"
                >
                  <Svg width={21} height={21} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M7.2 3.5L9.8 3L11.5 7.2L9.4 9.1C10.4 11.3 12.2 13.1 14.4 14.1L16.3 12L20.5 13.7L20 16.3C19.8 17.5 18.7 18.3 17.5 18.2C10.1 17.6 6.4 13.9 5.8 6.5C5.7 5.3 6.5 4.2 7.2 3.5Z"
                      stroke="#00506A"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </Pressable>
              </Row>

              {/* Date & Time */}
              <Stack gap="sm">
                <Row align="center" justify="between">
                  <Caption color="#85858A">Date &amp; Time</Caption>

                  <Pressable onPress={handleEdit} padding="xs">
                    <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M12 20H21"
                        stroke="#85858A"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                      />
                      <Path
                        d="M16.5 3.5C17.3 2.7 18.7 2.7 19.5 3.5C20.3 4.3 20.3 5.7 19.5 6.5L8 18L4 19L5 15L16.5 3.5Z"
                        stroke="#85858A"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </Pressable>
                </Row>

                <Body color={text.primary} weight="semibold" size="lg">
                  Monday, October 24
                </Body>

                <Body color="#777777" size="sm">
                  10:00 AM
                </Body>
              </Stack>

              {/* Address */}
              <Row align="center" justify="between" gap="md">
                <Stack flex={1} gap="sm">
                  <Caption color="#85858A">Address</Caption>

                  <Body color={text.primary} weight="semibold" size="lg">
                    San Francisco, California
                  </Body>

                  <Row align="center" gap="xs">
                    <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M12 21S19 14.5 19 9.5A7 7 0 1 0 5 9.5C5 14.5 12 21 12 21Z"
                        stroke="#85858A"
                        strokeWidth={1.7}
                      />
                      <Circle
                        cx="12"
                        cy="9.5"
                        r="2.3"
                        stroke="#85858A"
                        strokeWidth={1.7}
                      />
                    </Svg>

                    <Body color="#777777" size="sm">
                      0.31 mi away
                    </Body>
                  </Row>
                </Stack>

                {/* Map Preview */}
                <Pressable
                  width={82}
                  height={82}
                  radius="md"
                  backgroundColor="#E8ECE9"
                  align="center"
                  justify="center"
                  onPress={() => console.log("Open location")}
                >
                  <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
                    <Path
                      d="M24 43S10 29 10 18A14 14 0 1 1 38 18C38 29 24 43 24 43Z"
                      fill="#E74C4C"
                    />
                    <Circle cx="24" cy="18" r="5" fill="#FFFFFF" />
                  </Svg>
                </Pressable>
              </Row>

              {/* Vehicle Type */}
              <Stack gap="sm">
                <Caption color="#85858A">Vehicle Type</Caption>

                <Body color={text.primary} weight="semibold" size="lg">
                  Regular Car
                </Body>

                <Body color="#777777" size="sm">
                  Sedan, Van, Hatchback
                </Body>
              </Stack>

              {/* Packages */}
              <Stack gap="sm">
                <Caption color="#85858A">Packages</Caption>

                <Body color={text.primary} weight="semibold" size="lg">
                  Basic Hand Wash
                </Body>

                <Body color="#777777" size="sm">
                  For 30 minutes
                </Body>
              </Stack>

              {/* Cost */}
              <Stack gap="sm">
                <Caption color="#85858A">Cost</Caption>

                <Body color={text.primary} weight="semibold" size="lg">
                  Total $15.75
                </Body>

                <Body color="#777777" size="sm">
                  No Tax
                </Body>
              </Stack>
            </Stack>
          </ScrollView>

          {/* Bottom Cancel Button */}
          <Box
            width="100%"
            paddingX={isDesktop ? "xl" : "md"}
            paddingTop="sm"
            paddingBottom="lg"
            backgroundColor="#FFFFFF"
          >
            <Button
              onPress={handleCancel}
              variant="secondary"
              size="lg"
              fullWidth
            >
              Cancel
            </Button>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}
