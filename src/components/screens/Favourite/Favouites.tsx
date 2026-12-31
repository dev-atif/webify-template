import React, { useMemo, useState } from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";

import {
  Screen,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  ScrollView,
  Image,
  Drawer,
  Input,
  type BottomTabNavHelper,
  View,
  Divider,
  Button,
  Grid,
} from "@groooh/react-native-webify";

type FavoriteCarWash = {
  id: number;
  name: string;
  distance: number;
  rating: number;
  reviews: number;
  image: string;
  isFavorite: boolean;
};

type SortOption = "nearest" | "rating" | "reviews" | "name";

const initialFavorites: FavoriteCarWash[] = [
  {
    id: 1,
    name: "Newburgh Auto Spa",
    distance: 0.31,
    rating: 4.5,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=240&h=240&fit=crop",
    isFavorite: true,
  },
  {
    id: 2,
    name: "Blauvelt Auto Spa",
    distance: 1.23,
    rating: 3,
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1605164599901-4f7e5b6e3c8d?w=240&h=240&fit=crop",
    isFavorite: true,
  },
  {
    id: 3,
    name: "Xclusive Car Spa",
    distance: 0.48,
    rating: 5,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=240&h=240&fit=crop",
    isFavorite: true,
  },
  {
    id: 4,
    name: "LMC Car Wash & Lube",
    distance: 1.23,
    rating: 3,
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=240&h=240&fit=crop",
    isFavorite: true,
  },
  {
    id: 5,
    name: "Hand Car Wash",
    distance: 0.48,
    rating: 5,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=240&h=240&fit=crop",
    isFavorite: true,
  },
];

const COLORS = {
  primary: "#00506A",
  secondary: "#0293F2",
  text: "#000000",
  muted: "#85858A",
  border: "#EEEEEE",
  star: "#F2AB27",
  heart: "#F04444",
  selected: "#EAF4F7",
};

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke="#000000"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SearchIcon() {
  return (
    <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
      <Circle cx={10.8} cy={10.8} r={7.2} stroke="#000000" strokeWidth={1.8} />
      <Path
        d="M16.2 16.2L21 21"
        stroke="#000000"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function SortIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 4V20M8 4L5 7M8 4L11 7M16 20V4M16 20L13 17M16 20L19 17"
        stroke="#85858A"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function FilterIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M3 5H21L14 13V19L10 21V13L3 5Z" fill="#85858A" />
    </Svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <Svg width={21} height={21} viewBox="0 0 24 24">
      <Path
        d="M20.8 4.9C18.6 2.7 15 3.1 12 6.2C9 3.1 5.4 2.7 3.2 4.9C.6 7.5 1.5 11.2 4.1 13.8L12 21L19.9 13.8C22.5 11.2 23.4 7.5 20.8 4.9Z"
        fill={filled ? COLORS.heart : "none"}
        stroke={filled ? COLORS.heart : "#85858A"}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function LocationIcon() {
  return (
    <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z"
        fill="#B9B9BE"
      />
      <Circle cx={12} cy={10} r={2.5} fill="#FFFFFF" />
    </Svg>
  );
}

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <Row align="center" gap="xs">
      <Row align="center" gap="2xs">
        {Array.from({ length: 5 }).map((_, index) => (
          <Caption
            key={index}
            color={index < Math.round(rating) ? COLORS.star : "#D0D0D0"}
            size="sm"
          >
            ★
          </Caption>
        ))}
      </Row>

      <Caption color={COLORS.muted} size="xs">
        ({reviews})
      </Caption>
    </Row>
  );
}

function FilterOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      width="100%"
      padding="md"
      radius="md"
      backgroundColor={selected ? COLORS.selected : "#F7F7F8"}
    >
      <Row align="center" justify="between">
        <Body
          color={selected ? COLORS.primary : COLORS.text}
          weight={selected ? "semibold" : "regular"}
        >
          {label}
        </Body>

        <Box
          width={20}
          height={20}
          radius="full"
          borderWidth={1.5}
          borderColor={selected ? COLORS.primary : "#C9C9CE"}
          backgroundColor={selected ? COLORS.primary : "#FFFFFF"}
          align="center"
          justify="center"
        >
          {selected && (
            <Svg width={12} height={12} viewBox="0 0 24 24">
              <Path
                d="M5 12L10 17L20 7"
                stroke="#FFFFFF"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          )}
        </Box>
      </Row>
    </Pressable>
  );
}

export default function FavoritesScreen({
  nav,
  onBack,
}: {
  nav?: BottomTabNavHelper;
  onBack?: () => void;
}) {
  const { width } = useWindowDimensions();
  const isDesktop = Platform.OS === "web" && width >= 768;

  const [favorites, setFavorites] = useState(initialFavorites);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterVisible, setFilterVisible] = useState(false);

  const [sortOption, setSortOption] = useState<SortOption>("nearest");

  const [minRating, setMinRating] = useState(0);
  const [maxDistance, setMaxDistance] = useState(0);

  const [draftRating, setDraftRating] = useState(0);
  const [draftDistance, setDraftDistance] = useState(0);

  const sortLabels: Record<SortOption, string> = {
    nearest: "Nearest",
    rating: "Highest rated",
    reviews: "Most reviews",
    name: "Name A–Z",
  };

  const sortedFavorites = useMemo(() => {
    let result = favorites.filter((item) => item.isFavorite);

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter((item) => item.name.toLowerCase().includes(query));
    }

    if (minRating > 0) {
      result = result.filter((item) => item.rating >= minRating);
    }

    if (maxDistance > 0) {
      result = result.filter((item) => item.distance <= maxDistance);
    }

    return [...result].sort((a, b) => {
      switch (sortOption) {
        case "rating":
          return b.rating - a.rating;
        case "reviews":
          return b.reviews - a.reviews;
        case "name":
          return a.name.localeCompare(b.name);
        case "nearest":
        default:
          return a.distance - b.distance;
      }
    });
  }, [favorites, searchQuery, minRating, maxDistance, sortOption]);

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
      ),
    );
  };

  const openFilter = () => {
    setDraftRating(minRating);
    setDraftDistance(maxDistance);
    setFilterVisible(true);
  };

  const applyFilters = () => {
    setMinRating(draftRating);
    setMaxDistance(draftDistance);
    setFilterVisible(false);
  };

  const clearFilters = () => {
    setDraftRating(0);
    setDraftDistance(0);
    setMinRating(0);
    setMaxDistance(0);
  };

  const cycleSort = () => {
    const options: SortOption[] = ["nearest", "rating", "reviews", "name"];
    const currentIndex = options.indexOf(sortOption);
    setSortOption(options[(currentIndex + 1) % options.length]);
  };

  const renderFavorite = (item: FavoriteCarWash) => (
    <Row key={item.id} width="100%" align="center" gap="md">
      <Image
        source={{ uri: item.image }}
        width={80}
        height={80}
        resizeMode="cover"
        radius="md"
      />

      <Pressable
        flex={1}
        onPress={() => {
          if (nav) {
            nav.push("placeDetails");
          }
        }}
      >
        <Stack gap="2xs">
          <Body color={COLORS.text} weight="semibold" size="md">
            {item.name}
          </Body>

          <Row align="center" gap="xs">
            <LocationIcon />
            <Caption color={COLORS.muted} size="xs">
              {item.distance.toFixed(2)} mi away
            </Caption>
          </Row>

          <StarRating rating={item.rating} reviews={item.reviews} />
        </Stack>
      </Pressable>

      <Pressable
        onPress={() => toggleFavorite(item.id)}
        width={38}
        height={38}
        radius="full"
        backgroundColor="#F7F7F7"
        align="center"
        justify="center"
      >
        <HeartIcon filled={item.isFavorite} />
      </Pressable>
    </Row>
  );

  return (
    <View backgroundColor="#FFFFFF">
      <Stack flex={1} width="100%" align="center" gap={0}>
        {/* Header */}
        <Box width="100%" paddingX="md" paddingTop="sm" paddingBottom="md">
          <Row align="center" justify="between">
            <Pressable
              width={36}
              height={36}
              align="center"
              justify="center"
              onPress={onBack ?? (() => nav?.pop())}
            >
              <BackIcon />
            </Pressable>

            {searchVisible ? (
              <Box flex={1} paddingX="sm">
                <Input
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search favorites"
                />
              </Box>
            ) : (
              <Box flex={1} />
            )}

            <Pressable
              width={36}
              height={36}
              align="center"
              justify="center"
              onPress={() => {
                setSearchVisible((previous) => !previous);
                if (searchVisible) setSearchQuery("");
              }}
            >
              <SearchIcon />
            </Pressable>
          </Row>

          <Heading variant="h1" size="2xl" color="#000000" weight="bold">
            Favorites
          </Heading>
        </Box>

        {/* Sort and Filter */}
        <Row width="100%" height={48} borderWidth={0}>
          <Pressable
            flex={1}
            align="center"
            justify="center"
            onPress={cycleSort}
          >
            <Row align="center" gap="sm">
              <SortIcon />
              <Body color="#777777" size="sm">
                Sort
              </Body>
            </Row>
          </Pressable>

          <Box width={1} backgroundColor={COLORS.border} />

          <Pressable
            flex={1}
            align="center"
            justify="center"
            onPress={openFilter}
          >
            <Row align="center" gap="sm">
              <FilterIcon />
              <Body color="#777777" size="sm">
                Filter
              </Body>

              {(minRating > 0 || maxDistance > 0) && (
                <Box
                  width={7}
                  height={7}
                  radius="full"
                  backgroundColor={COLORS.secondary}
                />
              )}
            </Row>
          </Pressable>
        </Row>

        {/* Current sorting */}
        {sortOption !== "nearest" && (
          <Row
            width="100%"
            paddingX="md"
            paddingY="sm"
            align="center"
            justify="between"
          >
            <Caption color={COLORS.muted}>
              Sorted by: {sortLabels[sortOption]}
            </Caption>

            <Pressable onPress={() => setSortOption("nearest")}>
              <Caption color={COLORS.primary} weight="semibold">
                Reset
              </Caption>
            </Pressable>
          </Row>
        )}

        {/* Favorites list */}
        <View flex={1} width="100%" marginTop={20}>
          <Box width="100%" paddingX="md" paddingTop="md" paddingBottom="2xl">
            {sortedFavorites.length > 0 ? (
              <Grid columns={{base:1,sm:1,md:2}} gap="xl">
                {sortedFavorites.map((item) => (
                  <Box key={item.id} width="100%">
                    {renderFavorite(item)}
                  </Box>
                ))}
              </Grid>
            ) : (
              <Stack width="100%" align="center" paddingTop="2xl" gap="sm">
                <HeartIcon filled={false} />

                <Heading variant="h1" size="lg" color="#000000">
                  No favorites found
                </Heading>

                <Body color={COLORS.muted} textAlign="center">
                  Try changing your search or filter settings.
                </Body>

                <Pressable
                  onPress={() => {
                    setSearchQuery("");
                    clearFilters();
                  }}
                  padding="md"
                >
                  <Body color={COLORS.primary} weight="semibold">
                    Clear search and filters
                  </Body>
                </Pressable>
              </Stack>
            )}
          </Box>
        </View>
      </Stack>

      {/* Filter Drawer */}

      <Drawer
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        side="right"
        variant="overlay"
        width={isDesktop ? 400 : width * 0.88}
      >
        <Stack width="100%" gap="md">
          {/* HEADER */}
          <Row width="100%" align="center" justify="between">
            <Heading variant="h1" size="xl" color="#000000">
              Filters
            </Heading>

            <Pressable padding="xs" onPress={() => setFilterVisible(false)}>
              <Caption color={COLORS.muted} size="sm">
                Close
              </Caption>
            </Pressable>
          </Row>

          {/* MINIMUM RATING */}
          <Stack width="100%" gap="sm">
            <Heading variant="h2" size="md" color="#000000">
              Minimum rating
            </Heading>

            <FilterOption
              label="Any rating"
              selected={draftRating === 0}
              onPress={() => setDraftRating(0)}
            />

            <FilterOption
              label="3 stars & above"
              selected={draftRating === 3}
              onPress={() => setDraftRating(3)}
            />

            <FilterOption
              label="4 stars & above"
              selected={draftRating === 4}
              onPress={() => setDraftRating(4)}
            />

            <FilterOption
              label="5 stars"
              selected={draftRating === 5}
              onPress={() => setDraftRating(5)}
            />
          </Stack>

          <Divider />

          {/* MAXIMUM DISTANCE */}
          <Stack width="100%" gap="sm">
            <Heading variant="h3" size="md" color="#000000">
              Maximum distance
            </Heading>

            <FilterOption
              label="Any distance"
              selected={draftDistance === 0}
              onPress={() => setDraftDistance(0)}
            />

            <FilterOption
              label="Within 1 mile"
              selected={draftDistance === 1}
              onPress={() => setDraftDistance(1)}
            />

            <FilterOption
              label="Within 2 miles"
              selected={draftDistance === 2}
              onPress={() => setDraftDistance(2)}
            />

            <FilterOption
              label="Within 5 miles"
              selected={draftDistance === 5}
              onPress={() => setDraftDistance(5)}
            />
          </Stack>

          <Divider />

          {/* ACTION BUTTONS */}
          <Row width="100%" gap="sm">
            <Box flex={1}>
              <Button variant="outline" fullWidth onPress={clearFilters}>
                Clear
              </Button>
            </Box>

            <Box flex={1}>
              <Button variant="primary" fullWidth onPress={applyFilters}>
                Apply Filters
              </Button>
            </Box>
          </Row>
        </Stack>
      </Drawer>
    </View>
  );
}
