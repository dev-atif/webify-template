import React, { useState } from "react";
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
  Menu,
  MenuItem,
  MenuDivider,
  useTheme,
  View,
} from "@groooh/react-native-webify";

type NotificationItem = {
  id: string;
  type: "booking" | "offer";
  title: string;
  message: string;
  time: string;
};

type NotificationFilter = "all" | "booking" | "offer";

const notifications: NotificationItem[] = [
  {
    id: "1",
    type: "booking",
    title: "Newburgh Auto Spa",
    message: "Your booking has been approved by ....",
    time: "34 minutes ago",
  },
  {
    id: "2",
    type: "booking",
    title: "Blauvelt Auto Spa",
    message: "Your order is still in Process",
    time: "2 hours ago",
  },
  {
    id: "3",
    type: "booking",
    title: "LMC Car Wash & Lube",
    message: "Your order is not approved by LMC C....",
    time: "4 hours ago",
  },
  {
    id: "4",
    type: "offer",
    title: "Offers",
    message: "Get additional Discounts when you b....",
    time: "A day ago",
  },
  {
    id: "5",
    type: "booking",
    title: "Xclusive Car Spa",
    message: "Your order has been Canceled",
    time: "2 days ago",
  },
  {
    id: "6",
    type: "booking",
    title: "Hand Car Wash",
    message: "Your order is still in Process",
    time: "4 days ago",
  },
  {
    id: "7",
    type: "offer",
    title: "Offers",
    message: "30% discount for 10th customer in ....",
    time: "34 minutes ago",
  },
];

function FilterIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" fill={color} />
    </Svg>
  );
}

function MoreIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Circle cx={5} cy={12} r={2} fill={color} />
      <Circle cx={12} cy={12} r={2} fill={color} />
      <Circle cx={19} cy={12} r={2} fill={color} />
    </Svg>
  );
}

function NotificationIcon({
  type,
  backgroundColor,
}: {
  type: "booking" | "offer";
  backgroundColor: string;
}) {
  return (
    <Box
      width={40}
      height={40}
      radius="md"
      backgroundColor={backgroundColor}
      align="center"
      justify="center"
    >
      {type === "offer" ? (
        <Svg width={25} height={25} viewBox="0 0 24 24">
          <Path
            d="M12 2.8 14.2 4l2.5-.1 1.1 2.2 2.2 1.1-.1 2.5 1.2 2.3-1.2 2.2.1 2.5-2.2 1.1-1.1 2.2-2.5-.1-2.2 1.2-2.3-1.2-2.5.1-1.1-2.2-2.2-1.1.1-2.5L2.8 12l1.2-2.3-.1-2.5 2.2-1.1 1.1-2.2 2.5.1L12 2.8Z"
            fill="white"
          />
          <Path
            d="M9 9h.01M15 15h.01M15 9l-6 6"
            stroke={backgroundColor}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        </Svg>
      ) : (
        <Svg width={25} height={25} viewBox="0 0 24 24">
          <Path
            d="M5 14.5 6.6 8h10.8l1.6 6.5V19h-2v-2H7v2H5v-4.5Z"
            stroke="white"
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="none"
          />
          <Path
            d="M7 8 8.5 5h7L17 8M7 12h.01M17 12h.01M9 14h6"
            stroke="white"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <Path
            d="M9 3v1M15 3v1"
            stroke="white"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </Svg>
      )}
    </Box>
  );
}

function NotificationRow({
  item,
  primaryColor,
  secondaryColor,
  text,
}: {
  item: NotificationItem;
  primaryColor: string;
  secondaryColor: string;
  text: any;
}) {
  return (
    <Pressable
      width="100%"
      onPress={() => console.log("Selected notification:", item.id)}
    >
      <Row width="100%" align="center" gap="md" paddingY="sm">
        <NotificationIcon
          type={item.type}
          backgroundColor={
            item.type === "offer" ? secondaryColor : primaryColor
          }
        />

        <Stack flex={1} gap={0}>
          <Caption color={text.secondary}>{item.title}</Caption>

          <Body color={text.primary} weight="semibold" numberOfLines={1}>
            {item.message}
          </Body>

          <Caption color={text.secondary}>{item.time}</Caption>
        </Stack>
      </Row>
    </Pressable>
  );
}

export default function NotificationsScreen() {
  const { bg, text, border, colors } = useTheme();

  const [selectedFilter, setSelectedFilter] =
    useState<NotificationFilter>("all");

  const filteredNotifications = notifications.filter((item) => {
    if (selectedFilter === "all") return true;
    return item.type === selectedFilter;
  });

  const primaryColor = colors.primary[500];
  const secondaryColor = colors.secondary[500];

  const selectedFilterLabel =
    selectedFilter === "all"
      ? "All Notifications"
      : selectedFilter === "booking"
        ? "Bookings"
        : "Offers";

  return (
    <View backgroundColor={bg.surface}>
      <Stack flex={1} backgroundColor={bg.surface}>
        <Row
          width="100%"
          align="center"
          justify="between"
          paddingX="md"
          paddingTop="sm"
          paddingBottom="md"
        >
          <Box  paddingBottom="sm">
            <Heading variant="h1" size="2xl" color={text.primary}>
              Notifications
            </Heading>
          </Box>
          {/* Filter menu */}
          <Menu
            width={200}
            trigger={
              <Pressable padding="xs">
                <FilterIcon color={text.primary} />
              </Pressable>
            }
          >
            <MenuItem
              label="All Notifications"
              trailing={selectedFilter === "all" ? "✓" : undefined}
              onSelect={() => setSelectedFilter("all")}
            />

            <MenuDivider />

            <MenuItem
              label="Bookings"
              trailing={selectedFilter === "booking" ? "✓" : undefined}
              onSelect={() => setSelectedFilter("booking")}
            />

            <MenuItem
              label="Offers"
              trailing={selectedFilter === "offer" ? "✓" : undefined}
              onSelect={() => setSelectedFilter("offer")}
            />
          </Menu>
        </Row>

        {/* Heading */}

        {/* Current filter */}
        <Box paddingX="md" paddingBottom="xs">
          <Caption color={text.secondary}>{selectedFilterLabel}</Caption>
        </Box>

        {/* Notification list */}
        <Stack flex={1} gap={0} marginTop={20}>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item, index) => (
              <Box key={item.id} width="100%" gap={"lg"}>
                <Box paddingX="md">
                  <NotificationRow
                    item={item}
                    primaryColor={primaryColor}
                    secondaryColor={secondaryColor}
                    text={text}
                  />
                </Box>

                
              </Box>
            ))
          ) : (
            <Stack flex={1} align="center" justify="center" gap="sm">
              <Heading variant="h1" size="lg" color={text.primary}>
                No notifications found
              </Heading>

              <Body color={text.secondary}>
                There are no notifications in this category.
              </Body>

              <Pressable padding="md" onPress={() => setSelectedFilter("all")}>
                <Body color={colors.primary[500]} weight="semibold">
                  Show all notifications
                </Body>
              </Pressable>
            </Stack>
          )}
        </Stack>
      </Stack>
    </View>
  );
}
