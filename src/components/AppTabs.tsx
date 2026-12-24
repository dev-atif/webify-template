import React from "react";
import { Alert } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  BottomTabLayout,
  BottomTabScreenItem,
  BottomTabNavHelper,
  Stack,
  Card,
  Row,
  Heading,
  Body,
  Avatar,
  Badge,
  Button,
  Divider,
  useTheme,
  Screen,
} from "@groooh/react-native-webify";

import HomeScreen from "./screens/HomeScreen";
import { ProductDetailScreen } from "./screens/ProductDetailScreen";
import CartScreen from "./screens/CheckoutScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PaymentSuccessScreen from "./screens/PaymentSuccess";
import ProfileScreen from "./screens/ProfileScreen";
import OrdersScreen from "./screens/OrderScreen";

export const AppTabs = () => {
  const { bg, text, border, colors } = useTheme();

  const tabs: BottomTabScreenItem[] = [
    {
      id: "home",
      label: "Home",

      routes: {
        Home: (nav) => <HomeScreen nav={nav} />,
        ProductDetail: (nav) => <ProductDetailScreen nav={nav} />,
        Checkout: (nav) => <CartScreen nav={nav} />,
        PaymentScreen: (nav) => <PaymentScreen nav={nav} />,
        PaymentSuccess: (nav) => <PaymentSuccessScreen nav={nav} />,
      },

      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke={colors.secondary[500]}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <Path d="M9 22V12h6v10" />
        </Svg>
      ),
    },

    {
      id: "profile",
      label: "Profile",

      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke={"white"}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <Circle cx={12} cy={7} r={4} />
        </Svg>
      ),
      routes: {
        Profile: (nav) => <ProfileScreen nav={nav} />,
      },
    },
    {
      id: "orders",
      label: "Orders",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke={"white"}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M6 7h12l1 14H5L6 7Z" />
          <Path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </Svg>
      ),
      routes: {
        OrderScreen: (nav) => <OrdersScreen nav={nav} />,
      },
    },
  ];

  return (
    <BottomTabLayout
      items={tabs}
      defaultActiveId="home"
      bg={bg.surface}
      borderColor={border.default}
      activePillColor={colors.primary[500]}
      activeTextColor={"white"}
      inactiveTextColor={"white"}
      fontFamily="Parkinsans"
      elevation={0}
      variant="floating"
      showLabels="always"
      hideTabBarOnNested
    />
  );
};

export default AppTabs;
