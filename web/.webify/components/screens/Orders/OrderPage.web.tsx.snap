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
function __WebifyTabs(__props: any) {
    const { tabs = [], activeTab, onChange, variant = "fixed", equalWidth = false, centered = false, activeBg = "#174d32", inactiveBg = "#f3f4f6", activeText = "#174d32", inactiveText = "#64748b", radius = "8px", fontFamily = "inherit" } = __props;
    const [internalTab, setInternalTab] = React.useState(tabs[0]?.id ?? "");
    const current = activeTab !== undefined ? activeTab : internalTab;
    const isPills = variant === "pills";
    const isScrollable = variant === "scrollable";
    const selectTab = (id: string) => {
        if (activeTab === undefined)
            setInternalTab(id);
        onChange?.(id);
    };
    return (<div role="tablist" style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: centered ? "center" : "flex-start", gap: isPills ? "8px" : "0px", overflowX: isScrollable ? "auto" : "visible", borderBottom: isPills ? "none" : "1px solid #e5e7eb", width: "100%" }}>
      {tabs.map((tab: any) => {
            const active = tab.id === current;
            return (<button key={tab.id} type="button" role="tab" aria-selected={active} disabled={tab.disabled} onClick={() => !tab.disabled && selectTab(tab.id)} style={{ flex: equalWidth ? 1 : undefined, padding: isPills ? "8px 14px" : "10px 14px", borderRadius: isPills ? radius : "0px", border: "none", borderBottom: !isPills ? (active ? ("2px solid " + activeText) : "2px solid transparent") : "none", backgroundColor: isPills ? (active ? activeBg : inactiveBg) : "transparent", color: active ? (isPills ? activeText : activeText) : inactiveText, fontFamily, fontWeight: active ? "600" : "500", fontSize: "14px", cursor: tab.disabled ? "not-allowed" : "pointer", opacity: tab.disabled ? 0.45 : 1, whiteSpace: "nowrap", transition: "all 0.15s ease" }}>
            {tab.label}
          </button>);
        })}
    </div>);
}
function __WebifyGrid(__props: any) {
    const { columns = 2, style, children } = __props;
    if (typeof columns === "number" || typeof columns !== "object" || columns === null) {
        const __n = Math.max(1, Number(columns) || 2);
        return <div style={{ ...style, display: "grid", gridTemplateColumns: "repeat(" + __n + ", minmax(0, 1fr))" }}>{children}</div>;
    }
    const __bps: Array<[
        string,
        number
    ]> = [["base", 0], ["sm", 640], ["md", 768], ["lg", 1024], ["xl", 1280]];
    const __sig = __bps.filter(([k]) => columns[k] !== undefined).map(([k]) => k + "-" + Math.max(1, Number(columns[k]) || 1)).join("_") || "default";
    const __cls = "wfy-grid-" + __sig;
    const __css = __bps.filter(([k]) => columns[k] !== undefined).map(([k, min]) => {
        const __decl = "grid-template-columns: repeat(" + Math.max(1, Number(columns[k]) || 1) + ", minmax(0, 1fr));";
        return min === 0 ? "." + __cls + " { " + __decl + " }" : "@media (min-width: " + min + "px) { ." + __cls + " { " + __decl + " } }";
    }).join("\n");
    return (<>
      <style data-webify-css={__cls} dangerouslySetInnerHTML={{ __html: __css }}/>
      <div className={__cls} style={{ ...style, display: "grid" }}>{children}</div>
    </>);
}
if (typeof window !== "undefined" && typeof document !== "undefined" && !(window as any).__webifyPopoverBound) {
    (window as any).__webifyPopoverBound = true;
    if (!document.getElementById("webify-tp-col-style")) {
        var tpSt = document.createElement("style");
        tpSt.id = "webify-tp-col-style";
        tpSt.textContent = ".webify-tp-col{scrollbar-width:none;-ms-overflow-style:none;}.webify-tp-col::-webkit-scrollbar{display:none;}";
        document.head?.appendChild(tpSt);
    }
    document.addEventListener("pointerdown", function (ev) {
        var target = ev.target as Node | null;
        document.querySelectorAll("details.custom-select-popover[open], details.custom-calendar-details[open], details.custom-time-details[open]").forEach(function (el) {
            if (!target || !el.contains(target)) {
                el.removeAttribute("open");
            }
        });
        document.querySelectorAll(".webify-popover").forEach(function (pop) {
            if (!target || !pop.contains(target)) {
                var card = pop.querySelector(".webify-popover-card") as HTMLElement | null;
                if (card)
                    card.style.display = "none";
            }
        });
    }, true);
    document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
            document.querySelectorAll("details.custom-select-popover[open], details.custom-calendar-details[open], details.custom-time-details[open]").forEach(function (el) {
                el.removeAttribute("open");
            });
            document.querySelectorAll(".webify-popover-card").forEach(function (card: any) {
                if (card?.style)
                    card.style.display = "none";
            });
        }
    }, true);
}
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
const RED = "#DC4545";
type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";
type PaymentMethod = "Cash on Delivery" | "Credit Card" | "Bank Transfer";
type PaymentStatus = "Paid" | "Pending" | "Refunded";
type OrderItem = {
    name: string;
    quantity: number;
    price: number;
};
type Order = {
    id: string;
    date: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    total: number;
    items: OrderItem[];
};
type DateFilter = "All" | "Recent" | "Older";
const orderTabs = [
    { id: "All", label: "All Orders" },
    { id: "Complete", label: "Completed" },
];
const dummyOrders: Order[] = [
    {
        id: "PH-2027-001248",
        date: "2027-01-01",
        status: "Processing",
        paymentMethod: "Cash on Delivery",
        paymentStatus: "Pending",
        total: 3280,
        items: [
            { name: "Vitamin C 1000mg", quantity: 2, price: 1200 },
            { name: "Daily Multivitamin", quantity: 1, price: 880 },
        ],
    },
    {
        id: "PH-2027-001247",
        date: "2026-12-29",
        status: "Shipped",
        paymentMethod: "Credit Card",
        paymentStatus: "Paid",
        total: 2450,
        items: [
            { name: "Vitamin E Capsules", quantity: 1, price: 1250 },
            { name: "Daily Multivitamin", quantity: 1, price: 1200 },
        ],
    },
    {
        id: "PH-2027-001246",
        date: "2026-12-25",
        status: "Delivered",
        paymentMethod: "Cash on Delivery",
        paymentStatus: "Paid",
        total: 3550,
        items: [
            { name: "Vitamin C 1000mg", quantity: 2, price: 1200 },
            { name: "Daily Multivitamin", quantity: 1, price: 1150 },
        ],
    },
    {
        id: "PH-2027-001245",
        date: "2026-12-20",
        status: "Cancelled",
        paymentMethod: "Bank Transfer",
        paymentStatus: "Refunded",
        total: 1800,
        items: [{ name: "Vitamin E Capsules", quantity: 1, price: 1800 }],
    },
    {
        id: "PH-2027-001244",
        date: "2026-12-15",
        status: "Delivered",
        paymentMethod: "Credit Card",
        paymentStatus: "Paid",
        total: 4200,
        items: [{ name: "Daily Multivitamin", quantity: 2, price: 2100 }],
    },
];
const statusOptions = [
    { label: "All Statuses", value: "All" },
    { label: "Processing", value: "Processing" },
    { label: "Shipped", value: "Shipped" },
    { label: "Delivered", value: "Delivered" },
    { label: "Cancelled", value: "Cancelled" },
];
const dateOptions = [
    { label: "All Dates", value: "All" },
    { label: "Last 7 Days", value: "Recent" },
    { label: "Older Orders", value: "Older" },
];
const paymentOptions = [
    { label: "All Payments", value: "All" },
    { label: "Cash on Delivery", value: "Cash on Delivery" },
    { label: "Credit Card", value: "Credit Card" },
    { label: "Bank Transfer", value: "Bank Transfer" },
];
const formatPrice = (amount: number) => `Rs. ${amount.toLocaleString("en-PK")}`;
const formatDate = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
});
// Icons
function FilterIcon({ size = 20, color = DARK, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 7H20M7 12H17M10 17H14" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
    </svg>);
}
function CalendarIcon({ size = 16, color = MUTED, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 3V6M17 3V6M4 9H20M5 5H19C19.55 5 20 5.45 20 6V20H4V6C4 5.45 4.45 5 5 5Z" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function PackageIcon({ size = 20, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3L21 7.5V16.5L12 21L3 16.5V7.5L12 3Z" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
      <path d="M3.5 7.5L12 12L20.5 7.5M12 12V20.5M7.5 5.25L16.5 9.75" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
    </svg>);
}
function ChevronIcon({ size = 18, color = MUTED, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 18L15 12L9 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function CloseIcon({ size = 20, color = DARK, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M18 6L6 18M6 6L18 18" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
    </svg>);
}
// Your Webify library Badge component
function StatusBadge({ status }: {
    status: OrderStatus;
}) {
    const config: Record<OrderStatus, {
        background: string;
        color: string;
    }> = {
        Processing: {
            background: "#FFF4E5",
            color: "#B96A13",
        },
        Shipped: {
            background: "#EAF3FF",
            color: "#2670C9",
        },
        Delivered: {
            background: LIGHT_GREEN,
            color: GREEN,
        },
        Cancelled: {
            background: "#FDECEC",
            color: RED,
        },
    };
    const style = config[status];
    return (<span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "9999px",
            fontWeight: "600",
            whiteSpace: "nowrap",
            flexShrink: "0",
            backgroundColor: style.background,
            color: style.color,
            fontFamily: "Parkinsans",
            fontSize: "12px",
            padding: "4px 10px"
        }}>{status}</span>);
}
function PaymentBadge({ status }: {
    status: PaymentStatus;
}) {
    const config: Record<PaymentStatus, {
        background: string;
        color: string;
    }> = {
        Paid: {
            background: LIGHT_GREEN,
            color: GREEN,
        },
        Pending: {
            background: "#FFF4E5",
            color: "#B96A13",
        },
        Refunded: {
            background: "#FDECEC",
            color: RED,
        },
    };
    const style = config[status];
    return (<span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "9999px",
            fontWeight: "600",
            whiteSpace: "nowrap",
            flexShrink: "0",
            backgroundColor: style.background,
            color: style.color,
            fontFamily: "Parkinsans",
            fontSize: "12px",
            padding: "4px 10px"
        }}>{status}</span>);
}
// Statistics card
function StatCard({ title, value, description, icon, iconBackground, }: {
    title: string;
    value: string;
    description: string;
    icon: React.ReactNode;
    iconBackground: string;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "16px",
            gap: "8px",
            borderRadius: "12px",
            flex: 1,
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
        <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: MUTED
        }}>
          {title}
        </p>

        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "8px",
            alignItems: "center",
            justifyContent: "center",
            width: "38px",
            height: "38px",
            backgroundColor: iconBackground
        }}>
          {icon}
        </div>
      </div>

      <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
        {value}
      </h3>

      <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{description}</span>
    </div>);
}
// Empty orders
function EmptyOrders({ onClear }: {
    onClear: () => void;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "32px",
            gap: "16px",
            borderRadius: "12px",
            alignItems: "center",
            backgroundColor: WHITE,
            borderColor: BORDER,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "9999px",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
            backgroundColor: LIGHT_GREEN
        }}>
        <PackageIcon size={34}/>
      </div>

      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px",
            alignItems: "center"
        }}>
        <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
          No orders found
        </h3>

        <p style={{
            fontFamily: "Parkinsans",
            color: MUTED,
            textAlign: "center"
        }}>
          We couldn't find any orders matching your filters.
        </p>
      </div>

      <button onClick={onClear} style={{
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
          Clear Filters
        </p>
      </button>
    </div>);
}
// Order card
function OrderCard({ order }: {
    order: Order;
}) {
    const totalQuantity = order.items.reduce((total, item) => total + item.quantity, 0);
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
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
          <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>ORDER NUMBER</span>

          <h5 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
            {order.id}
          </h5>
        </div>

        <StatusBadge status={order.status}/>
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
            gap: "16px",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center"
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "2px"
        }}>
            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Order Date</span>
            <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: DARK
        }}>
              {formatDate(order.date)}
            </p>
          </div>
        </div>

        <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center"
        }}>
          <PackageIcon size={18} color={MUTED}/>

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "2px"
        }}>
            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Items</span>
            <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: DARK
        }}>
              {totalQuantity}
              {totalQuantity === 1 ? "Item" : "Items"}
            </p>
          </div>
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
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
        <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
          Order Items
        </p>

        {order.items.map((item, index) => (<div key={`${order.id}-${index}`} style={{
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
                gap: "2px",
                flex: 1
            }}>
              <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "500",
                color: DARK
            }}>
                {item.name}
              </p>

              <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>Quantity: {item.quantity}</span>
            </div>

            <p style={{
                fontFamily: "Parkinsans",
                fontWeight: "600",
                color: DARK
            }}>
              {formatPrice(item.price)}
            </p>
          </div>))}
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
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
          <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>Payment Method</span>

          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: DARK
        }}>
            {order.paymentMethod}
          </p>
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
        }}>Payment Status</span>

          <PaymentBadge status={order.paymentStatus}/>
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
        }}>Total Amount</span>

          <h4 style={{
            fontFamily: "Parkinsans",
            color: GREEN
        }}>
            {formatPrice(order.total)}
          </h4>
        </div>

        <button onClick={() => {
            // Connect this action to your order details route.
        }} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "0",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: LIGHT_GREEN,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px"
        }}>
          <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center"
        }}>
            <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            fontWeight: "600",
            color: GREEN
        }}>
              View Details
            </p>

            <ChevronIcon color={GREEN} size={16}/>
          </div>
        </button>
      </div>
    </div>);
}
// Filter drawer
function OrderFilterDrawer({ visible, onClose, status, date, payment, onStatusChange, onDateChange, onPaymentChange, onClear, onApply, }: {
    visible: boolean;
    onClose: () => void;
    status: string;
    date: DateFilter;
    payment: string;
    onStatusChange: (value: string) => void;
    onDateChange: (value: DateFilter) => void;
    onPaymentChange: (value: string) => void;
    onClear: () => void;
    onApply: () => void;
}) {
    return (<>{visible && <div className="rn-drawer-root" style={{ display: "contents" }}>
        {(<div role="presentation" onClick={onClose} style={{
                    position: "fixed",
                    inset: "0px",
                    backgroundColor: "rgba(15, 23, 42, 0.45)",
                    zIndex: 9999,
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "stretch"
                }}>
            <aside role="dialog" aria-modal="true" onClick={e => e.stopPropagation()} style={{
                    width: "320px",
                    maxWidth: "92vw",
                    height: "100%",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
                    padding: "20px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    overflowY: "auto"
                }}>
              
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #EAE5DF", paddingBottom: "12px" }}>
                <span style={{ fontSize: "16px", fontWeight: "700", color: "#382B29" }}></span>
                <button type="button" aria-label="Close drawer" onClick={onClose} style={{ border: "none", background: "#f1f5f9", color: "#817773", width: "28px", height: "28px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              </div>
              <div className="rn-drawer-body-slot" style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
      <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    backgroundColor: WHITE
                }}>
        <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "24px",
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
              Filter Orders
            </h3>

            <button onClick={onClose} style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    padding: "4px",
                    boxSizing: "border-box",
                    minWidth: "0px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "transparent",
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "inherit",
                    borderRadius: "9999px"
                }}>
              <CloseIcon />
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
            <p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "600",
                    color: DARK
                }}>
              Order Status
            </p>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      
      <details className="custom-select-popover" aria-disabled={undefined} style={{ position: "relative", width: "100%", opacity: 1, pointerEvents: "auto" }} onToggle={e => {
                    const d = e.currentTarget;
                    if (false) {
                        d.removeAttribute("open");
                        return;
                    }
                    const wrapper = d.parentElement;
                    if (d.open) {
                        document.querySelectorAll("details.custom-select-popover[open]:not(.cal-dropdown), details.custom-calendar-details[open], details.custom-time-details[open]").forEach(el => {
                            if (el !== d)
                                el.removeAttribute("open");
                        });
                        d.style.zIndex = "9999";
                        if (wrapper)
                            wrapper.style.zIndex = "9999";
                    }
                    else {
                        d.style.zIndex = "";
                        if (wrapper)
                            wrapper.style.zIndex = "";
                    }
                }}>
        <summary style={{ listStyle: "none", width: "100%", height: "42px", minHeight: "42px", boxSizing: "border-box", borderRadius: "8px", border: "1.5px solid #EAE5DF", padding: "10px 14px", fontSize: "14px", fontFamily: "inherit", fontWeight: "500", backgroundColor: "#ffffff", color: "#382B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", outline: "none", userSelect: "none" }}>
          <span style={{ color: status ? "#382B29" : "#988f8c" }}>{(statusOptions || []).find((o: any) => o.value === status)?.label || "Select status"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#174d32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </summary>
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: "0px", right: "0px", zIndex: 50, backgroundColor: "#ffffff", border: "1.5px solid #EAE5DF", borderRadius: "8px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)", overflow: "hidden", padding: "4px", boxSizing: "border-box" }}>
          {(statusOptions || []).map((option: any) => {
                    const isSelected = option.value === status;
                    return (<div key={option.value} role="option" aria-selected={isSelected} onClick={e => {
                            const d = e.currentTarget.closest("details");
                            if (d)
                                d.removeAttribute("open");
                            const val = option.value;
                            (onStatusChange)?.(val);
                        }} onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = "#ecf1ef";
                            e.currentTarget.style.color = "#174d32";
                        }} onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = isSelected ? "#ecf1ef" : "transparent";
                            e.currentTarget.style.color = isSelected ? "#174d32" : "#382B29";
                        }} style={{
                            height: "40px",
                            minHeight: "40px",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            backgroundColor: isSelected ? "#ecf1ef" : "transparent",
                            color: isSelected ? "#174d32" : "#382B29",
                            fontWeight: isSelected ? "600" : "500",
                            fontSize: "14px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            transition: "all 0.15s ease",
                            boxSizing: "border-box"
                        }}>
                <span>{option.label}</span>
                {isSelected && <span style={{ color: "#174d32", fontWeight: "700" }}>✓</span>}
              </div>);
                })}
        </div>
        <select id="select-13630" value={status || ""} style={{ display: "none" }} onChange={() => { }}>
          {(statusOptions || []).map((opt: any) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </details>
      
      
    </div>
          </div>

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
              Order Date
            </p>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      
      <details className="custom-select-popover" aria-disabled={undefined} style={{ position: "relative", width: "100%", opacity: 1, pointerEvents: "auto" }} onToggle={e => {
                    const d = e.currentTarget;
                    if (false) {
                        d.removeAttribute("open");
                        return;
                    }
                    const wrapper = d.parentElement;
                    if (d.open) {
                        document.querySelectorAll("details.custom-select-popover[open]:not(.cal-dropdown), details.custom-calendar-details[open], details.custom-time-details[open]").forEach(el => {
                            if (el !== d)
                                el.removeAttribute("open");
                        });
                        d.style.zIndex = "9999";
                        if (wrapper)
                            wrapper.style.zIndex = "9999";
                    }
                    else {
                        d.style.zIndex = "";
                        if (wrapper)
                            wrapper.style.zIndex = "";
                    }
                }}>
        <summary style={{ listStyle: "none", width: "100%", height: "42px", minHeight: "42px", boxSizing: "border-box", borderRadius: "8px", border: "1.5px solid #EAE5DF", padding: "10px 14px", fontSize: "14px", fontFamily: "inherit", fontWeight: "500", backgroundColor: "#ffffff", color: "#382B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", outline: "none", userSelect: "none" }}>
          <span style={{ color: date ? "#382B29" : "#988f8c" }}>{(dateOptions || []).find((o: any) => o.value === date)?.label || "Select date"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#174d32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </summary>
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: "0px", right: "0px", zIndex: 50, backgroundColor: "#ffffff", border: "1.5px solid #EAE5DF", borderRadius: "8px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)", overflow: "hidden", padding: "4px", boxSizing: "border-box" }}>
          {(dateOptions || []).map((option: any) => {
                    const isSelected = option.value === date;
                    return (<div key={option.value} role="option" aria-selected={isSelected} onClick={e => {
                            const d = e.currentTarget.closest("details");
                            if (d)
                                d.removeAttribute("open");
                            const val = option.value;
                            (value => onDateChange(value as DateFilter))?.(val);
                        }} onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = "#ecf1ef";
                            e.currentTarget.style.color = "#174d32";
                        }} onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = isSelected ? "#ecf1ef" : "transparent";
                            e.currentTarget.style.color = isSelected ? "#174d32" : "#382B29";
                        }} style={{
                            height: "40px",
                            minHeight: "40px",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            backgroundColor: isSelected ? "#ecf1ef" : "transparent",
                            color: isSelected ? "#174d32" : "#382B29",
                            fontWeight: isSelected ? "600" : "500",
                            fontSize: "14px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            transition: "all 0.15s ease",
                            boxSizing: "border-box"
                        }}>
                <span>{option.label}</span>
                {isSelected && <span style={{ color: "#174d32", fontWeight: "700" }}>✓</span>}
              </div>);
                })}
        </div>
        <select id="select-14089" value={date || ""} style={{ display: "none" }} onChange={() => { }}>
          {(dateOptions || []).map((opt: any) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </details>
      
      
    </div>
          </div>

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
              Payment Method
            </p>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      
      <details className="custom-select-popover" aria-disabled={undefined} style={{ position: "relative", width: "100%", opacity: 1, pointerEvents: "auto" }} onToggle={e => {
                    const d = e.currentTarget;
                    if (false) {
                        d.removeAttribute("open");
                        return;
                    }
                    const wrapper = d.parentElement;
                    if (d.open) {
                        document.querySelectorAll("details.custom-select-popover[open]:not(.cal-dropdown), details.custom-calendar-details[open], details.custom-time-details[open]").forEach(el => {
                            if (el !== d)
                                el.removeAttribute("open");
                        });
                        d.style.zIndex = "9999";
                        if (wrapper)
                            wrapper.style.zIndex = "9999";
                    }
                    else {
                        d.style.zIndex = "";
                        if (wrapper)
                            wrapper.style.zIndex = "";
                    }
                }}>
        <summary style={{ listStyle: "none", width: "100%", height: "42px", minHeight: "42px", boxSizing: "border-box", borderRadius: "8px", border: "1.5px solid #EAE5DF", padding: "10px 14px", fontSize: "14px", fontFamily: "inherit", fontWeight: "500", backgroundColor: "#ffffff", color: "#382B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", outline: "none", userSelect: "none" }}>
          <span style={{ color: payment ? "#382B29" : "#988f8c" }}>{(paymentOptions || []).find((o: any) => o.value === payment)?.label || "Select payment"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#174d32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </summary>
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: "0px", right: "0px", zIndex: 50, backgroundColor: "#ffffff", border: "1.5px solid #EAE5DF", borderRadius: "8px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)", overflow: "hidden", padding: "4px", boxSizing: "border-box" }}>
          {(paymentOptions || []).map((option: any) => {
                    const isSelected = option.value === payment;
                    return (<div key={option.value} role="option" aria-selected={isSelected} onClick={e => {
                            const d = e.currentTarget.closest("details");
                            if (d)
                                d.removeAttribute("open");
                            const val = option.value;
                            (onPaymentChange)?.(val);
                        }} onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = "#ecf1ef";
                            e.currentTarget.style.color = "#174d32";
                        }} onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = isSelected ? "#ecf1ef" : "transparent";
                            e.currentTarget.style.color = isSelected ? "#174d32" : "#382B29";
                        }} style={{
                            height: "40px",
                            minHeight: "40px",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            backgroundColor: isSelected ? "#ecf1ef" : "transparent",
                            color: isSelected ? "#174d32" : "#382B29",
                            fontWeight: isSelected ? "600" : "500",
                            fontSize: "14px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            transition: "all 0.15s ease",
                            boxSizing: "border-box"
                        }}>
                <span>{option.label}</span>
                {isSelected && <span style={{ color: "#174d32", fontWeight: "700" }}>✓</span>}
              </div>);
                })}
        </div>
        <select id="select-14576" value={payment || ""} style={{ display: "none" }} onChange={() => { }}>
          {(paymentOptions || []).map((opt: any) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </details>
      
      
    </div>
          </div>

          <div style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    width: "100%",
                    backgroundColor: WHITE
                }}>
            <div width="100%" style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "0px",
                    gap: "8px",
                    width: "100%"
                }}>
              <button onClick={onClear} style={{
                    backgroundColor: BG,
                    color: DARK,
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: BORDER,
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
                    flexShrink: "1",
                    fontFamily: "Parkinsans",
                    width: "100%"
                }}>
                Reset
              </button>

              <button onClick={onApply} style={{
                    backgroundColor: GREEN,
                    color: WHITE,
                    border: "none",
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
                    flexShrink: "1",
                    fontFamily: "Parkinsans",
                    width: "100%"
                }}>
                Show Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
            </aside>
          </div>)}
      </div>}</>);
}
// Main page
export default function OrderPage() {
    const { width } = useWindowDimensions();
    const isMobile = width < 600;
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [statusFilter, setStatusFilter] = useState("All");
    const [dateFilter, setDateFilter] = useState<DateFilter>("All");
    const [paymentFilter, setPaymentFilter] = useState("All");
    const activeFilterCount = [
        statusFilter !== "All",
        dateFilter !== "All",
        paymentFilter !== "All",
    ].filter(Boolean).length;
    const clearFilters = () => {
        setStatusFilter("All");
        setDateFilter("All");
        setPaymentFilter("All");
        setSearch("");
    };
    const filteredOrders = useMemo(() => {
        return dummyOrders.filter((order) => {
            if (activeTab === "Complete" && order.status !== "Delivered") {
                return false;
            }
            const searchValue = search.trim().toLowerCase();
            const matchesSearch = !searchValue ||
                order.id.toLowerCase().includes(searchValue) ||
                order.items.some((item) => item.name.toLowerCase().includes(searchValue));
            if (!matchesSearch) {
                return false;
            }
            if (statusFilter !== "All" && order.status !== statusFilter) {
                return false;
            }
            if (paymentFilter !== "All" && order.paymentMethod !== paymentFilter) {
                return false;
            }
            const orderDate = new Date(`${order.date}T00:00:00`);
            const referenceDate = new Date("2027-01-01T00:00:00");
            const differenceInDays = (referenceDate.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24);
            if (dateFilter === "Recent" && differenceInDays > 7) {
                return false;
            }
            if (dateFilter === "Older" && differenceInDays <= 7) {
                return false;
            }
            return true;
        });
    }, [activeTab, search, statusFilter, dateFilter, paymentFilter]);
    const totalOrders = dummyOrders.length;
    const completedOrders = dummyOrders.filter((order) => order.status === "Delivered").length;
    const processingOrders = dummyOrders.filter((order) => order.status === "Processing").length;
    const totalSpent = dummyOrders
        .filter((order) => order.paymentStatus === "Paid")
        .reduce((total, order) => total + order.total, 0);
    const stats = [
        {
            title: "Total Orders",
            value: String(totalOrders),
            description: "All placed orders",
            icon: <PackageIcon size={20}/>,
            iconBackground: LIGHT_GREEN,
        },
        {
            title: "Completed",
            value: String(completedOrders),
            description: "Successfully delivered",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <path d="M5 12L10 17L20 7" stroke={GREEN} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
        </svg>),
            iconBackground: LIGHT_GREEN,
        },
        {
            title: "Processing",
            value: String(processingOrders),
            description: "Currently being prepared",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke={ORANGE} strokeWidth={1.8}/>
          <path d="M12 7V12L15 14" stroke={ORANGE} strokeWidth={1.8} strokeLinecap="round"/>
        </svg>),
            iconBackground: "#FFF4E5",
        },
        {
            title: "Total Spent",
            value: formatPrice(totalSpent),
            description: "Paid orders",
            icon: (<p style={{
                    fontFamily: "Parkinsans",
                    fontWeight: "700",
                    color: GREEN
                }}>
          Rs
        </p>),
            iconBackground: LIGHT_GREEN,
        },
    ];
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "24px",
            paddingBottom: "40px",
            borderRadius: "12px",
            flex: 1,
            backgroundColor: BG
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
            gap: "32px"
        }}>
          {/* Page heading */}

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
            <h2 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
              My Orders
            </h2>

            <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
              Track and manage all your pharmacy orders in one place.
            </p>
          </div>

          {/* Statistics */}
          <__WebifyGrid columns={{ base: 1, sm: 2, md: 2 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
            gap: "8px"
        }}>
            {stats.map((stat) => (<StatCard key={stat.title} title={stat.title} value={stat.value} description={stat.description} icon={stat.icon} iconBackground={stat.iconBackground}/>))}
          </__WebifyGrid>
          {/* Orders section */}

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "16px",
            gap: "24px",
            borderRadius: "12px",
            backgroundColor: WHITE,
            borderColor: BORDER,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
            <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
              <h3 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
                Order History
              </h3>

              <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: MUTED
        }}>
                View your orders and check their current status.
              </p>
            </div>

            {/* Your library Tabs component */}

            <__WebifyTabs tabs={(orderTabs || [])} activeTab={activeTab} onChange={setActiveTab} variant={"fixed"} equalWidth={Boolean(true)} centered={Boolean(false)} activeBg={GREEN} inactiveBg={BG} activeText={DARK} inactiveText={DARK} radius={"8px"} fontFamily={"Parkinsans"}></__WebifyTabs>

            {/* Search and filter */}

            <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center",
            flexWrap: "wrap"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
                <div style={{
            position: "relative",
            width: "100%",
            display: "flex",
            alignItems: "center"
        }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "12px", pointerEvents: "none" }}>
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
        </svg>
                  <input value={search} onChange={(e: any) => setSearch(e.target.value)} placeholder="Search order ID or product..." type="search" style={{
            width: "100%",
            borderRadius: "8px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            backgroundColor: BG,
            color: "#382B29",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            fontFamily: "Parkinsans",
            height: "46px",
            padding: "10px 14px 10px 36px"
        }} onFocus={e => {
            e.currentTarget.style.borderColor = "#174d32";
        }} onBlur={e => {
            e.currentTarget.style.borderColor = "#EAE5DF";
        }}/>
                </div>
              </div>

              <button onClick={() => setDrawerVisible(true)} style={{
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
            borderColor: activeFilterCount > 0 ? GREEN : BORDER,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
                <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                  <FilterIcon color={activeFilterCount > 0 ? GREEN : DARK}/>

                  <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: activeFilterCount > 0 ? GREEN : DARK
        }}>
                    Filters
                  </p>

                  {activeFilterCount > 0 && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                borderRadius: "9999px",
                alignItems: "center",
                justifyContent: "center",
                width: "22px",
                height: "22px",
                backgroundColor: GREEN
            }}>
                      <p style={{
                fontFamily: "Parkinsans",
                fontSize: "11px",
                fontWeight: "700",
                color: WHITE
            }}>
                        {activeFilterCount}
                      </p>
                    </div>)}
                </div>
              </button>
            </div>

            {/* Active filters */}

            {activeFilterCount > 0 && (<div style={{
                display: "flex",
                flexDirection: "row",
                gap: "4px",
                alignItems: "center",
                flexWrap: "wrap"
            }}>
                <span style={{
                fontFamily: "Parkinsans",
                color: MUTED
            }}>Active filters:</span>

                {statusFilter !== "All" && (<span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                    flexShrink: "0",
                    backgroundColor: LIGHT_GREEN,
                    color: GREEN,
                    fontFamily: "Parkinsans",
                    fontSize: "13px",
                    padding: "4px 10px"
                }}>{statusFilter}</span>)}

                {dateFilter !== "All" && (<span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                    flexShrink: "0",
                    backgroundColor: LIGHT_GREEN,
                    color: GREEN,
                    fontFamily: "Parkinsans",
                    fontSize: "13px",
                    padding: "4px 10px"
                }}>{dateFilter === "Recent" ? "Last 7 Days" : "Older Orders"}</span>)}

                {paymentFilter !== "All" && (<span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                    flexShrink: "0",
                    backgroundColor: LIGHT_GREEN,
                    color: GREEN,
                    fontFamily: "Parkinsans",
                    fontSize: "13px",
                    padding: "4px 10px"
                }}>{paymentFilter}</span>)}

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
                  <p style={{
                fontFamily: "Parkinsans",
                fontSize: "13px",
                fontWeight: "600",
                color: RED
            }}>
                    Clear all
                  </p>
                </button>
              </div>)}

            <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

            {/* Results count */}

            <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
              <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
                {activeTab === "Complete" ? "Completed Orders" : "All Orders"}
              </p>

              <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>
                {filteredOrders.length}{" "}
                {filteredOrders.length === 1 ? "order" : "orders"} found
              </span>
            </div>

            {/* Orders list */}

            {filteredOrders.length > 0 ? (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "16px"
            }}>
                {filteredOrders.map((order) => (<OrderCard key={order.id} order={order}/>))}
              </div>) : (<EmptyOrders onClear={clearFilters}/>)}
          </div>
        </div>
      </div>

      {/* Your library Drawer component */}

      <OrderFilterDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} status={statusFilter} date={dateFilter} payment={paymentFilter} onStatusChange={setStatusFilter} onDateChange={setDateFilter} onPaymentChange={setPaymentFilter} onClear={clearFilters} onApply={() => setDrawerVisible(false)}/>
    </div>);
}
