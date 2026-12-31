import React from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Avatar,
  Divider,
  useTheme,
  View,
  Grid,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";

// --------------------------------------------------
// Types
// --------------------------------------------------

type AccountScreenProps = {
  nav: BottomTabNavHelper;
  onEditProfile?: () => void;
  onEditAddress?: () => void;
  onAddAddress?: () => void;
  onEditCard?: (cardId: string) => void;
  onAddCard?: () => void;
  onSettings?: () => void;
  onMore?: () => void;
};

type IconName =
  | "settings"
  | "edit"
  | "more"
  | "plus"
  | "chevron"
  | "map"
  | "card"
  | "user";

type AccountIconProps = {
  name: IconName;
  size?: number;
  color?: string;
};

// --------------------------------------------------
// SVG Icons
// --------------------------------------------------

function AccountIcon({ name, size = 20, color = "#000000" }: AccountIconProps) {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "settings" && (
        <Path
          {...common}
          d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.8 7.8 0 0 0-1.7-1L15 3.5h-4L10.6 6a7.8 7.8 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.8 7.8 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.8 7.8 0 0 0 1.7-1l2.4 1 2-3.4-2.1-1.4Z"
        />
      )}

      {name === "edit" && (
        <>
          <Path {...common} d="m14 6 4 4" />
          <Path
            {...common}
            d="M4 20l4.5-1 10.8-10.8a2.1 2.1 0 0 0-3-3L5.5 16 4 20Z"
          />
        </>
      )}

      {name === "more" && (
        <>
          <Circle cx="5" cy="12" r="1.4" fill={color} stroke="none" />
          <Circle cx="12" cy="12" r="1.4" fill={color} stroke="none" />
          <Circle cx="19" cy="12" r="1.4" fill={color} stroke="none" />
        </>
      )}

      {name === "plus" && (
        <Path {...common} d="M12 5v14M5 12h14" strokeWidth={2.5} />
      )}

      {name === "chevron" && <Path {...common} d="m9 18 6-6-6-6" />}

      {name === "map" && (
        <>
          <Path {...common} d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <Path {...common} d="M9 3v15M15 6v15" />
        </>
      )}

      {name === "card" && (
        <>
          <RectIcon color={color} />
        </>
      )}

      {name === "user" && (
        <>
          <Circle {...common} cx="12" cy="8" r="4" />
          <Path {...common} d="M4 21a8 8 0 0 1 16 0" />
        </>
      )}
    </Svg>
  );
}

function RectIcon({ color }: { color: string }) {
  return (
    <>
      <Path
        d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z"
        stroke={color}
        strokeWidth={1.8}
        fill="none"
      />
      <Path
        d="M3 9h18M7 15h4"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </>
  );
}

// --------------------------------------------------
// Reusable Components
// --------------------------------------------------

function ProfileAvatar({ size }: { size: number }) {
  const { bg, colors } = useTheme();

  return (
    <Avatar
      name="Patricia Kennedy"
      size="lg"
      uri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6YRNS1bEGyBvCXgDqPhGwPiaJimtS-XEgc1BeBdQc3VNZKXx23enW5ho&s=10"
      radius="full"
      backgroundColor={bg.surface}
      textColor={colors.primary[500]}
      editable={false}
    />
  );
}

function AddButton({ onPress }: { onPress?: () => void }) {
  const { colors } = useTheme();

  return (
    <Pressable onPress={onPress}>
      <Box
        width={26}
        height={26}
        radius="full"
        bg={colors.primary[500]}
        align="center"
        justify="center"
      >
        <AccountIcon name="plus" size={17} color="#FFFFFF" />
      </Box>
    </Pressable>
  );
}

function AccountSectionCard({ children }: { children: React.ReactNode }) {
  const { bg, border } = useTheme();

  return (
    <Box
      bg={bg.surface}
      radius="xl"
      borderWidth={1}
      borderColor={border.default}
      padding="lg"
    >
      {children}
    </Box>
  );
}

function SectionHeading({ children }: { children: string }) {
  const { text } = useTheme();

  return (
    <Heading variant="h5" color={text.primary} weight="bold">
      {children}
    </Heading>
  );
}

function AddNewRow({
  label,
  onPress,
}: {
  label: string;
  onPress?: () => void;
}) {
  const { colors } = useTheme();

  return (
    <Row align="center" justify="between">
      <Pressable onPress={onPress}>
        <Body color={colors.primary[500]} weight="medium">
          {label}
        </Body>
      </Pressable>

      <AddButton onPress={onPress} />
    </Row>
  );
}

// --------------------------------------------------
// Mobile Profile Header
// --------------------------------------------------

function ProfileHeader({
  onEditProfile,
  nav,
}: Pick<AccountScreenProps, "onEditProfile" | "nav" | "onMore">) {
  const { colors } = useTheme();

  return (
    <Box
      bg={colors.primary[500]}
      paddingTop="3xl"
      paddingBottom="3xl"
      paddingX="md"
    >
      <Stack align="center" gap="sm">
        <Row align="center" justify="center" gap="md">
          <Pressable onPress={() => nav.push("setting")}>
            <Box
              width={38}
              height={38}
              radius="full"
              borderWidth={1}
              borderColor="#FFFFFF55"
              align="center"
              justify="center"
            >
              <AccountIcon name="settings" color="#FFFFFF" />
            </Box>
          </Pressable>

          <ProfileAvatar size={86} />

          <Pressable onPress={onEditProfile}>
            <Box
              width={38}
              height={38}
              radius="full"
              bg={colors.secondary[500]}
              align="center"
              justify="center"
            >
              <AccountIcon name="edit" color="#FFFFFF" />
            </Box>
          </Pressable>
        </Row>

        <Stack align="center" gap={0}>
          <Heading
            variant="h3"
            color="#FFFFFF"
            weight="bold"
            textAlign="center"
          >
            Patricia Kennedy
          </Heading>

          <Body color="#FFFFFF" size="md">
            patricia@mail.com
          </Body>
        </Stack>
      </Stack>
    </Box>
  );
}

// --------------------------------------------------
// Desktop Profile Banner
// --------------------------------------------------

function DesktopProfileBanner({
  onEditProfile,
  nav,
  onMore,
}: Pick<AccountScreenProps, "onEditProfile" | "nav" | "onMore">) {
  const { text, border, colors } = useTheme();

  return (
    <AccountSectionCard>
      <Row align="center" gap="lg">
        <ProfileAvatar size={104} />

        <Stack flex={1} gap="xs">
          <Caption color={colors.primary[500]}>ACCOUNT PROFILE</Caption>

          <Heading variant="h3" color={text.primary} weight="bold">
            Patricia Kennedy
          </Heading>

          <Body color={text.secondary}>patricia@mail.com</Body>

          <Caption color={text.secondary}>
            Manage your personal information and preferences.
          </Caption>
        </Stack>

        <Row align="center" gap="sm">
          <Pressable onPress={() => nav.push("setting")}>
            <Box
              width={42}
              height={42}
              radius="md"
              borderWidth={1}
              borderColor={border.default}
              align="center"
              justify="center"
            >
              <AccountIcon name="settings" color={text.secondary} />
            </Box>
          </Pressable>
        </Row>
      </Row>
    </AccountSectionCard>
  );
}

// --------------------------------------------------
// Address Section
// --------------------------------------------------

function AddressSection({
  onEditAddress,
  onAddAddress,
}: Pick<AccountScreenProps, "onEditAddress" | "onAddAddress">) {
  const { text } = useTheme();

  return (
    <Stack gap="md">
      <SectionHeading>Address</SectionHeading>

      <Pressable onPress={onEditAddress}>
        <Row align="center" gap="sm">
          <Stack flex={1} gap={0}>
            <Caption color={text.secondary}>Home</Caption>

            <Body color={text.primary} numberOfLines={1}>
              43 Bourke Street, Newbridge NSW 837 R...
            </Body>
          </Stack>

          <AccountIcon name="chevron" color={text.secondary} />
        </Row>
      </Pressable>

      <Divider />

      <AddNewRow label="Add new address" onPress={onAddAddress} />
    </Stack>
  );
}

// --------------------------------------------------
// Payment Cards Section
// --------------------------------------------------

function PaymentCardsSection({
  onEditCard,
  onAddCard,
}: Pick<AccountScreenProps, "onEditCard" | "onAddCard">) {
  const { text, border } = useTheme();

  const cards = [
    {
      id: "main",
      title: "Main card",
      number: "9432 **** **** ****",
    },
    {
      id: "oscar",
      title: "Oscar’s card",
      number: "**** 6857",
    },
  ];

  return (
    <Stack gap="md">
      <SectionHeading>Payment Cards</SectionHeading>

      {cards.map((card, index) => (
        <React.Fragment key={card.id}>
          <Pressable onPress={() => onEditCard?.(card.id)}>
            <Row align="center" gap="sm">
              <Box
                width={40}
                height={40}
                radius="md"
                bg={border.default}
                align="center"
                justify="center"
              >
                <AccountIcon name="card" color={text.secondary} />
              </Box>

              <Stack flex={1} gap={0}>
                <Body color={text.primary} weight="medium">
                  {card.title}
                </Body>

                <Caption color={text.secondary}>{card.number}</Caption>
              </Stack>

              <AccountIcon name="chevron" color={text.secondary} />
            </Row>
          </Pressable>

          {index !== cards.length - 1 && <Divider />}
        </React.Fragment>
      ))}

      <Divider />

      <AddNewRow label="Add new card" onPress={onAddCard} />
    </Stack>
  );
}

// --------------------------------------------------
// Account Preferences Section
// --------------------------------------------------

function AccountActionsCard({
  onEditProfile,
  onSettings,
}: Pick<AccountScreenProps, "onEditProfile" | "onSettings">) {
  const { text, border, colors } = useTheme();

  return (
    <Stack gap="md">
      <Stack gap={0}>
        <SectionHeading>Account preferences</SectionHeading>

        <Caption color={text.secondary}>
          Manage your account and personal details.
        </Caption>
      </Stack>

      <Divider />

      <Pressable onPress={onEditProfile}>
        <Row align="center" gap="sm">
          <Box
            width={40}
            height={40}
            radius="md"
            bg={border.default}
            align="center"
            justify="center"
          >
            <AccountIcon name="user" color={colors.primary[500]} />
          </Box>

          <Stack flex={1} gap={0}>
            <Body color={text.primary} weight="medium">
              Personal information
            </Body>

            <Caption color={text.secondary}>
              Update your profile details
            </Caption>
          </Stack>

          <AccountIcon name="chevron" color={text.secondary} />
        </Row>
      </Pressable>

      <Divider />

      <Pressable onPress={onSettings}>
        <Row align="center" gap="sm">
          <Box
            width={40}
            height={40}
            radius="md"
            bg={border.default}
            align="center"
            justify="center"
          >
            <AccountIcon name="settings" color={colors.primary[500]} />
          </Box>

          <Stack flex={1} gap={0}>
            <Body color={text.primary} weight="medium">
              Account settings
            </Body>

            <Caption color={text.secondary}>
              Manage your account preferences
            </Caption>
          </Stack>

          <AccountIcon name="chevron" color={text.secondary} />
        </Row>
      </Pressable>
    </Stack>
  );
}

// --------------------------------------------------
// Main Account Screen
// --------------------------------------------------

export default function AccountScreen(props: AccountScreenProps) {
  const { width } = useWindowDimensions();
  const { bg, text } = useTheme();

  const isDesktop = Platform.OS === "web" && width >= 768;
  const isWide = Platform.OS === "web" && width >= 1100;

  // ------------------------------------------------
  // Desktop / Tablet Dashboard
  // ------------------------------------------------

  if (isDesktop) {
    return (
      <View flex={1} width="100%" backgroundColor={bg.canvas}>
        <Stack gap="lg" padding={isWide ? "2xl" : "lg"}>
          {/* Page Heading */}
          <Stack gap={0}>
            <Heading variant="h2" color={text.primary} weight="bold">
              My Account
            </Heading>

            <Body color={text.secondary}>
              Manage your profile, addresses and payment methods.
            </Body>
          </Stack>

          {/* Profile Banner */}
          <DesktopProfileBanner {...props} />

          {/* Dashboard Heading */}
          <Stack gap={0}>
            <Heading variant="h4" color={text.primary} weight="bold">
              Account Overview
            </Heading>

            <Caption color={text.secondary}>
              Your personal account information in one place.
            </Caption>
          </Stack>

          {/* Responsive Dashboard Grid */}
          <Grid columns={isWide ? 3 : 2} gap="lg">
            {/* Address */}
            <AccountSectionCard>
              <AddressSection {...props} />
            </AccountSectionCard>

            {/* Payment Cards */}
            <AccountSectionCard>
              <PaymentCardsSection {...props} />
            </AccountSectionCard>

            {/* Account Preferences */}
            <AccountSectionCard>
              <AccountActionsCard {...props} />
            </AccountSectionCard>
          </Grid>
        </Stack>
      </View>
    );
  }

  // ------------------------------------------------
  // Mobile Layout
  // ------------------------------------------------

  return (
    <View flex={1} width="100%" backgroundColor={bg.surface}>
      <Stack gap={0}>
        <ProfileHeader {...props} />

        <Box
          bg={bg.surface}
          radius="xl"
          paddingX="md"
          paddingTop="lg"
          paddingBottom="2xl"
          marginTop={-8}
        >
          <AddressSection {...props} />

          <Stack paddingTop="2xl">
            <PaymentCardsSection {...props} />
          </Stack>

          <Stack paddingTop="2xl">
            <AccountActionsCard {...props} />
          </Stack>
        </Box>
      </Stack>
    </View>
  );
}
