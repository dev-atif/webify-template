import React, { useState } from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

import {
  Stack,
  Row,
  Grid,
  Card,
  Heading,
  Body,
  Button,
  Image,
  useTheme,
  BottomTabNavHelper,
  Box,
  Pressable,
} from "@groooh/react-native-webify";

import {
  CartUserIcon,
  ChevronLeftIcon,
  HeartIcon,
} from "@groooh/react-native-webify/icons";

const PRODUCT = {
  name: "Puffer Jacket",
  price: "$92.5",
  description:
    "Keep warm and look great with this insulated, lightweight jacket. Ideal for chilly days and outdoor activities.",
  images: [
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=1200",
    "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=1200",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200",
  ],
};

const SIZES = ["S", "M", "L"];

type ProductDetailScreenProps = {
  nav: BottomTabNavHelper;
};

export function ProductDetailScreen({ nav }: ProductDetailScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = Platform.OS === "web" && width >= 768;

  const { bg, text, border } = useTheme();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");

  const [cartAdded, setCartAdded] = useState(false);

  const ProductGallery = (
    <Stack gap="md">
      <Card bg="#E8D8C7" radius="2xl" padding="sm" elevation={0}>
        <Row justify="between" align="center">
          <Button
            ripple={false}
            variant="ghost"
            backgroundColor="transparent"
            onPress={() => nav.pop()}
            iconOnly
          >
            <ChevronLeftIcon color="#171619" />
          </Button>

          <Button
            ripple={false}
            variant="ghost"
            backgroundColor="transparent"
            iconOnly
          >
            <HeartIcon />
          </Button>
        </Row>

        <Image
          source={{ uri: PRODUCT.images[selectedImage] }}
          resizeMode="contain"
          radius="lg"
          style={{
            width: "100%",
            height: isDesktop ? 520 : 390,
          }}
        />
      </Card>

      {/* Product image thumbnails */}
      <Row justify="center" align="center" gap="sm">
        {PRODUCT.images.map((image, index) => {
          const isSelected = selectedImage === index;

          return (
            <Pressable
              key={`${image}-${index}`}
              onPress={() => setSelectedImage(index)}
            >
              <Box
                radius="lg"
                borderWidth={isSelected ? 2 : 1}
                borderColor={isSelected ? text.brand : border.default}
              >
                <Image
                  source={{ uri: image }}
                  resizeMode="cover"
                  width={70}
                  height={70}
                  radius="lg"
                />
              </Box>
            </Pressable>
          );
        })}
      </Row>
    </Stack>
  );

  const ProductInformation = (
    <Stack gap="lg">
      {/* Product name and price */}
      <Stack gap="sm">
        <Row align="center" justify="between">
          <Heading variant="h1" size="2xl" color={text.primary}>
            {PRODUCT.name}
          </Heading>

          <Heading variant="h1" size="xl" color={text.brand}>
            {PRODUCT.price}
          </Heading>
        </Row>

        <Heading variant="h1" size="lg" color={text.primary}>
          Description
        </Heading>

        <Body color={text.secondary}>{PRODUCT.description}</Body>
      </Stack>

      {/* Size selection */}
      <Stack gap="sm">
        <Row align="center" justify="between">
          <Body color={text.primary} weight="bold">
            Select Size
          </Body>

          <Body color={text.secondary}>Size Guide</Body>
        </Row>

        <Row align="center" gap="sm">
          {SIZES.map((size) => {
            const isSelected = selectedSize === size;

            return (
              <Button
                key={size}
                variant={isSelected ? "primary" : "outline"}
                backgroundColor={isSelected ? text.brand : "transparent"}
                borderColor={isSelected ? text.brand : border.default}
                textColor={isSelected ? "#FFFFFF" : text.primary}
                radius="lg"
                onPress={() => setSelectedSize(size)}
              >
                {size}
              </Button>
            );
          })}
        </Row>
      </Stack>

      {/* Add to cart */}
      <Button
        backgroundColor={text.brand}
        textColor="#FFFFFF"
        radius="lg"
        onPress={() => nav.push("Checkout")}
        leftIcon={<CartUserIcon color={"white"} />}
      >
        {cartAdded ? "Added to Cart ✓" : "Add to Cart"}
      </Button>
    </Stack>
  );

  return (
    <Stack flex={1} gap="xl">
      {isDesktop ? (
        <Grid columns={2} gap="2xl">
          <Box>{ProductGallery}</Box>

          <Box>{ProductInformation}</Box>
        </Grid>
      ) : (
        <Stack gap="xl">
          {ProductGallery}
          <Box padding="lg">{ProductInformation}</Box>
        </Stack>
      )}
    </Stack>
  );
}

export default ProductDetailScreen;
