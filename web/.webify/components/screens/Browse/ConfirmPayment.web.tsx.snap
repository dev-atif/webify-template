import React from "react";
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
export default function PaymentMethodScreen({ nav, showToast, }: {
    nav: BottomTabNavHelper;
    showToast: (msg: string) => void;
}) {
    const { bg, colors, text } = useTheme();
    const handleConfirm = () => {
        showToast("Order confirmed successfully!");
        nav.popToTop();
    };
    const cardTextColor = colors.gray[100];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1,
        backgroundColor: bg.canvas
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "24px",
        paddingBottom: "24px",
        gap: "0px",
        flex: 1
    }}>
        {/* Payment card details */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "24px",
        gap: "24px",
        backgroundColor: colors.primary[500]
    }}>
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
            <ChevronLeftIcon color={colors.light}/>
          </button>

          <h1 style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>
            Payment Method
          </h1>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "16px",
        paddingBottom: "16px",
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
        fontWeight: "600",
        color: colors.light
    }}>
                Mastercard
              </p>

              <button onClick={() => console.log("Change payment method")} style={{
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
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "2px",
        paddingBottom: "2px",
        borderRadius: "9999px",
        borderColor: colors.light,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
                  <span style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>Change</span>
                </div>
              </button>
            </div>

            {/* Card number */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>Card Number</p>
                <p style={{
        fontFamily: "Parkinsans",
        color: cardTextColor
    }}>8364 9375 0930 7302</p>
              </div>
              <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
            </div>

            {/* Card holder */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>Card Holder</p>
                <p style={{
        fontFamily: "Parkinsans",
        color: cardTextColor
    }}>Zubaedah Valcova</p>
              </div>
              <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
            </div>

            {/* Expiry and CVC */}
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        flex: 1
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px",
        flex: 1
    }}>
                  <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                    <p style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>Expires</p>
                    <p style={{
        fontFamily: "Parkinsans",
        color: cardTextColor
    }}>22 / 20</p>
                  </div>
                  <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
                </div>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        flex: 1
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px",
        flex: 1
    }}>
                  <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                    <p style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>CVC</p>
                    <p style={{
        fontFamily: "Parkinsans",
        color: cardTextColor
    }}>847</p>
                  </div>
                  <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer information and total */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "24px",
        marginTop: "-20px",
        borderRadius: "12px",
        flex: 1,
        backgroundColor: bg.surface
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        flex: 1
    }}>
            {/* Your Information */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
                Your Information
              </p>

              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Full Name</p>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Bruno Malik</p>
              </div>

              <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>

              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Phone Number</p>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>0822 3344 5768</p>
              </div>

              <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>

              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Email</p>
                <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>bruno@mail.com</p>
              </div>

              <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        flex: 1
    }}/>

            {/* Total summary */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "8px",
        backgroundColor: bg.canvas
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
    }}>Total</p>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.primary[500]
    }}>
                  $15.75
                </p>
              </div>

              <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>4 services</span>
            </div>

            {/* Confirm button */}
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        marginTop: "10px"
    }}>
              <button onClick={handleConfirm} style={{
        backgroundColor: "#0b4b89",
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
        </div>
      </div>
    </div>);
}
