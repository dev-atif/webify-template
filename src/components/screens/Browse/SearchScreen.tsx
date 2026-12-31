import React, { useState } from "react";
import { useWindowDimensions } from "react-native";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import {
  Box,
  Stack,
  Row,
  Pressable,
  Body,
  Caption,
  Button,
  Image,
  FlatList,
  Checkbox,
  DatePicker,
  Select,
  SearchInput,
  useTheme,
  BottomTabNavHelper,
  Grid,
} from "@groooh/react-native-webify";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";



type IconName =
  | "location"
  | "car"
  | "suv"
  | "truck"
  | "calendar"
  | "search"
  | "booking"
  | "heart"
  | "bell"
  | "user"
  | "check";

type SvgIconProps = {
  name: IconName;
  size?: number;
  color?: string;
  filled?: boolean;
};

const SvgIcon = ({
  name,
  size = 24,
  color = "#888888",
  filled = false,
}: SvgIconProps) => {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  const icons: Record<IconName, React.ReactNode> = {
    location: (
      <>
        <Path
          d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
          {...common}
          fill={color}
        />
        <Circle cx="12" cy="10" r="2.5" fill="#FFFFFF" stroke="none" />
      </>
    ),

    car: (
      <>
        <Path
          d="M3 14.5 5 9.5c.5-1.2 1.3-1.8 2.7-1.8h8.6c1.4 0 2.2.6 2.7 1.8l2 5"
          {...common}
        />
        <Path d="M2.5 14.5h19v4h-19z" {...common} />
        <Circle cx="6.5" cy="18.5" r="1.5" {...common} />
        <Circle cx="17.5" cy="18.5" r="1.5" {...common} />
        <Path d="M7 8l2 4h6l2-4" {...common} />
      </>
    ),

    suv: (
      <>
        <Path d="M2.5 14.5 4 9h12l3 5.5" {...common} />
        <Path d="M2.5 14.5h19v4h-19z" {...common} />
        <Path d="M6 9V6.5h8L17 9" {...common} />
        <Circle cx="6.5" cy="18.5" r="1.5" {...common} />
        <Circle cx="17.5" cy="18.5" r="1.5" {...common} />
      </>
    ),

    truck: (
      <>
        <Path d="M2 6h12v12H2z" {...common} />
        <Path d="M14 10h5l3 4v4h-8z" {...common} />
        <Circle cx="6" cy="18.5" r="1.5" {...common} />
        <Circle cx="18" cy="18.5" r="1.5" {...common} />
        <Path d="M17 10v4h5" {...common} />
      </>
    ),

    calendar: (
      <>
        <Rect x="3" y="5" width="18" height="16" rx="2" {...common} />
        <Path d="M7 3v4M17 3v4M3 10h18" {...common} />
        <Path
          d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"
          {...common}
        />
      </>
    ),

    search: (
      <>
        <Circle cx="10.5" cy="10.5" r="7.5" {...common} />
        <Path d="m16 16 5 5" {...common} />
      </>
    ),

    booking: (
      <>
        <Rect x="5" y="3" width="14" height="18" rx="1.5" {...common} />
        <Path d="M8 7h8M8 11h8M8 15h3M8 18h8" {...common} />
      </>
    ),

    heart: (
      <Path
        d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"
        {...common}
        fill={filled ? color : "none"}
      />
    ),

    bell: (
      <>
        <Path
          d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"
          {...common}
          fill={filled ? color : "none"}
        />
        <Path d="M10 21h4" {...common} />
      </>
    ),

    user: (
      <>
        <Circle
          cx="12"
          cy="8"
          r="4"
          {...common}
          fill={filled ? color : "none"}
        />
        <Path
          d="M4 21a8 8 0 0 1 16 0"
          {...common}
          fill={filled ? color : "none"}
        />
      </>
    ),

    check: <Path d="m5 12 4 4L19 6" {...common} strokeWidth={2.5} />,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {icons[name]}
    </Svg>
  );
};

const VEHICLES = [
  {
    id: "regular",
    name: "Regular Car",
    price: "$10",
    icon: "car" as const,
  },
  {
    id: "suv",
    name: "SUV",
    price: "$12",
    icon: "suv" as const,
  },
  {
    id: "truck",
    name: "Truck",
    price: "$15",
    icon: "truck" as const,
  },
];

const MAP_IMAGE =
  "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=85";

export default function BrowseScreen({ nav }: { nav: BottomTabNavHelper }) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const { colors, text ,bg} = useTheme();

  const [selectedVehicle, setSelectedVehicle] = useState("regular");
  const [location] = useState("Brooklyn, New York City");
  const [treatment, setTreatment] = useState("");
  const [date, setDate] = useState("");

  return (
    <Stack gap="sm" marginTop={25} radius="lg" bg={bg.surface}>
      <Row padding="sm" align="center" gap={"md"}>
        <Box flex={1}>
          <SearchInput
            leftIcon={<SvgIcon name="location" size={22} color={colors.primary[500]} />}
            placeholder={location}
          />
        </Box>
      </Row>

      {/* Filters */}
      <Row gap="xs" paddingX="sm">
        <Box width="53%">
          <Select
            options={[
              { label: "All Treatments", value: "All treatments" },
              { label: "Full Wash", value: "Full Wash" },
              { label: "Exterior Wash", value: "Exterior Wash" },
              { label: "Interior Wash", value: "Interior Wash" },
              { label: "Premium Wash", value: "Premium Wash" },
            ]}
            value={treatment}
            onChange={setTreatment}
            placeholder="Treatment Type"
          />
        </Box>

        <Box width={isDesktop ? "50%" : "46%"}>
          <DatePicker height={44} value={date} onChange={setDate} />
        </Box>
      </Row>

      {/* Map with Absolute Vehicle Cards */}
      <Box
        position="relative"
        width="100%"
        height={360}
        marginBottom={75}
        radius="lg"
        bg={colors.common.white}
      >
        <Image
          source={{ uri: MAP_IMAGE }}
          width="100%"
          height="100%"
          resizeMode="cover"
        />

        {/* Absolute Vehicle Cards */}
        <Box position="absolute" bottom={-55} left={0} right={0} zIndex={10}>
          <FlatList
            horizontal
            data={VEHICLES}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              paddingHorizontal: 8,
            }}
            renderItem={({ item: vehicle }) => {
              const selected = selectedVehicle === vehicle.id;

              return (
                <Pressable onPress={() => setSelectedVehicle(vehicle.id)}>
                  <Box
                    marginBottom={10}
                    elevation={2}
                    bg={colors.common.white}
                    width={isDesktop ? 200 : 170}
                    radius="lg"
                    padding="md"
                    zIndex={selected ? 2 : 1}
                  >
                    <Stack gap="xs" flex={1}>
                      <Row align="center" justify="between">
                        <SvgIcon
                          name={vehicle.icon}
                          size={35}
                          color={text.secondary}
                        />

                        <Checkbox
                          checkedColor={colors.success[500]}
                          radius="full"
                          checked={selected}
                          onChange={() => setSelectedVehicle(vehicle.id)}
                        />
                      </Row>

                      <Body weight="bold" color={text.primary}>
                        {vehicle.name}
                      </Body>

                      <Caption color={text.secondary}>
                        From {vehicle.price}
                      </Caption>
                    </Stack>
                  </Box>
                </Pressable>
              );
            }}
          />
        </Box>
      </Box>

      {/* Find Car Wash Button */}
      <Grid
        padding="sm"
        gap={isDesktop ? "lg" : "none"}
        columns={{ base: 1, sm: 1, md: 2 }}
      >
        <Button
          variant="primary"
          size="lg"
          backgroundColor={colors.primary[500]}
          radius="md"
          fullWidth
          onPress={() => nav.push("findwash")}
        >
          Find Car Wash
        </Button>
        <Button
          variant="outline"
          size="lg"
          radius="md"
          fullWidth
          onPress={() => nav.pop()}
          leftIcon={<ChevronLeftIcon />}
        >
          Go Back
        </Button>
      </Grid>
    </Stack>
  );
}
