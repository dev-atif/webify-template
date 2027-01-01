import React, { useMemo, useState } from "react";
function useWindowDimensions() {
  const [size, setSize] = React.useState(() => typeof window !== "undefined" ? { width: window.innerWidth, height: window.innerHeight, scale: window.devicePixelRatio || 1, fontScale: 1 } : { width: 1024, height: 768, scale: 1, fontScale: 1 });
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight, scale: window.devicePixelRatio || 1, fontScale: 1 });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}
function __WebifyGrid(__props: any) {
  const { columns = 2, style, children } = __props;
  if (typeof columns === "number" || typeof columns !== "object" || columns === null) {
    const __n = Math.max(1, Number(columns) || 2);
    return <div style={{ ...style, display: "grid", gridTemplateColumns: "repeat(" + __n + ", minmax(0, 1fr))" }}>{children}</div>;
  }
  const __bps: Array<[string, number]> = [["base", 0], ["sm", 640], ["md", 768], ["lg", 1024], ["xl", 1280]];
  const __sig = __bps.filter(([k]) => columns[k] !== undefined).map(([k]) => k + "-" + Math.max(1, Number(columns[k]) || 1)).join("_") || "default";
  const __cls = "wfy-grid-" + __sig;
  const __css = __bps.filter(([k]) => columns[k] !== undefined).map(([k, min]) => {
    const __decl = "grid-template-columns: repeat(" + Math.max(1, Number(columns[k]) || 1) + ", minmax(0, 1fr));";
    return min === 0 ? "." + __cls + " { " + __decl + " }" : "@media (min-width: " + min + "px) { ." + __cls + " { " + __decl + " } }";
  }).join("\n");
  return (
    <>
      <style data-webify-css={__cls} dangerouslySetInnerHTML={{ __html: __css }} />
      <div className={__cls} style={{ ...style, display: "grid" }}>{children}</div>
    </>
  );
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { Footer } from "./HomeScreen.web";
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";
// Keep your existing Header and Footer components in scope.
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
type Product = {
    id: number;
    name: string;
    category: string;
    description: string;
    price: number;
    oldPrice?: number;
    image: string;
    badge?: string;
};
type CartItem = {
    product: Product;
    quantity: number;
};
type SortOrder = "default" | "low" | "high";
type AllProductsPageProps = {
    nav: BottomTabNavHelper;
    showToast: (message: string) => void;
};
const products: Product[] = [
    {
        id: 1,
        name: "Vitamin C 1000mg",
        category: "Vitamins",
        description: "Daily immune support",
        price: 850,
        oldPrice: 1050,
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
        badge: "Best Seller",
    },
    {
        id: 2,
        name: "Omega 3 Fish Oil",
        category: "Vitamins",
        description: "Heart and brain support",
        price: 1450,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
    },
    {
        id: 3,
        name: "Blood Glucose Monitor",
        category: "Diabetes Care",
        description: "Easy home monitoring",
        price: 3200,
        oldPrice: 3600,
        image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=600",
        badge: "Sale",
    },
    {
        id: 4,
        name: "Digital Thermometer",
        category: "Medical Devices",
        description: "Fast temperature reading",
        price: 650,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
    },
    {
        id: 5,
        name: "Pain Relief Cream",
        category: "Pain Relief",
        description: "Targeted muscle relief",
        price: 520,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    },
    {
        id: 6,
        name: "Multivitamin Complex",
        category: "Vitamins",
        description: "Complete daily nutrition",
        price: 1250,
        oldPrice: 1500,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
    },
    {
        id: 7,
        name: "Respiratory Support",
        category: "Respiratory",
        description: "Everyday respiratory care",
        price: 980,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600",
    },
    {
        id: 8,
        name: "First Aid Kit",
        category: "Medical Devices",
        description: "Essential home first aid",
        price: 1850,
        image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600",
        badge: "Popular",
    },
];
const categories = [
    "All Products",
    "Vitamins",
    "Pain Relief",
    "Diabetes Care",
    "Respiratory",
    "Medical Devices",
];
const priceRanges = [
    { label: "All Prices", value: "all" },
    { label: "Under Rs. 1,000", value: "under1000" },
    { label: "Rs. 1,000 - 2,000", value: "1000to2000" },
    { label: "Rs. 2,000 - 5,000", value: "2000to5000" },
    { label: "Above Rs. 5,000", value: "above5000" },
];
// ------------------------------------------------------
// SVG ICONS
// ------------------------------------------------------
type IconProps = {
    size?: number;
    color?: string;
    filled?: boolean;
};
function HeartIcon({ size = 18, color = MUTED, filled = false }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill={filled ? color : "none"}/>
    </svg>);
}
function CheckIcon({ size = 15, color = GREEN }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m5 12 4 4L19 6" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function ChevronDownIcon({ size = 16, color = GREEN }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m6 9 6 6 6-6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function FilterIcon({ size = 18, color = GREEN }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M7 12h10m-7 5h4" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
      <circle cx="8" cy="7" r="2" fill={WHITE} stroke={color} strokeWidth={1.5}/>
      <circle cx="15" cy="12" r="2" fill={WHITE} stroke={color} strokeWidth={1.5}/>
    </svg>);
}
// ------------------------------------------------------
// PRODUCT CARD
// ------------------------------------------------------
function ProductCard({ product, isDesktop, onAddToCart, nav }: {
    product: Product;
    isDesktop: boolean;
    onAddToCart: (product: Product) => void;
    nav: BottomTabNavHelper;
}) {
    const [isFavorite, setIsFavorite] = useState(false);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "8px",
        gap: "8px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "8px",
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: isDesktop ? 190 : 150,
        backgroundColor: "#F5F8F5"
    }}>
        <button onClick={() => nav.push("productDetail")} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        width: "100%",
        height: "100%"
    }}>
          <img src={product.image} style={{
        width: "100%",
        height: "100%",
        position: "relative",
        objectFit: "cover"
    }}/>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        position: "absolute",
        top: "8px",
        left: "8px"
    }}>
            {product.badge && (<span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "9999px",
            fontWeight: "600",
            whiteSpace: "nowrap",
            flexShrink: "0",
            backgroundColor: LIGHT_GREEN,
            color: "#0c281a",
            fontFamily: "Parkinsans",
            fontSize: "13px",
            padding: "4px 10px"
        }}>{product.badge}</span>)}
          </div>
        </button>
        <button onClick={() => setIsFavorite((value) => !value)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: WHITE,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "9999px",
        position: "absolute",
        top: "8px",
        right: "8px",
        justifyContent: "center",
        width: "34px",
        height: "34px"
    }}>
          <HeartIcon size={19} color={isFavorite ? "#D94B64" : MUTED} filled={isFavorite}/>
        </button>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{product.category}</span>

        <h5 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          {product.name}
        </h5>

        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{product.description}</span>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center",
        flexWrap: "wrap"
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
            Rs. {product.price.toLocaleString()}
          </h4>

          {product.oldPrice && (<span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
              Rs. {product.oldPrice.toLocaleString()}
            </span>)}
        </div>

        <button onClick={() => onAddToCart(product)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "8px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: GREEN,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        justifyContent: "center",
        width: "100%"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        color: WHITE
    }}>Add to Cart</p>
        </button>
      </div>
    </div>);
}
// ------------------------------------------------------
// CATEGORY FILTER
// ------------------------------------------------------
function CategoryFilter({ selected, onSelect, }: {
    selected: string;
    onSelect: (category: string) => void;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
      <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        Categories
      </h4>

      {categories.map((category) => {
            const active = selected === category;
            return (<button key={category} onClick={() => onSelect(category)} style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                padding: "8px",
                boxSizing: "border-box",
                minWidth: "0px",
                cursor: "pointer",
                border: "none",
                backgroundColor: active ? LIGHT_GREEN : WHITE,
                textAlign: "left",
                fontFamily: "inherit",
                color: "inherit",
                borderRadius: "8px"
            }}>
            <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
              <p style={{
                fontFamily: "Parkinsans",
                color: active ? GREEN : DARK
            }}>{category}</p>

              {active && <CheckIcon size={17}/>}
            </div>
          </button>);
        })}
    </div>);
}
// ------------------------------------------------------
// PRODUCTS SIDEBAR
// ------------------------------------------------------
function ProductsSidebar({ selected, onSelect, priceRange, onPriceRangeChange, saleOnly, onSaleOnlyChange, onClear, }: {
    selected: string;
    onSelect: (category: string) => void;
    priceRange: string;
    onPriceRangeChange: (range: string) => void;
    saleOnly: boolean;
    onSaleOnlyChange: (value: boolean) => void;
    onClear: () => void;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        gap: "24px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
          <FilterIcon size={20}/>

          <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
            Filters
          </h3>
        </div>

        <button onClick={onClear} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>Clear all</span>
        </button>
      </div>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <CategoryFilter selected={selected} onSelect={onSelect}/>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          Price Range
        </h4>

        {priceRanges.map((range) => {
            const active = priceRange === range.value;
            return (<button key={range.value} onClick={() => onPriceRangeChange(range.value)} style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                padding: "8px",
                boxSizing: "border-box",
                minWidth: "0px",
                cursor: "pointer",
                border: "none",
                backgroundColor: active ? LIGHT_GREEN : WHITE,
                textAlign: "left",
                fontFamily: "inherit",
                color: "inherit",
                borderRadius: "8px"
            }}>
              <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                <p style={{
                fontFamily: "Parkinsans",
                color: active ? GREEN : DARK
            }}>{range.label}</p>

                {active && <CheckIcon size={17}/>}
              </div>
            </button>);
        })}
      </div>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          Special Offers
        </h4>

        <button onClick={() => onSaleOnlyChange(!saleOnly)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "8px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: saleOnly ? LIGHT_GREEN : WHITE,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        color: saleOnly ? GREEN : DARK
    }}>
              Discounted products only
            </p>

            {saleOnly && <CheckIcon size={17}/>}
          </div>
        </button>
      </div>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          Why shop with us?
        </h4>

        <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Verified pharmacy products</p>
        <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Convenient home delivery</p>
        <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Trusted customer support</p>
      </div>
    </div>);
}
// ------------------------------------------------------
// PRODUCTS TOOLBAR
// ------------------------------------------------------
function ProductsToolbar({ count, sortOrder, onSort, }: {
    count: number;
    sortOrder: SortOrder;
    onSort: () => void;
}) {
    const sortLabel = sortOrder === "default"
        ? "Featured"
        : sortOrder === "low"
            ? "Price: Low to High"
            : "Price: High to Low";
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
        <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          Showing Products
        </h4>

        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{count} products available</span>
      </div>

      <button onClick={onSort} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "8px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: WHITE,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Sort:</span>
          <p style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>{sortLabel}</p>
          <ChevronDownIcon size={16} color={GREEN}/>
        </div>
      </button>
    </div>);
}
// ------------------------------------------------------
// EMPTY STATE
// ------------------------------------------------------
function EmptyProducts() {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "48px",
        gap: "8px",
        borderRadius: "12px",
        alignItems: "center",
        width: "100%",
        backgroundColor: LIGHT_GREEN
    }}>
      <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        No products found
      </h4>

      <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Try changing your filters to see more products.</p>
    </div>);
}
// ------------------------------------------------------
// ALL PRODUCTS PAGE
// ------------------------------------------------------
export default function AllProductsPage({ nav, showToast, }: AllProductsPageProps) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 1024;
    const isTablet = width >= 700;
    const [selectedCategory, setSelectedCategory] = useState("All Products");
    const [priceRange, setPriceRange] = useState("all");
    const [saleOnly, setSaleOnly] = useState(false);
    const [sortOrder, setSortOrder] = useState<SortOrder>("default");
    // CART STATE
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    // ADD TO CART
    const handleAddToCart = (product: Product) => {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.product.id === product.id);
            if (existingItem) {
                return currentItems.map((item) => item.product.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item);
            }
            return [
                ...currentItems,
                {
                    product,
                    quantity: 1,
                },
            ];
        });
        showToast(`${product.name} added to cart`);
    };
    // CART SUMMARY
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
    const clearFilters = () => {
        setSelectedCategory("All Products");
        setPriceRange("all");
        setSaleOnly(false);
        setSortOrder("default");
    };
    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory = selectedCategory === "All Products" ||
                product.category === selectedCategory;
            let matchesPrice = true;
            if (priceRange === "under1000") {
                matchesPrice = product.price < 1000;
            }
            else if (priceRange === "1000to2000") {
                matchesPrice = product.price >= 1000 && product.price <= 2000;
            }
            else if (priceRange === "2000to5000") {
                matchesPrice = product.price > 2000 && product.price <= 5000;
            }
            else if (priceRange === "above5000") {
                matchesPrice = product.price > 5000;
            }
            const matchesSale = !saleOnly || Boolean(product.oldPrice);
            return matchesCategory && matchesPrice && matchesSale;
        });
        if (sortOrder === "low") {
            result = [...result].sort((a, b) => a.price - b.price);
        }
        else if (sortOrder === "high") {
            result = [...result].sort((a, b) => b.price - a.price);
        }
        return result;
    }, [selectedCategory, priceRange, saleOnly, sortOrder]);
    const handleSort = () => {
        setSortOrder((current) => {
            if (current === "default")
                return "low";
            if (current === "low")
                return "high";
            return "default";
        });
    };
    const renderProductGrid = (desktop: boolean) => {
        if (filteredProducts.length === 0) {
            return <EmptyProducts />;
        }
        return (<__WebifyGrid columns={{ base: 1, sm: 1, md: 2, lg: 3 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(346px, 1fr))",
            gap: "24px"
        }}>
        {filteredProducts.map((product) => (<ProductCard key={product.id} product={product} isDesktop={desktop} onAddToCart={handleAddToCart} nav={nav}/>))}
      </__WebifyGrid>);
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingTop: "24px",
        paddingBottom: "24px",
        borderRadius: "12px",
        flex: 1,
        width: "100%",
        backgroundColor: WHITE
    }}>
      <div style={{
        overflowY: "auto",
        display: "flex",
        flexDirection: "column"
    }}>
        <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        width: "100%"
    }}>
          {/* EXISTING HEADER */}

          {/* PAGE INTRODUCTION */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "32px",
        marginBottom: "24px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: LIGHT_GREEN
    }}>
            <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px",
        alignItems: "flex-start",
        width: "100%"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>YOUR HEALTH, OUR PRIORITY</span>

              <h1 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                All Products
              </h1>

              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                Explore trusted healthcare products, vitamins and everyday
                essentials.
              </p>

              <nav aria-label="Breadcrumb">
      <ol style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "4px",
        listStyle: "none",
        margin: "0px",
        padding: "0px"
    }}>
        {[
        {
            id: "home",
            label: "Home",
            onPress: () => nav.push("Home"),
        },
        {
            id: "products",
            label: "All Products",
            current: true,
        },
    ].map((item: any, idx: number, arr: any[]) => {
        const isLast = idx === arr.length - 1;
        return (<li key={item.id || idx} style={{ display: "inline-flex", alignItems: "center" }}>
              
                <button type="button" onClick={item.onPress} style={{
            background: "none",
            border: "none",
            padding: "0px",
            margin: "0px",
            color: isLast ? "#382B29" : "#817773",
            fontWeight: isLast ? "600" : "400",
            fontSize: "14px",
            cursor: item.onPress ? "pointer" : "default",
            textDecoration: item.onPress && !isLast ? "underline" : "none"
        }}>
                  {item.label}
                </button>
              
              {!isLast && (<span aria-hidden="true" style={{ color: "#9ca3af", margin: "0 6px", fontSize: "14px" }}>
                  {"/"}
                </span>)}
            </li>);
    })}
      </ol>
    </nav>
            </div>
          </div>

          {/* CART SUMMARY */}

          {cartCount > 0 && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "16px",
            marginBottom: "24px",
            borderRadius: "12px",
            width: "100%",
            backgroundColor: LIGHT_GREEN
        }}>
              <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap"
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
                  <h4 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
                    Shopping Cart
                  </h4>

                  <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
                    {cartCount} {cartCount === 1 ? "item" : "items"} added
                  </span>
                </div>

                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px",
            alignItems: "flex-end"
        }}>
                  <h4 style={{
            fontFamily: "Parkinsans",
            color: GREEN
        }}>
                    Rs. {cartTotal.toLocaleString()}
                  </h4>

                  <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Cart subtotal</span>
                </div>
              </div>
            </div>)}

          {/* MAIN PRODUCTS SECTION */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        width: "100%"
    }}>
            <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "32px",
        alignItems: "flex-start",
        width: "100%"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>SHOP OUR COLLECTION</span>

                <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                  Healthcare Essentials
                </h2>

                <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                  Find the products you need for your everyday wellness.
                </p>
              </div>

              {isDesktop ? (
        // DESKTOP LAYOUT
        <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            gap: "32px",
            alignItems: "flex-start",
            width: "100%"
        }}>
                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            position: "sticky",
            top: "20px",
            alignItems: "flex-start",
            width: "250px"
        }}>
                    <ProductsSidebar selected={selectedCategory} onSelect={setSelectedCategory} priceRange={priceRange} onPriceRangeChange={setPriceRange} saleOnly={saleOnly} onSaleOnlyChange={setSaleOnly} onClear={clearFilters}/>
                  </div>

                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            flex: 1
        }}>
                    <ProductsToolbar count={filteredProducts.length} sortOrder={sortOrder} onSort={handleSort}/>

                    {renderProductGrid(true)}
                  </div>
                </div>) : (
        // TABLET AND MOBILE LAYOUT
        <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            width: "100%"
        }}>
                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
                    <h4 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
                      Browse Categories
                    </h4>

                    <div style={{
            overflowX: "auto",
            display: "flex",
            flexDirection: "row"
        }}>
                      <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px"
        }}>
                        {categories.map((category) => {
                const active = selectedCategory === category;
                return (<button key={category} onClick={() => setSelectedCategory(category)} style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    padding: "8px",
                    boxSizing: "border-box",
                    minWidth: "0px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: active ? GREEN : LIGHT_GREEN,
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "inherit",
                    borderRadius: "9999px"
                }}>
                              <p style={{
                    fontFamily: "Parkinsans",
                    color: active ? WHITE : GREEN
                }}>
                                {category}
                              </p>
                            </button>);
            })}
                      </div>
                    </div>
                  </div>

                  {/* MOBILE FILTER SUMMARY */}

                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap"
        }}>
                    <ProductsToolbar count={filteredProducts.length} sortOrder={sortOrder} onSort={handleSort}/>
                  </div>

                  {/* MOBILE PRICE FILTERS */}

                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "16px",
            gap: "8px",
            borderRadius: "12px",
            width: "100%",
            backgroundColor: WHITE,
            borderColor: BORDER,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
                    <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                      <FilterIcon size={18}/>

                      <h4 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
                        Price Range
                      </h4>
                    </div>

                    <div style={{
            overflowX: "auto",
            display: "flex",
            flexDirection: "row"
        }}>
                      <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px"
        }}>
                        {priceRanges.map((range) => {
                const active = priceRange === range.value;
                return (<button key={range.value} onClick={() => setPriceRange(range.value)} style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    padding: "8px",
                    boxSizing: "border-box",
                    minWidth: "0px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: active ? GREEN : LIGHT_GREEN,
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "inherit",
                    borderRadius: "9999px"
                }}>
                              <p style={{
                    fontFamily: "Parkinsans",
                    color: active ? WHITE : GREEN
                }}>
                                {range.label}
                              </p>
                            </button>);
            })}
                      </div>
                    </div>

                    <button onClick={() => setSaleOnly((value) => !value)} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "8px",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: saleOnly ? LIGHT_GREEN : WHITE,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px"
        }}>
                      <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                        <p style={{
            fontFamily: "Parkinsans",
            color: saleOnly ? GREEN : DARK
        }}>
                          Discounted products only
                        </p>

                        {saleOnly && <CheckIcon size={17}/>}
                      </div>
                    </button>

                    <button onClick={clearFilters} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "0",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: "transparent",
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit"
        }}>
                      <span style={{
            fontFamily: "Parkinsans",
            color: GREEN
        }}>Clear all filters</span>
                    </button>
                  </div>

                  {renderProductGrid(false)}
                </div>)}
            </div>
          </div>

          {/* STORE BENEFITS */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "32px",
        marginTop: "24px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: LIGHT_GREEN
    }}>
            <__WebifyGrid columns={isDesktop ? 3 : 1} style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "24px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
                <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                  Verified Products
                </h4>

                <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                  Shop with confidence from our curated healthcare range.
                </p>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
                <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                  Convenient Delivery
                </h4>

                <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                  Get your healthcare essentials delivered to your doorstep.
                </p>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
                <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                  Customer Care
                </h4>

                <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                  We're here to help you with your healthcare shopping.
                </p>
              </div>
            </__WebifyGrid>
          </div>

          {/* EXISTING FOOTER */}

          <Footer isDesktop={isDesktop}/>
        </div>
      </div>
    </div>);
}
