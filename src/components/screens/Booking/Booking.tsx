import React, { useState } from "react";
import { Platform, useWindowDimensions } from "react-native";

import {
  Screen,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Divider,
  Tabs,
  BottomTabNavHelper,
  useTheme,
  Image,
  Grid,
} from "@groooh/react-native-webify";

import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";

type Booking = {
  id: string;
  name: string;
  service: string;
  date: string;
  price: string;
  image: string;
};

const activeBookings: Booking[] = [
  {
    id: "1",
    name: "Newburgh Auto Spa",
    service: "Washing Services",
    date: "9 Feb 2019 - 09:00 PM",
    price: "$15.75",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&h=300&fit=crop",
  },
  {
    id: "2",
    name: "LMC Car Wash & Lube",
    service: "Washing Packages",
    date: "4 Feb 2019 - 09:00 PM",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
  },
  {
    id: "3",
    name: "Hand Car Wash",
    service: "Washing Packages",
    date: "11 Jan 2019 - 10:00 PM",
    price: "$49",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=300&fit=crop",
  },
  {
    id: "4",
    name: "Blauvelt Auto Spa",
    service: "Washing Services",
    date: "7 Jan 2019 - 09:00 PM",
    price: "$17.25",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=300&fit=crop",
  },
  {
    id: "5",
    name: "Xclusive Car Spa",
    service: "Washing Packages",
    date: "5 Jan 2019 - 08:00 PM",
    price: "$49",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=300&h=300&fit=crop",
  },
];

const completedBookings: Booking[] = [
  {
    id: "6",
    name: "Premium Auto Care",
    service: "Full Car Detailing",
    date: "20 Dec 2018 - 10:00 AM",
    price: "$35",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
  },
  {
    id: "7",
    name: "Elite Car Wash",
    service: "Exterior Washing",
    date: "15 Dec 2018 - 02:00 PM",
    price: "$22",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=300&fit=crop",
  },
  {
    id: "8",
    name: "City Auto Spa",
    service: "Interior Cleaning",
    date: "10 Dec 2018 - 11:00 AM",
    price: "$28",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=300&h=300&fit=crop",
  },
];

export default function OrderScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { text,bg } = useTheme();
  const { width } = useWindowDimensions();

  const isDesktop = Platform.OS === "web" && width >= 768;
  const isSmallScreen = width < 380;

  const [activeTab, setActiveTab] = useState("Active");

  const bookings = activeTab === "Active" ? activeBookings : completedBookings;

  const renderBooking = (item: Booking, nav: BottomTabNavHelper) => (
    <Pressable key={item.id} onPress={() => nav.push("detail")}>
      <Row gap={isSmallScreen ? "sm" : "md"} align="start" paddingY="sm">
        <Image
          source={{ uri: item.image }}
          width={isDesktop ? 100 : isSmallScreen ? 68 : 80}
          height={isDesktop ? 100 : isSmallScreen ? 68 : 80}
          resizeMode="cover"
          radius="md"
        />

        <Stack flex={1} gap="2xs">
          <Row align="center" justify="between" gap="xs">
            <Body
              color={text.primary}
              weight="medium"
              flex={1}
              numberOfLines={1}
            >
              {item.name}
            </Body>

            <Body color={text.primary} weight="semibold">
              {item.price}
            </Body>
          </Row>

          <Body color={text.primary} size="sm">
            {item.service}
          </Body>

          <Caption color={text.secondary}>{item.date}</Caption>
        </Stack>
      </Row>

      <Box marginLeft={isDesktop ? 116 : isSmallScreen ? 76 : 92}>
        <Divider />
      </Box>
    </Pressable>
  );

  return (
    <Box bg={bg.surface} radius="lg">
      <Stack width="100%" align="center" gap="none">
        <Box
          width="100%"
          paddingX={isDesktop ? "xl" : "md"}
          paddingTop="md"
          backgroundColor="#FFFFFF"
        >
          {/* Title */}
          <Box paddingTop="md" paddingBottom="md">
            <Heading variant="h1" color={text.primary}>
              Bookings
            </Heading>
          </Box>

          {/* Tabs */}
          <Tabs
            tabs={[
              { id: "Active", label: "Active" },
              { id: "Completed", label: "Completed" },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          {/* Booking list */}
          <Box marginTop={20}>
            <Grid gap="lg" columns={{ base: 1, sm: 1, md: 2 }}>
              {bookings.length > 0 ? (
                bookings.map((item) => renderBooking(item, nav))
              ) : (
                <Box padding="2xl" align="center">
                  <Body color={text.secondary}>No bookings found.</Body>
                </Box>
              )}
            </Grid>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
