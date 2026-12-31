import React, { useMemo, useState } from "react";
import { Platform, ScrollView, useWindowDimensions } from "react-native";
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
  SearchInput,
  Divider,
  useTheme,
  Checkbox,
  BottomTabNavHelper,
} from "@groooh/react-native-webify";

type IconName =
  | "location"
  | "search"
  | "close"
  | "chevron"
  | "star"
  | "heart"
  | "filter"
  | "map"
  | "sort"
  | "browse"
  | "booking"
  | "bell"
  | "user";

type CarWash = {
  id: number;
  name: string;
  distance: number;
  rating: number;
  reviews: number;
  image: string;
};

const CAR_WASHES: CarWash[] = [
  {
    id: 1,
    name: "Newburgh Auto Spa",
    distance: 0.31,
    rating: 4,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 2,
    name: "Blauvelt Auto Spa",
    distance: 1.23,
    rating: 3,
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 3,
    name: "Xclusive Car Spa",
    distance: 0.48,
    rating: 4,
    reviews: 36,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 4,
    name: "Hydros Auto Spa",
    distance: 1.2,
    rating: 5,
    reviews: 531,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 5,
    name: "Best Auto Spa",
    distance: 0.31,
    rating: 5,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop&q=85",
  },
];

const POPULAR_WASHES = [
  {
    id: 5,
    name: "Best Auto Spa",
    distance: 0.31,
    rating: 5,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 4,
    name: "Hydros Auto Spa",
    distance: 1.2,
    rating: 5,
    reviews: 531,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500&auto=format&fit=crop&q=85",
  },
  {
    id: 6,
    name: "VIP Car Wash",
    distance: 0.8,
    rating: 4,
    reviews: 86,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop&q=85",
  },
];

// -----------------------------------------------------------------------------
// Icons
// -----------------------------------------------------------------------------

function BrowseIcon({
  name,
  color,
  size = 20,
  filled = false,
}: {
  name: IconName;
  color: string;
  size?: number;
  filled?: boolean;
}) {
  const { colors } = useTheme();

  const common = {
    fill: "none" as const,
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "location" && (
        <>
          <Path
            d="M12 22s8-7.2 8-13a8 8 0 1 0-16 0c0 5.8 8 13 8 13Z"
            fill={color}
            stroke={color}
            strokeWidth={1.5}
          />
          <Circle cx="12" cy="9" r="2.7" fill={colors.light} stroke="none" />
        </>
      )}

      {name === "search" && (
        <>
          <Circle {...common} cx="10.8" cy="10.8" r="7" />
          <Path {...common} d="m16 16 5 5" />
        </>
      )}

      {name === "close" && <Path {...common} d="m6 6 12 12M18 6 6 18" />}

      {name === "chevron" && <Path {...common} d="m9 5 7 7-7 7" />}

      {name === "star" && (
        <Path
          d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z"
          fill={color}
          stroke={color}
          strokeWidth={1}
        />
      )}

      {name === "heart" && (
        <Path
          d="M20.8 8.8c0 4.3-8.8 10.2-8.8 10.2S3.2 13.1 3.2 8.8A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.5Z"
          fill={filled ? color : "none"}
          stroke={color}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      )}

      {name === "filter" && (
        <Path {...common} d="M4 5h16l-6.3 7.2v5.5l-3.4 1.8v-7.3L4 5Z" />
      )}

      {name === "map" && (
        <>
          <Path {...common} d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <Path {...common} d="M9 3v15M15 6v15" />
        </>
      )}

      {name === "sort" && <Path {...common} d="M5 7h14M8 12h8M10 17h4" />}

      {name === "browse" && (
        <>
          <Circle {...common} cx="10.5" cy="10.5" r="7.5" />
          <Path {...common} d="m16 16 5 5" />
        </>
      )}

      {name === "booking" && (
        <>
          <Path {...common} d="M5 3h14v18H5z" />
          <Path {...common} d="M8 7h8M8 11h2M13 11h3M8 15h2M13 15h3M8 18h8" />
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

      {name === "user" && (
        <>
          <Circle {...common} cx="12" cy="8" r="4" />
          <Path {...common} d="M4 21a8 8 0 0 1 16 0" />
        </>
      )}
    </Svg>
  );
}

// -----------------------------------------------------------------------------
// Rating
// -----------------------------------------------------------------------------

function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  const { colors } = useTheme();

  return (
    <Row align="center" gap={1}>
      {Array.from({ length: 5 }).map((_, index) => (
        <BrowseIcon
          key={index}
          name="star"
          size={12}
          color={index < rating ? colors.warning[500] : colors.gray[300]}
        />
      ))}

      <Caption color={colors.gray[400]}>{reviews}</Caption>
    </Row>
  );
}

// -----------------------------------------------------------------------------
// Promotional card
// -----------------------------------------------------------------------------

function PromoCard({ width = 326 }: { width?: number }) {
  const { colors } = useTheme();

  return (
    <Box
      width={width}
      height={190}
      radius="lg"
      backgroundColor={colors.gray[500]}
    >
      <Stack width="100%" height={190} gap={0} position="relative">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1000&auto=format&fit=crop&q=90",
          }}
          width="100%"
          height={190}
          resizeMode="cover"
          radius="lg"
        />

        <Box
          width="100%"
          height={190}
          backgroundColor="rgba(0,0,0,0.48)"
          align="center"
          justify="center"
          padding="md"
          radius="lg"
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
        >
          <Caption color={colors.light}>Richard's Autospa</Caption>

          <Heading
            variant="h3"
            color={colors.light}
            weight="bold"
            textAlign="center"
          >
            Car Wash & Detailing
          </Heading>

          <Body color={colors.success[500]} weight="bold">
            Get 30% off
          </Body>
        </Box>
      </Stack>
    </Box>
  );
}

// -----------------------------------------------------------------------------
// Popular car wash card
// -----------------------------------------------------------------------------

function PopularCard({
  item,
  onPress,
}: {
  item: (typeof POPULAR_WASHES)[number];
  onPress: () => void;
}) {
  const { text, colors } = useTheme();

  return (
    <Pressable width={155} onPress={onPress}>
      <Box width={155} height={102} radius="md">
        <Image
          source={{ uri: item.image }}
          width="100%"
          height="100%"
          resizeMode="cover"
        />
      </Box>

      <Stack paddingTop="xs" gap={1}>
        <Body color={text.primary} weight="medium" numberOfLines={1}>
          {item.name}
        </Body>

        <Row align="center" gap={1}>
          <BrowseIcon name="location" size={13} color={colors.gray[400]} />
          <Caption color={text.secondary}>{item.distance} mi away</Caption>
        </Row>

        <Rating rating={item.rating} reviews={item.reviews} />
      </Stack>
    </Pressable>
  );
}

// -----------------------------------------------------------------------------
// Car wash list item
// -----------------------------------------------------------------------------

function CarWashRow({
  item,
  favorite,
  onFavorite,
  onPress,
}: {
  item: CarWash;
  favorite: boolean;
  onFavorite: () => void;
  onPress: () => void;
}) {
  const { text, colors } = useTheme();

  return (
    <Row align="center" gap="md" paddingY="sm">
      <Pressable flex={1} onPress={onPress}>
        <Row align="center" gap="md">
          <Box width={80} height={80} radius="md">
            <Image
              source={{ uri: item.image }}
              width="100%"
              height="100%"
              resizeMode="cover"
            />
          </Box>

          <Stack flex={1} gap={1}>
            <Body color={text.primary} weight="medium">
              {item.name}
            </Body>

            <Row align="center" gap={1}>
              <BrowseIcon name="location" color={colors.gray[500]} size={13} />
              <Caption color={text.secondary}>
                {item.distance.toFixed(2)} mi away
              </Caption>
            </Row>

            <Rating rating={item.rating} reviews={item.reviews} />
          </Stack>
        </Row>
      </Pressable>

      <Pressable
        width={36}
        height={36}
        radius="full"
        backgroundColor={colors.gray[100]}
        align="center"
        justify="center"
        onPress={onFavorite}
      >
        <BrowseIcon
          name="heart"
          size={20}
          color={favorite ? colors.error[500] : colors.gray[400]}
          filled={favorite}
        />
      </Pressable>
    </Row>
  );
}

// -----------------------------------------------------------------------------
// Filter chip
// -----------------------------------------------------------------------------

function FilterChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: IconName;
  active?: boolean;
  onPress: () => void;
}) {
  const { colors, border } = useTheme();

  return (
    <Pressable
      flex={1}
      onPress={onPress}
      backgroundColor={active ? colors.primary[500] : colors.gray[100]}
      paddingY="sm"
      paddingX="xs"
      radius="md"
    >
      <Row align="center" justify="center" gap="xs">
        <BrowseIcon
          name={icon}
          size={15}
          color={active ? colors.light : colors.gray[500]}
        />

        <Caption
          color={active ? colors.light : colors.gray[500]}
          weight="medium"
        >
          {label}
        </Caption>
      </Row>
    </Pressable>
  );
}

// -----------------------------------------------------------------------------
// Map preview
// -----------------------------------------------------------------------------

function MiniMap({ items }: { items: CarWash[] }) {
  const { colors } = useTheme();

  const positions = [
    { x: 95, y: 75 },
    { x: 240, y: 145 },
    { x: 275, y: 55 },
    { x: 155, y: 165 },
    { x: 55, y: 145 },
  ];

  return (
    <Box
      width="100%"
      height={220}
      radius="lg"
      backgroundColor={colors.gray[100]}
    >
      <Svg width="100%" height="220" viewBox="0 0 340 220">
        <Path
          d="M-10 40 350 180M-20 150 350 30M80-10 160 240M270-10 210 240"
          stroke={colors.light}
          strokeWidth={13}
        />

        <Path
          d="M-10 40 350 180M-20 150 350 30M80-10 160 240M270-10 210 240"
          stroke={colors.gray[300]}
          strokeWidth={1.5}
        />

        <Path
          d="M0 105 340 105M170 0 170 220"
          stroke={colors.light}
          strokeWidth={7}
        />

        {items.slice(0, 5).map((item, index) => {
          const position = positions[index];

          return (
            <React.Fragment key={item.id}>
              <Circle
                cx={position.x}
                cy={position.y}
                r={12}
                fill={colors.primary[500]}
              />
              <Circle
                cx={position.x}
                cy={position.y}
                r={4}
                fill={colors.light}
              />
            </React.Fragment>
          );
        })}
      </Svg>
    </Box>
  );
}

// -----------------------------------------------------------------------------
// Home screen
// -----------------------------------------------------------------------------

export default function HomeScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();
  const { bg, text, colors } = useTheme();

  const isDesktop = Platform.OS === "web" && width >= 1024;
  const isTablet = width >= 600 && width < 1024;

  const horizontalPadding = isDesktop ? 60 : isTablet ? 24 : 16;
  const contentMaxWidth = 1100;

  const promoWidth = Math.min(
    isDesktop ? 380 : isTablet ? 340 : width - horizontalPadding * 2,
    contentMaxWidth,
  );

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [sortBy, setSortBy] = useState<"Top Rated" | "Nearest">("Top Rated");
  const [showSort, setShowSort] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [topRatedOnly, setTopRatedOnly] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [activeTab, setActiveTab] = useState("Browse");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredWashes = useMemo(() => {
    let result = CAR_WASHES.filter((item) =>
      item.name.toLowerCase().includes(search.trim().toLowerCase()),
    );

    if (topRatedOnly) {
      result = result.filter((item) => item.rating >= 4);
    }

    if (activeTab === "Favorites") {
      result = result.filter((item) => favorites.includes(item.id));
    }

    return [...result].sort((a, b) =>
      sortBy === "Nearest" ? a.distance - b.distance : b.rating - a.rating,
    );
  }, [search, sortBy, topRatedOnly, activeTab, favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <View
      width="100%"
      backgroundColor={bg.surface}
      padding={"lg"}
      paddingTop={40}
      radius="lg"
    >
      <Stack flex={1} gap={0}>
        <View>
          {/* Location header */}

          <Row align="center" justify="between">
            <Row align="center" gap="sm">
              <BrowseIcon
                name="location"
                color={colors.primary[500]}
                size={23}
              />

              <Stack gap={0}>
                <Caption color={text.secondary}>Your Location</Caption>
                <Body color={text.primary} weight="bold">
                  Brooklyn, New York City
                </Body>
              </Stack>
            </Row>

            <Pressable
              width={40}
              height={40}
              align="center"
              justify="center"
              onPress={() => nav.push("Search")}
            >
              <BrowseIcon name={"search"} color={text.primary} size={24} />
            </Pressable>
          </Row>

          <Box paddingTop="md" width="100%">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingRight: 8,
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <Box marginRight={16}>
                <PromoCard width={promoWidth} />
              </Box>

              <Box marginRight={16}>
                <PromoCard width={promoWidth} />
              </Box>
            </ScrollView>
          </Box>

          {/* Popular heading */}

          <Box paddingTop="xl" paddingBottom="md">
            <Row align="center" justify="between">
              <Heading variant="h4" color={text.primary} weight="bold">
                Popular Car Wash
              </Heading>

              <Pressable
                onPress={() => {
                  setActiveTab("Browse");
                  setSearch("");
                }}
              >
                <Row align="center" gap={1}>
                  <Caption color={text.secondary}>See all</Caption>
                  <BrowseIcon name="chevron" color={text.secondary} size={14} />
                </Row>
              </Pressable>
            </Row>
          </Box>

          {/* Popular car washes */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingRight: 8,
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            {POPULAR_WASHES.map((item) => (
              <Box key={item.id} marginRight={16}>
                <PopularCard
                  item={item}
                  onPress={() => {
                    setActiveTab("Browse");
                    setSearch(item.name);
                    setShowSearch(true);
                  }}
                />
              </Box>
            ))}
          </ScrollView>

          {/* Filter controls */}

          <Box paddingTop="lg" width="100%">
            <Row
              width="100%"
              align="center"
              gap="xs"
              backgroundColor={colors.gray[100]}
              radius="md"
              padding="xs"
            >
              <FilterChip
                label={sortBy}
                icon="sort"
                active={showSort}
                onPress={() => {
                  setShowSort((current) => !current);
                  setShowFilters(false);
                }}
              />

              <FilterChip
                label={showMap ? "List" : "Map"}
                icon="map"
                active={showMap}
                onPress={() => setShowMap((current) => !current)}
              />

              <FilterChip
                label="Filter"
                icon="filter"
                active={showFilters}
                onPress={() => {
                  setShowFilters((current) => !current);
                  setShowSort(false);
                }}
              />
            </Row>
          </Box>

          {/* Sorting options */}

          {showSort && (
            <Box
              padding="sm"
              backgroundColor={bg.surfaceElevated}
              radius="md"
              gap="sm"
              width="100%"
            >
              {(["Top Rated", "Nearest"] as const).map((option) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    setSortBy(option);
                    setShowSort(false);
                  }}
                >
                  <Row align="center" justify="between">
                    <Body color={text.primary}>{option}</Body>

                    {sortBy === option && (
                      <Caption color={colors.primary[500]}>Selected</Caption>
                    )}
                  </Row>
                </Pressable>
              ))}
            </Box>
          )}

          {/* Filter options */}

          {showFilters && (
            <Box
              padding="md"
              backgroundColor={bg.surfaceElevated}
              radius="md"
              gap="sm"
              width="100%"
            >
              <Row align="center" justify="between">
                <Body color={text.primary} weight="bold">
                  Filters
                </Body>

                <Pressable onPress={() => setTopRatedOnly(false)}>
                  <Caption color={colors.primary[500]}>Clear</Caption>
                </Pressable>
              </Row>

              <Pressable onPress={() => setTopRatedOnly((current) => !current)}>
                <Row align="center" justify="between">
                  <Body color={text.primary}>4 stars and above</Body>

                  <Checkbox
                    checked={topRatedOnly}
                    onChange={setTopRatedOnly}
                    radius="full"
                    checkedColor={colors.success[500]}
                  />
                </Row>
              </Pressable>
            </Box>
          )}

          {/* Results */}

          <Box paddingTop="md" width="100%">
            {showMap ? (
              <Stack gap="sm">
                <Heading variant="h4" color={text.primary}>
                  Car Wash Locations
                </Heading>

                <MiniMap items={filteredWashes} />

                <Caption color={text.secondary}>
                  Map preview of car wash locations.
                </Caption>
              </Stack>
            ) : (
              <Stack gap={0}>
                {filteredWashes.length > 0 ? (
                  filteredWashes.map((item) => (
                    <React.Fragment key={item.id}>
                      <CarWashRow
                        item={item}
                        favorite={favorites.includes(item.id)}
                        onFavorite={() => toggleFavorite(item.id)}
                        onPress={() => {
                          setSearch(item.name);
                          setShowSearch(true);
                        }}
                      />

                      <Divider />
                    </React.Fragment>
                  ))
                ) : (
                  <Box paddingY="2xl" align="center">
                    <Body color={text.secondary}>
                      {activeTab === "Favorites"
                        ? "You haven't saved any favorites yet."
                        : "No car washes found."}
                    </Body>
                  </Box>
                )}
              </Stack>
            )}
          </Box>
        </View>
      </Stack>
    </View>
  );
}
