import React, { useState } from "react";
import Svg, { Path, Circle } from "react-native-svg";

import {
  BottomTabLayout,
  Snackbar,
  Toast,
  View,
  useTheme,
  type BottomTabNavHelper,
  type BottomTabScreenItem,
} from "@groooh/react-native-webify";

import HomeScreen from "./screens/HomeScreen";
import CartScreen from "./screens/CheckoutScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PaymentSuccessScreen from "./screens/PaymentSuccess";
import ProfileScreen from "./screens/ProfileScreen";
import OrdersScreen from "./screens/OrderScreen";
import SnackDetailScreen from "./screens/ProductDetailScreen";
import SearchScreen from "./screens/FindWashScreen";
import CarWashDetails from "./screens/PlaceDetails";
import ChoosePackageScreen from "./screens/ChosePackage";
import ScheduleScreen from "./screens/ScheduleScreen";
import ReviewBookingScreen from "./screens/ConfirmBooking";
import PaymentMethodScreen from "./screens/ConfirmPayment";

export const AppTabs: React.FC = () => {
  const { bg, text, border, colors } = useTheme();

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
    {
      id: "home",
      label: "Home",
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
          <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <Path d="M9 22V12h6v10" />
        </Svg>
      ),
      routes: {
        Home: (nav: BottomTabNavHelper) => <HomeScreen nav={nav} />,
        findwash: (nav: BottomTabNavHelper) => <SearchScreen nav={nav} />,
        placeDetails: (nav: BottomTabNavHelper) => <CarWashDetails nav={nav} />,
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
          <PaymentMethodScreen nav={nav} />
        ),
      },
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
        Profile: (nav: BottomTabNavHelper) => <ProfileScreen nav={nav} />,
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
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d="M6 7h12l1 14H5L6 7Z" />
          <Path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </Svg>
      ),
      routes: {
        OrderScreen: (nav: BottomTabNavHelper) => <OrdersScreen nav={nav} />,
      },
    },
  ];

  void showToast;
  void showSnackbar;

  return (
    <View flex={1}>
      <BottomTabLayout
        items={tabs}
        defaultActiveId="home"
        variant="default"
        elevation={0}
        showLabels="always"
        bg={bg.surface}
        borderColor={border.default}
        activePillColor={colors.primary[500]}
        activeTextColor="#FFFFFF"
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
