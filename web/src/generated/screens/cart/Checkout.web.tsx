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
const RED = "#DC4545";
type PaymentMethod = "cod" | "card" | "bank";
type DeliveryMethod = "standard" | "express";
type CheckoutProduct = {
    id: number;
    name: string;
    brand: string;
    description: string;
    price: number;
    quantity: number;
    image: string;
};
const initialProducts: CheckoutProduct[] = [
    {
        id: 1,
        name: "Vitamin C 1000mg",
        brand: "HealthPlus",
        description: "60 Tablets",
        price: 850,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
    },
    {
        id: 2,
        name: "Daily Multivitamin",
        brand: "Wellness Care",
        description: "30 Tablets",
        price: 1250,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",
    },
    {
        id: 3,
        name: "Vitamin E Capsules",
        brand: "Nature Health",
        description: "30 Capsules",
        price: 950,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600",
    },
];
const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-PK")}`;
function CheckoutStepper() {
    const steps = [
        { number: "1", title: "Cart" },
        { number: "2", title: "Checkout" },
        { number: "3", title: "Confirmation" },
    ];
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "8px"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center"
        }}>
        {steps.map((step, index) => (<React.Fragment key={step.number}>
            <div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                borderRadius: "9999px",
                alignItems: "center",
                justifyContent: "center",
                width: "32px",
                height: "32px",
                backgroundColor: index <= 1 ? GREEN : BORDER
            }}>
              <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: index <= 1 ? WHITE : MUTED
            }}>
                {index < 1 ? "✓" : step.number}
              </p>
            </div>

            {index < steps.length - 1 && (<div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    borderRadius: "9999px",
                    flex: 1,
                    height: "3px",
                    backgroundColor: index === 0 ? GREEN : BORDER
                }}/>)}
          </React.Fragment>))}
      </div>

      <div style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between"
        }}>
        {steps.map((step, index) => (<span key={step.number} style={{
                fontFamily: "Parkinsans",
                color: index === 1 ? GREEN : MUTED
            }}>
            {step.title}
          </span>))}
      </div>
    </div>);
}
function SectionHeading({ number, title, subtitle, }: {
    number: string;
    title: string;
    subtitle: string;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "9999px",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            backgroundColor: LIGHT_GREEN
        }}>
        <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
          {number}
        </p>
      </div>

      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "2px",
            flex: 1
        }}>
        <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
          {title}
        </h3>
        <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{subtitle}</span>
      </div>
    </div>);
}
function FormField({ label, placeholder, value, onChangeText, type = "text", required = false, }: {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (value: string) => void;
    type?: "text" | "email" | "number" | "tel";
    required?: boolean;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "4px",
            flex: 1
        }}>
      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
        {label}
        {required ? <p style={{
                fontFamily: "Parkinsans",
                color: RED
            }}> *</p> : null}
      </p>

      <input value={value} onChange={(e: any) => onChangeText(e.target.value)} placeholder={placeholder} type={type} required={required} style={{
            width: "100%",
            borderRadius: "8px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            backgroundColor: "#ffffff",
            color: "#382B29",
            padding: "10px 14px",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            fontFamily: "Parkinsans"
        }} onFocus={e => {
            e.currentTarget.style.borderColor = GREEN;
        }} onBlur={e => {
            e.currentTarget.style.borderColor = "#EAE5DF";
        }}/>
    </div>);
}
function RadioOption({ selected, title, description, price, onPress, }: {
    selected: boolean;
    title: string;
    description: string;
    price?: string;
    onPress: () => void;
}) {
    return (<button onClick={onPress} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "16px",
            boxSizing: "border-box",
            minWidth: 0,
            cursor: "pointer",
            border: "none",
            backgroundColor: selected ? LIGHT_GREEN : BG,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px",
            width: "100%"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "9999px",
            width: "20px",
            height: "20px",
            borderColor: selected ? GREEN : "#C8D1CA",
            borderStyle: "solid"
        }}/>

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
            {title}
          </p>
          <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{description}</span>
        </div>

        {price ? (<p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: DARK
            }}>
            {price}
          </p>) : null}
      </div>
    </button>);
}
function ProductSummary({ item }: {
    item: CheckoutProduct;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "8px",
            width: "68px"
        }}>
        <img src={item.image} style={{
            width: "100%",
            height: "68px",
            objectFit: "cover"
        }}/>
      </div>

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
          {item.name}
        </p>
        <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{item.brand}</span>
        <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
          {item.description} · Qty: {item.quantity}
        </span>
      </div>

      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
        {formatPrice(item.price * item.quantity)}
      </p>
    </div>);
}
export default function CheckoutPage({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 1024;
    const isMobile = width < 600;
    const [products] = useState(initialProducts);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [orderNotes, setOrderNotes] = useState("");
    const [sameBillingAddress, setSameBillingAddress] = useState(true);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("standard");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoMessage, setPromoMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [orderPlaced, setOrderPlaced] = useState(false);
    const subtotal = useMemo(() => products.reduce((total, item) => total + item.price * item.quantity, 0), [products]);
    const deliveryFee = deliveryMethod === "express" ? 350 : 150;
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal + deliveryFee - discount;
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
    if (orderPlaced) {
        return (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                padding: "32px",
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
                backgroundColor: BG
            }}>
        <div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "48px",
                borderRadius: "12px",
                alignItems: "center",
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
                width: "76px",
                height: "76px",
                backgroundColor: LIGHT_GREEN
            }}>
            <h1 style={{
                fontFamily: "Parkinsans",
                color: GREEN
            }}>
              ✓
            </h1>
          </div>

          <div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "8px",
                alignItems: "center"
            }}>
            <h2 style={{
                fontFamily: "Parkinsans",
                color: DARK
            }}>
              Order placed!
            </h2>

            <p style={{
                fontFamily: "Parkinsans",
                color: MUTED,
                textAlign: "center"
            }}>
              Thank you for your order. Your order has been successfully
              submitted.
            </p>

            <div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "24px",
                borderRadius: "8px",
                width: "100%",
                backgroundColor: BG
            }}>
              <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>Order total</span>
              <h2 style={{
                fontFamily: "Parkinsans",
                color: GREEN
            }}>
                {formatPrice(total)}
              </h2>
              <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>
                Payment:{" "}
                {paymentMethod === "cod"
                ? "Cash on Delivery"
                : paymentMethod === "card"
                    ? "Credit / Debit Card"
                    : "Bank Transfer"}
              </span>
            </div>

            <button onClick={() => setOrderPlaced(false)} style={{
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
                Continue shopping
              </p>
            </button>
          </div>
        </div>
      </div>);
    }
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
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "xl"),
            gap: "32px",
            alignSelf: "center",
            width: "100%"
        }}>
          {/* Page Header */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
            <h1 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
              Checkout
            </h1>

            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
              Complete your details to place your order.
            </span>

            <CheckoutStepper />
          </div>

          <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

          <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            gap: "24px",
            alignItems: "flex-start",
            flexWrap: "wrap",
            width: "100%"
        }}>
            {/* Left Column */}
            <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            flex: isDesktop ? 1.7 : 1
        }}>
              {/* Contact Information */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "lg"),
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px"
        }}>
                  <SectionHeading number="1" title="Contact Information" subtitle="Where we can send your order updates."/>

                  <FormField label="Full Name" placeholder="Enter your full name" value={fullName} onChangeText={setFullName} required/>

                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "16px",
            flexWrap: "wrap"
        }}>
                    <FormField label="Email Address" placeholder="example@email.com" value={email} onChangeText={setEmail} type="email" required/>

                    <FormField label="Phone Number" placeholder="03XX XXXXXXX" value={phone} onChangeText={setPhone} type="tel" required/>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "lg"),
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px"
        }}>
                  <SectionHeading number="2" title="Shipping Address" subtitle="Where should we deliver your order?"/>

                  <FormField label="Street Address" placeholder="House number, street, area" value={address} onChangeText={setAddress} required/>

                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "16px",
            flexWrap: "wrap"
        }}>
                    <FormField label="City" placeholder="Enter your city" value={city} onChangeText={setCity} required/>

                    <FormField label="Postal Code" placeholder="e.g. 38000" value={postalCode} onChangeText={setPostalCode} type="number"/>
                  </div>

                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
                      Order Notes (Optional)
                    </p>

                    <input value={orderNotes} onChange={(e: any) => setOrderNotes(e.target.value)} placeholder="Any special delivery instructions?" style={{
            width: "100%",
            borderRadius: "8px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            backgroundColor: "#ffffff",
            color: "#382B29",
            padding: "10px 14px",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            fontFamily: "Parkinsans"
        }} onFocus={e => {
            e.currentTarget.style.borderColor = GREEN;
        }} onBlur={e => {
            e.currentTarget.style.borderColor = "#EAE5DF";
        }}/>
                  </div>

                  <label style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "10px",
            cursor: "pointer",
            opacity: 1,
            userSelect: "none",
            padding: "4px 0",
            position: "relative"
        }}>
      <input type="checkbox" checked={Boolean(sameBillingAddress)} disabled={Boolean(false)} onChange={e => ((setSameBillingAddress) as any)?.(e.target.checked)} style={{
            position: "absolute",
            opacity: 0,
            width: "0px",
            height: "0px",
            margin: "0px",
            pointerEvents: "none"
        }}/>
      <span aria-hidden="true" style={{
            width: "20px",
            height: "20px",
            borderRadius: "4px",
            border: "1.5px solid " + (Boolean(sameBillingAddress) ? (GREEN) : ("#EAE5DF")),
            backgroundColor: Boolean(sameBillingAddress) ? (GREEN) : ("#ffffff"),
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
        {Boolean(sameBillingAddress) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#382B29" }}>{"Billing address is the same as shipping address"}</span>
    </label>
                </div>
              </div>

              {/* Delivery Method */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "lg"),
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px"
        }}>
                  <SectionHeading number="3" title="Delivery Method" subtitle="Choose your preferred delivery option."/>

                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
                    <RadioOption selected={deliveryMethod === "standard"} title="Standard Delivery" description="Estimated delivery in 3–5 business days" price="Rs. 150" onPress={() => setDeliveryMethod("standard")}/>

                    <RadioOption selected={deliveryMethod === "express"} title="Express Delivery" description="Estimated delivery in 1–2 business days" price="Rs. 350" onPress={() => setDeliveryMethod("express")}/>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "lg"),
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px"
        }}>
                  <SectionHeading number="4" title="Payment Method" subtitle="Select your preferred payment method."/>

                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
                    <RadioOption selected={paymentMethod === "cod"} title="Cash on Delivery" description="Pay when your order arrives." onPress={() => setPaymentMethod("cod")}/>

                    <RadioOption selected={paymentMethod === "card"} title="Credit / Debit Card" description="Pay securely using your bank card." onPress={() => setPaymentMethod("card")}/>

                    <RadioOption selected={paymentMethod === "bank"} title="Bank Transfer" description="Transfer payment directly to our bank." onPress={() => setPaymentMethod("bank")}/>
                  </div>

                  {paymentMethod === "card" && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: BG
            }}>
                      <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>
                        Card payment is currently a demo option. Connect a
                        payment gateway to process card payments.
                      </span>
                    </div>)}

                  {paymentMethod === "bank" && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: BG
            }}>
                      <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>
                        Bank transfer instructions will be provided after order
                        confirmation.
                      </span>
                    </div>)}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div width={isDesktop ? "36%" : "100%"} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            width: isDesktop ? "36%" : "100%"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isMobile ? "md" : "lg"),
            borderRadius: "8px",
            width: "100%",
            backgroundColor: WHITE
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px"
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
                    {products.map((item) => (<ProductSummary key={item.id} item={item}/>))}
                  </div>

                  <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

                  {/* Promo Code */}
                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
                      Promo Code
                    </p>

                    <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
                        <input value={promoCode} onChange={(e: any) => setPromoCode(e.target.value)} placeholder="Enter promo code" style={{
            width: "100%",
            borderRadius: "8px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            backgroundColor: "#ffffff",
            color: "#382B29",
            padding: "10px 14px",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            fontFamily: "Parkinsans"
        }} onFocus={e => {
            e.currentTarget.style.borderColor = GREEN;
        }} onBlur={e => {
            e.currentTarget.style.borderColor = "#EAE5DF";
        }}/>
                      </div>

                      <button onClick={applyPromo} style={{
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
                          Apply
                        </p>
                      </button>
                    </div>

                    {promoMessage !== "" && (<span style={{
                fontFamily: "Parkinsans",
                color: promoApplied ? GREEN : RED
            }}>
                        {promoMessage}
                      </span>)}

                    {promoApplied && (<button onClick={() => {
                setPromoApplied(false);
                setPromoCode("");
                setPromoMessage("");
            }} style={{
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
                color: RED
            }}>Remove promo code</span>
                      </button>)}
                  </div>

                  <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

                  {/* Price Details */}
                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
                    <div style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between"
        }}>
                      <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Subtotal</p>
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
            justifyContent: "space-between"
        }}>
                      <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Delivery Fee</p>
                      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
                        {formatPrice(deliveryFee)}
                      </p>
                    </div>

                    {promoApplied && (<div style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between"
            }}>
                        <p style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>Promo Discount</p>
                        <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: GREEN
            }}>
                          -{formatPrice(discount)}
                        </p>
                      </div>)}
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

                  <label style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "10px",
            cursor: "pointer",
            opacity: 1,
            userSelect: "none",
            padding: "4px 0",
            position: "relative"
        }}>
      <input type="checkbox" checked={Boolean(acceptedTerms)} disabled={Boolean(false)} onChange={e => ((setAcceptedTerms) as any)?.(e.target.checked)} style={{
            position: "absolute",
            opacity: 0,
            width: "0px",
            height: "0px",
            margin: "0px",
            pointerEvents: "none"
        }}/>
      <span aria-hidden="true" style={{
            width: "20px",
            height: "20px",
            borderRadius: "4px",
            border: "1.5px solid " + (Boolean(acceptedTerms) ? (GREEN) : ("#EAE5DF")),
            backgroundColor: Boolean(acceptedTerms) ? (GREEN) : ("#ffffff"),
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
        {Boolean(acceptedTerms) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#382B29" }}>{"I agree to the terms and conditions."}</span>
    </label>

                  {errorMessage !== "" && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                padding: "8px",
                borderRadius: "8px",
                backgroundColor: "#FDECEC"
            }}>
                      <span style={{
                fontFamily: "Parkinsans",
                color: RED
            }}>{errorMessage}</span>
                    </div>)}

                  <button onClick={() => nav.push("ConfirmCheckout")} style={{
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
                      Place Order · {formatPrice(total)}
                    </p>
                  </button>

                  <span style={{
            fontFamily: "Parkinsans",
            color: MUTED,
            textAlign: "center"
        }}>
                    Your order details will be confirmed before processing.
                  </span>
                </div>
              </div>

              {/* Trust Information */}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "24px",
            borderRadius: "8px",
            width: "100%",
            backgroundColor: LIGHT_GREEN
        }}>
                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
                      ✓
                    </p>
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
                        Secure Checkout
                      </p>
                      <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
                        Your information is handled securely.
                      </span>
                    </div>
                  </div>

                  <hr color="#D5E7D5" style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #D5E7D5"
        }}/>

                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
                      ✓
                    </p>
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
                        Quality Products
                      </p>
                      <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
                        Carefully selected pharmacy products.
                      </span>
                    </div>
                  </div>

                  <hr color="#D5E7D5" style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #D5E7D5"
        }}/>

                  <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
                      ✓
                    </p>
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
                        Customer Support
                      </p>
                      <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
                        We're here to help with your order.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
