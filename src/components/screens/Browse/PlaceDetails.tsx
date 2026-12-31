import React, { useState } from "react";
import { useWindowDimensions } from "react-native";
import Svg, { Path, Circle, Line } from "react-native-svg";

import {
  Box,
  Stack,
  Row,
  Pressable,
  Heading,
  Body,
  Caption,
  Button,
  Image,
  ImageSlider,
  Rating,
  Avatar,
  Grid,
  ScrollView,
  useTheme,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";

// --------------------------------------------------
// IMAGES
// --------------------------------------------------

const IMAGES = [
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200",
  "https://images.unsplash.com/photo-1605164599901-8b8e8c7b3a7c?w=1200",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1200",
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200",
  "https://images.unsplash.com/photo-1605164599901-8b8e8c7b3a7c?w=1200",
];

// --------------------------------------------------
// SVG ICON COMPONENT
// --------------------------------------------------

type IconName =
  | "seat"
  | "vacuum"
  | "dashboard"
  | "protection"
  | "engine"
  | "tire"
  | "polish"
  | "interior"
  | "ceramic"
  | "leather"
  | "window"
  | "wax"
  | "back"
  | "more"
  | "heart"
  | "plus"
  | "navigation";

type AppIconProps = {
  name: IconName;
  size?: number;
  color?: string;
  filled?: boolean;
};

function AppIcon({
  name,
  size = 20,
  color = "#64748b",
  filled = false,
}: AppIconProps) {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "seat" && (
        <>
          <Path {...common} d="M7 4v7a3 3 0 0 0 3 3h5a3 3 0 0 1 3 3v3" />
          <Path {...common} d="M7 11H5a2 2 0 0 0-2 2v3h15" />
          <Path {...common} d="M9 4h2v4H9z" />
        </>
      )}

      {name === "vacuum" && (
        <>
          <Path {...common} d="M4 5h16v14H4z" />
          <Path {...common} d="M8 9h8M8 13h8M8 16h5" />
        </>
      )}

      {name === "dashboard" && (
        <>
          <Path {...common} d="M3 17a9 9 0 1 1 18 0" />
          <Path {...common} d="m12 14 4-5" />
          <Circle {...common} cx="12" cy="17" r="1" />
        </>
      )}

      {name === "protection" && (
        <>
          <Path {...common} d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
          <Path {...common} d="m8 12 3 3 5-6" />
        </>
      )}

      {name === "engine" && (
        <>
          <Path {...common} d="M4 9h3l2-3h6l2 3h3v9H4z" />
          <Path {...common} d="M7 9v9M17 9v9M9 13h6" />
          <Path {...common} d="M11 3v3M15 3v3" />
        </>
      )}

      {name === "tire" && (
        <>
          <Circle {...common} cx="12" cy="12" r="9" />
          <Circle {...common} cx="12" cy="12" r="4" />
          <Path {...common} d="M12 3v5M12 16v5M3 12h5M16 12h5" />
        </>
      )}

      {name === "polish" && (
        <Path
          {...common}
          d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"
        />
      )}

      {name === "interior" && (
        <>
          <Path {...common} d="M5 20V8a7 7 0 0 1 14 0v12" />
          <Path {...common} d="M5 14h14M9 20v-6M15 20v-6" />
        </>
      )}

      {name === "ceramic" && (
        <>
          <Path
            {...common}
            d="M12 2c-3 4-7 8-7 13a7 7 0 0 0 14 0c0-5-4-9-7-13z"
          />
          <Path {...common} d="m9 15 2 2 4-4" />
        </>
      )}

      {name === "leather" && (
        <>
          <Path {...common} d="M5 4h14v16H5z" />
          <Path {...common} d="M5 9h14M5 15h14M12 4v16" />
        </>
      )}

      {name === "window" && (
        <>
          <Path {...common} d="M3 5h18v14H3z" />
          <Path {...common} d="M12 5v14M3 12h18" />
        </>
      )}

      {name === "wax" && (
        <Path
          {...common}
          d="M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11z"
        />
      )}

      {name === "back" && <Path {...common} d="m15 18-6-6 6-6" />}

      {name === "more" && (
        <>
          <Circle cx="5" cy="12" r="1.5" fill={color} />
          <Circle cx="12" cy="12" r="1.5" fill={color} />
          <Circle cx="19" cy="12" r="1.5" fill={color} />
        </>
      )}

      {name === "heart" && (
        <Path
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"
          stroke={color}
          strokeWidth={1.8}
          fill={filled ? color : "none"}
        />
      )}

      {name === "plus" && (
        <>
          <Line {...common} x1="12" y1="5" x2="12" y2="19" />
          <Line {...common} x1="5" y1="12" x2="19" y2="12" />
        </>
      )}

      {name === "navigation" && <Path {...common} d="m21 3-7 18-3-8-8-3z" />}
    </Svg>
  );
}

// --------------------------------------------------
// SERVICES
// --------------------------------------------------

const SERVICES = [
  { icon: "seat", title: "Seat Cleaning" },
  { icon: "vacuum", title: "Trunk Vacuum" },
  { icon: "dashboard", title: "Dashboard Clean" },
  { icon: "protection", title: "Paint Protection" },
  { icon: "engine", title: "Engine Steam" },
  { icon: "tire", title: "Tire Dressing" },
] as const;

const EXTRA_SERVICES = [
  { icon: "polish", title: "Full Body Polish" },
  { icon: "interior", title: "Interior Detailing" },
  { icon: "ceramic", title: "Ceramic Coating" },
  { icon: "leather", title: "Leather Treatment" },
  { icon: "window", title: "Window Cleaning" },
  { icon: "wax", title: "Wax Treatment" },
  { icon: "engine", title: "Engine Detailing" },
] as const;

// --------------------------------------------------
// REVIEWS
// --------------------------------------------------

const REVIEWS = [
  {
    id: "1",
    name: "Sri Wedari Soekarno",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    time: "15 minutes ago",
    comment:
      "I'm definitely not one to sweat the small stuff anymore. I can't describe how great it is to be able to go home to your wife, kids and family and get back to normal life.",
  },
  {
    id: "2",
    name: "James Anderson",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 4.8,
    time: "2 hours ago",
    comment:
      "Excellent service! The staff was professional and my car looks absolutely amazing. Definitely coming back again.",
  },
];

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

type Props = {
  nav: BottomTabNavHelper;
};

export default function CarWashDetails({ nav }: Props) {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const { colors, text, bg } = useTheme();

  const [isFavorite, setIsFavorite] = useState(false);
  const [expandedDescription, setExpandedDescription] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const description =
    "Unlike with exterior-only, express washes, we offer solutions to all of your wash needs, including full-service wash packages, professional detailing, headlight restoration and waxing services. What really sets us apart is our commitment to quality and customer satisfaction.";

  const visibleServices = showAllServices
    ? [...SERVICES, ...EXTRA_SERVICES]
    : SERVICES;

  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 1);

  // --------------------------------------------------
  // SERVICES SECTION
  // --------------------------------------------------

  const servicesSection = (
    <Box padding="md">
      <Stack gap="md">
        <Heading variant="h5" weight="bold">
          Services
        </Heading>

        <Row wrap>
          {visibleServices.map((service, index) => (
            <Box key={index} width="50%" paddingY="xs">
              <Row align="center" gap="sm">
                <AppIcon name={service.icon} size={20} color={text.secondary} />

                <Body color={text.primary} size="sm">
                  {service.title}
                </Body>
              </Row>
            </Box>
          ))}
        </Row>

        <Pressable onPress={() => setShowAllServices(!showAllServices)}>
          <Row align="center" justify="center" gap="xs">
            <AppIcon name="plus" size={16} color={text.secondary} />

            <Caption color={text.secondary}>
              {showAllServices ? "Show Less" : "7 More Services"}
            </Caption>
          </Row>
        </Pressable>
      </Stack>
    </Box>
  );

  // --------------------------------------------------
  // DESCRIPTION SECTION
  // --------------------------------------------------

  const descriptionSection = (
    <Box padding="md">
      <Stack gap="sm">
        <Heading variant="h5" weight="bold">
          Description
        </Heading>

        <Body color={text.primary} size="md">
          {expandedDescription
            ? description
            : description.slice(0, 170) + "..."}
        </Body>

        <Pressable onPress={() => setExpandedDescription(!expandedDescription)}>
          <Caption color={text.brand} weight="medium">
            {expandedDescription ? "Read less" : "Read more"}
          </Caption>
        </Pressable>
      </Stack>
    </Box>
  );

  // --------------------------------------------------
  // LOCATION SECTION
  // --------------------------------------------------

  const locationSection = (
    <Box padding="md">
      <Stack gap="md">
        <Heading variant="h5" weight="bold">
          Location
        </Heading>

        <Body color={text.primary}>
          43 Bourke Street, Newbridge NSW 837 Raffles Place, Boat Band M83
        </Body>

        <Row justify="between" align="center" paddingX="md">
          <Row gap="2xl">
            <Stack gap="xs">
              <Caption color={text.secondary}>Distance</Caption>

              <Body weight="medium">10.23 km</Body>
            </Stack>

            <Stack gap="xs">
              <Caption color={text.secondary}>Time</Caption>

              <Body weight="medium">24 min</Body>
            </Stack>
          </Row>

          <Pressable>
            <Box
              width={42}
              height={42}
              radius="full"
              borderWidth={1}
              borderColor={colors.primary[500]}
              align="center"
              justify="center"
            >
              <AppIcon
                name="navigation"
                size={20}
                color={colors.primary[500]}
              />
            </Box>
          </Pressable>
        </Row>

        <Box height={220} width="100%" radius="lg" bg={colors.neutral[100]}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000",
            }}
            width="100%"
            height="100%"
            resizeMode="cover"
          />
        </Box>
      </Stack>
    </Box>
  );

  // --------------------------------------------------
  // REVIEWS SECTION
  // --------------------------------------------------

  const reviewsSection = (
    <Box padding="md">
      <Stack gap="md">
        <Heading variant="h5" weight="bold">
          Reviews
        </Heading>

        {visibleReviews.map((review) => (
          <Stack key={review.id} gap="sm">
            <Row align="center" gap="sm">
              <Avatar uri={review.avatar} name={review.name} size="md" />

              <Stack flex={1} gap="xs">
                <Body weight="medium" color={text.primary}>
                  {review.name}
                </Body>

                <Row align="center" gap="xs" wrap>
                  <Rating
                    value={review.rating}
                    max={5}
                    color={colors.warning[500]}
                  />

                  <Caption color={text.secondary}>{review.time}</Caption>
                </Row>
              </Stack>
            </Row>

            <Body color={text.primary} size="sm">
              {review.comment}
            </Body>
          </Stack>
        ))}

        <Pressable onPress={() => setShowAllReviews(!showAllReviews)}>
          <Row align="center" justify="center" gap="xs">
            <AppIcon name="plus" size={16} color={text.secondary} />

            <Caption color={text.secondary}>
              {showAllReviews ? "Show Less" : "7 More Reviews"}
            </Caption>
          </Row>
        </Pressable>
      </Stack>
    </Box>
  );

  // --------------------------------------------------
  // MAIN LAYOUT
  // --------------------------------------------------

  return (
    <Box flex={1} bg={bg.canvas}>
      <ScrollView>
        <Stack gap="none" flex={1}>
          {/* HERO IMAGE SLIDER */}

          <Box position="relative" width="100%" bg={colors.neutral[200]}>
            <ImageSlider
              images={IMAGES}
              showArrows={true}
              showDots
              height={isLargeScreen ? 400 : 360}
              dotColor={colors.common.white}
              activeDotColor={colors.primary[500]}
            />

            {/* TOP NAVIGATION */}

            <Box
              position="absolute"
              top={35}
              left={0}
              right={0}
              zIndex={10}
              paddingX="md"
            >
              <Row justify="between" align="center">
                <Pressable
                  align="center"
                  justify="center"
                  onPress={() => nav.pop()}
                >
                  <AppIcon name="back" size={28} color={colors.common.white} />
                </Pressable>
              </Row>
            </Box>
          </Box>

          {/* FAVORITE BUTTON */}

          <Box position="relative" height={0} zIndex={20}>
            <Box position="absolute" right={16} top={-60}>
              <Pressable onPress={() => setIsFavorite(!isFavorite)}>
                <Box
                  width={42}
                  height={42}
                  radius="full"
                  bg={colors.common.white}
                  elevation={2}
                  align="center"
                  justify="center"
                >
                  <AppIcon
                    name="heart"
                    size={22}
                    color={isFavorite ? colors.error[500] : colors.neutral[500]}
                    filled={isFavorite}
                  />
                </Box>
              </Pressable>
            </Box>
          </Box>

          {/* RESPONSIVE CONTENT */}
          <Box
            marginBottom={20}
            marginTop={20}
            padding="md"
            zIndex={5}
            backgroundColor={colors.primary[500]}
          >
            <Stack flex={1}>
              <Row wrap justify="between">
                <Heading variant="h2" color={colors.common.white} weight="bold">
                  Newburgh Auto Spa
                </Heading>

                <Row align="center" gap="sm">
                  <Rating
                    value={4.9}
                    max={5}
                    color={colors.warning[500]}
                    valueColor={colors.common.white}
                  />

                  <Body color={colors.common.white} size="sm">
                    (146 ratings)
                  </Body>
                </Row>
              </Row>
            </Stack>
          </Box>
          {isLargeScreen ? (
            <Box bg="#ffffff" padding={"md"} radius="lg">
              <Grid columns={{ base: 1, lg: 2 }} gap="md">
                {/* LEFT COLUMN */}

                <Stack gap="md">
                  {servicesSection}
                  {descriptionSection}
                  {reviewsSection}
                </Stack>

                {/* RIGHT COLUMN */}

                <Stack gap="md">
                  {locationSection}{" "}
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    backgroundColor={colors.primary[700]}
                    textColor={colors.common.white}
                    radius="md"
                    onPress={() => nav.push("PackageScreen")}
                  >
                    Book Now
                  </Button>
                </Stack>
              </Grid>
            </Box>
          ) : (
            <Stack gap="none">
              {servicesSection}
              {descriptionSection}
              {locationSection}
              {reviewsSection}
              <Box paddingX="md">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  backgroundColor={colors.primary[700]}
                  textColor={colors.common.white}
                  radius="md"
                  onPress={() => nav.push("PackageScreen")}
                >
                  Book Now
                </Button>
              </Box>
            </Stack>
          )}

          <Box height={100} />
        </Stack>
      </ScrollView>
    </Box>
  );
}
