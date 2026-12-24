import React, { useState } from "react";

import {
  Stack,
  Row,
  Card,
  Heading,
  Body,
  Button,
  Divider,
  Box,
  Pressable,
  ScrollView,
  Badge,
  Accordion,
  Tabs,
  Skeleton,
  Table,
  Timeline,
  Shelf,
  TreeView,
  List,
  ListItem,
  EmptyState,
  Image,
  ImageSlider,
  CommandPalette,
  Menu,
  Tooltip,
  BottomTabLayout,
  BottomNavigation,
  NavigationDrawer,
  Steps,
  Breadcrumb,
  Footer,
  VariantSelector,
  CartItem,
  CartSummary,
  ReviewCard,
  MenuItem,
  MenuDivider,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@groooh/react-native-webify";

export default function AdditionalComponentCatalog() {
  const [activeTab, setActiveTab] = useState("overview");
  const [variant, setVariant] = useState("medium");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [quantity, setQuantity] = React.useState(2);
  const [commandPaletteVisible, setCommandPaletteVisible] = useState(false);
  const navigationItems = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products" },
    { id: "profile", label: "Profile" },
  ];

  return (
    <Stack gap="lg">
      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Accordion</Heading>
          <Stack gap="md">
            <Heading variant="h3">Frequently Asked Questions</Heading>

            <Accordion
              items={[
                {
                  id: "webify",
                  title: "What is Webify?",
                  content: "A React Native component toolkit.",
                },
                {
                  id: "how-it-works",
                  title: "How does it work?",
                  content: "It provides reusable components.",
                },
              ]}
            />
          </Stack>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Tabs</Heading>
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "overview", label: "Overview" },
              { id: "details", label: "Details" },
            ]}
          />
          <Body>Selected tab: {activeTab}</Body>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Skeleton</Heading>
          <Skeleton width="100%" height={20} />
          <Skeleton width="70%" height={20} />
          <Skeleton width="45%" height={20} />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Table</Heading>

          <Table striped bordered hoverable>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              <TableRow index={0}>
                <TableCell>Ayesha</TableCell>
                <TableCell>Developer</TableCell>
              </TableRow>

              <TableRow index={1}>
                <TableCell>Hamza</TableCell>
                <TableCell>Designer</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Timeline</Heading>
          <Timeline
            items={[
              {
                title: "Account created",
                status: "completed",
                time: "09:00 AM",
              },
              {
                title: "Profile completed",
                status: "completed",
                time: "10:30 AM",
              },
              { title: "Review pending", status: "pending", time: "11:00 AM" },
            ]}
          />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Shelf</Heading>
          <Shelf title="Featured items" gap="md">
            <Card padding="md">
              <Body>Shelf item 1</Body>
            </Card>
            <Card padding="md">
              <Body>Shelf item 2</Body>
            </Card>
          </Shelf>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">TreeView</Heading>
          <TreeView
            data={[
              {
                id: "1",
                label: "Development",
                children: [
                  { id: "2", label: "Frontend" },
                  { id: "3", label: "Backend" },
                ],
              },
            ]}
            defaultExpandAll
          />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">List</Heading>
          <List>
            <ListItem title="First item" />
            <ListItem title="Second item" />
            <ListItem title="Third item" />
          </List>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">EmptyState</Heading>
          <EmptyState
            title="No data found"
            description="There are currently no items to display."
          />
        </Stack>
      </Card>

      {/* MEDIA */}
      <Heading variant="h2">Media</Heading>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Image</Heading>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
            }}
            width={300}
            height={180}
          />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">ImageSlider</Heading>
          <ImageSlider
            images={[
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
              "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
            ]}
            height={220}
            showArrows
            showDots
          />
        </Stack>
      </Card>

      {/* OVERLAYS & MENUS */}
      <Heading variant="h2">Overlays &amp; Menus</Heading>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">CommandPalette</Heading>
          <Stack gap="md">
            <Button
              variant="secondary"
              onPress={() => setCommandPaletteVisible(true)}
            >
              Open Command Palette
            </Button>

            <Stack gap="md">
              <Button
                variant="secondary"
                onPress={() => setCommandPaletteVisible(true)}
              >
                Open Command Palette
              </Button>

              <CommandPalette
                visible={commandPaletteVisible}
                onClose={() => setCommandPaletteVisible(false)}
                placeholder="Search commands..."
                groups={[
                  {
                    title: "Navigation",
                    items: [
                      {
                        id: "home",
                        label: "Go to Home",
                        description: "Open the home page",
                        onSelect: () => {
                          console.log("Home selected");
                          setCommandPaletteVisible(false);
                        },
                      },
                      {
                        id: "settings",
                        label: "Open Settings",
                        description: "Manage your preferences",
                        onSelect: () => {
                          console.log("Settings selected");
                          setCommandPaletteVisible(false);
                        },
                      },
                    ],
                  },
                ]}
              />
            </Stack>
          </Stack>
          <Body color="neutral.500">
            Command palette preview using the component's default configuration.
          </Body>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Menu</Heading>
          <Menu
            trigger={<Button variant="secondary">Open Menu</Button>}
            width={220}
          >
            <MenuItem
              label="Edit"
              onSelect={() => console.log("Edit selected")}
            />

            <MenuItem
              label="Duplicate"
              onSelect={() => console.log("Duplicate selected")}
            />

            <MenuDivider />

            <MenuItem
              label="Delete"
              variant="danger"
              onSelect={() => console.log("Delete selected")}
            />
          </Menu>
          <Body color="neutral.500">
            Menu preview using the component's default configuration.
          </Body>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Tooltip</Heading>
          <Tooltip content="Helpful information">
            <Button variant="secondary">Hover me</Button>
          </Tooltip>
        </Stack>
      </Card>

      {/* NAVIGATION */}
      <Heading variant="h2">Navigation</Heading>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">BottomTabLayout</Heading>
          <BottomTabLayout items={navigationItems} />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">BottomNavigation</Heading>
          <BottomNavigation
            items={navigationItems}
            activeId="home"
            onChange={(id) => console.log("Selected navigation item:", id)}
          />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">NavigationDrawer</Heading>
          <Button variant="secondary" onPress={() => setDrawerVisible(true)}>
            Open navigation drawer
          </Button>
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Steps</Heading>
          <Steps
            items={[
              { title: "Account" },
              { title: "Profile" },
              { title: "Complete" },
            ]}
            current={1}
          />
        </Stack>
      </Card>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Breadcrumb</Heading>
        </Stack>
      </Card>

      {/* SITE COMPONENTS */}
      <Heading variant="h2">Site Components</Heading>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">Footer</Heading>
          <Footer />
        </Stack>
      </Card>

      {/* E-COMMERCE */}
      <Heading variant="h2">E-commerce</Heading>

      <Card padding="lg">
        <Stack gap="md">
          <Heading variant="h3">VariantSelector</Heading>
          <VariantSelector
            type="size"
            options={[
              { id: "small", label: "Small", value: "small" },
              { id: "medium", label: "Medium", value: "medium" },
              { id: "large", label: "Large", value: "large" },
            ]}
            selectedId={variant}
            onSelect={setVariant}
          />
          <Body>Selected size: {variant}</Body>
        </Stack>
      </Card>

    
        <CartItem
          id="product-1"
          title="Sample Product"
          variant="Medium"
          price={49.99}
          originalPrice={59.99}
          currency="$"
          quantity={quantity}
          minQuantity={1}
          maxQuantity={10}
          onQuantityChange={setQuantity}
          onRemove={() => {
            setQuantity(0);
            console.log("Product removed");
          }}
          onPress={() => console.log("Product selected")}
          
        />
     
 
        <Stack gap="md">
          <Heading variant="h3">CartSummary</Heading>
          <CartSummary
          
            subtotal={99.98}
            shipping={5.0}
            tax={8.0}
            discount={10.0}
            currency="$"
            itemsCount={2}
            onCheckout={() => console.log("Proceeding to checkout")}
            checkoutLabel="Proceed to Checkout"
          />
        </Stack>
    
    </Stack>
  );
}
