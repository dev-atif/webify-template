import React, { useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";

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
  FileUpload,
  UploadedFile,
  Grid,
} from "@groooh/react-native-webify";
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";

const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";

type Category = {
  title: string;
  description: string;
  image: string;
};

type Promotion = {
  title: string;
  description: string;
  offer: string;
  background: string;
  image: string;
};

const categories: Category[] = [
  {
    title: "Pain Relief",
    description: "Body & joint care",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",
  },
  {
    title: "Diabetes Care",
    description: "Daily glucose care",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500",
  },
  {
    title: "Kidney Care",
    description: "Specialized wellness",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500",
  },
  {
    title: "Liver Care",
    description: "Support your health",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
  },
  {
    title: "Respiratory",
    description: "Breathe comfortably",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=500",
  },
  {
    title: "Eye Care",
    description: "Everyday eye health",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
  },
];

const promotions: Promotion[] = [
  {
    title: "Mother & Baby Care",
    description: "Care for every little moment.",
    offer: "5% Cashback",
    background: "#F8E9DF",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600",
  },
  {
    title: "Headache & Migraine",
    description: "Find everyday relief.",
    offer: "10% OFF",
    background: "#E3F0E9",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600",
  },
  {
    title: "Cold & Flu Care",
    description: "Feel better, sooner.",
    offer: "10% OFF",
    background: "#F8F0D9",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600",
  },
];

// BRAND

function Brand() {
  return (
    <Pressable>
      <Row align="center" gap="sm">
        <Box
          width={42}
          height={42}
          radius="lg"
          backgroundColor={GREEN}
          align="center"
          justify="center"
        >
          <Heading variant="h4" color={WHITE}>
            M
          </Heading>
        </Box>

        <Stack gap={0}>
          <Heading variant="h4" color={DARK}>
            Medicare
          </Heading>

          <Caption color={MUTED}>YOUR HEALTH PARTNER</Caption>
        </Stack>
      </Row>
    </Pressable>
  );
}

// SEARCH BAR

function SearchBar() {
  return (
    <Box
      width="100%"
      backgroundColor="#F5F7F5"
      radius="full"
      paddingX="lg"
      paddingY="md"
    >
      <Row align="center" gap="md">
        <Body color={GREEN}>⌕</Body>

        <Body color={MUTED}>Search medicines, products and healthcare...</Body>
      </Row>
    </Box>
  );
}

// HEADER

// HERO SECTION

function HeroSection({
  isDesktop,
  nav,
}: {
  isDesktop: boolean;
  nav: BottomTabNavHelper;
}) {
  const HeroContent = () => (
    <Stack flex={1} gap="lg">
      <Box
        alignSelf="flex-start"
        backgroundColor="#D7EBD9"
        radius="full"
        paddingX="md"
        paddingY="sm"
      >
        <Caption color={GREEN} weight="bold">
          YOUR HEALTH, MADE SIMPLE
        </Caption>
      </Box>

      <Heading variant="h1" color={DARK}>
        Better health.{"\n"}Delivered to you.
      </Heading>

      <Body color="#526B5A">
        Get your medicines and healthcare essentials delivered conveniently to
        your doorstep. Trusted care, whenever you need it.
      </Body>

      <Stack gap="sm">
        <Pressable
          backgroundColor={GREEN}
          radius="full"
          paddingX="xl"
          paddingY="lg"
          alignSelf="flex-start"
          onPress={() => nav.push("Search")}
        >
          <Body color={WHITE} weight="bold">
            Explore medicines →
          </Body>
        </Pressable>

        <Pressable paddingY="sm" alignSelf="flex-start">
          <Body color={GREEN} weight="bold">
            Learn more
          </Body>
        </Pressable>
      </Stack>

      <Row gap="lg" wrap>
        <Stack gap="xs">
          <Heading variant="h4" color={GREEN}>
            100%
          </Heading>
          <Caption color={MUTED}>Genuine products</Caption>
        </Stack>

        <Stack gap="xs">
          <Heading variant="h4" color={GREEN}>
            24/7
          </Heading>
          <Caption color={MUTED}>Online ordering</Caption>
        </Stack>

        <Stack gap="xs">
          <Heading variant="h4" color={GREEN}>
            Easy
          </Heading>
          <Caption color={MUTED}>Home delivery</Caption>
        </Stack>
      </Row>
    </Stack>
  );

  const HeroImage = () => (
    <Box
      width="100%"
      height={isDesktop ? 420 : 230}
      radius="2xl"
      backgroundColor="#D5E8D7"
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000",
        }}
        width="100%"
        height="100%"
        resizeMode="cover"
      />
    </Box>
  );

  return (
    <Box
      width="100%"
      backgroundColor={LIGHT_GREEN}
      radius="2xl"
      padding={isDesktop ? "2xl" : "lg"}
    >
      {isDesktop ? (
        <Row align="center" gap="2xl">
          <HeroContent />

          <Box flex={1}>
            <HeroImage />
          </Box>
        </Row>
      ) : (
        <Stack gap="xl">
          <HeroContent />
          <HeroImage />
        </Stack>
      )}
    </Box>
  );
}

// SERVICE HIGHLIGHTS

function ServiceHighlights({ isDesktop }: { isDesktop: boolean }) {
  const services = [
    {
      icon: "✓",
      title: "Verified products",
      description: "Quality you can trust.",
    },
    {
      icon: "↗",
      title: "Convenient delivery",
      description: "Healthcare at your door.",
    },
    {
      icon: "♡",
      title: "Customer care",
      description: "Support when you need it.",
    },
  ];

  return (
    <Stack
      width="100%"
      backgroundColor="#F7F9F7"
      radius="xl"
      padding="lg"
      gap="lg"
    >
      {services.map((service) => (
        <Row key={service.title} align="center" gap="md">
          <Box
            width={44}
            height={44}
            radius="full"
            backgroundColor="#E2EFE4"
            align="center"
            justify="center"
          >
            <Heading variant="h4" color={GREEN}>
              {service.icon}
            </Heading>
          </Box>

          <Stack gap="xs">
            <Heading variant="h5" color={DARK}>
              {service.title}
            </Heading>

            <Caption color={MUTED}>{service.description}</Caption>
          </Stack>
        </Row>
      ))}
    </Stack>
  );
}

// SECTION HEADER

function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: string;
}) {
  return (
    <Stack width="100%" gap="sm">
      <Caption color={GREEN} weight="bold">
        {eyebrow}
      </Caption>

      <Heading variant="h2" color={DARK}>
        {title}
      </Heading>

      <Body color={MUTED}>{description}</Body>

      {action && (
        <Pressable alignSelf="flex-start">
          <Body color={GREEN} weight="bold">
            {action} →
          </Body>
        </Pressable>
      )}
    </Stack>
  );
}

// CATEGORY CARD

function CategoryCard({
  category,
  isDesktop,
}: {
  category: Category;
  isDesktop: boolean;
}) {
  return (
    <Pressable
      width={isDesktop ? "31%" : "47%"}
      backgroundColor="#F7F9F7"
      radius="xl"
      padding="sm"
      gap="md"
    >
      <Box
        width="100%"
        height={isDesktop ? 150 : 105}
        radius="lg"
        backgroundColor="#E8EFE9"
      >
        <Image
          source={{ uri: category.image }}
          width="100%"
          height="100%"
          resizeMode="cover"
        />
      </Box>

      <Stack gap="xs">
        <Heading variant="h5" color={DARK}>
          {category.title}
        </Heading>

        <Caption color={MUTED}>{category.description}</Caption>

        <Body color={GREEN} weight="bold">
          Explore →
        </Body>
      </Stack>
    </Pressable>
  );
}

// CATEGORIES SECTION

function CategoriesSection({ isDesktop }: { isDesktop: boolean }) {
  return (
    <Stack width="100%" gap="xl">
      <SectionHeader
        eyebrow="SHOP BY CATEGORY"
        title="Healthcare essentials"
        description="Find the right care for your everyday needs."
        action="View all categories"
      />

      <Row width="100%" gap="md" wrap>
        {categories.map((category) => (
          <CategoryCard
            key={category.title}
            category={category}
            isDesktop={isDesktop}
          />
        ))}
      </Row>
    </Stack>
  );
}

// PRESCRIPTION UPLOAD

function PrescriptionUploadCard({ isDesktop }: { isDesktop: boolean }) {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  return (
    <Box width="100%" backgroundColor={GREEN} radius="xl" padding="xl">
      <Stack gap="lg">
        <Caption color="#B9DCC1" weight="bold">
          QUICK & EASY ORDERING
        </Caption>

        <Heading variant="h3" color={WHITE}>
          Have a prescription?
        </Heading>

        <Body color="#E2EFE5">
          Upload your prescription and let us take care of the rest.
        </Body>

        <FileUpload
          files={files}
          onFilesChange={setFiles}
          accept="image/jpeg,image/png,application/pdf"
          multiple={false}
          maxSizeMB={10}
          label="Upload prescription"
          helperText="Choose JPG, PNG or PDF · Maximum 10 MB"
          borderColor="#B9DCC1"
          textColor="#FFFFFF"
          highlightTextColor="#FFFFFF"
        />

        <Caption color="#B9DCC1">Accepted formats: JPG, PNG and PDF.</Caption>
      </Stack>
    </Box>
  );
}

// PROMOTION CARD

function PromotionCard({
  promotion,
  isDesktop,
}: {
  promotion: Promotion;
  isDesktop: boolean;
}) {
  return (
    <Box
      width={isDesktop ? "31%" : "100%"}
      radius="xl"
      backgroundColor={promotion.background}
      padding="lg"
      gap="md"
    >
      <Stack gap="md">
        <Box
          alignSelf="flex-start"
          backgroundColor={WHITE}
          radius="full"
          paddingX="md"
          paddingY="xs"
        >
          <Caption color={GREEN} weight="bold">
            SPECIAL OFFER
          </Caption>
        </Box>

        <Heading variant="h4" color={DARK}>
          {promotion.title}
        </Heading>

        <Caption color="#536258">{promotion.description}</Caption>

        <Heading variant="h3" color={GREEN}>
          {promotion.offer}
        </Heading>

        <Pressable alignSelf="flex-start">
          <Body color={DARK} weight="bold">
            Shop now →
          </Body>
        </Pressable>
      </Stack>

      <Box width="100%" height={isDesktop ? 155 : 145} radius="lg">
        <Image
          source={{ uri: promotion.image }}
          width="100%"
          height="100%"
          resizeMode="cover"
        />
      </Box>
    </Box>
  );
}

// PROMOTIONS SECTION

function PromotionsSection({ isDesktop }: { isDesktop: boolean }) {
  return (
    <Stack width="100%" gap="xl">
      <SectionHeader
        eyebrow="EXCLUSIVE DEALS"
        title="Offers worth exploring"
        description="Discover special savings on selected healthcare essentials."
        action="View all offers"
      />

      <Row width="100%" gap="md" wrap>
        {promotions.map((promotion) => (
          <PromotionCard
            key={promotion.title}
            promotion={promotion}
            isDesktop={isDesktop}
          />
        ))}
      </Row>
    </Stack>
  );
}

// NEWSLETTER

function NewsletterSection({ isDesktop }: { isDesktop: boolean }) {
  return (
    <Box width="100%" backgroundColor="#EAF5E9" radius="xl" padding="xl">
      <Stack gap="lg">
        <Heading variant="h3" color={DARK}>
          Stay informed. Stay healthy.
        </Heading>

        <Body color="#617366">
          Get healthcare updates, wellness tips and exclusive offers.
        </Body>

        <Pressable
          backgroundColor={GREEN}
          radius="full"
          paddingX="xl"
          paddingY="lg"
          alignSelf="flex-start"
        >
          <Body color={WHITE} weight="bold">
            Join our community →
          </Body>
        </Pressable>
      </Stack>
    </Box>
  );
}

// FOOTER

export function Footer({ isDesktop }: { isDesktop: boolean }) {
  const footerGroups = [
    {
      title: "Company",
      links: ["About Medicare", "Our services", "Contact us"],
    },
    {
      title: "Customer care",
      links: ["Help center", "Shipping information", "Returns"],
    },
    {
      title: "Legal",
      links: ["Privacy policy", "Terms of service", "Disclaimer"],
    },
  ];

  return (
    <Stack width="100%" gap="xl" paddingTop="xl">
      <Divider color={BORDER} />

      <Grid columns={{ base: 1, sm: 2, xl: 4 }} gap="xl">
        {/* Brand */}
        <Stack gap="md">
          <Brand />

          <Body color={MUTED}>
            Making healthcare more accessible, convenient and simple.
          </Body>

          <Caption color={GREEN}>Your health is our priority.</Caption>
        </Stack>

        {/* Footer groups */}
        {footerGroups.map((group) => (
          <Stack key={group.title} gap="md">
            <Heading variant="h5" color={DARK}>
              {group.title}
            </Heading>

            {group.links.map((link) => (
              <Pressable key={link}>
                <Caption color={MUTED}>{link}</Caption>
              </Pressable>
            ))}
          </Stack>
        ))}
      </Grid>

      <Divider color={BORDER} />

      <Row width="100%" justify="between" align="center" gap="md" wrap>
        <Caption color={MUTED}>© 2027 Medicare. All rights reserved.</Caption>

        <Caption color={MUTED}>Made with care for your wellbeing.</Caption>
      </Row>
    </Stack>
  );
}

// MAIN PHARMACY HOME SCREEN

export default function PharmacyHomeScreen({
  nav,
}: {
  nav: BottomTabNavHelper;
}) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;

  return (
    <View width="100%" flex={1} backgroundColor={WHITE}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Stack
          width="100%"
          alignSelf="center"
          paddingX={isDesktop ? "2xl" : "md"}
          paddingY="md"
          gap={isDesktop ? "2xl" : "xl"}
        >
          <HeroSection isDesktop={isDesktop} nav={nav} />

          <ServiceHighlights isDesktop={isDesktop} />

          <CategoriesSection isDesktop={isDesktop} />

          <PrescriptionUploadCard isDesktop={isDesktop} />

          <PromotionsSection isDesktop={isDesktop} />

          <NewsletterSection isDesktop={isDesktop} />

          <Footer isDesktop={isDesktop} />
        </Stack>
      </ScrollView>
    </View>
  );
}
