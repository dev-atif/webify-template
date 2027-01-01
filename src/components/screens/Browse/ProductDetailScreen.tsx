import React, { useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

import {
  View,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Image,
  Divider,
  Breadcrumb,
  BottomTabNavHelper,
  Rating,
} from "@groooh/react-native-webify";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";

type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  badge: string;
  stock: string;
  sku: string;
  brand: string;
  images: string[];
  benefits: string[];
  specifications: {
    label: string;
    value: string;
  }[];
};

const product: Product = {
  id: 1,
  name: "Vitamin C 1000mg",
  category: "Vitamins & Supplements",
  description:
    "Support your everyday wellness with Vitamin C 1000mg. A convenient daily supplement formulated to support immune health and provide antioxidant protection.",
  price: 850,
  oldPrice: 1050,
  rating: 4.8,
  reviews: 128,
  badge: "Best Seller",
  stock: "In Stock",
  sku: "VIT-C-1000",
  brand: "HealthPlus",
  images: [
    "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1000",
    "https://images.unsplash.com/photo-1550572017-edd951b55104?w=1000",
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1000",
  ],
  benefits: [
    "Supports immune system health",
    "Provides antioxidant protection",
    "Supports collagen production",
    "Helps maintain everyday wellness",
  ],
  specifications: [
    { label: "Brand", value: "HealthPlus" },
    { label: "Product Type", value: "Vitamin Supplement" },
    { label: "Strength", value: "1000mg" },
    { label: "Quantity", value: "60 Tablets" },
    { label: "Form", value: "Tablet" },
    { label: "SKU", value: "VIT-C-1000" },
  ],
};

function StarIcon({
  size = 16,
  color = ORANGE,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2Z"
        fill={color}
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function HeartIcon({
  size = 22,
  filled = false,
}: {
  size?: number;
  filled?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
        fill={filled ? "#E5484D" : "none"}
        stroke={filled ? "#E5484D" : GREEN}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CheckIcon({
  size = 16,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="m5 12 4 4L19 6"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TruckIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3 6h12v12H3zM15 10h4l3 3v5h-7"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle
        cx={7.5}
        cy={18}
        r={2}
        fill={WHITE}
        stroke={color}
        strokeWidth={1.7}
      />
      <Circle
        cx={18}
        cy={18}
        r={2}
        fill={WHITE}
        stroke={color}
        strokeWidth={1.7}
      />
    </Svg>
  );
}

function ShieldIcon({
  size = 22,
  color = GREEN,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="m9 12 2 2 4-4"
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ProductBadge({ label }: { label: string }) {
  return (
    <Box backgroundColor={LIGHT_GREEN} radius="sm" padding={2}>
      <Caption color={GREEN} weight="semibold">
        {label}
      </Caption>
    </Box>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <Heading variant="h3" color={DARK}>
      {title}
    </Heading>
  );
}

function TextStrike({ children }: { children: React.ReactNode }) {
  return (
    <View>
      <Body color={MUTED} style={{ textDecorationLine: "line-through" }}>
        {children}
      </Body>
    </View>
  );
}

type ProductDetailPageProps = {
  showToast?: (message: string) => void;
  nav: BottomTabNavHelper;
};

export default function ProductDetailPage({
  showToast,
  nav,
}: ProductDetailPageProps) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;
  const isTablet = width >= 700;

  const pagePadding = isDesktop || isTablet ? "xl" : "md";

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );

  const handleAddToCart = () => {
    showToast?.(`${product.name} added to cart (${quantity})`);
  };

  const ProductGallery = () => (
    <Stack width="100%" gap="md">
      <Box
        width="100%"
        radius="md"
        backgroundColor="#F3F7F3"
        position="relative"
      >
        <Image
          source={{ uri: product.images[selectedImage] }}
          width="100%"
          height={isDesktop ? 440 : isTablet ? 380 : 320}
          resizeMode="cover"
        />

        <Box position="absolute" top={12} left={12}>
          <ProductBadge label={product.badge} />
        </Box>
      </Box>

      <Row width="100%" gap="sm">
        {product.images.map((image, index) => (
          <Pressable
            key={image}
            width="32%"
            radius="md"
            backgroundColor={WHITE}
            onPress={() => setSelectedImage(index)}
          >
            <Box width="100%" radius="md">
              <Image
                source={{ uri: image }}
                width="100%"
                height={isDesktop ? 110 : 90}
                resizeMode="cover"
              />
            </Box>
          </Pressable>
        ))}
      </Row>
    </Stack>
  );

  const ProductInformation = () => (
    <Stack width="100%" gap="lg">
      <Stack gap="sm">
        <Caption color={MUTED}>{product.category}</Caption>

        <Heading variant="h2" color={DARK}>
          {product.name}
        </Heading>

        <Rating
          value={product.rating}
          count={product.reviews}
          max={5}
          color={ORANGE}
        />
      </Stack>

      <Divider color={BORDER} />

      <Stack gap="sm">
        <Row align="center" gap="sm">
          <Heading variant="h2" color={GREEN}>
            Rs. {product.price.toLocaleString()}
          </Heading>

          <TextStrike>Rs. {product.oldPrice.toLocaleString()}</TextStrike>

          <ProductBadge label={`${discount}% OFF`} />
        </Row>

        <Row align="center" gap="xs">
          <Box width={8} height={8} radius="full" backgroundColor={GREEN} />

          <Body color={GREEN} weight="semibold">
            {product.stock}
          </Body>
        </Row>

        <Caption color={MUTED}>SKU: {product.sku}</Caption>
      </Stack>

      <Body color={MUTED}>{product.description}</Body>

      <Divider color={BORDER} />

      <Stack gap="md">
        <Body color={DARK} weight="semibold">
          Quantity
        </Body>

        <Row align="center" gap="md">
          <Row align="center" gap="none" radius="md">
            <Pressable
              padding="sm"
              onPress={() => setQuantity((current) => Math.max(1, current - 1))}
            >
              <Body color={DARK} weight="semibold">
                −
              </Body>
            </Pressable>

            <Box align="center">
              <Body color={DARK} weight="semibold">
                {quantity}
              </Body>
            </Box>

            <Pressable
              padding="sm"
              onPress={() => setQuantity((current) => current + 1)}
            >
              <Body color={DARK} weight="semibold">
                +
              </Body>
            </Pressable>
          </Row>

          <Box flex={1}>
            <Pressable
              backgroundColor={GREEN}
              radius="md"
              padding="md"
              align="center"
              onPress={handleAddToCart}
            >
              <Body color={WHITE} weight="semibold">
                Add to Cart
              </Body>
            </Pressable>
          </Box>

          <Pressable
            radius="md"
            padding="md"
            align="center"
            justify="center"
            onPress={() => setIsFavorite((current) => !current)}
          >
            <HeartIcon size={22} filled={isFavorite} />
          </Pressable>
        </Row>

        <Body color={MUTED}>
          Subtotal: Rs. {(product.price * quantity).toLocaleString()}
        </Body>
      </Stack>

      <Divider color={BORDER} />

      <Stack gap="md">
        <Row align="center" gap="sm">
          <TruckIcon />

          <Stack flex={1} gap="2xs">
            <Body color={DARK} weight="semibold">
              Fast Delivery
            </Body>
            <Caption color={MUTED}>Delivered to your doorstep</Caption>
          </Stack>
        </Row>

        <Row align="center" gap="sm">
          <ShieldIcon />

          <Stack flex={1} gap="2xs">
            <Body color={DARK} weight="semibold">
              Quality Assured
            </Body>
            <Caption color={MUTED}>
              Genuine and quality-checked products
            </Caption>
          </Stack>
        </Row>
      </Stack>
    </Stack>
  );

  return (
    <View flex={1} backgroundColor={BG} radius="lg" marginTop={20} >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
        }}
      >
        <Stack width="100%" alignSelf="center" padding={pagePadding} gap="xl">
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              {
                id: "home",
                label: "Home",
                onPress: () => nav.push("Home"),
              },
              {
                id: "products",
                label: "All Products",
                onPress: () => nav.push("Search"),
              },
              {
                id: "product",
                label: product.name,
                current: true,
              },
            ]}
            separator="/"
          />

          {/* Product Overview */}
          {isDesktop ? (
            <Row width="100%" gap="2xl" align="start">
              <Stack width="50%" gap="md">
                <ProductGallery />
              </Stack>

              <Stack width="50%" gap="lg">
                <ProductInformation />
              </Stack>
            </Row>
          ) : (
            <Stack width="100%" gap="lg">
              <Stack width="100%" gap="md">
                <ProductGallery />
              </Stack>

              <Stack width="100%" gap="lg">
                <ProductInformation />
              </Stack>
            </Stack>
          )}

          {/* Product Benefits */}
          <Divider color={BORDER} />

          <Stack width="100%" gap="md">
            <SectionTitle title="Product Benefits" />

            <Stack gap="md">
              {product.benefits.map((benefit, index) => (
                <Row key={index} align="center" gap="sm">
                  <CheckIcon />

                  <Body color={DARK}>{benefit}</Body>
                </Row>
              ))}
            </Stack>
          </Stack>

          {/* Product Specifications */}
          <Divider color={BORDER} />

          <Stack width="100%" gap="md">
            <SectionTitle title="Product Specifications" />

            <Stack width="100%" backgroundColor={WHITE} radius="md" gap="none">
              {product.specifications.map((specification, index) => (
                <React.Fragment key={specification.label}>
                  <Row width="100%" padding="md" align="center" gap="md">
                    <Box width="40%">
                      <Body color={MUTED}>{specification.label}</Body>
                    </Box>

                    <Box flex={1}>
                      <Body color={DARK} weight="semibold">
                        {specification.value}
                      </Body>
                    </Box>
                  </Row>

                  {index !== product.specifications.length - 1 && (
                    <Divider color={BORDER} />
                  )}
                </React.Fragment>
              ))}
            </Stack>
          </Stack>

          {/* Important Information */}
          <Divider color={BORDER} />

          <Stack
            width="100%"
            backgroundColor={LIGHT_GREEN}
            radius="md"
            padding="lg"
            gap="sm"
          >
            <Heading variant="h3" color={DARK}>
              Important Information
            </Heading>

            <Body color={DARK}>
              Please read the product packaging and instructions carefully
              before use. Consult your healthcare professional if you have
              questions about whether this supplement is suitable for you.
            </Body>

            <Caption color={MUTED}>
              Store in a cool, dry place and keep out of reach of children.
            </Caption>
          </Stack>
        </Stack>
      </ScrollView>
    </View>
  );
}
