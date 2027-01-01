import React from "react";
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
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon, ChevronRightIcon, } from "@groooh/react-native-webify/icons";
const bookingServices = [
    { id: "tire-dressing", name: "Tire Dressing", price: 4.25 },
    { id: "dashboard-clean", name: "Dashboard Clean", price: 2.5 },
    { id: "trunk-vacuum", name: "Trunk Vacuum", price: 3.5 },
    { id: "rain-x-complete", name: "Rain-X Complete", price: 5.5 },
];
const formatPrice = (price: number) => `$${price.toFixed(2)}`;
export default function ReviewBookingScreen({ nav, }: {
    nav: BottomTabNavHelper;
}) {
    const { bg, colors, text, border } = useTheme();
    const total = bookingServices.reduce((sum, service) => sum + service.price, 0);
    const handleConfirm = () => {
        nav.push("PaymentReview");
    };
    const ReviewSection = ({ label, title, subtitle, onPress, }: {
        label: string;
        title: string;
        subtitle: string;
        onPress?: () => void;
    }) => (<article onClick={onPress} style={{
        backgroundColor: "Transparent",
        borderRadius: "12px",
        borderWidth: "0px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        boxShadow: "none",
        padding: "4px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        paddingTop: "16px",
        paddingBottom: "16px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px",
        flex: 1
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>{label}</span>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: text.primary
    }}>
            {title}
          </p>
          <span style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>{subtitle}</span>
        </div>

        <ChevronRightIcon color={colors.gray[500]}/>
      </div>
    </article>);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "10px",
        marginTop: "40px",
        borderRadius: "12px",
        backgroundColor: bg.surface
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        flex: 1
    }}>
        <div style={{
        overflowY: "auto",
        display: "flex",
        flexDirection: "column"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "24px",
        paddingRight: "24px",
        gap: "0px"
    }}>
            {/* Header */}
            <button onClick={() => nav.pop()} style={{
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
              <ChevronLeftIcon color={text.primary}/>
            </button>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "16px",
        paddingBottom: "16px"
    }}>
              <h1 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
                Review Booking
              </h1>
            </div>

            {/* Date and Time */}
            <__WebifyGrid columns={{ base: 1, sm: 1, md: 2, lg: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "16px"
    }}>
              {/* Date and Time */}
              <ReviewSection label="Date & Time" title="Monday, October 24" subtitle="10:00 AM" onPress={() => console.log("Edit date and time")}/>

              {/* Car Wash */}
              <ReviewSection label="Car Wash" title="Newburgh Auto Spa" subtitle="Regular Car" onPress={() => console.log("Edit car wash")}/>

              {/* Pickup Address */}
              <ReviewSection label="Pickup Address" title="Home" subtitle="43 Bourke Street, Newbridge NSW 837 Raffles ..." onPress={() => console.log("Edit pickup address")}/>

              {/* Delivery Address */}
              <ReviewSection label="Delivery Address" title="Office" subtitle="842 Balona Street, Newbridge NSW 125 Rose P ..." onPress={() => console.log("Edit delivery address")}/>
            </__WebifyGrid>

            <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>

            {/* Payment Method */}
            <button onClick={() => console.log("Edit payment method")} style={{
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
        paddingTop: "16px",
        paddingBottom: "16px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px",
        flex: 1
    }}>
                  <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Payment Method</span>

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
        paddingLeft: "8px",
        paddingRight: "8px",
        paddingTop: "4px",
        paddingBottom: "4px",
        borderRadius: "8px",
        backgroundColor: bg.surface,
        borderColor: border.default,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
                      <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
                         Pay
                      </p>
                    </div>

                    <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: text.primary
    }}>
                      Apple Pay
                    </p>
                  </div>
                </div>

                <ChevronRightIcon />
              </div>
            </button>

            <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>

            {/* Services */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "16px",
        paddingBottom: "16px",
        gap: "4px"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Services</span>

              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: text.primary
    }}>
                Washing Services
              </p>

              {bookingServices.map((service) => (<div key={service.id} style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "2px",
            paddingBottom: "2px",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                  <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{service.name}</p>

                  <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{formatPrice(service.price)}</p>
                </div>))}

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px"
    }}>
                <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                  <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: text.primary
    }}>
                    Total
                  </p>

                  <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.primary[500]
    }}>
                    {formatPrice(total)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Confirm button */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "24px"
    }}>
          <button onClick={handleConfirm} style={{
        backgroundColor: "#174d32",
        color: "#ffffff",
        border: "none",
        padding: "12px 20px",
        fontSize: "18px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "8px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
            Confirm
          </button>
        </div>
      </div>
    </div>);
}
