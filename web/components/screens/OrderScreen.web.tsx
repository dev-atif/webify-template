import React, { useMemo, useState } from "react";
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../theme.web";
type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";
type Order = {
    id: string;
    date: string;
    status: OrderStatus;
    total: string;
    items: number;
    productName: string;
    productImage: string;
};
const initialOrders: Order[] = [
    {
        id: "ORD-2026-001",
        date: "24 Dec 2026",
        status: "Delivered",
        total: "$185.00",
        items: 2,
        productName: "Puffer Jacket",
        productImage: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500",
    },
    {
        id: "ORD-2026-002",
        date: "20 Dec 2026",
        status: "Processing",
        total: "$92.50",
        items: 1,
        productName: "Puffer Jacket",
        productImage: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500",
    },
    {
        id: "ORD-2026-003",
        date: "15 Dec 2026",
        status: "Shipped",
        total: "$85.50",
        items: 1,
        productName: "Pansuit",
        productImage: "https://images.unsplash.com/photo-1664893876000-9c2c980860fc?w=500",
    },
];
const filters = [
    "All",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
] as const;
type OrderFilter = (typeof filters)[number];
const statusColors: Record<OrderStatus, string> = {
    Processing: "#FFB86B",
    Shipped: "#89BFFF",
    Delivered: "#8FE3C4",
    Cancelled: "#FF8A80",
};
type OrdersScreenProps = {
    nav: BottomTabNavHelper;
};
function OrderCard({ order }: {
    order: Order;
}) {
    const { bg, text, border } = useTheme();
    const statusColor = statusColors[order.status];
    return (<article style={{
        backgroundColor: bg.surface,
        borderRadius: "12px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: border.default,
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        padding: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px"
    }}>
        {/* Order Header */}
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
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
              Order ID
            </p>
            <h2 style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.primary
    }}>
              #{order.id}
            </h2>
          </div>

          <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        fontWeight: "600",
        whiteSpace: "nowrap",
        flexShrink: "0",
        backgroundColor: `${statusColor}18`,
        color: statusColor,
        fontFamily: "Parkinsans",
        fontSize: "13px",
        padding: "4px 10px"
    }}>{order.status}</span>
        </div>

        {/* Product Information */}
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "24px",
        alignItems: "center"
    }}>
          <img src={order.productImage} style={{
        objectFit: "cover",
        width: 76,
        height: 88,
        borderRadius: 10
    }}/>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        flex: 1
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.primary
    }}>
              {order.productName}
            </h1>

            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.secondary
    }}>
              {order.items}
              {order.items === 1 ? "Item" : "Items"}
            </p>

            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
              Ordered on {order.date}
            </p>
          </div>
        </div>

        {/* Order Footer */}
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
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
              Total Amount
            </p>

            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        color: text.brand
    }}>
              {order.total}
            </h1>
          </div>

          <button style={{
        backgroundColor: "transparent",
        color: text.primary,
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: border.strong,
        padding: "6px 12px",
        fontSize: "14px",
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
            View Details
          </button>
        </div>
      </div>
    </article>);
}
export default function OrdersScreen({ nav }: OrdersScreenProps) {
    const { bg, text, border } = useTheme();
    const [selectedFilter, setSelectedFilter] = useState<OrderFilter>("All");
    const filteredOrders = useMemo(() => {
        if (selectedFilter === "All") {
            return initialOrders;
        }
        return initialOrders.filter((order) => order.status === selectedFilter);
    }, [selectedFilter]);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        flex: 1,
        width: "100%"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
        {/* Header */}
        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        color: text.primary
    }}>
              My Orders
            </h1>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.secondary
    }}>
              Track and manage your purchases
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "20px"
    }}>
          <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "12px"
    }}>
            <article style={{
        backgroundColor: bg.surface,
        borderRadius: "12px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: border.default,
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        padding: "16px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
                  Total Orders
                </p>
                <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        color: text.primary
    }}>
                  {initialOrders.length}
                </h1>
              </div>
            </article>

            <article style={{
        backgroundColor: bg.surface,
        borderRadius: "12px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: border.default,
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        padding: "16px"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
                  Delivered
                </p>
                <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        color: text.brand
    }}>
                  {initialOrders.filter((order) => order.status === "Delivered").length}
                </h1>
              </div>
            </article>
          </div>
        </div>

        {/* Filters */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
          <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        color: text.primary
    }}>
            Recent Orders
          </h1>

          <div style={{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
        overflowX: "auto",
        alignItems: "center",
        scrollbarWidth: "none",
        gap: "8px",
        paddingTop: "20px"
    }}>{filters.map(filter => {
        const active = selectedFilter === filter;
        return <button onClick={() => setSelectedFilter(filter)} style={{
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
        }} key={filter}>
                  <span style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "9999px",
            fontWeight: "600",
            whiteSpace: "nowrap",
            flexShrink: "0",
            backgroundColor: active ? text.brand : bg.surface,
            color: active ? "white" : text.secondary,
            fontFamily: "Parkinsans",
            fontSize: "13px",
            padding: "4px 10px"
        }}>{filter}</span>
                </button>;
    })}</div>
        </div>

        {/* Orders List */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "20px"
    }}>
          {filteredOrders.length > 0 ? (filteredOrders.map((order) => (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            marginBottom: "10px"
        }}>
                <OrderCard key={order.id} order={order}/>
              </div>))) : (<article style={{
            backgroundColor: bg.surface,
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: border.default,
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "16px"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            alignItems: "center"
        }}>
                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.primary
        }}>
                  No orders found
                </h1>
                <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: text.secondary
        }}>
                  You don't have any {selectedFilter.toLowerCase()} orders.
                </p>
                <button onClick={() => setSelectedFilter("All")} style={{
            backgroundColor: "#C99570",
            color: "#000000",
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
            flexShrink: "0",
            fontFamily: "Parkinsans"
        }}>
                  View All Orders
                </button>
              </div>
            </article>)}
        </div>

        {/* Continue Shopping */}
        <button onClick={() => nav.switchTab("home")} style={{
        backgroundColor: text.brand,
        color: "#ffffff",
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
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
          Continue Shopping
        </button>
      </div>
    </div>);
}
