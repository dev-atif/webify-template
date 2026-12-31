import React, { useMemo, useState } from "react";
import { Platform, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

import {
  Stack,
  Row,
  Box,
  Body,
  Caption,
  SearchInput,
  Pressable,
  Image,
  Divider,
  BottomTabNavHelper,
  Grid,
  Drawer,
  Checkbox,
  Button,
  RadioButtonsGroup,
  useTheme,
  View,
} from "@groooh/react-native-webify";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type VehicleType =
  | "Regular Size Car"
  | "Medium Size Car"
  | "Compact SUV"
  | "Minivan"
  | "Pickup Truck"
  | "Cargo Truck";

type SortOption =
  | "popularity"
  | "rating_high"
  | "rating_low"
  | "best_reviewed"
  | "most_reviewed";

type CarWash = {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviews: number;
  image: string;
  vehicleTypes: VehicleType[];
};

type FilterState = {
  sort: SortOption;
  vehicleType: VehicleType | null;
  minRating: number;
};

// --------------------------------------------------
// FILTER DATA
// --------------------------------------------------

const DEFAULT_FILTERS: FilterState = {
  sort: "rating_high",
  vehicleType: null,
  minRating: 1,
};

const SORT_OPTIONS: {
  label: string;
  value: SortOption;
}[] = [
  { label: "Popularity", value: "popularity" },
  {
    label: "Star Rating (highest first)",
    value: "rating_high",
  },
  {
    label: "Star Rating (lowest first)",
    value: "rating_low",
  },
  {
    label: "Best Reviewed First",
    value: "best_reviewed",
  },
  {
    label: "Most Reviewed First",
    value: "most_reviewed",
  },
];

const VEHICLE_TYPES: VehicleType[] = [
  "Regular Size Car",
  "Medium Size Car",
  "Compact SUV",
  "Minivan",
  "Pickup Truck",
  "Cargo Truck",
];

// --------------------------------------------------
// DATA
// --------------------------------------------------

const CAR_WASHES: CarWash[] = [
  {
    id: "1",
    name: "Newburgh Auto Spa",
    distance: "0.31 mi away",
    rating: 4,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&h=300&fit=crop",
    vehicleTypes: ["Regular Size Car", "Medium Size Car", "Compact SUV"],
  },
  {
    id: "2",
    name: "Blauvelt Auto Spa",
    distance: "1.23 mi away",
    rating: 3,
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
    vehicleTypes: [
      "Regular Size Car",
      "Medium Size Car",
      "Minivan",
      "Pickup Truck",
    ],
  },
  {
    id: "3",
    name: "Xclusive Car Spa",
    distance: "0.48 mi away",
    rating: 5,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=300&fit=crop",
    vehicleTypes: [
      "Regular Size Car",
      "Medium Size Car",
      "Compact SUV",
      "Minivan",
      "Pickup Truck",
      "Cargo Truck",
    ],
  },
];

const RECENT_SEARCHES = [
  "Alpha Car Wash",
  "LMC Car Wash & Lube",
  "Prestige Hand Car Wash",
];

// --------------------------------------------------
// SVG STAR RATING
// --------------------------------------------------

type RatingProps = {
  rating: number;
  size?: number;
};

const StarRating = ({ rating, size = 15 }: RatingProps) => {
  const { colors } = useTheme();

  const starPath =
    "M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.5L12 17.4L6.2 20.5L7.3 13.9L2.6 9.3L9.1 8.4Z";

  return (
    <Row align="center" gap="xs">
      <Svg width={size * 5} height={size} viewBox="0 0 120 24">
        {[0, 1, 2, 3, 4].map((index) => (
          <Path
            key={index}
            d={starPath}
            transform={`translate(${index * 24}, 0) scale(0.95)`}
            fill={index < rating ? colors.secondary[500] : colors.gray[300]}
            stroke="none"
          />
        ))}
      </Svg>
    </Row>
  );
};

// --------------------------------------------------
// FILTER ICON
// --------------------------------------------------

const FilterIcon = () => {
  const { text } = useTheme();

  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M4 7H20M7 12H17M10 17H14"
        stroke={text.primary}
        strokeWidth={1.8}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
};

// --------------------------------------------------
// SEARCH SCREEN
// --------------------------------------------------

export default function SearchScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { bg, text, colors, border } = useTheme();

  const { width, height } = useWindowDimensions();

  // Desktop breakpoint
  const isLargeScreen = Platform.OS === "web" && width >= 1024;

  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const [appliedFilters, setAppliedFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
  });

  const [draftFilters, setDraftFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
  });

  // --------------------------------------------------
  // FILTER ACTIONS
  // --------------------------------------------------

  const openFilters = () => {
    setDraftFilters({ ...appliedFilters });
    setFilterOpen(true);
  };

  const resetFilters = () => {
    setDraftFilters({ ...DEFAULT_FILTERS });
  };

  const applyFilters = () => {
    setAppliedFilters({ ...draftFilters });
    setFilterOpen(false);
  };

  const updateDraft = (updates: Partial<FilterState>) => {
    setDraftFilters((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  // --------------------------------------------------
  // FILTER AND SORT RESULTS
  // --------------------------------------------------

  const filteredCarWashes = useMemo(() => {
    const query = search.trim().toLowerCase();

    let results = CAR_WASHES.filter((item) => {
      const matchesSearch = !query || item.name.toLowerCase().includes(query);

      const matchesVehicle =
        !appliedFilters.vehicleType ||
        item.vehicleTypes.includes(appliedFilters.vehicleType);

      const matchesRating = item.rating >= appliedFilters.minRating;

      return matchesSearch && matchesVehicle && matchesRating;
    });

    results = [...results];

    switch (appliedFilters.sort) {
      case "popularity":
        results.sort((a, b) => b.rating * b.reviews - a.rating * a.reviews);
        break;

      case "rating_high":
        results.sort((a, b) => b.rating - a.rating);
        break;

      case "rating_low":
        results.sort((a, b) => a.rating - b.rating);
        break;

      case "best_reviewed":
        results.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;

      case "most_reviewed":
        results.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return results;
  }, [search, appliedFilters]);

  // --------------------------------------------------
  // RECENT SEARCHES
  // --------------------------------------------------

  const filteredRecent = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return RECENT_SEARCHES;

    return RECENT_SEARCHES.filter((item) => item.toLowerCase().includes(query));
  }, [search]);

  // --------------------------------------------------
  // CAR WASH ITEM
  // --------------------------------------------------

  const renderCarWash = (item: CarWash) => (
    <Pressable
      key={item.id}
      onPress={() => nav.push("placeDetails")}
      paddingY="sm"
    >
      <Row gap="sm" align="center">
        <Image
          source={{ uri: item.image }}
          width={80}
          height={80}
          resizeMode="cover"
          radius="md"
        />

        <Stack gap="xs" flex={1}>
          <Body size="md" weight="semibold" color={text.primary}>
            {item.name}
          </Body>

          <Row align="center" gap="xs">
            <Caption color={text.secondary}>{item.distance}</Caption>
          </Row>

          <Row align="center" gap="xs">
            <StarRating rating={item.rating} />

            <Caption color={text.secondary}>({item.reviews})</Caption>
          </Row>
        </Stack>
      </Row>
    </Pressable>
  );

  // --------------------------------------------------
  // SORT OPTION
  // --------------------------------------------------

  const renderSortOption = (label: string, value: SortOption) => {
    const selected = draftFilters.sort === value;

    return (
      <Pressable
        key={value}
        onPress={() => updateDraft({ sort: value })}
        paddingY="sm"
      >
        <Row align="center" justify="between">
          <Body size="md" color={text.primary}>
            {label}
          </Body>

          <Checkbox
            checked={selected}
            radius="full"
            onChange={(checked) => {
              if (checked) {
                updateDraft({ sort: value });
              }
            }}
            checkedColor={colors.success[500]}
            label=""
          />
        </Row>
      </Pressable>
    );
  };

  // --------------------------------------------------
  // VEHICLE TYPE OPTION
  // --------------------------------------------------

  const renderVehicleOption = (vehicle: VehicleType) => {
    const selected = draftFilters.vehicleType === vehicle;

    return (
      <Button
        key={vehicle}
        variant="outline"
        onPress={() =>
          updateDraft({
            vehicleType: selected ? null : vehicle,
          })
        }
        backgroundColor={selected ? bg.canvas : bg.surface}
        borderColor={selected ? colors.primary[500] : border.default}
        textColor={selected ? colors.primary[500] : text.secondary}
        size="md"
        fullWidth
      >
        {vehicle}
      </Button>
    );
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <View marginTop={20}>
      {/* MAIN SEARCH CONTENT */}

      <Stack
        width="100%"
        height={isLargeScreen ? Math.max(height - 100, 0) : undefined}
        align={isLargeScreen ? "center" : "stretch"}
        justify={isLargeScreen ? "center" : "start"}
      >
        <Box width={isLargeScreen ? 1100 : "100%"} bg="#ffffff" radius="lg">
          <Stack gap="md" padding="md" width="100%">
            {/* SEARCH HEADER */}

            <Row align="center" gap="sm">
              <Box flex={1}>
                <SearchInput
                  value={search}
                  onChangeText={setSearch}
                  onClear={() => setSearch("")}
                  placeholder="Search"
                  showSearchIcon
                  backgroundColor={bg.canvas}
                  height={40}
                  width="100%"
                  textColor={text.primary}
                  placeholderTextColor={text.secondary}
                />
              </Box>

              <Pressable onPress={openFilters} padding="xs">
                <FilterIcon />
              </Pressable>
            </Row>

            {/* CAR WASH RESULTS */}

            <Grid
              columns={{
                base: 1,
                sm: 1,
                md: 2,
                lg: 3,
              }}
              gap="none"
            >
              {filteredCarWashes.map(renderCarWash)}

              {filteredCarWashes.length === 0 && (
                <Box padding="md">
                  <Body color={text.secondary}>No car washes found.</Body>
                </Box>
              )}
            </Grid>

            {/* RECENT SEARCHES */}

            <Stack gap="sm">
              <Body size="md" weight="bold" color={text.primary}>
                Recent
              </Body>

              {filteredRecent.map((item, index) => (
                <React.Fragment key={item}>
                  <Pressable onPress={() => setSearch(item)} paddingY="xs">
                    <Body size="md" color={text.primary}>
                      {item}
                    </Body>
                  </Pressable>

                  {index !== filteredRecent.length - 1 && <Divider />}
                </React.Fragment>
              ))}

              {filteredRecent.length === 0 && (
                <Caption color={text.secondary}>No recent searches.</Caption>
              )}
            </Stack>
          </Stack>
        </Box>
      </Stack>

      {/* FILTER DRAWER */}

      <Drawer
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        side="right"
        variant="overlay"
        width={600}
      >
        <Stack gap="md">
          {/* HEADER */}

          <Row align="center" justify="between">
            <Body size="2xl" weight="bold" color={text.primary}>
              Filter
            </Body>

            <Button
              variant="ghost"
              onPress={resetFilters}
              textColor={text.secondary}
              size="sm"
            >
              Reset
            </Button>
          </Row>

          {/* SORT OPTIONS */}

          <Stack gap="xs">
            <Body size="md" weight="bold" color={text.primary}>
              Sort Options
            </Body>

            {SORT_OPTIONS.map((option, index) => (
              <React.Fragment key={option.value}>
                {renderSortOption(option.label, option.value)}

                {index !== SORT_OPTIONS.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </Stack>

          <Divider />

          {/* VEHICLE TYPE */}

          <Stack gap="sm">
            <Body size="md" weight="bold" color={text.primary}>
              Vehicle Type
            </Body>

            <Grid
              columns={{
                base: 2,
                sm: 1,
                md: 2,
              }}
              gap="sm"
            >
              {VEHICLE_TYPES.map(renderVehicleOption)}
            </Grid>
          </Stack>

          <Divider />

          {/* STAR RATING */}

          <Stack gap="sm">
            <Body size="md" weight="bold" color={text.primary}>
              Star Rating
            </Body>

            <RadioButtonsGroup
              options={[
                { label: "1 ", value: "1" },
                { label: "2 ", value: "2" },
                { label: "3 ", value: "3" },
                { label: "4 ", value: "4" },
                { label: "5 ", value: "5" },
              ]}
              value={String(draftFilters.minRating)}
              onChange={(value) =>
                updateDraft({
                  minRating: Number(value),
                })
              }
              variant="buttons"
              direction="horizontal"
            />

            <Caption color={text.secondary}>
              Show car washes with at least {draftFilters.minRating} star
              {draftFilters.minRating > 1 ? "s" : ""}.
            </Caption>
          </Stack>

          <Divider />

          {/* APPLY FILTERS */}

          <Button
            variant="primary"
            fullWidth
            onPress={applyFilters}
            backgroundColor={colors.primary[500]}
            textColor={colors.light}
            size="lg"
          >
            Apply Filters
          </Button>
        </Stack>
      </Drawer>
    </View>
  );
}
