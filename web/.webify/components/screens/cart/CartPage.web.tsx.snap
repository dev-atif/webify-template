import React, { useMemo, useState } from "react";
function useWindowDimensions() {
    const [size, setSize] = React.useState(() => typeof window !== "undefined" ? { width: window.innerWidth, height: window.innerHeight, scale: window.devicePixelRatio || 1, fontScale: 1 } : { width: 1024, height: 768, scale: 1, fontScale: 1 });
    React.useEffect(() => {
        if (typeof window === "undefined")
            return;
        const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight, scale: window.devicePixelRatio || 1, fontScale: 1 });
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return size;
}
type BottomTabNavHelper = {
    push: (route: string, params?: Record<string, any>) => void;
    pop: () => void;
    popToTop: () => void;
    reset: (route: string, params?: Record<string, any>) => void;
    switchTab: (tabId: string) => void;
    canGoBack: boolean;
    currentRoute: string;
    params?: Record<string, any>;
    stackDepth: number;
};
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
const RED = "#DC4545";
type CartProduct = {
    id: number;
    name: string;
    category: string;
    brand: string;
    price: number;
    oldPrice: number;
    image: string;
    quantity: number;
    stock: string;
};
const initialCart: CartProduct[] = [
    {
        id: 1,
        name: "Vitamin C 1000mg",
        category: "Vitamins & Supplements",
        brand: "HealthPlus",
        price: 850,
        oldPrice: 1050,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
        quantity: 2,
        stock: "In Stock",
    },
    {
        id: 2,
        name: "Daily Multivitamin",
        category: "Vitamins & Supplements",
        brand: "Wellness Care",
        price: 1250,
        oldPrice: 1450,
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
        quantity: 1,
        stock: "In Stock",
    },
    {
        id: 3,
        name: "Vitamin E Capsules",
        category: "Personal Care",
        brand: "Nature Health",
        price: 950,
        oldPrice: 1100,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
        quantity: 1,
        stock: "In Stock",
    },
];
const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-PK")}`;
function CartIcon({ size = 24, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <circle cx="9" cy="21" r="1" fill="none" stroke={color} strokeWidth={1.8}/>
      <circle cx="20" cy="21" r="1" fill="none" stroke={color} strokeWidth={1.8}/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function TrashIcon({ size = 18, color = RED, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function HeartIcon({ size = 18, filled = false, }: {
    size?: number;
    filled?: boolean;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" fill={filled ? RED : "none"} stroke={filled ? RED : GREEN} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function TruckIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M3 6h12v12H3zM15 10h4l3 3v5h-7" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7.5" cy="18" r="2" fill={WHITE} stroke={color} strokeWidth={1.7}/>
      <circle cx="18" cy="18" r="2" fill={WHITE} stroke={color} strokeWidth={1.7}/>
    </svg>);
}
function ShieldIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="m9 12 2 2 4-4" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function EmptyCartIcon() {
    return (<svg width={76} height={76} viewBox="0 0 24 24">
      <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" fill="none" stroke={GREEN} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="10" cy="21" r="1.5" fill={GREEN}/>
      <circle cx="19" cy="21" r="1.5" fill={GREEN}/>
    </svg>);
}
function CartPage({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 1024;
    const isTablet = width >= 700;
    const pagePadding = isDesktop || isTablet ? "xl" : "md";
    const [cartItems, setCartItems] = useState<CartProduct[]>(initialCart);
    const [savedItems, setSavedItems] = useState<CartProduct[]>([]);
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoMessage, setPromoMessage] = useState("");
    const [checkoutMessage, setCheckoutMessage] = useState("");
    const subtotal = useMemo(() => cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [cartItems]);
    const originalTotal = useMemo(() => cartItems.reduce((total, item) => total + item.oldPrice * item.quantity, 0), [cartItems]);
    const productDiscount = originalTotal - subtotal;
    const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const deliveryFee = subtotal === 0 || subtotal >= 2000 ? 0 : 150;
    const total = Math.max(0, subtotal - promoDiscount + deliveryFee);
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    const updateQuantity = (id: number, quantity: number) => {
        setCartItems((items) => items.map((item) => item.id === id
            ? {
                ...item,
                quantity: Math.max(1, quantity),
            }
            : item));
    };
    const removeItem = (id: number) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };
    const saveForLater = (item: CartProduct) => {
        setSavedItems((items) => [...items, item]);
        setCartItems((items) => items.filter((cartItem) => cartItem.id !== item.id));
    };
    const moveToCart = (item: CartProduct) => {
        setCartItems((items) => [...items, item]);
        setSavedItems((items) => items.filter((saved) => saved.id !== item.id));
    };
    const applyPromo = () => {
        if (promoCode.trim().toUpperCase() === "HEALTH10") {
            setPromoApplied(true);
            setPromoMessage("Promo code applied! You saved 10%.");
        }
        else {
            setPromoApplied(false);
            setPromoMessage("Invalid promo code. Try HEALTH10.");
        }
    };
    const removePromo = () => {
        setPromoApplied(false);
        setPromoCode("");
        setPromoMessage("");
    };
    const CartProductCard = ({ item }: {
        item: CartProduct;
    }) => {
        const ProductDetails = () => (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                gap: "4px",
                flex: 1
            }}>
        <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>{item.category}</span>

        <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: DARK
            }}>
          {item.name}
        </p>

        <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>{item.brand}</span>

        <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "8px",
                alignItems: "center",
                flexWrap: "wrap"
            }}>
          <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: GREEN
            }}>
            {formatPrice(item.price)}
          </p>

          <p style={{
                fontFamily: "Parkinsans",
                color: MUTED,
                textDecorationLine: "line-through"
            }}>
            {formatPrice(item.oldPrice)}
          </p>
        </div>

        <span style={{
                fontFamily: "Parkinsans",
                color: GREEN
            }}>{item.stock}</span>
      </div>);
        const ProductActions = () => (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                gap: "8px",
                alignItems: "flex-end"
            }}>
        <div role="group" aria-label="Quantity selector" style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px"
            }}>
          <button style={{ background: "none", border: "none", padding: "6px 12px", cursor: Boolean(false) ? "not-allowed" : "pointer", opacity: Boolean(false) ? 0.5 : 1, fontWeight: "700", fontSize: "16px", color: "#382B29", display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: "1" }} type="button" disabled={Boolean(false) || (Number(item.quantity) <= Number(1))} onClick={() => {
                if (Boolean(false))
                    return;
                (value => updateQuantity(item.id, value))?.(Math.max(Number(1), Number(item.quantity) - Number(1)));
            }}>
      {("\u2212")}
    </button>
          <span style={{ padding: "0 10px", fontWeight: "600", fontSize: "14px", minWidth: "24px", textAlign: "center", display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: "1" }}>{item.quantity}</span>
          <button style={{ background: "none", border: "none", padding: "6px 12px", cursor: "pointer", fontWeight: "700", fontSize: "16px", color: "#382B29", display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: "1" }} type="button" disabled={Boolean(false) || Number(item.quantity) >= Number(99)} onClick={() => {
                if (!Boolean(false))
                    (value => updateQuantity(item.id, value))?.(Math.min(Number(99), Number(item.quantity) + Number(1)));
            }}>+</button>
        </div>

        <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "16px",
                alignItems: "center"
            }}>
          <button onClick={() => saveForLater(item)} style={{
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
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "4px",
                alignItems: "center"
            }}>
              <HeartIcon size={16}/>
              <span style={{
                fontFamily: "Parkinsans",
                color: GREEN
            }}>Save</span>
            </div>
          </button>

          <button onClick={() => removeItem(item.id)} style={{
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
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "4px",
                alignItems: "center"
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/>
                <path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
              <span style={{
                fontFamily: "Parkinsans",
                color: RED
            }}>Remove</span>
            </div>
          </button>
        </div>
      </div>);
        return (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                padding: "16px",
                marginTop: "20px",
                borderRadius: "8px",
                width: "100%",
                backgroundColor: WHITE
            }}>
        {isDesktop ? (<div width="100%" style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "16px",
                    alignItems: "center",
                    width: "100%"
                }}>
            <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    borderRadius: "8px",
                    width: "20%"
                }}>
              <img src={item.image} style={{
                    width: "100%",
                    height: "125px",
                    objectFit: "cover"
                }}/>
            </div>

            <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    flex: 1
                }}>
              <ProductDetails />
            </div>

            <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "16px",
                    alignItems: "flex-end"
                }}>
              <ProductActions />

              <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>) : (<div width="100%" style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "16px",
                    width: "100%"
                }}>
            <div width="100%" style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "16px",
                    alignItems: "flex-start",
                    width: "100%"
                }}>
              <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    borderRadius: "8px",
                    width: "30%"
                }}>
                <img src={item.image} style={{
                    width: "100%",
                    height: "120px",
                    objectFit: "cover"
                }}/>
              </div>

              <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    flex: 1
                }}>
                <ProductDetails />
              </div>
            </div>

            <hr color={BORDER} style={{
                    border: "none",
                    margin: "8px 0",
                    width: "100%",
                    borderTop: "1px solid " + BORDER
                }}/>

            <div style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "8px",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap"
                }}>
              <ProductActions />

              <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>)}
      </div>);
    };
    const OrderSummary = () => (<div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "24px",
            gap: "24px",
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
      <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
        Order Summary
      </h3>

      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Subtotal ({totalItems} items)</p>

          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
            {formatPrice(subtotal)}
          </p>
        </div>

        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Product discount</p>

          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: GREEN
        }}>
            -{formatPrice(productDiscount)}
          </p>
        </div>

        {promoApplied && (<div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
            <p style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>Promo discount</p>

            <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: GREEN
            }}>
              -{formatPrice(promoDiscount)}
            </p>
          </div>)}

        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Delivery fee</p>

          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: GREEN
        }}>
            {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
          </p>
        </div>
      </div>

      <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

      <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
        <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
          Total
        </h3>

        <h3 style={{
            fontFamily: "Parkinsans",
            color: GREEN
        }}>
          {formatPrice(total)}
        </h3>
      </div>

      <button onClick={() => {
            nav.push("checkout");
        }} disabled={cartItems.length === 0} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "16px",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: GREEN,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px",
            width: "100%"
        }}>
        <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: WHITE
        }}>
          Proceed to Checkout
        </p>
      </button>

      {checkoutMessage !== "" && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "8px",
                borderRadius: "8px",
                backgroundColor: LIGHT_GREEN
            }}>
          <span style={{
                fontFamily: "Parkinsans",
                color: GREEN
            }}>{checkoutMessage}</span>
        </div>)}

      <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center",
            justifyContent: "center"
        }}>
        <ShieldIcon size={18}/>
        <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Secure and safe checkout</span>
      </div>
    </div>);
    const EmptyCart = () => (<div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "48px",
            gap: "16px",
            borderRadius: "8px",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            backgroundColor: WHITE
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "9999px",
            alignItems: "center",
            justifyContent: "center",
            width: "120px",
            height: "120px",
            backgroundColor: LIGHT_GREEN
        }}>
        <EmptyCartIcon />
      </div>

      <h2 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
        Your Cart is Empty
      </h2>

      <p style={{
            fontFamily: "Parkinsans",
            color: MUTED,
            textAlign: "center"
        }}>
        Looks like you haven't added any products to your cart yet.
      </p>

      <button onClick={() => {
            setCartItems(initialCart);
            setCheckoutMessage("");
        }} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "16px",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: GREEN,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px"
        }}>
        <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: WHITE
        }}>
          Browse Products
        </p>
      </button>
    </div>);
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            marginTop: "20px",
            flex: 1,
            backgroundColor: BG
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
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(pagePadding),
            gap: "32px",
            alignSelf: "center",
            width: "100%"
        }}>
          {/* Page Header */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
            <h1 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
              Shopping Cart
            </h1>

            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
              Review your items and complete your purchase.
            </span>

            <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
              <CartIcon size={20}/>

              <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: GREEN
        }}>
                {totalItems} items in your cart
              </p>
            </div>
          </div>

          <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

          {cartItems.length === 0 ? (<EmptyCart />) : (<div width="100%" style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "24px",
                width: "100%"
            }}>
              {isDesktop ? (<div width="100%" style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "24px",
                    alignItems: "flex-start",
                    width: "100%"
                }}>
                  {/* Cart Items */}
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "16px",
                    flex: 1
                }}>
                    <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}>
                      <h3 style={{
                    fontFamily: "Parkinsans",
                    color: DARK
                }}>
                        Cart Items
                      </h3>

                      <span style={{
                    fontFamily: "Parkinsans",
                    color: MUTED
                }}>{totalItems} products</span>
                    </div>

                    {cartItems.map((item) => (<CartProductCard key={item.id} item={item}/>))}
                  </div>

                  {/* Order Summary */}
                  <div width="34%" style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "16px",
                    width: "34%"
                }}>
                    <OrderSummary />

                    <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    padding: "16px",
                    borderRadius: "8px",
                    backgroundColor: LIGHT_GREEN
                }}>
                      <div style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "8px",
                    alignItems: "center"
                }}>
                        <TruckIcon />

                        <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "2px",
                    flex: 1
                }}>
                          <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
                            Free Delivery
                          </p>

                          <span style={{
                    fontFamily: "Parkinsans",
                    color: MUTED
                }}>
                            On orders above Rs. 2,000.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>) : (<div width="100%" style={{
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
                    gap: "16px"
                }}>
                    <h3 style={{
                    fontFamily: "Parkinsans",
                    color: DARK
                }}>
                      Cart Items
                    </h3>

                    {cartItems.map((item) => (<CartProductCard key={item.id} item={item}/>))}
                  </div>

                  <OrderSummary />

                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    padding: "16px",
                    borderRadius: "8px",
                    backgroundColor: LIGHT_GREEN
                }}>
                    <div style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "8px",
                    alignItems: "center"
                }}>
                      <TruckIcon />

                      <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "2px",
                    flex: 1
                }}>
                        <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
                          Free Delivery
                        </p>

                        <span style={{
                    fontFamily: "Parkinsans",
                    color: MUTED
                }}>
                          On orders above Rs. 2,000.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>)}

          {/* Saved for Later */}
          {savedItems.length > 0 && (<div width="100%" style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "16px",
                width: "100%"
            }}>
              <hr color={BORDER} style={{
                border: "none",
                margin: "8px 0",
                width: "100%",
                borderTop: "1px solid " + BORDER
            }}/>

              <h3 style={{
                fontFamily: "Parkinsans",
                color: DARK
            }}>
                Saved for Later
              </h3>

              {savedItems.map((item) => (<div key={item.id} style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    padding: "16px",
                    borderRadius: "8px",
                    backgroundColor: WHITE
                }}>
                  <div style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "16px",
                    alignItems: "center"
                }}>
                    <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    borderRadius: "8px",
                    width: "22%"
                }}>
                      <img src={item.image} style={{
                    width: "100%",
                    height: "90px",
                    objectFit: "cover"
                }}/>
                    </div>

                    <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "4px",
                    flex: 1
                }}>
                      <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
                        {item.name}
                      </p>

                      <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: GREEN
                }}>
                        {formatPrice(item.price)}
                      </p>

                      <button onClick={() => moveToCart(item)} style={{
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
                    fontWeight: "600",
                    color: GREEN
                }}>
                          Move to Cart
                        </span>
                      </button>
                    </div>

                    <button onClick={() => setSavedItems((items) => items.filter((saved) => saved.id !== item.id))} style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    padding: "8px",
                    boxSizing: "border-box",
                    minWidth: "0px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "transparent",
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "inherit"
                }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                        <path d="M10 11v6"/>
                        <path d="M14 11v6"/>
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                      </svg>
                    </button>
                  </div>
                </div>))}
            </div>)}

          {/* Bottom Information */}
          <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

          <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            width: "100%"
        }}>
            <ShieldIcon size={20}/>

            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
              Your health and shopping experience matter to us.
            </span>
          </div>
        </div>
      </div>
    </div>);
}
export default CartPage;
