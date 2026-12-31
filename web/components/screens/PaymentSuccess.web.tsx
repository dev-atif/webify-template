import React from "react";
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../theme.web";
// --------------------------------------------------
// SUCCESS ICON
// --------------------------------------------------
const PaymentSuccessIcon = () => {
    const { text } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        alignItems: "center",
        justifyContent: "center",
        width: "190px",
        height: "190px"
    }}>
      <svg width="190" height="190" viewBox="0 0 190 190">
        {/* Dashed outer circle */}
        <circle cx="95" cy="95" r="90" stroke={text.primary} strokeWidth="1" strokeDasharray="7 8" fill="none"/>

        {/* Filled success circle */}
        <circle cx="95" cy="95" r="67" fill={text.brand}/>

        {/* Check mark */}
        <path d="M57 91 L87 115 L130 69" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    </div>);
};
// --------------------------------------------------
// PAYMENT SUCCESS SCREEN
// --------------------------------------------------
type PaymentSuccessScreenProps = {
    nav: BottomTabNavHelper;
    onSeeInvoice?: () => void;
};
const PaymentSuccessScreen = ({ nav, onSeeInvoice, }: PaymentSuccessScreenProps) => {
    const { bg, text } = useTheme();
    const handleBackToHome = () => {
        nav.popToTop();
    };
    const handleSeeInvoice = () => {
        if (onSeeInvoice) {
            onSeeInvoice();
        }
        else {
            nav.push("Invoice");
        }
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        flex: 1
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        alignItems: "center",
        justifyContent: "space-between",
        flex: 1
    }}>
        {/* SUCCESS CONTENT */}

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px",
        alignItems: "center",
        justifyContent: "center",
        flex: 1
    }}>
          <PaymentSuccessIcon />

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px",
        alignItems: "center"
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
              Payment Complete!
            </h1>

            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        color: text.primary
    }}>
              Thanks for shopping with us! Your order is confirmed, and your
              fashion upgrade is on its way.
            </p>
          </div>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
          <button onClick={handleBackToHome} style={{
        backgroundColor: text.brand,
        color: "#FFFFFF",
        border: "none",
        padding: "12px 20px",
        fontSize: "18px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "12px",
        whiteSpace: "nowrap",
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
            Back to Home
          </button>

          <button onClick={handleSeeInvoice} style={{
        backgroundColor: "transparent",
        color: text.primary,
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: text.primary,
        padding: "12px 20px",
        fontSize: "18px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "12px",
        whiteSpace: "nowrap",
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
            See Invoice
          </button>
        </div>
      </div>
    </div>);
};
export default PaymentSuccessScreen;
