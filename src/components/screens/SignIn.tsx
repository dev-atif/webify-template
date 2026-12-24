import React from "react";

import {
  Stack,
  Row,
  Card,
  Heading,
  Body,
  Input,
  PasswordInput,
  InputFrame,
  Button,
  Pressable,
  useTheme,
} from "@groooh/react-native-webify";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";

type SignInScreenProps = {
  onBack?: () => void;
  onSignIn?: () => void;
  onForgotPassword?: () => void;
  onContinueWithPhone?: () => void;
  onCreateAccount?: () => void;
};

export const SignInScreen = ({
  onBack = () => {},
  onSignIn = () => {},
  onForgotPassword = () => {},
  onContinueWithPhone = () => {},
  onCreateAccount = () => {},
}: SignInScreenProps) => {
  const theme = useTheme();
  return (
    <Stack flex={1} padding="lg" justify="between" gap="lg">
      <Stack gap="xl">
        <Row align="center">
          <Button
            iconOnly
            backgroundColor={theme.semantic.background.surface}
            ripple={false}
            onPress={() => onBack()}
          >
            <ChevronLeftIcon color="white" />
          </Button>
        </Row>

        <Stack gap="xs">
          <Heading variant="h1">Welcome back</Heading>

          <Body size="lg">Sign in to see your bag and orders.</Body>
        </Stack>

        {/* FORM */}
        <Stack gap="lg">
          <Stack gap="sm">
            <Input
              label="Email"
              placeholder="you@example.com"
              autoCapitalize="none"
              backgroundColor={theme.semantic.background.surface}
              borderColor={theme.semantic.border.default}
              focusBorderColor={theme.border.focus}
              height={50}
            />
          </Stack>

          <Stack gap="sm">
            <PasswordInput
              placeholder="Your password"
              backgroundColor={theme.semantic.background.surface}
              borderColor={theme.semantic.border.default}
              height={50}
              label="Password"
              focusBorderColor={theme.border.focus}
            />

            <Row justify="end">
              <Pressable onPress={onForgotPassword}>
                <Body weight="bold" color={theme.semantic.text.link}>
                  Forgot password?
                </Body>
              </Pressable>
            </Row>
          </Stack>

          <Stack gap="md">
            <Button
              variant="primary"
              onPress={onSignIn}
              width="100%"
              height={64}
              radius="xl"
              textColor="black"
            >
              Sign in
            </Button>

            <Button
            
              variant="outline"
              onPress={onContinueWithPhone}
              width="100%"
              height={64}
              radius="xl"
              borderColor={theme.semantic.border.default}
              textColor="white"
            >
              Continue with phone
            </Button>
          </Stack>
        </Stack>
      </Stack>

      {/* BOTTOM CREATE ACCOUNT */}
      <Row align="center" justify="center" gap="xs">
        <Body size="md">New here?</Body>

        <Pressable onPress={onCreateAccount}>
          <Body weight="bold" size="md" color={theme.semantic.text.link}>
            Create account
          </Body>
        </Pressable>
      </Row>
    </Stack>
  );
};

export default SignInScreen;
