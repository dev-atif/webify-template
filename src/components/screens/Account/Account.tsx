import React from "react";
import { ScrollView } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import {
  View,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Button,
  Badge,
  Divider,
  Grid,
} from "@groooh/react-native-webify";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const RED = "#DC4545";

interface ProfilePageProps {
  onEditProfile?: () => void;
  onMenuPress?: (id: string) => void;
  onLogout?: () => void;
}

interface IconProps {
  color?: string;
  size?: number;
}

interface ProfileMenuItemProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onPress?: () => void;
  showDivider?: boolean;
}

function UserIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8" />
      <Path
        d="M4 21C4 16.8 7.6 14 12 14C16.4 14 20 16.8 20 21"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function OrderIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="4"
        y="3"
        width="16"
        height="18"
        rx="2"
        stroke={color}
        strokeWidth="1.8"
      />
      <Path
        d="M8 8H16M8 12H16M8 16H13"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function LocationIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 10C20 15 12 22 12 22S4 15 4 10C4 5.6 7.6 2 12 2S20 5.6 20 10Z"
        stroke={color}
        strokeWidth="1.8"
      />
      <Circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth="1.8" />
    </Svg>
  );
}

function CardIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth="1.8"
      />
      <Path d="M2 10H22" stroke={color} strokeWidth="1.8" />
      <Path
        d="M6 15H10"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function HeartIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20.8 4.6C18.8 2.6 15.5 2.6 13.5 4.6L12 6.1L10.5 4.6C8.5 2.6 5.2 2.6 3.2 4.6C1.2 6.6 1.2 9.9 3.2 11.9L12 20.5L20.8 11.9C22.8 9.9 22.8 6.6 20.8 4.6Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function HelpIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <Path
        d="M9.5 9C9.5 7.6 10.5 6.7 12 6.7C13.5 6.7 14.5 7.6 14.5 9C14.5 10.3 13.7 10.8 12.8 11.4C12.1 11.9 12 12.3 12 13"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Circle cx="12" cy="16.5" r="0.9" fill={color} />
    </Svg>
  );
}

function SettingsIcon({ color = GREEN, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8" />
      <Path
        d="M19.4 15A1.7 1.7 0 0 0 19.7 17L19.8 17.1L17.1 19.8L17 19.7A1.7 1.7 0 0 0 15 19.4A1.7 1.7 0 0 0 14 21H10A1.7 1.7 0 0 0 9 19.4A1.7 1.7 0 0 0 7 19.7L6.9 19.8L4.2 17.1L4.3 17A1.7 1.7 0 0 0 4.6 15A1.7 1.7 0 0 0 3 14H2V10H3A1.7 1.7 0 0 0 4.6 9A1.7 1.7 0 0 0 4.3 7L4.2 6.9L6.9 4.2L7 4.3A1.7 1.7 0 0 0 9 4.6A1.7 1.7 0 0 0 10 3H14A1.7 1.7 0 0 0 15 4.6A1.7 1.7 0 0 0 17 4.3L17.1 4.2L19.8 6.9L19.7 7A1.7 1.7 0 0 0 19.4 9A1.7 1.7 0 0 0 21 10H22V14H21A1.7 1.7 0 0 0 19.4 15Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronIcon({ color = MUTED, size = 18 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18L15 12L9 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function LogoutIcon({ color = RED, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M10 17L15 12L10 7M15 12H3"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 3H19C20.1 3 21 3.9 21 5V19C21 20.1 20.1 21 19 21H12"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ProfileMenuItem({
  title,
  subtitle,
  icon,
  onPress,
  showDivider = true,
}: ProfileMenuItemProps) {
  return (
    <Stack>
      <Pressable onPress={onPress}>
        <Row align="center" gap="md" paddingY="sm">
          <Box
            width={42}
            height={42}
            radius="lg"
            backgroundColor={LIGHT_GREEN}
            align="center"
            justify="center"
          >
            {icon}
          </Box>

          <Stack flex={1} gap="2xs">
            <Body color={DARK} weight="semibold" size="md">
              {title}
            </Body>

            <Caption color={MUTED} size="sm">
              {subtitle}
            </Caption>
          </Stack>

          <ChevronIcon />
        </Row>
      </Pressable>

      {showDivider && <Divider color={BORDER} />}
    </Stack>
  );
}

function ProfileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Stack gap="sm">
      <Heading variant="h5" color={DARK}>
        {title}
      </Heading>
      {children}
    </Stack>
  );
}

function StatCard({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Box
      flex={1}
      backgroundColor={WHITE}
   
      radius="lg"
      padding="sm"
      align="center"
      gap="xs"
    >
      <Box
        width={38}
        height={38}
        radius="full"
        backgroundColor={LIGHT_GREEN}
        align="center"
        justify="center"
      >
        {icon}
      </Box>

      <Heading variant="h4" color={GREEN}>
        {value}
      </Heading>

      <Caption color={MUTED} size="xs">
        {label}
      </Caption>
    </Box>
  );
}

// Dummy profile data
const profile = {
  name: "Jhon Deo",
  email: "Jhon@example.com",
  phone: "+92 300 1234567",
  address: "Faisalabad, Pakistan",
  memberSince: "January 2027",
  membership: "Premium Member",
  avatar: "J",
};

// Account statistics
const accountStats = [
  {
    id: "orders",
    value: "12",
    label: "Orders",
    icon: <OrderIcon />,
  },
  {
    id: "wishlist",
    value: "8",
    label: "Wishlist",
    icon: <HeartIcon />,
  },
  {
    id: "membership",
    value: "Gold",
    label: "Membership",
    icon: <UserIcon />,
  },
];

// Personal information
const personalInformation = [
  {
    id: "name",
    label: "Full Name",
    value: profile.name,
    icon: <UserIcon color={MUTED} />,
  },
  {
    id: "email",
    label: "Email Address",
    value: profile.email,
    icon: (
      <Body color={GREEN} weight="bold">
        @
      </Body>
    ),
  },
  {
    id: "phone",
    label: "Phone Number",
    value: profile.phone,
    icon: (
      <Body color={GREEN} weight="bold">
        #
      </Body>
    ),
  },
  {
    id: "address",
    label: "Address",
    value: profile.address,
    icon: <LocationIcon color={MUTED} />,
  },
];

// Shopping menu
const shoppingItems = [
  {
    id: "orders",
    title: "My Orders",
    subtitle: "Track and manage your orders",
    icon: <OrderIcon />,
  },
  {
    id: "wishlist",
    title: "My Wishlist",
    subtitle: "Your saved products",
    icon: <HeartIcon />,
  },
  {
    id: "addresses",
    title: "My Addresses",
    subtitle: "Manage delivery addresses",
    icon: <LocationIcon />,
  },
  {
    id: "payments",
    title: "Payment Methods",
    subtitle: "Manage your payment options",
    icon: <CardIcon />,
  },
];

// Preferences and support menu
const preferenceItems = [
  {
    id: "settings",
    title: "Account Settings",
    subtitle: "Manage your account preferences",
    icon: <SettingsIcon />,
  },
  {
    id: "notifications",
    title: "Notifications",
    subtitle: "Manage alerts and notifications",
    icon: <HelpIcon />,
  },
  {
    id: "help",
    title: "Help Center",
    subtitle: "Find answers to common questions",
    icon: <HelpIcon />,
  },
  {
    id: "contact",
    title: "Contact Us",
    subtitle: "Get in touch with our team",
    icon: <UserIcon />,
  },
];

export default function ProfilePage({
  onEditProfile,
  onMenuPress,
  onLogout,
}: ProfilePageProps) {
  return (
    <View flex={1} backgroundColor={BG} padding={"lg"} radius="lg">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Stack gap="lg">
          {/* Header */}
          <Row align="center" justify="between">
            <Stack gap="2xs">
              <Heading variant="h2" color={DARK}>
                My Account
              </Heading>

              <Caption color={MUTED}>
                Manage your profile and preferences
              </Caption>
            </Stack>

            <Pressable onPress={() => onMenuPress?.("settings")}>
              <Box
                width={44}
                height={44}
                radius="full"
                backgroundColor={WHITE}
                align="center"
                justify="center"
              >
                <SettingsIcon />
              </Box>
            </Pressable>
          </Row>

          {/* Profile Banner */}
          <Box backgroundColor={GREEN} radius="xl" padding="lg" gap="md">
            <Row align="center" gap="md">
              <Box
                width={66}
                height={66}
                radius="full"
                backgroundColor={WHITE}
                align="center"
                justify="center"
              >
                <Heading variant="h2" color={GREEN}>
                  {profile.avatar}
                </Heading>
              </Box>

              <Stack flex={1} gap="xs">
                <Heading variant="h4" color={WHITE}>
                  {profile.name}
                </Heading>

                <Body color="#D8E8DD" size="sm">
                  {profile.email}
                </Body>

                <Box
                  width="fit-content"
                  paddingX="2xs"
                  paddingY="2xs"
                  radius="sm"
                >
                  <Badge
                    label={profile.membership}
                    backgroundColor="#E8F4E9"
                    textColor={GREEN}
                    size="sm"
                  />
                </Box>
              </Stack>
            </Row>

            <Divider color="#47745B" />

            <Row align="center" justify="between">
              <Stack gap="2xs">
                <Caption color="#D8E8DD">Member since</Caption>

                <Body color={WHITE} weight="semibold">
                  {profile.memberSince}
                </Body>
              </Stack>

              <Button
                size="sm"
                variant="outline"
                backgroundColor={WHITE}
                textColor={GREEN}
                borderColor={WHITE}
                onPress={onEditProfile}
              >
                Edit Profile
              </Button>
            </Row>
          </Box>

          {/* Account Overview */}
          <ProfileSection title="Account Overview">
            <Row gap="sm">
              {accountStats.map((item) => (
                <StatCard
                  key={item.id}
                  value={item.value}
                  label={item.label}
                  icon={item.icon}
                />
              ))}
            </Row>
          </ProfileSection>

          {/* Personal Information */}
          <ProfileSection title="Personal Information">
            <Box backgroundColor={WHITE} radius="lg" padding="md" gap="md">
              <Row align="center" justify="between">
                <Body color={DARK} weight="semibold">
                  Your Details
                </Body>

                <Pressable onPress={onEditProfile}>
                  <Body color={GREEN} weight="semibold" size="sm">
                    Edit
                  </Body>
                </Pressable>
              </Row>

              <Divider color={BORDER} />

              <Grid columns={{ base: 1, sm: 1, md: 2 }} gap="md">
                {personalInformation.map((item, index) => (
                  <Stack key={item.id} gap="md">
                    <Row align="center" gap="sm">
                      <Box width={22} align="center">
                        {item.icon}
                      </Box>

                      <Stack flex={1} gap="2xs">
                        <Caption color={MUTED}>{item.label}</Caption>

                        <Body color={DARK} weight="medium">
                          {item.value}
                        </Body>
                      </Stack>
                    </Row>

                    {index !== personalInformation.length - 1 && (
                      <Divider color={BORDER} />
                    )}
                  </Stack>
                ))}
              </Grid>
            </Box>
          </ProfileSection>

          {/* Shopping */}
          <ProfileSection title="Shopping">
            <Box backgroundColor={WHITE} radius="lg" padding="md">
              <Grid columns={{ base: 1, sm: 1, md: 2 }} gap="md">
                {shoppingItems.map((item, index) => (
                  <ProfileMenuItem
                    key={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                    icon={item.icon}
                    onPress={() => onMenuPress?.(item.id)}
                    showDivider={index !== shoppingItems.length - 1}
                  />
                ))}
              </Grid>
            </Box>
          </ProfileSection>

          {/* Preferences and Support */}
          <ProfileSection title="Preferences & Support">
            <Box backgroundColor={WHITE} radius="lg" padding="md">
              <Grid columns={{ base: 1, sm: 1, md: 2 }} gap="md">
                {preferenceItems.map((item, index) => (
                  <ProfileMenuItem
                    key={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                        icon={item.icon}
                  onPress={() => onMenuPress?.(item.id)}
                  showDivider={index !== preferenceItems.length - 1}
                />
              ))}
              </Grid>
            </Box>
          </ProfileSection>

          {/* Logout */}
          <Pressable onPress={onLogout}>
            <Box backgroundColor={WHITE} radius="lg" padding="md">
              <Row align="center" justify="center" gap="sm">
                <LogoutIcon />

                <Body color={RED} weight="semibold">
                  Log Out
                </Body>
              </Row>
            </Box>
          </Pressable>

          {/* Footer */}
          <Stack align="center" gap="xs" padding="sm">
            <Caption color={MUTED}>Pharmacy Store</Caption>

            <Caption color={MUTED} size="xs">
              Version 1.0.0
            </Caption>

            <Caption color={MUTED} size="xs">
              Your health, our priority.
            </Caption>
          </Stack>
        </Stack>
      </ScrollView>
    </View>
  );
}
