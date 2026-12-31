import React, { useState } from "react";
import {
  Screen,
  Stack,
  Row,
  Box,
  Heading,
  Body,
  Caption,
  Pressable,
  Button,
  ScrollView,
  Divider,
  Tabs,
  Grid,
  Checkbox,
  BottomTabNavHelper,
  Rating,
  useTheme,
  Card,
  View,
} from "@groooh/react-native-webify";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";

const packages = [
  {
    id: "basic",
    name: "Basic Hand Wash",
    price: "$18",
    duration: "30 min",
    features: ["Exterior Wash", "Towel Dry"],
  },
  {
    id: "deluxe",
    name: "Deluxe Wash",
    price: "$30",
    duration: "45 min",
    features: ["Wheel Shine", "Tire Dressing"],
  },
  {
    id: "ultimate",
    name: "Ultimate Shine",
    price: "$49",
    duration: "80 min",
    features: ["Towel Dry", "Windows In & Out"],
  },
  {
    id: "platinum",
    name: "Platinum Works",
    price: "$78",
    duration: "120 min",
    features: ["Trunk Vacuum", "Dashboard Clean"],
  },
];

const services = [
  {
    id: "tire-dressing",
    name: "Tire Dressing",
    duration: "7 min",
    price: "$4.25",
  },
  {
    id: "dashboard-clean",
    name: "Dashboard Clean",
    duration: "10 min",
    price: "$2.50",
  },
  {
    id: "trunk-vacuum",
    name: "Trunk Vacuum",
    duration: "15 min",
    price: "$3.50",
  },
  {
    id: "rain-x-complete",
    name: "Rain-X Complete",
    duration: "5 min",
    price: "$5.50",
  },
  {
    id: "windows-in-out",
    name: "Windows In & Out",
    duration: "10 min",
    price: "$10.95",
  },
  {
    id: "sealer-hand-wax",
    name: "Sealer Hand Wax",
    duration: "8 min",
    price: "$4.75",
  },
];

export default function ChoosePackageScreen({
  nav,
}: {
  nav: BottomTabNavHelper;
}) {
  const [activeTab, setActiveTab] = useState("Packages");
  const [selectedPackage, setSelectedPackage] = useState("basic");

  const { bg, colors, text, border } = useTheme();

  const [selectedServices, setSelectedServices] = useState([
    "tire-dressing",
    "trunk-vacuum",
  ]);

  const toggleService = (id: string) => {
    setSelectedServices((current) =>
      current.includes(id)
        ? current.filter((serviceId) => serviceId !== id)
        : [...current, id],
    );
  };

  return (
    <View  backgroundColor={bg.surface} padding="md" radius="lg" marginTop={20}>
      <Stack gap="none" flex={1}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Stack  gap="lg">
            <Pressable
              onPress={() => {
                nav.pop();
              }}
            >
              <ChevronLeftIcon />
            </Pressable>

            {/* Business information */}
            <Stack gap="xs">
              <Heading variant="h1" color={text.primary}>
                Newburgh Auto Spa
              </Heading>

              <Row align="center" gap="sm">
                <Rating
                  value={4.9}
                  count={146}
                  max={5}
                  color={colors.warning[500]}
                />
              </Row>

              <Body size="lg" color={text.secondary}>
                Choose a washing package or washing service that suits your
                car's needs
              </Body>
            </Stack>

            {/* Tabs */}
            <Tabs
              tabs={[
                { id: "Packages", label: "Packages" },
                { id: "Services", label: "Services" },
              ]}
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            {/* Package cards */}
            {activeTab === "Packages" && (
              <Grid gap="md" columns={{ base: 1, sm: 1, md: 2, lg: 3 }}>
                {packages.map((item) => {
                  const selected = selectedPackage === item.id;

                  return (
                    <Card
                      onPress={() => setSelectedPackage(item.id)}
                      key={item.id}
                      padding="lg"
                      radius="md"
                      bg={selected ? text.brand : bg.surface}
                      borderColor={selected ? text.brand : border.default}
                      borderWidth={1}
                      elevation={0}
                    >
                      <Stack gap="xs" flex={1}>
                        {/* Selection checkbox */}
                        <Row justify="between" align="center">
                          <Body
                            color={selected ? colors.light : text.primary}
                            weight="semibold"
                          >
                            {item.name}
                          </Body>

                          <Checkbox
                            radius="full"
                            checked={selected}
                            onChange={() => setSelectedPackage(item.id)}
                            checkedColor={colors.success[500]}
                          />
                        </Row>

                        {/* Price and duration */}
                        <Row
                          align="center"
                          gap="sm"
                          justify="between"
                          marginTop={10}
                        >
                          <Heading
                            variant="h4"
                            color={selected ? colors.light : text.primary}
                          >
                            {item.price}
                          </Heading>

                          <Caption
                            color={selected ? colors.light : text.secondary}
                          >
                            {item.duration}
                          </Caption>
                        </Row>

                        {/* Package features */}
                        <Row
                          align="center"
                          justify="center"
                          gap="xs"
                          wrap
                          marginTop={10}
                        >
                          {item.features.map((feature, index) => (
                            <React.Fragment key={feature}>
                              {index > 0 && (
                                <Caption
                                  color={
                                    selected ? colors.light : text.secondary
                                  }
                                >
                                  ·
                                </Caption>
                              )}

                              <Caption
                                color={selected ? colors.light : text.secondary}
                              >
                                {feature}
                              </Caption>
                            </React.Fragment>
                          ))}

                          <Caption color={colors.secondary[500]}>
                            · More
                          </Caption>
                        </Row>
                      </Stack>
                    </Card>
                  );
                })}
              </Grid>
            )}

            {/* Individual services */}
            {activeTab === "Services" && (
              <Stack gap="none">
                {services.map((item, index) => {
                  return (
                    <React.Fragment key={item.id}>
                      <Row align="center" justify="between" paddingY="md">
                        {/* Service name and duration */}
                        <Row align="center" gap="xs">
                          <Body color={text.primary} weight="semibold">
                            {item.name}
                          </Body>

                          <Caption color={text.secondary}>
                            · {item.duration}
                          </Caption>
                        </Row>

                        {/* Price */}
                        <Box width={75} align="center">
                          <Body color={text.primary} weight="bold">
                            {item.price}
                          </Body>
                        </Box>

                        {/* Selection checkbox */}
                        <Box width={30} align="end">
                          <Checkbox
                            radius="full"
                            checked={selectedServices.includes(item.id)}
                            onChange={() => toggleService(item.id)}
                            checkedColor={colors.success[500]}
                          />
                        </Box>
                      </Row>

                      {index < services.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </Stack>
            )}
          </Stack>
        </ScrollView>

        <Button
          variant="primary"
          size="lg"
          marginTop={10}
          radius="md"
          onPress={() => {
            nav.push("ScheduleScreen");
          }}
        >
          Next
        </Button>
      </Stack>
    </View>
  );
}
