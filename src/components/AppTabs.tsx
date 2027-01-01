import React, { useState } from "react";
import Svg, { Path, Circle } from "react-native-svg";

import {
  BottomTabLayout,
  Toast,
  View,
  useTheme,
  type BottomTabNavHelper,
  type BottomTabScreenItem,
} from "@groooh/react-native-webify";

import HomeScreen from "./screens/Browse/HomeScreen";
import NotificationsScreen from "./screens/Notification/Notification";
import AllProductsPage from "./screens/Browse/SearchScreen";
import ProductDetailPage from "./screens/Browse/ProductDetailScreen";

import CartPage from "./screens/cart/CartPage";
import CheckoutPage from "./screens/cart/Checkout";
import ConfirmPage from "./screens/cart/ConfrimCheckout";

import OrderPage from "./screens/Orders/OrderPage";
import ProfilePage from "./screens/Account/Account";
import { useWindowDimensions } from "react-native";

const GREEN = "#174D32";
const WHITE = "#FFFFFF";

interface TabIconProps {
  color?: string;
  size?: number;
}

// Browse / Home Icon
const HomeIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 10.5L12 3L21 10.5"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5 9.5V20H19V9.5"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 20V13H15V20"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Shopping Cart Icon
const CartIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 3H5L7.2 14.2C7.4 15.2 8.2 16 9.2 16H18C19 16 19.8 15.3 20 14.3L21 8H6"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx="10" cy="20" r="1.5" stroke={color} strokeWidth={1.8} />
    <Circle cx="18" cy="20" r="1.5" stroke={color} strokeWidth={1.8} />
  </Svg>
);

// Orders / Package Icon
const OrdersIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 7L12 2.5L21 7V17L12 21.5L3 17V7Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3.5 7.2L12 11.5L20.5 7.2"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 11.5V21"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <Path
      d="M7.5 4.8L16.5 9.2"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
);

// Notifications / Bell Icon
const NotificationIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8C18 4.7 15.3 2 12 2C8.7 2 6 4.7 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 21H14"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

// Account / User Icon
const AccountIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.8} />
    <Path
      d="M4 21C4 17.1 7.1 14 11 14H13C16.9 14 20 17.1 20 21"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppTabs: React.FC = () => {
  const { bg, text, border, colors } = useTheme();

  const [activeTabId, setActiveTabId] = useState("home");

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
const { width } = useWindowDimensions();
const isDesktop = width >= 768;
  const showToast = (message: string) => {
    setToastMsg(message);
    setToastVisible(true);
  };

  const tabs: BottomTabScreenItem[] = [
    // Browse
    {
      id: "home",
      label: "Browse",
      icon: <HomeIcon color={activeTabId === "home" ? WHITE : GREEN} />,
      routes: {
        Home: (nav: BottomTabNavHelper) => <HomeScreen nav={nav} />,

        Search: (nav: BottomTabNavHelper) => (
          <AllProductsPage nav={nav} showToast={showToast} />
        ),

        productDetail: (nav: BottomTabNavHelper) => (
          <ProductDetailPage nav={nav} />
        ),
      },
    },

    // Cart
    {
      id: "cart",
      label: "Cart",
      icon: <CartIcon color={activeTabId === "cart" ? WHITE : GREEN} />,
      routes: {
        Cart: (nav: BottomTabNavHelper) => <CartPage nav={nav} />,

        checkout: (nav: BottomTabNavHelper) => <CheckoutPage nav={nav} />,

        ConfirmCheckout: (nav: BottomTabNavHelper) => <ConfirmPage nav={nav} />,
      },
    },

    // Orders
    {
      id: "orders",
      label: "Orders",
      icon: <OrdersIcon color={activeTabId === "orders" ? WHITE : GREEN} />,
      routes: {
        Orders: (_nav: BottomTabNavHelper) => <OrderPage />,
      },
    },

    // Notifications
    {
      id: "notifications",
      label: "Notifications",
      icon: (
        <NotificationIcon
          color={activeTabId === "notifications" ? WHITE : GREEN}
        />
      ),
      routes: {
        Notifications: (_nav: BottomTabNavHelper) => <NotificationsScreen />,
      },
    },

    // Account
    {
      id: "account",
      label: "Account",
      icon: <AccountIcon color={activeTabId === "account" ? WHITE : GREEN} />,
      routes: {
        Account: (_nav: BottomTabNavHelper) => <ProfilePage />,
      },
    },
  ];

  return (
    <View flex={1}>
      <BottomTabLayout
        items={tabs}
        activeId={activeTabId}
        onChange={setActiveTabId}
        variant="default"
        elevation={0}
        showLabels="always"
        bg={bg.surface}
        borderColor={border.default}
        activePillColor={colors.primary[500]}
        activeTextColor={isDesktop ? WHITE : "#000000"}
        activeIconColor={WHITE}
        inactiveTextColor={text.secondary}
        fontFamily="Parkinsans"
        fixed
        hideTabBarOnNested
      />

      <Toast
        visible={toastVisible}
        message={toastMsg}
        variant="success"
        onClose={() => setToastVisible(false)}
      />
    </View>
  );
};

export default AppTabs;
