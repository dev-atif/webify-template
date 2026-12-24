import React from "react";
import Svg, { Path, Circle } from "react-native-svg";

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
  Divider,
  useTheme,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";
import { ChevronRightIcon } from "@groooh/react-native-webify/icons";

// --------------------------------------------------
// PROFILE ICONS
// --------------------------------------------------

const ProfileIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.7} fill="none" />
    <Path
      d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
      strokeLinecap="round"
    />
  </Svg>
);

const ShoppingBagIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path
      d="M4 8h16l-1 13H5L4 8Z"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
      strokeLinejoin="round"
    />
    <Path
      d="M9 8V6a3 3 0 0 1 6 0v2"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
      strokeLinecap="round"
    />
  </Svg>
);

const CardIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <RectPlaceholder color={color} />
  </Svg>
);

const RectPlaceholder = ({ color }: { color: string }) => (
  <>
    <Path
      d="M3 6h18v12H3z"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
      strokeLinejoin="round"
    />
    <Path d="M3 10h18" stroke={color} strokeWidth={1.7} />
    <Path d="M7 15h4" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
  </>
);

const LocationIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path
      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
    />
    <Circle
      cx="12"
      cy="10"
      r="2.5"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
    />
  </Svg>
);

const SettingsIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Circle
      cx="12"
      cy="12"
      r="3"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
    />
    <Path
      d="m19.4 15 .1.1 1.1 1.9-2 3.5-2.2-.5a8 8 0 0 1-1.8 1l-.7 2h-4l-.7-2a8 8 0 0 1-1.8-1l-2.2.5-2-3.5 1.1-1.9a8 8 0 0 1 0-2.1l-1.1-1.9 2-3.5 2.2.5a8 8 0 0 1 1.8-1l.7-2h4l.7 2a8 8 0 0 1 1.8 1l2.2-.5 2 3.5-1.1 1.9a8 8 0 0 1-.1 2.1Z"
      stroke={color}
      strokeWidth={1.2}
      fill="none"
      transform="translate(0 -2) scale(1 0.9)"
    />
  </Svg>
);

const HelpIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Circle
      cx="12"
      cy="12"
      r="9"
      stroke={color}
      strokeWidth={1.7}
      fill="none"
    />
    <Path
      d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      fill="none"
    />
  </Svg>
);

const LogoutIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path
      d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M15 16l4-4-4-4M19 12H9"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);


// --------------------------------------------------
// PROFILE MENU ITEM
// --------------------------------------------------

type ProfileMenuItemProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  onPress: () => void;
  danger?: boolean;
};

const ProfileMenuItem = ({
  title,
  description,
  icon,
  onPress,
  danger = false,
}: ProfileMenuItemProps) => {
  const { text } = useTheme();

  return (
    <Pressable onPress={onPress}>
      <Row align="center" gap="md" padding="sm">
        <Box
          width={46}
          height={46}
          radius="lg"
          bg={danger ? "#3A2020" : "#29272B"}
          align="center"
          justify="center"
        >
          {icon}
        </Box>

        <Stack flex={1} gap="xs">
          <Body color={danger ? "#FF8A80" : text.primary} weight="bold">
            {title}
          </Body>

          <Body color={text.secondary} size="xs">
            {description}
          </Body>
        </Stack>

        <ChevronRightIcon color={text.secondary} />
      </Row>
    </Pressable>
  );
};


type ProfileScreenProps = {
  nav: BottomTabNavHelper;
};

const ProfileScreen = ({ nav }: ProfileScreenProps) => {
  const { bg, text } = useTheme();

  const menuItems = [
    {
      title: "My Orders",
      description: "Track and manage your orders",
      icon: <ShoppingBagIcon color={text.brand} />,
      onPress: () => nav.push("Orders"),
    },
    {
      title: "Payment Methods",
      description: "Manage your saved cards and accounts",
      icon: <CardIcon color={text.brand} />,
      onPress: () => nav.push("PaymentMethods"),
    },
    {
      title: "My Addresses",
      description: "Manage your delivery addresses",
      icon: <LocationIcon color={text.brand} />,
      onPress: () => nav.push("Addresses"),
    },
    {
      title: "Settings",
      description: "Account preferences and notifications",
      icon: <SettingsIcon color={text.brand} />,
      onPress: () => nav.push("Settings"),
    },
    {
      title: "Help & Support",
      description: "Get help with your shopping experience",
      icon: <HelpIcon color={text.brand} />,
      onPress: () => nav.push("Help"),
    },
  ];

  return (
    <Box flex={1}>
      <Stack flex={1} padding="md" gap="lg">
        {/* HEADER */}

        <Row align="center" justify="between">
          <Heading variant="h2" color={text.primary}>
            My Profile
          </Heading>

          <Button
            variant="outline"
            size="sm"
            radius="lg"
            borderColor={text.brand}
            textColor={text.brand}
            onPress={() => nav.push("EditProfile")}
          >
            Edit Profile
          </Button>
        </Row>

     

        <Card bg={bg.surface} radius="2xl" padding="lg" elevation={0}>
          <Row align="center" gap="md">
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85",
              }}
              style={{
                width: 82,
                height: 82,
                borderRadius: 50,
              }}
              resizeMode="cover"
            />

            <Stack flex={1} gap="xs">
              <Heading variant="h2" color={text.primary}>
                Alex Morgan
              </Heading>

              <Body color={text.secondary} size="sm">
                alex.morgan@email.com
              </Body>

              <Body color={text.brand} size="xs" weight="bold">
                Premium Member
              </Body>
            </Stack>
          </Row>
        </Card>

        {/* ACCOUNT INFORMATION */}

        <Stack gap="sm">
          <Heading variant="h2" color={text.primary}>
            Account
          </Heading>

          <Card bg={bg.surface} radius="2xl" padding="sm" elevation={0}>
            {menuItems.map((item, index) => (
              <Box key={item.title}>
                <ProfileMenuItem
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  onPress={item.onPress}
                />

               
              </Box>
            ))}
          </Card>
        </Stack>

        {/* LOGOUT */}

        <Card bg={bg.surface} radius="2xl" padding="sm" elevation={0}>
          <ProfileMenuItem
            title="Log Out"
            description="Sign out from your account"
            icon={<LogoutIcon color="#FF8A80" />}
            danger
            onPress={() => {
              // Connect your logout action here.
            }}
          />
        </Card>

        <Box flex={1} />

       

        <Body color={text.secondary} size="xs">
          OUTFITRY • VERSION 1.0.0
        </Body>
      </Stack>
    </Box>
  );
};

export default ProfileScreen;
