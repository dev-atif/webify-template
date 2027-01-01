import React, { useMemo, useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";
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
  Select,
  Drawer,
  Grid,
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

type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

type PaymentMethod = "Cash on Delivery" | "Credit Card" | "Bank Transfer";

type PaymentStatus = "Paid" | "Pending" | "Refunded";

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  total: number;
  items: OrderItem[];
};

type DateFilter = "All" | "Recent" | "Older";

const orderTabs = [
  { id: "All", label: "All Orders" },
  { id: "Complete", label: "Completed" },
];

const dummyOrders: Order[] = [
  {
    id: "PH-2027-001248",
    date: "2027-01-01",
    status: "Processing",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    total: 3280,
    items: [
      { name: "Vitamin C 1000mg", quantity: 2, price: 1200 },
      { name: "Daily Multivitamin", quantity: 1, price: 880 },
    ],
  },
  {
    id: "PH-2027-001247",
    date: "2026-12-29",
    status: "Shipped",
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    total: 2450,
    items: [
      { name: "Vitamin E Capsules", quantity: 1, price: 1250 },
      { name: "Daily Multivitamin", quantity: 1, price: 1200 },
    ],
  },
  {
    id: "PH-2027-001246",
    date: "2026-12-25",
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Paid",
    total: 3550,
    items: [
      { name: "Vitamin C 1000mg", quantity: 2, price: 1200 },
      { name: "Daily Multivitamin", quantity: 1, price: 1150 },
    ],
  },
  {
    id: "PH-2027-001245",
    date: "2026-12-20",
    status: "Cancelled",
    paymentMethod: "Bank Transfer",
    paymentStatus: "Refunded",
    total: 1800,
    items: [{ name: "Vitamin E Capsules", quantity: 1, price: 1800 }],
  },
  {
    id: "PH-2027-001244",
    date: "2026-12-15",
    status: "Delivered",
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    total: 4200,
    items: [{ name: "Daily Multivitamin", quantity: 2, price: 2100 }],
  },
];

const statusOptions = [
  { label: "All Statuses", value: "All" },
  { label: "Processing", value: "Processing" },
  { label: "Shipped", value: "Shipped" },
  { label: "Delivered", value: "Delivered" },
  { label: "Cancelled", value: "Cancelled" },
];

const dateOptions = [
  { label: "All Dates", value: "All" },
  { label: "Last 7 Days", value: "Recent" },
  { label: "Older Orders", value: "Older" },
];

const paymentOptions = [
  { label: "All Payments", value: "All" },
  { label: "Cash on Delivery", value: "Cash on Delivery" },
  { label: "Credit Card", value: "Credit Card" },
  { label: "Bank Transfer", value: "Bank Transfer" },
];

const formatPrice = (amount: number) => `Rs. ${amount.toLocaleString("en-PK")}`;

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Icons

function FilterIcon({
  size = 20,
  color = DARK,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 7H20M7 12H17M10 17H14"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function CalendarIcon({
  size = 16,
  color = MUTED,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 3V6M17 3V6M4 9H20M5 5H19C19.55 5 20 5.45 20 6V20H4V6C4 5.45 4.45 5 5 5Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PackageIcon({
  size = 20,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3L21 7.5V16.5L12 21L3 16.5V7.5L12 3Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Path
        d="M3.5 7.5L12 12L20.5 7.5M12 12V20.5M7.5 5.25L16.5 9.75"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronIcon({
  size = 18,
  color = MUTED,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18L15 12L9 6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CloseIcon({
  size = 20,
  color = DARK,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6L6 18M6 6L18 18"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

// Your Webify library Badge component

function StatusBadge({ status }: { status: OrderStatus }) {
  const config: Record<OrderStatus, { background: string; color: string }> = {
    Processing: {
      background: "#FFF4E5",
      color: "#B96A13",
    },
    Shipped: {
      background: "#EAF3FF",
      color: "#2670C9",
    },
    Delivered: {
      background: LIGHT_GREEN,
      color: GREEN,
    },
    Cancelled: {
      background: "#FDECEC",
      color: RED,
    },
  };

  const style = config[status];

  return (
    <Badge
      label={status}
      backgroundColor={style.background}
      textColor={style.color}
      textSize={12}
    />
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const config: Record<PaymentStatus, { background: string; color: string }> = {
    Paid: {
      background: LIGHT_GREEN,
      color: GREEN,
    },
    Pending: {
      background: "#FFF4E5",
      color: "#B96A13",
    },
    Refunded: {
      background: "#FDECEC",
      color: RED,
    },
  };

  const style = config[status];

  return (
    <Badge
      label={status}
      backgroundColor={style.background}
      textColor={style.color}
      textSize={12}
    />
  );
}

// Statistics card

function StatCard({
  title,
  value,
  description,
  icon,
  iconBackground,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  iconBackground: string;
}) {
  return (
    <Box
      flex={1}
      padding="md"
      radius="lg"
      backgroundColor={WHITE}
      borderWidth={1}
      borderColor={BORDER}
      gap="sm"
    >
      <Row align="center" justify="space-between">
        <Body color={MUTED} size="sm">
          {title}
        </Body>

        <Box
          width={38}
          height={38}
          radius="md"
          backgroundColor={iconBackground}
          align="center"
          justify="center"
        >
          {icon}
        </Box>
      </Row>

      <Heading variant="h3" color={DARK}>
        {value}
      </Heading>

      <Caption color={MUTED}>{description}</Caption>
    </Box>
  );
}

// Empty orders

function EmptyOrders({ onClear }: { onClear: () => void }) {
  return (
    <Box
      padding="xl"
      backgroundColor={WHITE}
      radius="lg"
      borderWidth={1}
      borderColor={BORDER}
      align="center"
      gap="md"
    >
      <Box
        width={72}
        height={72}
        radius="full"
        backgroundColor={LIGHT_GREEN}
        align="center"
        justify="center"
      >
        <PackageIcon size={34} />
      </Box>

      <Stack align="center" gap="xs">
        <Heading variant="h3" color={DARK}>
          No orders found
        </Heading>

        <Body color={MUTED} textAlign="center">
          We couldn't find any orders matching your filters.
        </Body>
      </Stack>

      <Pressable
        onPress={onClear}
        backgroundColor={GREEN}
        padding="md"
        radius="md"
      >
        <Body color={WHITE} weight="semibold">
          Clear Filters
        </Body>
      </Pressable>
    </Box>
  );
}

// Order card

function OrderCard({ order }: { order: Order }) {
  const totalQuantity = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <Box
      backgroundColor={WHITE}
      borderWidth={1}
      borderColor={BORDER}
      radius="lg"
      padding="md"
      gap="md"
    >
      <Row align="center" justify="space-between" wrap gap="sm">
        <Stack gap="xs">
          <Caption color={MUTED}>ORDER NUMBER</Caption>

          <Heading variant="h5" color={DARK}>
            {order.id}
          </Heading>
        </Stack>

        <StatusBadge status={order.status} />
      </Row>

      <Divider color={BORDER} />

      <Row align="center" justify="space-between" wrap gap="md">
        <Row align="center" gap="xs">
          <CalendarIcon />

          <Stack gap="2xs">
            <Caption color={MUTED}>Order Date</Caption>
            <Body color={DARK} weight="medium">
              {formatDate(order.date)}
            </Body>
          </Stack>
        </Row>

        <Row align="center" gap="xs">
          <PackageIcon size={18} color={MUTED} />

          <Stack gap="2xs">
            <Caption color={MUTED}>Items</Caption>
            <Body color={DARK} weight="medium">
              {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
            </Body>
          </Stack>
        </Row>
      </Row>

      <Divider color={BORDER} />

      <Stack gap="sm">
        <Body color={DARK} weight="semibold">
          Order Items
        </Body>

        {order.items.map((item, index) => (
          <Row
            key={`${order.id}-${index}`}
            align="center"
            justify="space-between"
            gap="sm"
          >
            <Stack flex={1} gap="2xs">
              <Body color={DARK} weight="medium">
                {item.name}
              </Body>

              <Caption color={MUTED}>Quantity: {item.quantity}</Caption>
            </Stack>

            <Body color={DARK} weight="semibold">
              {formatPrice(item.price)}
            </Body>
          </Row>
        ))}
      </Stack>

      <Divider color={BORDER} />

      <Row align="center" justify="space-between" wrap gap="sm">
        <Stack gap="xs">
          <Caption color={MUTED}>Payment Method</Caption>

          <Body color={DARK} weight="medium">
            {order.paymentMethod}
          </Body>
        </Stack>

        <Stack gap="xs">
          <Caption color={MUTED}>Payment Status</Caption>

          <PaymentBadge status={order.paymentStatus} />
        </Stack>
      </Row>

      <Divider color={BORDER} />

      <Row align="center" justify="space-between" gap="sm">
        <Stack gap="2xs">
          <Caption color={MUTED}>Total Amount</Caption>

          <Heading variant="h4" color={GREEN}>
            {formatPrice(order.total)}
          </Heading>
        </Stack>

        <Pressable
          onPress={() => {
            // Connect this action to your order details route.
          }}
          backgroundColor={LIGHT_GREEN}
          radius="md"
        >
          <Row align="center" gap="xs">
            <Body color={GREEN} weight="semibold" size="sm">
              View Details
            </Body>

            <ChevronIcon color={GREEN} size={16} />
          </Row>
        </Pressable>
      </Row>
    </Box>
  );
}

// Filter drawer

function OrderFilterDrawer({
  visible,
  onClose,
  status,
  date,
  payment,
  onStatusChange,
  onDateChange,
  onPaymentChange,
  onClear,
  onApply,
}: {
  visible: boolean;
  onClose: () => void;
  status: string;
  date: DateFilter;
  payment: string;
  onStatusChange: (value: string) => void;
  onDateChange: (value: DateFilter) => void;
  onPaymentChange: (value: string) => void;
  onClear: () => void;
  onApply: () => void;
}) {
  return (
    <Drawer visible={visible} onClose={onClose} side="right" variant="overlay">
      <View backgroundColor={WHITE}>
        <Stack flex={1} gap="lg">
          <Row align="center" justify="space-between">
            <Heading variant="h3" color={DARK}>
              Filter Orders
            </Heading>

            <Pressable onPress={onClose} padding="xs" radius="full">
              <CloseIcon />
            </Pressable>
          </Row>

          <Divider color={BORDER} />

          <Stack gap="sm">
            <Body color={DARK} weight="semibold">
              Order Status
            </Body>

            <Select
              options={statusOptions}
              value={status}
              onChange={onStatusChange}
              placeholder="Select status"
              backgroundColor={BG}
              dropdownBackgroundColor={WHITE}
              borderColor={BORDER}
            />
          </Stack>

          <Stack gap="sm">
            <Body color={DARK} weight="semibold">
              Order Date
            </Body>

            <Select
              options={dateOptions}
              value={date}
              onChange={(value) => onDateChange(value as DateFilter)}
              placeholder="Select date"
              backgroundColor={BG}
              dropdownBackgroundColor={WHITE}
              borderColor={BORDER}
            />
          </Stack>

          <Stack gap="sm">
            <Body color={DARK} weight="semibold">
              Payment Method
            </Body>

            <Select
              options={paymentOptions}
              value={payment}
              onChange={onPaymentChange}
              placeholder="Select payment"
              backgroundColor={BG}
              dropdownBackgroundColor={WHITE}
              borderColor={BORDER}
            />
          </Stack>

          <View width="100%" backgroundColor={WHITE}>
            <Stack width="100%" gap="sm">
              <Button
                fullWidth
                width="100%"
                variant="outline"
                size="md"
                backgroundColor={BG}
                textColor={DARK}
                borderColor={BORDER}
                onPress={onClear}
              >
                Reset
              </Button>

              <Button
                fullWidth
                width="100%"
                variant="primary"
                size="md"
                backgroundColor={GREEN}
                textColor={WHITE}
                onPress={onApply}
              >
                Show Orders
              </Button>
            </Stack>
          </View>
        </Stack>
      </View>
    </Drawer>
  );
}

// Main page

export default function OrderPage() {
  const { width } = useWindowDimensions();

  const isMobile = width < 600;

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const [drawerVisible, setDrawerVisible] = useState(false);

  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState<DateFilter>("All");
  const [paymentFilter, setPaymentFilter] = useState("All");

  const activeFilterCount = [
    statusFilter !== "All",
    dateFilter !== "All",
    paymentFilter !== "All",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setStatusFilter("All");
    setDateFilter("All");
    setPaymentFilter("All");
    setSearch("");
  };

  const filteredOrders = useMemo(() => {
    return dummyOrders.filter((order) => {
      if (activeTab === "Complete" && order.status !== "Delivered") {
        return false;
      }

      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        order.id.toLowerCase().includes(searchValue) ||
        order.items.some((item) =>
          item.name.toLowerCase().includes(searchValue),
        );

      if (!matchesSearch) {
        return false;
      }

      if (statusFilter !== "All" && order.status !== statusFilter) {
        return false;
      }

      if (paymentFilter !== "All" && order.paymentMethod !== paymentFilter) {
        return false;
      }

      const orderDate = new Date(`${order.date}T00:00:00`);
      const referenceDate = new Date("2027-01-01T00:00:00");

      const differenceInDays =
        (referenceDate.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24);

      if (dateFilter === "Recent" && differenceInDays > 7) {
        return false;
      }

      if (dateFilter === "Older" && differenceInDays <= 7) {
        return false;
      }

      return true;
    });
  }, [activeTab, search, statusFilter, dateFilter, paymentFilter]);

  const totalOrders = dummyOrders.length;

  const completedOrders = dummyOrders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const processingOrders = dummyOrders.filter(
    (order) => order.status === "Processing",
  ).length;

  const totalSpent = dummyOrders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((total, order) => total + order.total, 0);
  const stats = [
    {
      title: "Total Orders",
      value: String(totalOrders),
      description: "All placed orders",
      icon: <PackageIcon size={20} />,
      iconBackground: LIGHT_GREEN,
    },
    {
      title: "Completed",
      value: String(completedOrders),
      description: "Successfully delivered",
      icon: (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path
            d="M5 12L10 17L20 7"
            stroke={GREEN}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      ),
      iconBackground: LIGHT_GREEN,
    },
    {
      title: "Processing",
      value: String(processingOrders),
      description: "Currently being prepared",
      icon: (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="8.5" stroke={ORANGE} strokeWidth={1.8} />
          <Path
            d="M12 7V12L15 14"
            stroke={ORANGE}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      ),
      iconBackground: "#FFF4E5",
    },
    {
      title: "Total Spent",
      value: formatPrice(totalSpent),
      description: "Paid orders",
      icon: (
        <Body color={GREEN} weight="bold">
          Rs
        </Body>
      ),
      iconBackground: LIGHT_GREEN,
    },
  ];

  return (
    <View
      flex={1}
      backgroundColor={BG}
      padding={"lg"}
      radius="lg"
      paddingBottom={40}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <Stack gap="xl">
          {/* Page heading */}

          <Stack gap="xs">
            <Heading variant="h2" color={DARK}>
              My Orders
            </Heading>

            <Body color={MUTED}>
              Track and manage all your pharmacy orders in one place.
            </Body>
          </Stack>

          {/* Statistics */}
          <Grid columns={{ base: 1, sm: 2, md: 2 }} gap="sm">
            {stats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                description={stat.description}
                icon={stat.icon}
                iconBackground={stat.iconBackground}
              />
            ))}
          </Grid>
          {/* Orders section */}

          <Box
            backgroundColor={WHITE}
            radius="lg"
            borderWidth={1}
            borderColor={BORDER}
            padding="md"
            gap="lg"
          >
            <Stack gap="xs">
              <Heading variant="h3" color={DARK}>
                Order History
              </Heading>

              <Body color={MUTED} size="sm">
                View your orders and check their current status.
              </Body>
            </Stack>

            {/* Your library Tabs component */}

            <Tabs
              tabs={orderTabs}
              activeTab={activeTab}
              onChange={setActiveTab}
              variant="fixed"
              equalWidth
              activeBackgroundColor={GREEN}
              inactiveBackgroundColor={BG}
              activeTextColor={DARK}
              inactiveTextColor={DARK}
            />

            {/* Search and filter */}

            <Row align="center" gap="sm" wrap>
              <Box flex={1}>
                <SearchInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search order ID or product..."
                  backgroundColor={BG}
                  height={46}
                />
              </Box>

              <Pressable
                onPress={() => setDrawerVisible(true)}
                padding="sm"
                radius="md"
                backgroundColor={WHITE}
                borderWidth={1}
                borderColor={activeFilterCount > 0 ? GREEN : BORDER}
              >
                <Row align="center" gap="sm">
                  <FilterIcon color={activeFilterCount > 0 ? GREEN : DARK} />

                  <Body
                    color={activeFilterCount > 0 ? GREEN : DARK}
                    weight="semibold"
                  >
                    Filters
                  </Body>

                  {activeFilterCount > 0 && (
                    <Box
                      width={22}
                      height={22}
                      radius="full"
                      backgroundColor={GREEN}
                      align="center"
                      justify="center"
                    >
                      <Body color={WHITE} size="xs" weight="bold">
                        {activeFilterCount}
                      </Body>
                    </Box>
                  )}
                </Row>
              </Pressable>
            </Row>

            {/* Active filters */}

            {activeFilterCount > 0 && (
              <Row align="center" wrap gap="xs">
                <Caption color={MUTED}>Active filters:</Caption>

                {statusFilter !== "All" && (
                  <Badge
                    label={statusFilter}
                    backgroundColor={LIGHT_GREEN}
                    textColor={GREEN}
                  />
                )}

                {dateFilter !== "All" && (
                  <Badge
                    label={
                      dateFilter === "Recent" ? "Last 7 Days" : "Older Orders"
                    }
                    backgroundColor={LIGHT_GREEN}
                    textColor={GREEN}
                  />
                )}

                {paymentFilter !== "All" && (
                  <Badge
                    label={paymentFilter}
                    backgroundColor={LIGHT_GREEN}
                    textColor={GREEN}
                  />
                )}

                <Pressable onPress={clearFilters}>
                  <Body color={RED} weight="semibold" size="sm">
                    Clear all
                  </Body>
                </Pressable>
              </Row>
            )}

            <Divider color={BORDER} />

            {/* Results count */}

            <Row align="center" justify="space-between">
              <Body color={DARK} weight="semibold">
                {activeTab === "Complete" ? "Completed Orders" : "All Orders"}
              </Body>

              <Caption color={MUTED}>
                {filteredOrders.length}{" "}
                {filteredOrders.length === 1 ? "order" : "orders"} found
              </Caption>
            </Row>

            {/* Orders list */}

            {filteredOrders.length > 0 ? (
              <Stack gap="md">
                {filteredOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </Stack>
            ) : (
              <EmptyOrders onClear={clearFilters} />
            )}
          </Box>
        </Stack>
      </ScrollView>

      {/* Your library Drawer component */}

      <OrderFilterDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        status={statusFilter}
        date={dateFilter}
        payment={paymentFilter}
        onStatusChange={setStatusFilter}
        onDateChange={setDateFilter}
        onPaymentChange={setPaymentFilter}
        onClear={clearFilters}
        onApply={() => setDrawerVisible(false)}
      />
    </View>
  );
}
