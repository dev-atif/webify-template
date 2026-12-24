import React, { useMemo, useState } from "react";
import Svg, { Path, Rect } from "react-native-svg";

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
  Menu,
  MenuDivider,
  SearchInput,
  FlatList,
  BottomTabNavHelper,
  Pressable,
  Toast,
  Box,
  Drawer,
  Slider,
  Switch,
  Checkbox,
} from "@groooh/react-native-webify";

import {
  BellNotificationIcon,
  HeartIcon,
} from "@groooh/react-native-webify/icons";

// --------------------------------------------------
// PRODUCT DATA
// --------------------------------------------------

const initialProducts = [
  {
    name: "Pansuit",
    price: "$85.5",
    imageUrl:
      "https://images.unsplash.com/photo-1664893876000-9c2c980860fc?auto=format&fit=crop&w=900&q=85",
    category: "Women",
    popular: true,
    inStock: true,
  },
  {
    name: "Puffer Jacket",
    price: "$92.5",
    imageUrl:
      "https://images.unsplash.com/photo-1745240261519-0b988d54d098?auto=format&fit=crop&w=900&q=85",
    category: "Men",
    popular: true,
    inStock: true,
  },
  {
    name: "Classic Coat",
    price: "$120",
    imageUrl:
      "https://images.unsplash.com/photo-1764698192271-d6888c24e071?auto=format&fit=crop&w=900&q=85",
    category: "Women",
    popular: false,
    inStock: false,
  },
  {
    name: "Casual Jacket",
    price: "$105",
    imageUrl:
      "https://images.unsplash.com/photo-1580644228275-2b826dbec5bf?auto=format&fit=crop&w=900&q=85",
    category: "Men",
    popular: true,
    inStock: true,
  },
];

const categories = ["All", "Popular", "Men", "Women"];

// --------------------------------------------------
// ICONS
// --------------------------------------------------

const MenuIcon = ({ color }: { color: string }) => (
  <Svg width={25} height={25} viewBox="0 0 24 24">
    <Path
      d="M3 6h18M3 12h13M3 18h18"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

const FilterIcon = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24">
    <Path
      d="M5 4v6m0 4v6M12 4v2m0 4v8m7-14v8m0 4v2"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <Path
      d="M2 10h6m1-4h6m1 6h6"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

const PlusIcon = ({ color }: { color: string }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M12 5v14M5 12h14"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

// --------------------------------------------------
// CHECKBOX
// --------------------------------------------------

// --------------------------------------------------
// CATEGORY BUTTON
// --------------------------------------------------

const CategoryButton = ({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) => {
  const { text, colors } = useTheme();

  return (
    <Button
      variant={active ? "primary" : "outline"}
      onPress={onPress}
      backgroundColor={active ? colors.primary[500] : "transparent"}
      borderColor={active ? colors.primary[500] : text.primary}
      textColor={active ? "white" : text.primary}
      radius="lg"
      size="md"
    >
      {label}
    </Button>
  );
};

// --------------------------------------------------
// PRODUCT CARD
// --------------------------------------------------

const ProductCard = ({
  product,
  favorite,
  onPress,
  onFavorite,
  onAdd,
}: {
  product: (typeof initialProducts)[number];
  favorite: boolean;
  onPress: () => void;
  onFavorite: () => void;
  onAdd: () => void;
}) => {
  const { bg, text } = useTheme();

  return (
    <Stack gap="xs">
      <Pressable onPress={onPress}>
        <Image
          source={{ uri: product.imageUrl }}
          style={{
            width: "100%",
            height: 240,
            borderRadius: 18,
          }}
          resizeMode="cover"
        />
      </Pressable>

      <Row align="center" justify="between" gap="xs">
        <Button
          variant="ghost"
          onPress={onPress}
          textColor={text.primary}
          backgroundColor="transparent"
          size="sm"
        >
          {product.name}
        </Button>

        <Body color={text.brand} weight="bold" size="sm">
          {product.price}
        </Body>
      </Row>

      <Row justify="between" align="center">
        <Button
          variant="ghost"
          onPress={onFavorite}
          backgroundColor="transparent"
        >
          <HeartIcon color={favorite ? text.brand : "white"} />
        </Button>

        <Button
          variant="ghost"
          onPress={onAdd}
          backgroundColor={text.primary}
          radius="md"
          size="sm"
        >
          <PlusIcon color={bg.canvas} />
        </Button>
      </Row>
    </Stack>
  );
};

// --------------------------------------------------
// PROMOTIONAL BANNER
// --------------------------------------------------

const PromoBanner = ({ onPress }: { onPress: () => void }) => {
  const { bg, text } = useTheme();

  return (
    <Card bg={bg.surface} radius="2xl" padding="lg" elevation={0}>
      <Row align="center" justify="between" gap="sm">
        <Stack flex={1} gap="sm">
          <Heading variant="h2" color={text.primary}>
            Discover Your
            {"\n"}Perfect Style
          </Heading>

          <Body color={text.secondary}>Discount up to 30%</Body>

          <Button
            size="sm"
            onPress={onPress}
            backgroundColor={text.brand}
            textColor="white"
            radius="lg"
          >
            Shop Now
          </Button>
        </Stack>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=85",
          }}
          style={{
            width: 110,
            height: 120,
            borderRadius: 14,
          }}
          resizeMode="cover"
        />
      </Row>
    </Card>
  );
};

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

type ShoppingHomeScreenProps = {
  nav: BottomTabNavHelper;
};

type SortOption = "default" | "low-high" | "high-low";

export const ShoppingHomeScreen = ({ nav }: ShoppingHomeScreenProps) => {
  const { bg, text } = useTheme();

  // GENERAL STATE

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>(["Puffer Jacket"]);
  const [bag, setBag] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showPromo, setShowPromo] = useState(false);

  // FILTER DRAWER STATE

  const [filterDrawerVisible, setFilterDrawerVisible] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "All",
  ]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200);

  const [sortOption, setSortOption] = useState<SortOption>("default");

  const [inStockOnly, setInStockOnly] = useState(false);

  // TOAST STATE

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  };

  // CATEGORY SELECTION

  const toggleCategory = (category: string) => {
    if (category === "All") {
      setSelectedCategories(["All"]);
      return;
    }

    setSelectedCategories((current) => {
      const withoutAll = current.filter((item) => item !== "All");

      const updated = withoutAll.includes(category)
        ? withoutAll.filter((item) => item !== category)
        : [...withoutAll, category];

      return updated.length === 0 ? ["All"] : updated;
    });
  };

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    setSelectedCategories([category]);
    setShowFavorites(false);
    setShowPromo(false);
  };

  // FILTER PRODUCTS

  const filteredProducts = useMemo(() => {
    let products = initialProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategories.includes("All") ||
        selectedCategories.length === 0 ||
        selectedCategories.some((category) => {
          if (category === "Popular") return product.popular;
          return product.category === category;
        });

      const matchesPrice = (() => {
        const price = Number(product.price.replace("$", ""));
        return price >= minPrice && price <= maxPrice;
      })();

      const matchesFavorites =
        !showFavorites || favorites.includes(product.name);

      const matchesPromo = !showPromo || product.popular;

      const matchesAvailability = !inStockOnly || product.inStock;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesFavorites &&
        matchesPromo &&
        matchesAvailability
      );
    });

    if (sortOption === "low-high") {
      products = [...products].sort(
        (a, b) =>
          Number(a.price.replace("$", "")) - Number(b.price.replace("$", "")),
      );
    }

    if (sortOption === "high-low") {
      products = [...products].sort(
        (a, b) =>
          Number(b.price.replace("$", "")) - Number(a.price.replace("$", "")),
      );
    }

    return products;
  }, [
    search,
    selectedCategories,
    minPrice,
    maxPrice,
    favorites,
    showFavorites,
    showPromo,
    inStockOnly,
    sortOption,
  ]);

  // TOGGLE FAVORITE

  const toggleFavorite = (productName: string) => {
    const isFavorite = favorites.includes(productName);

    setFavorites((current) =>
      current.includes(productName)
        ? current.filter((name) => name !== productName)
        : [...current, productName],
    );

    showToast(
      isFavorite
        ? `${productName} removed from favorites`
        : `${productName} added to favorites`,
    );
  };

  // ADD TO BAG

  const addToBag = (productName: string) => {
    setBag((current) => [...current, productName]);
    showToast(`${productName} added to cart`);
  };

  // RESET FILTERS

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedCategories(["All"]);
    setMinPrice(0);
    setMaxPrice(200);
    setSortOption("default");
    setInStockOnly(false);
    setShowFavorites(false);
    setShowPromo(false);
  };

  return (
    <Box width="100%">
      <Stack flex={1} padding="md" gap="lg">
        {/* HEADER */}

        <Row align="center" justify="between">
          <Menu
            trigger={
              <Button variant="ghost" backgroundColor="transparent">
                <MenuIcon color={text.primary} />
              </Button>
            }
          >
            <Button
              variant="ghost"
              onPress={() => {
                resetFilters();
              }}
            >
              Store
            </Button>

            <MenuDivider />

            <Button
              variant="ghost"
              onPress={() => {
                setShowFavorites(true);
                setShowPromo(false);
              }}
            >
              Favorites
            </Button>

            <Button
              variant="ghost"
              onPress={() => {
                // Connect your shopping bag screen here.
              }}
            >
              Shopping Bag ({bag.length})
            </Button>
          </Menu>

          <Heading variant="h2" color={text.primary}>
            Outfitry
          </Heading>

          <Button
            variant="ghost"
            backgroundColor="transparent"
            onPress={() => {
              setShowFavorites((current) => !current);
              setShowPromo(false);
            }}
          >
            <BellNotificationIcon color={text.primary} />
          </Button>
        </Row>

        {/* SEARCH */}

        <SearchInput
          placeholder="Search products"
          value={search}
          onChangeText={setSearch}
          onSubmit={() => setFilterDrawerVisible(true)}
          submitButton
          submitButtonLabel="Filters"
          borderColor="black"
          backgroundColor={bg.surface}
          height={50}
          radius="full"
        />

        {/* PROMOTIONAL BANNER */}

        <PromoBanner
          onPress={() => {
            setShowPromo(true);
            setShowFavorites(false);
            setSelectedCategory("All");
            setSelectedCategories(["All"]);
          }}
        />

        {/* CATEGORIES */}

        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <CategoryButton
              label={item}
              active={selectedCategory === item}
              onPress={() => selectCategory(item)}
            />
          )}
        />

        {/* PRODUCT HEADING */}

        <Row align="center" justify="between">
          <Heading variant="h2" color={text.primary}>
            {showFavorites
              ? "My Favorites"
              : showPromo
                ? "Popular Collection"
                : "Discover"}
          </Heading>

          <Body color={text.secondary} size="sm">
            {filteredProducts.length} Products
          </Body>
        </Row>

        {/* PRODUCT GRID */}

        {filteredProducts.length > 0 ? (
          <Grid columns={{ base: 2, sm: 2, md: 3, lg: 4 }} gap={16}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.name}
                product={product}
                favorite={favorites.includes(product.name)}
                onPress={() => nav.push("ProductDetail")}
                onFavorite={() => toggleFavorite(product.name)}
                onAdd={() => addToBag(product.name)}
              />
            ))}
          </Grid>
        ) : (
          <Stack align="center" padding="xl" gap="sm">
            <Heading variant="h2" color={text.primary}>
              No Products Found
            </Heading>

            <Body color={text.secondary}>
              Try another search or adjust your filters.
            </Body>

            <Button onPress={resetFilters}>Clear Filters</Button>
          </Stack>
        )}

        {/* BAG SUMMARY */}

        <Card bg={bg.surface} radius="lg" padding="md" elevation={0}>
          <Row align="center" justify="between">
            <Body color={text.primary} weight="bold">
              Shopping Bag
            </Body>

            <Body color={text.brand} weight="bold">
              {bag.length} Items
            </Body>
          </Row>
        </Card>
      </Stack>

      {/* FILTER DRAWER */}

      <Drawer
        visible={filterDrawerVisible}
        onClose={() => setFilterDrawerVisible(false)}
        side="right"
        variant="overlay"
      >
        <Stack flex={1} padding="lg">
          {/* DRAWER HEADER */}

          <Row align="center" justify="between">
            <Heading variant="h1" color={text.brand}>
              Filters
            </Heading>
          </Row>

          {/* CATEGORY FILTER */}

          <Stack gap="md">
            <Heading variant="h2" color={text.primary}>
              Categories
            </Heading>

            <Grid columns={2}>
              {categories.map((category) => (
                <Checkbox
                  key={category}
                  label={category}
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
              ))}
            </Grid>
          </Stack>

          {/* PRICE RANGE */}

          <Stack gap="md">
            <Heading variant="h2" color={text.primary}>
              Price Range
            </Heading>

            <Row align="center" justify="between">
              <Body color={text.secondary}>Minimum Price</Body>
              <Body color={text.brand} weight="bold">
                ${minPrice}
              </Body>
            </Row>

            <Slider
              min={0}
              max={200}
              value={minPrice}
              step={5}
              onChange={(value) => setMinPrice(Math.min(value, maxPrice))}
              trackColor={text.secondary}
              activeTrackColor={text.brand}
              thumbColor={text.brand}
            />

            <Row align="center" justify="between">
              <Body color={text.secondary}>Maximum Price</Body>
              <Body color={text.brand} weight="bold">
                ${maxPrice}
              </Body>
            </Row>

            <Slider
              min={0}
              max={200}
              value={maxPrice}
              step={5}
              onChange={(value) => setMaxPrice(Math.max(value, minPrice))}
              trackColor={text.secondary}
              activeTrackColor={text.brand}
              thumbColor={text.brand}
            />

            <Row align="center" justify="between">
              <Body color={text.secondary}>$0</Body>
              <Body color={text.secondary}>$200</Body>
            </Row>
          </Stack>

          {/* SORTING */}

          <Stack gap="md">
            <Heading variant="h2" color={text.primary}>
              Sort By
            </Heading>

            <Stack gap="sm">
              {[
                { label: "Recommended", value: "default" as SortOption },
                {
                  label: "Price: Low to High",
                  value: "low-high" as SortOption,
                },
                {
                  label: "Price: High to Low",
                  value: "high-low" as SortOption,
                },
              ].map((option) => {
                const active = sortOption === option.value;

                return (
                  <Button
                    key={option.value}
                    variant={active ? "primary" : "outline"}
                    backgroundColor={active ? text.brand : "transparent"}
                    borderColor={text.brand}
                    textColor={active ? "#FFFFFF" : text.brand}
                    onPress={() => setSortOption(option.value)}
                  >
                    {option.label}
                  </Button>
                );
              })}
            </Stack>
          </Stack>

          {/* AVAILABILITY */}

          <Stack gap="md">
            <Heading variant="h2" color={text.primary}>
              Availability
            </Heading>

            <Row align="center" justify="between">
              <Switch
                checked={inStockOnly}
                onChange={setInStockOnly}
                activeText="ON"
                inactiveText="OFF"
                label="Available Products"
              />
            </Row>
          </Stack>

          {/* FILTER ACTIONS */}

          <Stack gap="sm" marginTop={20}>
            {[
              {
                label: `Show ${filteredProducts.length} Products`,
                variant: "primary" as const,
                backgroundColor: text.brand,
                textColor: "#FFFFFF",
                borderColor: text.brand,
                onPress: () => setFilterDrawerVisible(false),
              },
              {
                label: "Reset All Filters",
                variant: "outline" as const,
                backgroundColor: "transparent",
                textColor: text.brand,
                borderColor: text.brand,
                onPress: () => {
                  resetFilters();
                  setFilterDrawerVisible(false);
                },
              },
            ].map((action) => (
              <Button
                key={action.label}
                variant={action.variant}
                backgroundColor={action.backgroundColor}
                textColor={action.textColor}
                borderColor={action.borderColor}
                onPress={action.onPress}
              >
                {action.label}
              </Button>
            ))}
          </Stack>
        </Stack>
      </Drawer>

      {/* TOAST */}

      <Toast
        visible={toastVisible}
        message={toastMessage}
        onClose={() => setToastVisible(false)}
        backgroundColor={text.brand}
        variant="success"
      />
    </Box>
  );
};

export default ShoppingHomeScreen;
