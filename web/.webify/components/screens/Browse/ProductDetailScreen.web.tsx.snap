import React, { useState } from "react";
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
  const [__w, __setW] = React.useState(() => typeof window !== "undefined" ? window.innerWidth : 1024);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => __setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const __cols = typeof columns === "number"
    ? Math.max(1, columns)
    : (__w >= 1280 && columns.xl !== undefined ? Math.max(1, columns.xl)
      : __w >= 1024 && columns.lg !== undefined ? Math.max(1, columns.lg)
      : __w >= 768 && columns.md !== undefined ? Math.max(1, columns.md)
      : __w >= 640 && columns.sm !== undefined ? Math.max(1, columns.sm)
      : Math.max(1, columns.base ?? columns.sm ?? columns.md ?? columns.lg ?? columns.xl ?? 2));
  return <div style={{ ...style, display: "grid", gridTemplateColumns: "repeat(" + __cols + ", minmax(0, 1fr))" }}>{children}</div>;
}
function __WebifyTimer(__props: any) {
  const { ms = 4000, onTrigger, resetKey } = __props;
  const __cb = React.useRef(onTrigger);
  __cb.current = onTrigger;
  React.useEffect(() => {
    if (!ms || ms <= 0 || !__cb.current) return;
    const __t = setTimeout(() => __cb.current?.(), ms);
    return () => clearTimeout(__t);
  }, [ms, resetKey]);
  return null;
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
// --------------------------------------------------
// TYPES
// --------------------------------------------------
// --------------------------------------------------
// DATA
// --------------------------------------------------
const toppings = [
    { id: "guacamole", name: "Guacamole", price: 2.99 },
    { id: "jalapenos", name: "Jalapeños", price: 3.99 },
    { id: "beef", name: "Ground Beef", price: 3.99 },
    { id: "pico", name: "Pico de Gallo", price: 2.99 },
];
const product = {
    name: "Tortilla Chips With Toppins",
    category: "Mexican Appetizer",
    rating: "5.0",
    reviews: "120 Reviews",
    price: 50,
    description: "Crispy golden tortilla chips served with fresh ingredients and delicious toppings. A perfect snack for sharing with friends and family.",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=1000&q=85",
};
// --------------------------------------------------
// ICON
// --------------------------------------------------
function AppIcon({ name, color = "#FFFFFF", size = 22, }: {
    name: string;
    color?: string;
    size?: number;
}) {
    const common = {
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        fill: "none",
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      {name === "back" && <path d="M15 18l-6-6 6-6" {...common}/>}

      {name === "heart" && (<path d="M20.8 8.8c0 5.1-8.8 10-8.8 10S3.2 13.9 3.2 8.8A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 8.8 1.7Z" {...common}/>)}

      {name === "plus" && <path d="M12 5v14M5 12h14" {...common}/>}

      {name === "minus" && <path d="M5 12h14" {...common}/>}

      {name === "star" && (<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2l-5-4.9 6.9-1L12 2Z" fill={color} stroke={color} strokeLinejoin="round"/>)}

      {name === "bag" && (<>
          <path d="M5 8h14l1 13H4L5 8Z" {...common}/>
          <path d="M9 8V6a3 3 0 0 1 6 0v2" {...common}/>
        </>)}
    </svg>);
}
// --------------------------------------------------
// HEADER
// --------------------------------------------------
function ProductHeader({ nav, isMobile, }: {
    nav?: BottomTabNavHelper;
    isMobile: boolean;
}) {
    const { colors, text } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "24px",
        paddingRight: "24px",
        paddingTop: "24px",
        paddingBottom: "24px",
        flex: 1,
        backgroundColor: colors.secondary[500]
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <button onClick={() => nav?.pop()} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        backgroundColor: "#FFFFFF"
    }}>
            <AppIcon name="back" color={colors.primary[500]}/>
          </div>
        </button>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        alignItems: "center"
    }}>
          <h2 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
            Product Details
          </h2>

          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Discover delicious food</span>
        </div>

        <button style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        backgroundColor: "#FFFFFF"
    }}>
            <AppIcon name="cart" color={colors.primary[500]} size={22}/>
          </div>
        </button>
      </div>
    </div>);
}
// --------------------------------------------------
// PRODUCT IMAGE
// --------------------------------------------------
function ProductImage({ imageHeight }: {
    imageHeight: number;
}) {
    const { colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "24px",
        width: "100%",
        height: imageHeight,
        backgroundColor: colors.secondary[500]
    }}>
      <img src={product.image} style={{
        width: "100%",
        height: "100%",
        borderRadius: "24px",
        objectFit: "cover"
    }}/>
    </div>);
}
// --------------------------------------------------
// RATING
// --------------------------------------------------
function ProductRating() {
    const { colors, text } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
      <AppIcon name="star" color={colors.warning[500] || "#F4B942"} size={17}/>

      <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        fontWeight: "700",
        color: text.primary
    }}>
        {product.rating}
      </p>

      <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>({product.reviews})</span>
    </div>);
}
// --------------------------------------------------
// QUANTITY
// --------------------------------------------------
function QuantitySelector({ quantity, onChange, }: {
    quantity: number;
    onChange: (value: number) => void;
}) {
    const { colors, text } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        padding: "4px",
        gap: "24px",
        alignItems: "center"
    }}>
      <button onClick={() => onChange(Math.max(1, quantity - 1))} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        backgroundColor: "#FFFFFF"
    }}>
          <AppIcon name="minus" color={colors.primary[500]} size={17}/>
        </div>
      </button>

      <h3 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
        {quantity}
      </h3>

      <button onClick={() => onChange(quantity + 1)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        backgroundColor: colors.primary[500]
    }}>
          <AppIcon name="plus" color="#FFFFFF" size={17}/>
        </div>
      </button>
    </div>);
}
// --------------------------------------------------
// TOPPING ITEM - WEBIFY CHECKBOX
// --------------------------------------------------
function ToppingRow({ item, selected, onToggle, }: {
    item: (typeof toppings)[number];
    selected: boolean;
    onToggle: (checked: boolean) => void;
}) {
    const { text, border } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: selected ? "#FFF8F2" : "#FFFFFF"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
          <label style={{
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: "10px",
        cursor: (false) ? "not-allowed" : "pointer",
        opacity: (false) ? 0.5 : 1,
        userSelect: "none",
        padding: "4px 0",
        position: "relative"
    }}>
      <input type="checkbox" checked={Boolean(selected)} disabled={Boolean(false)} onChange={e => ((onToggle) as any)?.(e.target.checked)} style={{
        position: "absolute",
        opacity: 0,
        width: 0,
        height: 0,
        margin: 0,
        pointerEvents: "none"
    }}/>
      <span aria-hidden="true" style={{
        width: "20px",
        height: "20px",
        borderRadius: "4px",
        border: "1.5px solid " + (Boolean(selected) ? ("#0b4b89") : ("#EAE5DF")),
        backgroundColor: Boolean(selected) ? ("#0b4b89") : ("#ffffff"),
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.15s ease",
        boxSizing: "border-box"
    }}>
        {Boolean(selected) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#382B29" }}>{item.name}</span>
    </label>
        </div>

        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        fontWeight: "700",
        color: "#E6532A"
    }}>
          +${item.price.toFixed(2)}
        </p>
      </div>
    </div>);
}
// --------------------------------------------------
// PRODUCT INFORMATION
// --------------------------------------------------
function ProductInformation({ quantity, setQuantity, selectedToppings, toggleTopping, onAddToCart, }: {
    quantity: number;
    setQuantity: (value: number) => void;
    selectedToppings: string[];
    toggleTopping: (id: string, checked: boolean) => void;
    onAddToCart: () => void;
}) {
    const { colors, text, bg } = useTheme();
    const toppingsPrice = toppings
        .filter((item) => selectedToppings.includes(item.id))
        .reduce((total, item) => total + item.price, 0);
    const totalPrice = (product.price + toppingsPrice) * quantity;
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px",
        backgroundColor: bg.surface
    }}>
      {/* Category and rating */}

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.primary[500]
    }}>
          {product.category.toUpperCase()}
        </span>

        <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        color: text.primary
    }}>
          {product.name}
        </h1>

        <ProductRating />
      </div>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      {/* Description */}

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
        <h3 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
          Description
        </h3>

        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.secondary
    }}>
          {product.description}
        </p>
      </div>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      {/* Toppings */}

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <h3 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
            Choose Your Toppings
          </h3>

          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Optional</span>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
          {toppings.map((item) => (<ToppingRow key={item.id} item={item} selected={selectedToppings.includes(item.id)} onToggle={(checked) => toggleTopping(item.id, checked)}/>))}
        </div>
      </div>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      {/* Quantity and total */}

      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Quantity</span>

          <QuantitySelector quantity={quantity} onChange={setQuantity}/>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        alignItems: "flex-end"
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Total Price</span>

          <h1 style={{
        fontFamily: "Parkinsans",
        color: colors.primary[500]
    }}>
            ${totalPrice.toFixed(2)}
          </h1>
        </div>
      </div>

      {/* Add to cart */}

      <button onClick={onAddToCart} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        backgroundColor: colors.primary[500]
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center"
    }}>
            <AppIcon name="bag" size={21}/>

            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: "#FFFFFF"
    }}>
              Add to Cart
            </p>
          </div>
        </div>
      </button>
    </div>);
}
// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------
export default function SnackDetailScreen({ nav, }: {
    nav?: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const { bg, colors } = useTheme();
    const [quantity, setQuantity] = useState(1);
    const [selectedToppings, setSelectedToppings] = useState<string[]>([
        "guacamole",
    ]);
    // Toast state
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const isMobile = width < 768;
    const isDesktop = width >= 1024;
    const isLargeScreen = width >= 1440;
    const imageHeight = isMobile
        ? 280
        : isLargeScreen
            ? 560
            : isDesktop
                ? 480
                : 380;
    const toggleTopping = (id: string, checked: boolean) => {
        setSelectedToppings((current) => checked ? [...current, id] : current.filter((item) => item !== id));
    };
    // --------------------------------------------------
    // ADD TO CART - TEST FUNCTIONALITY
    // --------------------------------------------------
    const handleAddToCart = () => {
        const selectedItems = toppings
            .filter((item) => selectedToppings.includes(item.id))
            .map((item) => item.name);
        const toppingsText = selectedItems.length
            ? selectedItems.join(", ")
            : "No extra toppings";
        setToastMessage(`${product.name} × ${quantity} added to cart! Toppings: ${toppingsText}`);
        setShowToast(true);
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: "100%",
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: bg.canvas
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px"
    }}>
        <ProductHeader nav={nav} isMobile={isMobile}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "xl"),
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
            <__WebifyGrid columns={isDesktop ? 2 : 1} style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "24px"
    }}>
              {/* IMAGE COLUMN */}

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
                <ProductImage imageHeight={imageHeight}/>
              </div>

              {/* DETAILS COLUMN */}

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        borderRadius: "24px",
        backgroundColor: colors.primary[100]
    }}>
                <ProductInformation quantity={quantity} setQuantity={setQuantity} selectedToppings={selectedToppings} toggleTopping={toggleTopping} onAddToCart={handleAddToCart}/>
              </div>
            </__WebifyGrid>
          </div>
        </div>
      </div>

      {/* SUCCESS TOAST */}

      {showToast && (<div role="alert" aria-live="polite" style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            backgroundColor: colors.primary[500],
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "8px",
            boxShadow: "0 10px 15px -3px rgba(0,0,0,0.15)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: "12px"
        }}>
        <__WebifyTimer ms={3000} onTrigger={() => setShowToast(false)} resetKey={toastMessage}/>
        {toastMessage}
        <button onClick={() => setShowToast(false)} style={{ background: "none", border: "none", color: "#ffffff", cursor: "pointer", fontWeight: "bold", padding: "0 4px", marginLeft: "8px" }}>✕</button>
      </div>)}
    </div>);
}
