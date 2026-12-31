import React, { useMemo, useState } from "react";
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../theme.web";
import { BasketUserIcon, ChevronLeftIcon, } from "@groooh/react-native-webify/icons";
type CartScreenProps = {
    nav: BottomTabNavHelper;
};
type CartItem = {
    id: string;
    name: string;
    category: string;
    size: string;
    price: number;
    quantity: number;
    image: string;
};
const INITIAL_CART: CartItem[] = [
    {
        id: "1",
        name: "Puffer Jacket",
        category: "Men",
        size: "L",
        price: 92.5,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=400",
    },
    {
        id: "2",
        name: "Pantsuit",
        category: "Women",
        size: "L",
        price: 85.5,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1664893876000-9c2c980860fc?w=400",
    },
];
const DELIVERY_FEE = 8;
const formatPrice = (amount: number) => `$ ${amount.toFixed(2)}`;
function QuantityButton({ type, onPress, color, }: {
    type: "plus" | "minus";
    onPress: () => void;
    color: string;
    borderColor: string;
}) {
    return (<button onClick={onPress} style={{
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
        borderRadius: "8px",
        alignItems: "center",
        justifyContent: "center",
        width: "34px",
        height: "34px"
    }}>
        <svg width={20} height={20} viewBox="0 0 24 24">
          <path d={type === "plus" ? "M12 5v14M5 12h14" : "M5 12h14"} stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
        </svg>
      </div>
    </button>);
}
export function CartScreen({ nav }: CartScreenProps) {
    const { bg, text, border } = useTheme();
    const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
    const [couponCode, setCouponCode] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState("");
    const subtotal = useMemo(() => cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [cartItems]);
    const total = subtotal + DELIVERY_FEE;
    const updateQuantity = (itemId: string, change: number) => {
        setCartItems((currentItems) => currentItems.map((item) => {
            if (item.id !== itemId)
                return item;
            return {
                ...item,
                quantity: Math.max(1, item.quantity + change),
            };
        }));
    };
    const applyCoupon = () => {
        const code = couponCode.trim();
        if (!code)
            return;
        setAppliedCoupon(code);
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        gap: "24px",
        flex: 1
    }}>
      {/* Header */}
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <button onClick={() => nav.pop()} style={{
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
        padding: "4px"
    }}>
            <ChevronLeftIcon color={text.primary}/>
          </div>
        </button>

        <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        color: text.primary
    }}>
          My Cart
        </h1>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "4px"
    }}>
          <BasketUserIcon color={text.primary}/>
        </div>
      </div>

      {/* Cart items */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
        {cartItems.map((item) => (<article key={item.id} style={{
            backgroundColor: bg.surface,
            borderRadius: "24px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "none",
            padding: "16px"
        }}>
            <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
              {/* Product image */}
              <img src={item.image} style={{
            objectFit: "cover",
            width: 95,
            height: 105,
            borderRadius: 16,
            backgroundColor: "#E8D8C7"
        }}/>

              {/* Product information */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "4px",
            flex: 1
        }}>
                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.primary
        }}>
                  {item.name}
                </h1>

                <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{item.category}</p>

                <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>Size : {item.size}</p>

                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.primary
        }}>
                  ${item.price.toFixed(1)}
                </h1>
              </div>

              {/* Quantity controls */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "4px",
            alignItems: "center",
            justifyContent: "center"
        }}>
                <QuantityButton type="plus" color={text.primary} borderColor={text.brand} onPress={() => updateQuantity(item.id, 1)}/>

                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.primary
        }}>
                  {item.quantity}
                </h1>

                <QuantityButton type="minus" color={text.primary} borderColor={text.brand} onPress={() => updateQuantity(item.id, -1)}/>
              </div>
            </div>
          </article>))}
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}/>

      {/* Coupon */}
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
          <input value={couponCode} onChange={e => setCouponCode(e.target.value)} placeholder="Enter your code" style={{
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: border.default,
        backgroundColor: "#ffffff",
        color: "#382B29",
        padding: "10px 14px",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        height: "40px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = border.default;
    }}/>
        </div>

        <button onClick={applyCoupon} style={{
        backgroundColor: text.brand,
        color: "#FFFFFF",
        border: "none",
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "12px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
          Apply
        </button>
      </div>

      {appliedCoupon ? (<p style={{
            fontFamily: "Parkinsans",
            color: text.success
        }}>Code entered: {appliedCoupon}</p>) : null}

      {/* Price summary */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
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
        color: text.primary
    }}>Subtotal</p>

          <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        color: text.primary
    }}>
            {formatPrice(subtotal)}
          </h1>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Delivery fee</p>

          <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        color: text.primary
    }}>
            {formatPrice(DELIVERY_FEE)}
          </h1>
        </div>

        {/* Dashed divider */}
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
          {Array.from({ length: 35 }).map((_, index) => (<div key={index} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1,
            height: "1px",
            backgroundColor: "#ffffff"
        }}/>))}
        </div>

        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Total</p>

          <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "22px",
        color: text.primary
    }}>
            {formatPrice(total)}
          </h1>
        </div>
      </div>

      {/* Checkout */}
      <button onClick={() => nav.push("PaymentScreen")} style={{
        backgroundColor: text.brand,
        color: "#FFFFFF",
        border: "none",
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "12px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
        Checkout
      </button>
    </div>);
}
export default CartScreen;
