import React, { useState } from "react";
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
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../theme.web";
import { ChevronLeftIcon, ChevronRightIcon, } from "@groooh/react-native-webify/icons";
type PaymentScreenProps = {
    nav: BottomTabNavHelper;
};
type PaymentMethod = {
    id: string;
    name: string;
    description: string;
};
const INITIAL_METHODS: PaymentMethod[] = [
    {
        id: "cash",
        name: "Cash on Delivery",
        description: "Pay when your order arrives.",
    },
    {
        id: "card",
        name: "Credit Card",
        description: "Pay securely using your credit or debit card.",
    },
    {
        id: "paypal",
        name: "Paypal",
        description: "Pay using your PayPal account.",
    },
];
const SUBTOTAL = 374;
const DELIVERY_FEE = 8;
const TOTAL = SUBTOTAL + DELIVERY_FEE;
function BagIcon({ color }: {
    color: string;
}) {
    return (<svg width={25} height={25} viewBox="0 0 24 24">
      <path d="M5 8h14l1 13H4L5 8Z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" fill="none"/>
      <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none"/>
    </svg>);
}
function PlusIcon({ color }: {
    color: string;
}) {
    return (<svg width={22} height={22} viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" stroke={color} strokeWidth={2} strokeLinecap="round"/>
    </svg>);
}
export function PaymentScreen({ nav }: PaymentScreenProps) {
    const { bg, text, border } = useTheme();
    const [methods, setMethods] = useState<PaymentMethod[]>(INITIAL_METHODS);
    const [selectedMethod, setSelectedMethod] = useState("cash");
    const [coupon, setCoupon] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState("");
    const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
    const [sheetMode, setSheetMode] = useState<"details" | "add">("details");
    const [cardModalVisible, setCardModalVisible] = useState(false);
    const [confirmationVisible, setConfirmationVisible] = useState(false);
    const [cardHolder, setCardHolder] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const selectedPayment = methods.find((method) => method.id === selectedMethod);
    const openPaymentDetails = (methodId: string) => {
        setSelectedMethod(methodId);
        setSheetMode("details");
        setBottomSheetVisible(true);
    };
    const openAddMethods = () => {
        setSheetMode("add");
        setBottomSheetVisible(true);
    };
    const addPaypal = () => {
        const exists = methods.some((method) => method.id === "paypal");
        if (!exists) {
            setMethods((current) => [
                ...current,
                {
                    id: "paypal",
                    name: "Paypal",
                    description: "Pay using your PayPal account.",
                },
            ]);
        }
        setSelectedMethod("paypal");
        setBottomSheetVisible(false);
    };
    const saveCard = () => {
        if (!cardHolder.trim() ||
            !cardNumber.trim() ||
            !expiry.trim() ||
            !cvv.trim()) {
            return;
        }
        const lastFour = cardNumber.replace(/\s/g, "").slice(-4);
        const newCard: PaymentMethod = {
            id: `card-${Date.now()}`,
            name: `Card ending ${lastFour}`,
            description: `Cardholder: ${cardHolder}`,
        };
        setMethods((current) => [
            ...current.filter((method) => method.id !== "card"),
            newCard,
        ]);
        setSelectedMethod(newCard.id);
        setCardModalVisible(false);
        setCardHolder("");
        setCardNumber("");
        setExpiry("");
        setCvv("");
    };
    const handleApplyCoupon = () => {
        if (!coupon.trim())
            return;
        setAppliedCoupon(coupon.trim().toUpperCase());
    };
    const paymentMethods = [
        {
            title: "Credit / Debit Card",
            description: "Visa, Mastercard and other cards",
            onPress: () => {
                setBottomSheetVisible(false);
                setCardModalVisible(true);
            },
            background: text.brand,
        },
        {
            title: "Paypal",
            description: "Connect your PayPal payment",
            onPress: addPaypal,
            background: bg.surface,
        },
        {
            title: "Cash on Delivery",
            description: "Pay when your order arrives",
            onPress: () => {
                setBottomSheetVisible(false);
                setSelectedMethod("cash");
            },
            background: bg.surface,
        },
    ];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: "100%",
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#F6F6F6"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        gap: "24px",
        flex: 1
    }}>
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
            Payment
          </h1>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "4px"
    }}>
            <BagIcon color={text.primary}/>
          </div>
        </div>

        {/* Payment methods */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
          {methods.map((method) => {
            const isSelected = selectedMethod === method.id;
            return (<button key={method.id} onClick={() => openPaymentDetails(method.id)} style={{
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
                <article style={{
                backgroundColor: isSelected ? text.brand : bg.surface,
                borderRadius: "12px",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: "#EAE5DF",
                boxShadow: "none",
                padding: "16px"
            }}>
                  <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                    <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "500",
                color: isSelected ? "#FFFFFF" : text.primary
            }}>
                      {method.name}
                    </p>

                    <ChevronRightIcon color={isSelected ? "#FFFFFF" : text.primary}/>
                  </div>
                </article>
              </button>);
        })}

          <button onClick={openAddMethods} style={{
        backgroundColor: "transparent",
        color: text.primary,
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: border.default,
        padding: "12px 20px",
        fontSize: "18px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "24px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "30px",
        height: "30px",
        backgroundColor: text.brand
    }}>
                <PlusIcon color="#FFFFFF"/>
              </div>

              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.primary
    }}>
                add new methods
              </p>
            </div>
          </button>
        </div>

        {/* Push summary toward bottom */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}/>

        {/* Coupon input */}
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
            <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Enter your code" style={{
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
        height: "45px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = border.default;
    }}/>
          </div>

          <button onClick={handleApplyCoupon} style={{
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
        }}>Coupon entered: {appliedCoupon}</p>) : null}

        {/* Order summary */}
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
              $ {SUBTOTAL.toFixed(2)}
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
              $ {DELIVERY_FEE.toFixed(2)}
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
            backgroundColor: border.default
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
              $ {TOTAL.toFixed(2)}
            </h1>
          </div>
        </div>

        {/* Checkout */}
        <button onClick={() => setConfirmationVisible(true)} style={{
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

        {/* Payment details / add method bottom sheet */}
        {bottomSheetVisible && <div role="dialog" aria-modal="true" style={{
        position: "fixed",
        top: "0px",
        left: "0px",
        right: "0px",
        bottom: "0px",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
        padding: "24px 0",
        zIndex: 9999,
        backdropFilter: "blur(4px)"
    }} onClick={() => setBottomSheetVisible(false)}>
          <div onClick={e => e.stopPropagation()} style={{
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        maxWidth: "480px",
        width: "90%",
        margin: "auto",
        overflow: "visible",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        display: "flex",
        flexDirection: "column"
    }}>
      <div style={{
        padding: "16px 20px",
        borderBottom: "1px solid #EAE5DF",
        fontSize: "18px",
        fontWeight: "700",
        color: "#382B29",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    }}>
      <span>{sheetMode === "add" ? "Add payment method" : "Payment details"}</span>
      <button onClick={() => setBottomSheetVisible(false)} style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "18px",
        color: "#9ca3af",
        padding: "4px"
    }}>✕</button>
    </div>
      <div style={{
        padding: "20px"
    }}>
          {sheetMode === "details" ? (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "24px"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "4px"
        }}>
                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "22px",
            color: text.primary
        }}>
                  {selectedPayment?.name}
                </h1>

                <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
                  {selectedPayment?.description}
                </p>
              </div>

              <article style={{
            backgroundColor: bg.surface,
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "none",
            padding: "16px"
        }}>
                <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                  <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>Order total</p>

                  <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.primary
        }}>
                    $ {TOTAL.toFixed(2)}
                  </h1>
                </div>
              </article>

              <button onClick={() => setBottomSheetVisible(false)} style={{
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
                Select this method
              </button>
            </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "16px"
        }}>
              <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
                Choose how you would like to pay for your order.
              </p>

              <__WebifyGrid columns={{ base: 1, md: 2, lg: 3 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(346px, 1fr))",
            gap: "12px"
        }}>
                {paymentMethods.map((method) => (<button key={method.title} onClick={method.onPress} style={{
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
                    <article style={{
                backgroundColor: text.brand,
                borderRadius: "12px",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: "#EAE5DF",
                boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                padding: "16px"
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
                minWidth: 0,
                gap: "4px"
            }}>
                          <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "700",
                color: text.primary
            }}>
                            {method.title}
                          </p>

                          <p style={{
                fontFamily: "Parkinsans",
                color: text.primary
            }}>
                            {method.description}
                          </p>
                        </div>

                        <ChevronRightIcon color={text.primary}/>
                      </div>
                    </article>
                  </button>))}
              </__WebifyGrid>
            </div>)}
        </div>
    </div>
        </div>}

        {/* Add card modal */}
        {cardModalVisible && <div role="dialog" aria-modal="true" style={{
        position: "fixed",
        top: "0px",
        left: "0px",
        right: "0px",
        bottom: "0px",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
        padding: "24px 0",
        zIndex: 9999,
        backdropFilter: "blur(4px)"
    }} onClick={() => setCardModalVisible(false)}>
          <div onClick={e => e.stopPropagation()} style={{
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        maxWidth: "480px",
        width: "90%",
        margin: "auto",
        overflow: "visible",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        display: "flex",
        flexDirection: "column"
    }}>
      <div style={{
        padding: "16px 20px",
        borderBottom: "1px solid #EAE5DF",
        fontSize: "18px",
        fontWeight: "700",
        color: "#382B29",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    }}>
      <span>Add new card</span>
      <button onClick={() => setCardModalVisible(false)} style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "18px",
        color: "#9ca3af",
        padding: "4px"
    }}>✕</button>
    </div>
      <div style={{
        padding: "20px"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Enter your card details to add a new payment method.
            </p>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Cardholder name</p>
              <input value={cardHolder} onChange={e => setCardHolder(e.target.value)} placeholder="Name on card" style={{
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
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Card number</p>
              <input value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" style={{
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
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
                  <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Expiry date</p>
                  <input value={expiry} onChange={e => setExpiry(e.target.value)} placeholder="MM/YY" style={{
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
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
                </div>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
                  <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>CVV</p>
                  <input value={cvv} onChange={e => setCvv(e.target.value)} placeholder="123" style={{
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
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
                </div>
              </div>
            </div>

            <button onClick={saveCard} style={{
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
              Save Card
            </button>
          </div>
        </div>
    </div>
        </div>}

        {/* Order confirmation modal */}
        {confirmationVisible && <div role="dialog" aria-modal="true" style={{
        position: "fixed",
        top: "0px",
        left: "0px",
        right: "0px",
        bottom: "0px",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
        padding: "24px 0",
        zIndex: 9999,
        backdropFilter: "blur(4px)"
    }} onClick={() => setConfirmationVisible(false)}>
          <div onClick={e => e.stopPropagation()} style={{
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        maxWidth: "480px",
        width: "90%",
        margin: "auto",
        overflow: "visible",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        display: "flex",
        flexDirection: "column"
    }}>
      <div style={{
        padding: "16px 20px",
        borderBottom: "1px solid #EAE5DF",
        fontSize: "18px",
        fontWeight: "700",
        color: "#382B29",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    }}>
      <span>Confirm your order</span>
      <button onClick={() => setConfirmationVisible(false)} style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "18px",
        color: "#9ca3af",
        padding: "4px"
    }}>✕</button>
    </div>
      <div style={{
        padding: "20px"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "22px",
        color: text.brand
    }}>
              Ready to checkout?
            </h1>

            <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Your selected payment method is{" "}
              {selectedPayment?.name ?? "your saved card"}.
            </p>

            <article style={{
        backgroundColor: bg.surface,
        borderRadius: "12px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        boxShadow: "none",
        padding: "16px"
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
    }}>Total amount</p>

                <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "22px",
        color: text.brand
    }}>
                  $ {TOTAL.toFixed(2)}
                </h1>
              </div>
            </article>

            <button onClick={() => {
            setConfirmationVisible(false);
            nav.push("PaymentSuccess");
        }} style={{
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
              Place Order
            </button>

            <button onClick={() => setConfirmationVisible(false)} style={{
        backgroundColor: "transparent",
        color: "#382B29",
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        padding: "10px 16px",
        fontSize: "16px",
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
              Cancel
            </button>
          </div>
        </div>
    </div>
        </div>}
      </div>
    </div>);
}
export default PaymentScreen;
