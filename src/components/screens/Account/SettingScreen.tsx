import React, { useState } from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

import {
  View,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Pressable,
  Divider,
  useTheme,
  BottomTabNavHelper,
  Grid,
  Switch,
} from "@groooh/react-native-webify";

type SettingsIconName =
  | "back"
  | "lock"
  | "bell"
  | "hand"
  | "logout"
  | "chevron";

type SettingsIconProps = {
  name: SettingsIconName;
  color?: string;
  size?: number;
};

function SettingsIcon({
  name,
  color = "#FFFFFF",
  size = 20,
}: SettingsIconProps) {
  const common = {
    fill: "none" as const,
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "back" && <Path {...common} d="M15 4 7 12l8 8" />}

      {name === "lock" && (
        <>
          <Path {...common} d="M6.5 10V7.5a5.5 5.5 0 0 1 11 0V10" />
          <Path {...common} d="M5 10h14v11H5z" />
          <Path {...common} d="M12 14v3" />
          <Path {...common} d="M11 14a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z" />
        </>
      )}

      {name === "bell" && (
        <>
          <Path
            {...common}
            d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"
          />
          <Path {...common} d="M10 21h4" />
        </>
      )}

      {name === "hand" && (
        <Path
          {...common}
          d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10 4.5a1.5 1.5 0 0 1 3 0V10 6a1.5 1.5 0 0 1 3 0v6-1a1.5 1.5 0 0 1 3 0v4.5a6.5 6.5 0 0 1-6.5 6.5h-1a6 6 0 0 1-5-2.7L4 14a1.5 1.5 0 0 1 2.5-1.7L8 14"
        />
      )}

      {name === "logout" && (
        <>
          <Path {...common} d="M13 4h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6" />
          <Path {...common} d="M10 8l4 4-4 4" />
          <Path {...common} d="M14 12H3" />
        </>
      )}

      {name === "chevron" && <Path {...common} d="m9 5 7 7-7 7" />}
    </Svg>
  );
}

function AccountIconBadge({
  name,
}: {
  name: Exclude<SettingsIconName, "back" | "chevron">;
}) {
  const { colors } = useTheme();

  return (
    <Box
      width={30}
      height={30}
      radius="sm"
      backgroundColor={colors.primary[500]}
      align="center"
      justify="center"
    >
      <SettingsIcon name={name} size={18} />
    </Box>
  );
}

function AccountRow({
  icon,
  label,
}: {
  icon: Exclude<SettingsIconName, "back" | "chevron">;
  label: string;
}) {
  const { text } = useTheme();

  return (
    <Pressable width="100%">
      <Row align="center" gap="md" paddingY="sm">
        <AccountIconBadge name={icon} />

        <Box flex={1}>
          <Body color={text.primary}>{label}</Body>
        </Box>

        <SettingsIcon name="chevron" color="#C7C7CC" size={19} />
      </Row>
    </Pressable>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const { text } = useTheme();

  return (
    <Row align="center" justify="between" paddingY="sm">
      <Box flex={1}>
        <Body color={text.primary}>{label}</Body>
      </Box>

      <Switch
        value={value}
        onChange={onChange}
        width={52}
        
        height={30}
        thumbSize={25}
      />
    </Row>
  );
}

function OptionRow({ label, value }: { label: string; value: string }) {
  const { text } = useTheme();

  return (
    <Pressable width="100%">
      <Row align="center" gap="sm" paddingY="sm">
        <Box flex={1}>
          <Body color={text.primary}>{label}</Body>
        </Box>

        <Body color="#999999">{value}</Body>

        <SettingsIcon name="chevron" color="#C7C7CC" size={18} />
      </Row>
    </Pressable>
  );
}

function SettingsSectionTitle({ title }: { title: string }) {
  const { text } = useTheme();

  return (
    <Box paddingTop="lg" paddingBottom="sm">
      <Body color={text.primary} weight="bold">
        {title}
      </Body>
    </Box>
  );
}

export default function SettingsScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();
  const { bg, text } = useTheme();

  const isDesktop = Platform.OS === "web" && width >= 768;

  const [newsletter, setNewsletter] = useState(true);
  const [textMessages, setTextMessages] = useState(false);
  const [phoneCalls, setPhoneCalls] = useState(false);

  return (
    <View flex={1} width="100%" backgroundColor={bg.surface}>
      <Stack
        flex={1}
        width="100%"
        paddingX={isDesktop ? "2xl" : "md"}
        paddingTop={isDesktop ? "xl" : "sm"}
        gap={0}
      >
        <Pressable
          width={36}
          height={36}
          justify="center"
          onPress={() => nav.pop()}
        >
          <SettingsIcon name="back" color={text.primary} size={25} />
        </Pressable>

        <Box paddingTop="sm" paddingBottom="md">
          <Heading variant="h2" color={text.primary} weight="bold">
            Settings
          </Heading>
        </Box>

        <SettingsSectionTitle title="Account" />

        <Grid gap={"lg"} columns={{ base: 1, sm: 1, md: 2 }}>
          <Box>
            <AccountRow icon="lock" label="Change Password" />
            <Divider />
          </Box>
          <Box>
            <AccountRow icon="bell" label="Notifications" />
            <Divider />
          </Box>
          <Box>
            <AccountRow icon="hand" label="Privacy Settings" />
            <Divider />
          </Box>
          <Box>
            <AccountRow icon="logout" label="Sign Out" />
            <Divider />
          </Box>
        </Grid>

        <SettingsSectionTitle title="More Options" />

        <Stack gap={0}>
          <ToggleRow
            label="Newsletter"
            value={newsletter}
            onChange={setNewsletter}
          />
          <Divider />
          <ToggleRow
            label="Text Messages"
            value={textMessages}
            onChange={setTextMessages}
          />
          <Divider />
          <ToggleRow
            label="Phone Calls"
            value={phoneCalls}
            onChange={setPhoneCalls}
          />
          <Divider />
          <OptionRow label="Currency" value="$-USD" />
          <Divider />
          <OptionRow label="Languages" value="English" />
          <Divider />
          <OptionRow label="Linked Accounts" value="Facebook, Google" />
          <Divider />
        </Stack>
      </Stack>
    </View>
  );
}
