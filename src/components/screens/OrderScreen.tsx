import React, { useMemo, useState } from "react";
import {
  Box,
  Stack,
  Row,
  Card,
  Heading,
  Body,
  Button,
  Image,
  Pressable,
  Grid,
  useTheme,
  BottomTabNavHelper,
  Badge,
  FlatList,
} from "@groooh/react-native-webify";
import { Svg, Path } from "react-native-svg";

type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  total: string;
  items: number;
  productName: string;
  productImage: string;
};

const initialOrders: Order[] = [
  {
    id: "ORD-2026-001",
    date: "24 Dec 2026",
    status: "Delivered",
    total: "$185.00",
    items: 2,
    productName: "Puffer Jacket",
    productImage:
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500",
  },
  {
    id: "ORD-2026-002",
    date: "20 Dec 2026",
    status: "Processing",
    total: "$92.50",
    items: 1,
    productName: "Puffer Jacket",
    productImage:
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500",
  },
  {
    id: "ORD-2026-003",
    date: "15 Dec 2026",
    status: "Shipped",
    total: "$85.50",
    items: 1,
    productName: "Pansuit",
    productImage:
      "https://images.unsplash.com/photo-1664893876000-9c2c980860fc?w=500",
  },
];

const filters = [
  "All",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

type OrderFilter = (typeof filters)[number];

const statusColors: Record<OrderStatus, string> = {
  Processing: "#FFB86B",
  Shipped: "#89BFFF",
  Delivered: "#8FE3C4",
  Cancelled: "#FF8A80",
};

type OrdersScreenProps = {
  nav: BottomTabNavHelper;
};

function OrderCard({ order }: { order: Order }) {
  const { bg, text, border } = useTheme();
  const statusColor = statusColors[order.status];

  return (
    <Card backgroundColor={bg.surface} borderColor={border.default}>
      <Stack gap="lg">
        {/* Order Header */}
        <Row align="center" justify="between">
          <Stack gap="sm">
            <Body color={text.secondary} size="xs">
              Order ID
            </Body>
            <Heading variant="h2" size="sm" color={text.primary}>
              #{order.id}
            </Heading>
          </Stack>

          <Badge
            label={order.status}
            backgroundColor={`${statusColor}18`}
            textColor={statusColor}
          />
        </Row>

        {/* Product Information */}
        <Row align="center" gap="lg">
          <Image
            source={{ uri: order.productImage }}
            style={{
              width: 76,
              height: 88,
              borderRadius: 10,
            }}
            resizeMode="cover"
          />

          <Stack flex={1} gap="sm">
            <Heading variant="h1" size="sm" color={text.primary}>
              {order.productName}
            </Heading>

            <Body color={text.secondary} size="sm">
              {order.items} {order.items === 1 ? "Item" : "Items"}
            </Body>

            <Body color={text.secondary} size="xs">
              Ordered on {order.date}
            </Body>
          </Stack>
        </Row>

        {/* Order Footer */}
        <Row align="center" justify="between">
          <Stack gap="sm">
            <Body color={text.secondary} size="xs">
              Total Amount
            </Body>

            <Heading variant="h1" size="lg" color={text.brand}>
              {order.total}
            </Heading>
          </Stack>

          <Button
            size="sm"
            variant="outline"
            borderColor={border.strong}
            textColor={text.primary}
          >
            View Details
          </Button>
        </Row>
      </Stack>
    </Card>
  );
}

export default function OrdersScreen({ nav }: OrdersScreenProps) {
  const { bg, text, border } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState<OrderFilter>("All");

  const filteredOrders = useMemo(() => {
    if (selectedFilter === "All") {
      return initialOrders;
    }

    return initialOrders.filter((order) => order.status === selectedFilter);
  }, [selectedFilter]);

  return (
    <Box flex={1} width="100%" padding="md">
      <Stack flex={1}>
        {/* Header */}
        <Row align="center" justify="between">
          <Stack>
            <Heading variant="h1" size="2xl" color={text.primary}>
              My Orders
            </Heading>
            <Body color={text.secondary} size="sm">
              Track and manage your purchases
            </Body>
          </Stack>
        </Row>

        {/* Order Summary */}
        <Box marginTop={20}>
          <Grid columns={2} gap={12}>
            <Card backgroundColor={bg.surface} borderColor={border.default}>
              <Stack>
                <Body color={text.secondary} size="xs">
                  Total Orders
                </Body>
                <Heading variant="h1" size="2xl" color={text.primary}>
                  {initialOrders.length}
                </Heading>
              </Stack>
            </Card>

            <Card backgroundColor={bg.surface} borderColor={border.default}>
              <Stack>
                <Body color={text.secondary} size="xs">
                  Delivered
                </Body>
                <Heading variant="h1" size="2xl" color={text.brand}>
                  {
                    initialOrders.filter(
                      (order) => order.status === "Delivered",
                    ).length
                  }
                </Heading>
              </Stack>
            </Card>
          </Grid>
        </Box>

        {/* Filters */}
        <Stack>
          <Heading variant="h1" size="lg" color={text.primary}>
            Recent Orders
          </Heading>

          <FlatList
            horizontal
            data={filters}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              paddingTop: 20,
            }}
            renderItem={({ item: filter }) => {
              const active = selectedFilter === filter;

              return (
                <Pressable onPress={() => setSelectedFilter(filter)}>
                  <Badge
                    label={filter}
                    backgroundColor={active ? text.brand : bg.surface}
                    textColor={active ? "white" : text.secondary}
                  />
                </Pressable>
              );
            }}
          />
        </Stack>

        {/* Orders List */}
        <Stack marginTop={20}>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <Box marginBottom={10}>
                <OrderCard key={order.id} order={order} />
              </Box>
            ))
          ) : (
            <Card backgroundColor={bg.surface} borderColor={border.default}>
              <Stack align="center">
                <Heading variant="h1" size="lg" color={text.primary}>
                  No orders found
                </Heading>
                <Body color={text.secondary} size="sm">
                  You don't have any {selectedFilter.toLowerCase()} orders.
                </Body>
                <Button
                  backgroundColor="#C99570"
                  textColor="#000000"
                  onPress={() => setSelectedFilter("All")}
                >
                  View All Orders
                </Button>
              </Stack>
            </Card>
          )}
        </Stack>

        {/* Continue Shopping */}
        <Button
          backgroundColor={text.brand}
          textColor="white"
          onPress={() => nav.switchTab("home")}
        >
          Continue Shopping
        </Button>
      </Stack>
    </Box>
  );
}
