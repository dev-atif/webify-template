import React, { useMemo, useState } from "react";
import { ScrollView } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  View,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Divider,
  SearchInput,
  Tabs,
  Badge,
  Button,
} from "@groooh/react-native-webify";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
const RED = "#DC4545";
const BLUE = "#3478C8";

type NotificationCategory = "Orders" | "Offers" | "Payments" | "Updates";

type NotificationType = {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  time: string;
  date: string;
  read: boolean;
};

const initialNotifications: NotificationType[] = [
  {
    id: "1",
    title: "Order confirmed!",
    message:
      "Your order #PH-2027-001248 has been successfully confirmed. We are preparing your items.",
    category: "Orders",
    time: "10:45 AM",
    date: "Today",
    read: false,
  },
  {
    id: "2",
    title: "Special offer just for you!",
    message:
      "Get 20% off on selected vitamins and supplements. Shop now and save more.",
    category: "Offers",
    time: "09:30 AM",
    date: "Today",
    read: false,
  },
  {
    id: "3",
    title: "Payment pending",
    message:
      "Your order payment is currently pending. You can complete your payment when your order arrives.",
    category: "Payments",
    time: "Yesterday",
    date: "Yesterday",
    read: false,
  },
  {
    id: "4",
    title: "Your order is on the way!",
    message:
      "Good news! Your order #PH-2027-001247 has been shipped and is on its way.",
    category: "Orders",
    time: "02:15 PM",
    date: "Yesterday",
    read: true,
  },
  {
    id: "5",
    title: "New products available",
    message:
      "Explore our latest healthcare products and discover new additions to our store.",
    category: "Updates",
    time: "11:20 AM",
    date: "Dec 30, 2026",
    read: true,
  },
  {
    id: "6",
    title: "Payment successful",
    message:
      "Your payment for order #PH-2027-001246 has been successfully received.",
    category: "Payments",
    time: "04:10 PM",
    date: "Dec 29, 2026",
    read: true,
  },
  {
    id: "7",
    title: "Weekend health deals",
    message: "Enjoy exclusive discounts on healthcare essentials this weekend.",
    category: "Offers",
    time: "09:00 AM",
    date: "Dec 28, 2026",
    read: true,
  },
];

const notificationTabs = [
  { id: "All", label: "All" },
  { id: "Unread", label: "Unread" },
  { id: "Read", label: "Read" },
];

const categories = ["All", "Orders", "Offers", "Payments", "Updates"];

type CategoryFilter = "All" | NotificationCategory;
type TabFilter = "All" | "Unread" | "Read";

function BellIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 21h4"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function PackageIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Path
        d="m3.5 8 8.5 5 8.5-5M12 13v8M7.5 5.5l9 5"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function GiftIcon({
  size = 22,
  color = ORANGE,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 7H7.5a2.5 2.5 0 1 1 2.5-2.5V7ZM12 7h4.5A2.5 2.5 0 1 0 14 4.5V7Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PaymentIcon({
  size = 22,
  color = BLUE,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <RectPlaceholder />
      <Path
        d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z"
        stroke={color}
        strokeWidth={1.7}
      />
      <Path
        d="M3 9h18M7 15h4"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function RectPlaceholder() {
  return null;
}

function UpdateIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.7} />
      <Path
        d="M12 8v5l3 2"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CheckIcon({
  size = 16,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="m5 12 4 4L19 6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TrashIcon({
  size = 17,
  color = RED,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 11v5m4-5v5"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function getCategoryStyle(category: NotificationCategory) {
  switch (category) {
    case "Orders":
      return {
        background: LIGHT_GREEN,
        color: GREEN,
        icon: <PackageIcon color={GREEN} />,
      };

    case "Offers":
      return {
        background: "#FFF3E4",
        color: "#B96A12",
        icon: <GiftIcon color={ORANGE} />,
      };

    case "Payments":
      return {
        background: "#EAF2FC",
        color: BLUE,
        icon: <PaymentIcon color={BLUE} />,
      };

    case "Updates":
      return {
        background: "#F0F1F5",
        color: "#626A7A",
        icon: <UpdateIcon color="#626A7A" />,
      };
  }
}

function NotificationCard({
  notification,
  onPress,
  onToggleRead,
}: {
  notification: NotificationType;
  onPress: () => void;
  onToggleRead: () => void;
}) {
  const style = getCategoryStyle(notification.category);

  return (
    <Pressable
      onPress={onPress}
      width="100%"
      backgroundColor={notification.read ? WHITE : "#F5FAF5"}
      borderColor={BORDER}
      borderWidth={1}
      radius="lg"
      padding="md"
    >
      <Row align="start" gap="sm">
        <Box
          width={46}
          height={46}
          radius="lg"
          backgroundColor={style.background}
          align="center"
          justify="center"
        >
          {style.icon}
        </Box>

        <Stack flex={1} gap="xs">
          <Row align="center" justify="between" gap="xs">
            <Body color={DARK} weight="semibold" size="md">
              {notification.title}
            </Body>

            {!notification.read && (
              <Box width={9} height={9} radius="full" backgroundColor={GREEN} />
            )}
          </Row>

          <Body color={MUTED} size="sm">
            {notification.message}
          </Body>

          <Row align="center" justify="between" gap="xs">
            <Row align="center" gap="xs">
              <Badge
                label={notification.category}
                backgroundColor={style.background}
                textColor={style.color}
                textSize={11}
              />
              <Caption color={MUTED}>{notification.time}</Caption>
            </Row>

            <Pressable padding="xs" onPress={onToggleRead}>
              <Caption color={GREEN} weight="semibold">
                {notification.read ? "Mark unread" : "Mark read"}
              </Caption>
            </Pressable>
          </Row>
        </Stack>
      </Row>
    </Pressable>
  );
}

function EmptyNotifications() {
  return (
    <Stack width="100%" align="center" justify="center" padding="2xl" gap="sm">
      <Box
        width={76}
        height={76}
        radius="full"
        backgroundColor={LIGHT_GREEN}
        align="center"
        justify="center"
      >
        <BellIcon size={34} color={GREEN} />
      </Box>

      <Heading variant="h3" color={DARK}>
        No notifications found
      </Heading>

      <Body color={MUTED} size="sm" textAlign="center">
        You're all caught up. New notifications will appear here.
      </Body>
    </Stack>
  );
}

export default function NotificationPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const [activeTab, setActiveTab] = useState<TabFilter>("All");

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Unread" && !item.read) ||
        (activeTab === "Read" && item.read);

      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [notifications, activeTab, activeCategory, search]);

  const toggleRead = (id: string) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: !item.read } : item,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true })),
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const handleNotificationPress = (id: string) => {
    setNotifications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  };

  return (
    <View flex={1} backgroundColor={BG} padding={"lg"} radius="lg">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Stack gap="lg">
          {/* Header */}
          <Row align="center" justify="between">
            <Stack gap="2xs">
              <Heading variant="h2" color={DARK}>
                Notifications
              </Heading>

              <Caption color={MUTED}>Stay updated with your activity</Caption>
            </Stack>

            <Box
              width={48}
              height={48}
              radius="lg"
              backgroundColor={LIGHT_GREEN}
              align="center"
              justify="center"
            >
              <BellIcon size={24} color={GREEN} />
            </Box>
          </Row>

          {/* Notification summary */}
          <Row gap="sm">
            <Box
              flex={1}
              backgroundColor={WHITE}
              radius="lg"
              borderColor={BORDER}
              borderWidth={1}
              padding="md"
            >
              <Caption color={MUTED}>Total notifications</Caption>
              <Heading variant="h2" color={DARK}>
                {notifications.length}
              </Heading>
            </Box>

            <Box
              flex={1}
              backgroundColor={WHITE}
              radius="lg"
              borderColor={BORDER}
              borderWidth={1}
              padding="md"
            >
              <Caption color={MUTED}>Unread notifications</Caption>
              <Heading variant="h2" color={GREEN}>
                {unreadCount}
              </Heading>
            </Box>
          </Row>

          {/* Search */}
          <SearchInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search notifications..."
            backgroundColor={WHITE}
            height={48}
          />

          {/* Tabs and actions */}
          <Stack gap="sm">
            <Row align="center" justify="between">
              <Heading variant="h3" color={DARK}>
                Your activity
              </Heading>

              <Pressable onPress={markAllAsRead} disabled={unreadCount === 0}>
                <Row align="center" gap="2xs">
                  <CheckIcon size={15} color={GREEN} />
                  <Caption color={GREEN} weight="semibold">
                    Mark all read
                  </Caption>
                </Row>
              </Pressable>
            </Row>

            <Tabs
              tabs={notificationTabs}
              activeTab={activeTab}
              onChange={(id) => setActiveTab(id as TabFilter)}
              variant="fixed"
              equalWidth
              activeBackgroundColor={GREEN}
              inactiveBackgroundColor={WHITE}
              activeTextColor={DARK}
              inactiveTextColor={DARK}
            />
          </Stack>

          {/* Inline category filters */}
          <Stack gap="sm">
            <Row align="center" justify="between">
              <Heading variant="h4" color={DARK}>
                Filter by category
              </Heading>

              {activeCategory !== "All" && (
                <Pressable onPress={() => setActiveCategory("All")}>
                  <Caption color={GREEN} weight="semibold">
                    Clear filter
                  </Caption>
                </Pressable>
              )}
            </Row>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexGrow: 0,
                paddingRight: 16,
              }}
            >
              <Row gap="xs" wrap>
                {categories.map((category) => {
                  const selected = activeCategory === category;

                  return (
                    <Button
                      key={category}
                      variant={selected ? "primary" : "outline"}
                      size="sm"
                      width={100}
                      backgroundColor={selected ? GREEN : WHITE}
                      textColor={selected ? WHITE : DARK}
                      borderColor={selected ? GREEN : BORDER}
                      onPress={() =>
                        setActiveCategory(category as CategoryFilter)
                      }
                    >
                      {category}
                    </Button>
                  );
                })}
              </Row>
            </ScrollView>
          </Stack>

          <Divider color={BORDER} />

          {/* Notification list */}
          <Stack gap="md">
            <Row align="center" justify="between">
              <Heading variant="h3" color={DARK}>
                Recent notifications
              </Heading>

              <Caption color={MUTED}>
                {filteredNotifications.length} results
              </Caption>
            </Row>

            {filteredNotifications.length > 0 ? (
              <Stack gap="sm">
                {filteredNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onPress={() => handleNotificationPress(notification.id)}
                    onToggleRead={() => toggleRead(notification.id)}
                  />
                ))}
              </Stack>
            ) : (
              <Box
                backgroundColor={WHITE}
                borderColor={BORDER}
                borderWidth={1}
                radius="lg"
              >
                <EmptyNotifications />
              </Box>
            )}
          </Stack>

          {/* Clear notifications */}
          {notifications.length > 0 && (
            <>
              <Divider color={BORDER} />

              <Pressable
                onPress={clearAllNotifications}
                backgroundColor={WHITE}
                borderColor="#F2DCDC"
                borderWidth={1}
                radius="lg"
                padding="md"
              >
                <Row align="center" justify="center" gap="sm">
                  <TrashIcon />
                  <Body color={RED} weight="semibold">
                    Clear all notifications
                  </Body>
                </Row>
              </Pressable>
            </>
          )}
        </Stack>
      </ScrollView>
    </View>
  );
}
