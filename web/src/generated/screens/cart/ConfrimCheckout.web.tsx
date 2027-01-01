import React from "react";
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
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
const orderItems = [
    {
        id: "1",
        name: "Vitamin C 1000mg",
        subtitle: "60 Tablets",
        price: 850,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300",
    },
    {
        id: "2",
        name: "Daily Multivitamin",
        subtitle: "30 Capsules",
        price: 1200,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=300",
    },
    {
        id: "3",
        name: "Vitamin E Capsules",
        subtitle: "30 Softgels",
        price: 650,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300",
    },
];
const orderNumber = "PH-2027-001248";
const subtotal = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
const deliveryFee = 0;
const discount = 270;
const total = subtotal + deliveryFee - discount;
function CheckIcon({ size = 30, color = WHITE }) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12.5L9.5 17L19 7" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function PackageIcon({ size = 22, color = GREEN }) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 7L12 2.5L21 7V17L12 21.5L3 17V7Z" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
      <path d="M3.5 7.2L12 11.5L20.5 7.2M12 11.5V21" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
      <path d="M7.5 4.8L16.5 9.2" stroke={color} strokeWidth={1.5}/>
    </svg>);
}
function LocationIcon({ size = 22, color = GREEN }) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20 10C20 15.5 12 22 12 22S4 15.5 4 10C4 5.58 7.58 2 12 2S20 5.58 20 10Z" stroke={color} strokeWidth={1.7}/>
      <circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth={1.7}/>
    </svg>);
}
function ReceiptIcon({ size = 22, color = GREEN }) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M6 3H18V21L15 19L12 21L9 19L6 21V3Z" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
      <path d="M9 8H15M9 12H15M9 16H13" stroke={color} strokeWidth={1.7} strokeLinecap="round"/>
    </svg>);
}
function ArrowRightIcon({ size = 17, color = WHITE }) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12H19M12 5L19 12L12 19" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function SectionTitle({ title, icon, }: {
    title: string;
    icon: React.ReactNode;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
      {icon}
      <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        {title}
      </h4>
    </div>);
}
function SummaryRow({ label, value, valueColor = DARK, bold = false, }: {
    label: string;
    value: string;
    valueColor?: string;
    bold?: boolean;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
      <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{label}</p>
      <p style={{
        fontFamily: "Parkinsans",
        color: valueColor
    }}>
        {value}
      </p>
    </div>);
}
function ProductItem({ item }: {
    item: any;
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
        padding: "1px",
        borderRadius: "8px",
        width: "68px",
        height: "68px",
        backgroundColor: BG
    }}>
        <img src={item.image} style={{
        width: "100%",
        height: "100%",
        objectFit: "contain"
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
    }}>{item.subtitle}</span>
        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Qty: {item.quantity}</span>
      </div>

      <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
        Rs. {(item.price * item.quantity).toLocaleString()}
      </p>
    </div>);
}
export default function ConfirmPage({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const isWide = width >= 768;
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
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
        padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isWide ? "xl" : "md"),
        gap: "24px",
        alignSelf: "center",
        width: "100%"
    }}>
          {/* Success Header */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "24px",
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
        width: "82px",
        height: "82px",
        backgroundColor: GREEN
    }}>
              <CheckIcon size={42}/>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
        alignItems: "center"
    }}>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                Order Confirmed!
              </h2>
              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED,
        textAlign: "center"
    }}>
                Thank you for your purchase. Your order has been successfully
                placed.
              </p>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "4px",
        paddingBottom: "4px",
        borderRadius: "9999px",
        backgroundColor: LIGHT_GREEN
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
                Order successfully placed
              </p>
            </div>
          </div>

          {/* Order Number */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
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
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>ORDER NUMBER</span>
                <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                  {orderNumber}
                </h4>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "8px",
        borderRadius: "8px",
        backgroundColor: LIGHT_GREEN
    }}>
                <ReceiptIcon />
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
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>ORDER DATE</span>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: DARK
    }}>
                  January 1, 2027
                </p>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
        alignItems: "flex-end"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>PAYMENT METHOD</span>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: DARK
    }}>
                  Cash on Delivery
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
            <SectionTitle title="Delivery Information" icon={<LocationIcon />}/>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "4px",
        borderRadius: "8px",
        backgroundColor: LIGHT_GREEN
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
                <PackageIcon />
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
                  Estimated Delivery
                </p>
              </div>
              <h3 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                January 3 – 4, 2027
              </h3>
              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                Your order is being prepared for shipment.
              </span>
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
                Shipping Address
              </p>
              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Muhammad Ali</p>
              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>House 24, Street 5, Model Town</p>
              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Faisalabad, Punjab, Pakistan</p>
              <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>+92 300 1234567</p>
            </div>
          </div>

          {/* Ordered Products */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "16px",
        borderRadius: "12px",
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
              <SectionTitle title="Order Items" icon={<PackageIcon />}/>
              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{orderItems.length} products</span>
            </div>

            {orderItems.map((item, index) => (<React.Fragment key={item.id}>
                <ProductItem item={item}/>
                {index !== orderItems.length - 1 && <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>}
              </React.Fragment>))}
          </div>

          {/* Order Summary */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
            <SectionTitle title="Order Summary" icon={<ReceiptIcon />}/>

            <SummaryRow label="Subtotal" value={`Rs. ${subtotal.toLocaleString()}`}/>

            <SummaryRow label="Delivery Fee" value={deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`} valueColor={GREEN}/>

            <SummaryRow label="Discount" value={`- Rs. ${discount.toLocaleString()}`} valueColor={GREEN}/>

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
              <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                Total Paid
              </h4>
              <h3 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                Rs. {total.toLocaleString()}
              </h3>
            </div>

            <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
              Payment will be collected when your order is delivered.
            </span>
          </div>

          {/* Support Note */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "4px",
        borderRadius: "12px",
        backgroundColor: LIGHT_GREEN
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
              Need help with your order?
            </p>
            <p style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
              If you have any questions, our support team is here to help you.
            </p>
            <button onClick={() => nav?.push("support")} style={{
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
        paddingTop: "4px",
        paddingBottom: "4px",
        alignSelf: "flex-start"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
                Contact Support →
              </p>
            </button>
          </div>

          {/* Actions */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
            <button onClick={() => nav?.push("orders")} style={{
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
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: WHITE
    }}>
                  View My Orders
                </p>
                <ArrowRightIcon />
              </div>
            </button>

            <button onClick={() => nav?.push("Home")} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "16px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: WHITE,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        borderColor: GREEN,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN,
        textAlign: "center"
    }}>
                Continue Shopping
              </p>
            </button>
          </div>

          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED,
        textAlign: "center"
    }}>
            Thank you for choosing us for your healthcare needs.
          </span>
        </div>
      </div>
    </div>);
}
