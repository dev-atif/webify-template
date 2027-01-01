import React, { useState } from "react";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import {
  BottomTabLayout,
  Snackbar,
  Toast,
  View,
  useTheme,
  type BottomTabNavHelper,
  type BottomTabScreenItem,
} from "@groooh/react-native-webify";

import HomeScreen from "./screens/Browse/HomeScreen";

import SearchScreen from "./screens/Browse/FindWashScreen";
import CarWashDetails from "./screens/Browse/PlaceDetails";
import ChoosePackageScreen from "./screens/Browse/ChosePackage";
import ScheduleScreen from "./screens/Browse/ScheduleScreen";
import ReviewBookingScreen from "./screens/Browse/ConfirmBooking";
import PaymentMethodScreen from "./screens/Browse/ConfirmPayment";

import BookingsScreen from "./screens/Booking/Booking";
import BookingDetailsScreen from "./screens/Booking/Detail";
import FavoritesScreen from "./screens/Favourite/Favouites";
import NotificationsScreen from "./screens/Notification/Notification";
import AccountScreen from "./screens/Account/Account";
import SettingsScreen from "./screens/Account/SettingScreen";
import BrowseScreen from "./screens/Browse/SearchScreen";
import { useWindowDimensions } from "react-native";
import AllProductsPage from "./screens/Browse/SearchScreen";
import ProductDetailPage from "./screens/Browse/ProductDetailScreen";

export const AppTabs: React.FC = () => {
  const { bg, text, border, colors } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const [activeTabId, setActiveTabId] = useState("home");

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
  };

  const showSnackbar = (msg: string) => {
    setSnackbarMsg(msg);
    setSnackbarVisible(true);
  };

  const tabs: BottomTabScreenItem[] = [
    // Browse
    {
      id: "home",
      label: "Browse",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Circle cx={11} cy={11} r={8} />
          <Path d="M21 21l-4.35-4.35" />
        </Svg>
      ),
      routes: {
        Home: (nav: BottomTabNavHelper) => <HomeScreen nav={nav} />,
        Search: (nav: BottomTabNavHelper) => (
          <AllProductsPage nav={nav} showToast={showToast} />
        ),

        productDetail: (nav: BottomTabNavHelper) => <ProductDetailPage nav={nav} />,

        // placeDetails: (nav: BottomTabNavHelper) => <CarWashDetails nav={nav} />,

        PackageScreen: (nav: BottomTabNavHelper) => (
          <ChoosePackageScreen nav={nav} />
        ),

        ScheduleScreen: (nav: BottomTabNavHelper) => (
          <ScheduleScreen nav={nav} />
        ),

        ReviewBookingScreen: (nav: BottomTabNavHelper) => (
          <ReviewBookingScreen nav={nav} />
        ),

        PaymentReview: (nav: BottomTabNavHelper) => (
          <PaymentMethodScreen nav={nav} showToast={showToast} />
        ),
      },
    },

    // Bookings
    {
      id: "booking",
      label: "Bookings",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Rect x={3} y={4} width={18} height={18} rx={2} ry={2} />
          <Path d="M16 2v4" />
          <Path d="M8 2v4" />
          <Path d="M3 10h18" />
        </Svg>
      ),
      routes: {
        Booking: (nav: BottomTabNavHelper) => <BookingsScreen nav={nav} />,

        detail: (nav: BottomTabNavHelper) => <BookingDetailsScreen nav={nav} />,
      },
    },

    // Favorites
    {
      id: "favorites",
      label: "Favorites",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </Svg>
      ),
      routes: {
        Favorites: (nav: BottomTabNavHelper) => <FavoritesScreen nav={nav} />,
      },
    },
    // Notification
    {
      id: "notifications",
      label: "Notifications",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </Svg>
      ),
      routes: {
        Notifications: () => <NotificationsScreen />,
      },
    },
    // Account
    {
      id: "account",
      label: "Account",
      icon: (
        <Svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <Circle cx={12} cy={7} r={4} />
        </Svg>
      ),
      routes: {
        Account: (nav: BottomTabNavHelper) => <AccountScreen nav={nav} />,
        setting: (nav: BottomTabNavHelper) => <SettingsScreen nav={nav} />,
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
        activeTextColor={isDesktop ? "#ffff" : "#000000"}
        activeIconColor="#FFFFFF"
        inactiveTextColor={text.secondary}
        fontFamily="Parkinsans"
        fixed
        hideTabBarOnNested
      />

      <Snackbar
        visible={snackbarVisible}
        message={snackbarMsg}
        onDismiss={() => setSnackbarVisible(false)}
        action={{
          label: "OK",
          onPress: () => setSnackbarVisible(false),
        }}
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
