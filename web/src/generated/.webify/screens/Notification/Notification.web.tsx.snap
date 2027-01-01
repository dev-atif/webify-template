import React, { useMemo, useState } from "react";
function __WebifyTabs(__props: any) {
  const { tabs = [], activeTab, onChange, variant = "fixed", equalWidth = false, centered = false, activeBg = "#174d32", inactiveBg = "#f3f4f6", activeText = "#174d32", inactiveText = "#64748b", radius = "8px", fontFamily = "inherit" } = __props;
  const [internalTab, setInternalTab] = React.useState(tabs[0]?.id ?? "");
  const current = activeTab !== undefined ? activeTab : internalTab;
  const isPills = variant === "pills";
  const isScrollable = variant === "scrollable";
  const selectTab = (id: string) => {
    if (activeTab === undefined) setInternalTab(id);
    onChange?.(id);
  };
  return (
    <div role="tablist" style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: centered ? "center" : "flex-start", gap: isPills ? "8px" : "0px", overflowX: isScrollable ? "auto" : "visible", borderBottom: isPills ? "none" : "1px solid #e5e7eb", width: "100%" }}>
      {tabs.map((tab: any) => {
        const active = tab.id === current;
        return (
          <button key={tab.id} type="button" role="tab" aria-selected={active} disabled={tab.disabled} onClick={() => !tab.disabled && selectTab(tab.id)} style={{ flex: equalWidth ? 1 : undefined, padding: isPills ? "8px 14px" : "10px 14px", borderRadius: isPills ? radius : "0px", border: "none", borderBottom: !isPills ? (active ? ("2px solid " + activeText) : "2px solid transparent") : "none", backgroundColor: isPills ? (active ? activeBg : inactiveBg) : "transparent", color: active ? (isPills ? activeText : activeText) : inactiveText, fontFamily, fontWeight: active ? "600" : "500", fontSize: "14px", cursor: tab.disabled ? "not-allowed" : "pointer", opacity: tab.disabled ? 0.45 : 1, whiteSpace: "nowrap", transition: "all 0.15s ease" }}>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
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
const BLUE = "#3478C8";
type NotificationCategory = "Orders" | "Offers" | "Payments" | "Updates";
type NotificationType = {
    id: string;
    title: string;
    message: string;
    category: NotificationCategory;
    time: string;
    date: string;
    read: boolean;
};
const initialNotifications: NotificationType[] = [
    {
        id: "1",
        title: "Order confirmed!",
        message: "Your order #PH-2027-001248 has been successfully confirmed. We are preparing your items.",
        category: "Orders",
        time: "10:45 AM",
        date: "Today",
        read: false,
    },
    {
        id: "2",
        title: "Special offer just for you!",
        message: "Get 20% off on selected vitamins and supplements. Shop now and save more.",
        category: "Offers",
        time: "09:30 AM",
        date: "Today",
        read: false,
    },
    {
        id: "3",
        title: "Payment pending",
        message: "Your order payment is currently pending. You can complete your payment when your order arrives.",
        category: "Payments",
        time: "Yesterday",
        date: "Yesterday",
        read: false,
    },
    {
        id: "4",
        title: "Your order is on the way!",
        message: "Good news! Your order #PH-2027-001247 has been shipped and is on its way.",
        category: "Orders",
        time: "02:15 PM",
        date: "Yesterday",
        read: true,
    },
    {
        id: "5",
        title: "New products available",
        message: "Explore our latest healthcare products and discover new additions to our store.",
        category: "Updates",
        time: "11:20 AM",
        date: "Dec 30, 2026",
        read: true,
    },
    {
        id: "6",
        title: "Payment successful",
        message: "Your payment for order #PH-2027-001246 has been successfully received.",
        category: "Payments",
        time: "04:10 PM",
        date: "Dec 29, 2026",
        read: true,
    },
    {
        id: "7",
        title: "Weekend health deals",
        message: "Enjoy exclusive discounts on healthcare essentials this weekend.",
        category: "Offers",
        time: "09:00 AM",
        date: "Dec 28, 2026",
        read: true,
    },
];
const notificationTabs = [
    { id: "All", label: "All" },
    { id: "Unread", label: "Unread" },
    { id: "Read", label: "Read" },
];
const categories = ["All", "Orders", "Offers", "Payments", "Updates"];
type CategoryFilter = "All" | NotificationCategory;
type TabFilter = "All" | "Unread" | "Read";
function BellIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 21h4" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
    </svg>);
}
function PackageIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
      <path d="m3.5 8 8.5 5 8.5-5M12 13v8M7.5 5.5l9 5" stroke={color} strokeWidth={1.7} strokeLinejoin="round"/>
    </svg>);
}
function GiftIcon({ size = 22, color = ORANGE, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 7H7.5a2.5 2.5 0 1 1 2.5-2.5V7ZM12 7h4.5A2.5 2.5 0 1 0 14 4.5V7Z" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function PaymentIcon({ size = 22, color = BLUE, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <RectPlaceholder />
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z" stroke={color} strokeWidth={1.7}/>
      <path d="M3 9h18M7 15h4" stroke={color} strokeWidth={1.7} strokeLinecap="round"/>
    </svg>);
}
function RectPlaceholder() {
    return null;
}
function UpdateIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.7}/>
      <path d="M12 8v5l3 2" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function CheckIcon({ size = 16, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m5 12 4 4L19 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function TrashIcon({ size = 17, color = RED, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 11v5m4-5v5" stroke={color} strokeWidth={1.7} strokeLinecap="round"/>
    </svg>);
}
function getCategoryStyle(category: NotificationCategory) {
    switch (category) {
        case "Orders":
            return {
                background: LIGHT_GREEN,
                color: GREEN,
                icon: <PackageIcon color={GREEN}/>,
            };
        case "Offers":
            return {
                background: "#FFF3E4",
                color: "#B96A12",
                icon: <GiftIcon color={ORANGE}/>,
            };
        case "Payments":
            return {
                background: "#EAF2FC",
                color: BLUE,
                icon: <PaymentIcon color={BLUE}/>,
            };
        case "Updates":
            return {
                background: "#F0F1F5",
                color: "#626A7A",
                icon: <UpdateIcon color="#626A7A"/>,
            };
    }
}
function NotificationCard({ notification, onPress, onToggleRead, }: {
    notification: NotificationType;
    onPress: () => void;
    onToggleRead: () => void;
}) {
    const style = getCategoryStyle(notification.category);
    return (<button onClick={onPress} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "16px",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: notification.read ? WHITE : "#F5FAF5",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "12px",
        width: "100%",
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "flex-start"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        alignItems: "center",
        justifyContent: "center",
        width: "46px",
        height: "46px",
        backgroundColor: style.background
    }}>
          {style.icon}
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px",
        flex: 1
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "600",
        color: DARK
    }}>
              {notification.title}
            </p>

            {!notification.read && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "9999px",
            width: "9px",
            height: "9px",
            backgroundColor: GREEN
        }}/>)}
          </div>

          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: MUTED
    }}>
            {notification.message}
          </p>

          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
              <span style={{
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
        fontSize: "11px",
        padding: "4px 10px"
    }}>{notification.category}</span>
              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{notification.time}</span>
            </div>

            <button onClick={onToggleRead} style={{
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
        color: "inherit"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
                {notification.read ? "Mark unread" : "Mark read"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </button>);
}
function EmptyNotifications() {
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "48px",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center",
        width: "100%"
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
        <BellIcon size={34} color={GREEN}/>
      </div>

      <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        No notifications found
      </h3>

      <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: MUTED,
        textAlign: "center"
    }}>
        You're all caught up. New notifications will appear here.
      </p>
    </div>);
}
export default function NotificationPage() {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeTab, setActiveTab] = useState<TabFilter>("All");
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
    const [search, setSearch] = useState("");
    const unreadCount = notifications.filter((item) => !item.read).length;
    const filteredNotifications = useMemo(() => {
        return notifications.filter((item) => {
            const matchesTab = activeTab === "All" ||
                (activeTab === "Unread" && !item.read) ||
                (activeTab === "Read" && item.read);
            const matchesCategory = activeCategory === "All" || item.category === activeCategory;
            const query = search.trim().toLowerCase();
            const matchesSearch = !query ||
                item.title.toLowerCase().includes(query) ||
                item.message.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);
            return matchesTab && matchesCategory && matchesSearch;
        });
    }, [notifications, activeTab, activeCategory, search]);
    const toggleRead = (id: string) => {
        setNotifications((previous) => previous.map((item) => item.id === id ? { ...item, read: !item.read } : item));
    };
    const markAllAsRead = () => {
        setNotifications((previous) => previous.map((item) => ({ ...item, read: true })));
    };
    const clearAllNotifications = () => {
        setNotifications([]);
    };
    const handleNotificationPress = (id: string) => {
        setNotifications((previous) => previous.map((item) => (item.id === id ? { ...item, read: true } : item)));
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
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
        gap: "24px"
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
        minWidth: "0px",
        gap: "2px"
    }}>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                Notifications
              </h2>

              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Stay updated with your activity</span>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        alignItems: "center",
        justifyContent: "center",
        width: "48px",
        height: "48px",
        backgroundColor: LIGHT_GREEN
    }}>
              <BellIcon size={24} color={GREEN}/>
            </div>
          </div>

          {/* Notification summary */}
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
        flex: 1,
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Total notifications</span>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                {notifications.length}
              </h2>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
        flex: 1,
        backgroundColor: WHITE,
        borderColor: BORDER,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Unread notifications</span>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                {unreadCount}
              </h2>
            </div>
          </div>

          {/* Search */}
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
            <input value={search} onChange={(e: any) => setSearch(e.target.value)} placeholder="Search notifications..." type="search" style={{
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        backgroundColor: WHITE,
        color: "#382B29",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        height: "48px",
        padding: "10px 14px 10px 36px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = "#174d32";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
          </div>

          {/* Tabs and actions */}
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
              <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                Your activity
              </h3>

              <button onClick={markAllAsRead} disabled={unreadCount === 0} style={{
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
        gap: "2px",
        alignItems: "center"
    }}>
                  <CheckIcon size={15} color={GREEN}/>
                  <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
                    Mark all read
                  </span>
                </div>
              </button>
            </div>

            <__WebifyTabs tabs={(notificationTabs || [])} activeTab={activeTab} onChange={id => setActiveTab(id as TabFilter)} variant={"fixed"} equalWidth={Boolean(true)} centered={Boolean(false)} activeBg={GREEN} inactiveBg={WHITE} activeText={DARK} inactiveText={DARK} radius={"8px"} fontFamily={"Parkinsans"}></__WebifyTabs>
          </div>

          {/* Inline category filters */}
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
              <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                Filter by category
              </h4>

              {activeCategory !== "All" && (<button onClick={() => setActiveCategory("All")} style={{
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
                    Clear filter
                  </span>
                </button>)}
            </div>

            <div style={{
        overflowX: "auto",
        display: "flex",
        flexDirection: "row"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        flexWrap: "wrap"
    }}>
                {categories.map((category) => {
            const selected = activeCategory === category;
            return (<button key={category} onClick={() => setActiveCategory(category as CategoryFilter)} style={{
                backgroundColor: selected ? GREEN : WHITE,
                color: selected ? WHITE : DARK,
                border: ((v: any) => (v === "secondary" || v === "outline") ? "1.5px solid #EAE5DF" : "none")(selected ? "primary" : "outline"),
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
                fontFamily: "Parkinsans",
                width: "100px",
                borderColor: selected ? GREEN : BORDER,
                borderWidth: "1.5px",
                borderStyle: "solid"
            }}>
                      {category}
                    </button>);
        })}
              </div>
            </div>
          </div>

          <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

          {/* Notification list */}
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
              <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                Recent notifications
              </h3>

              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                {filteredNotifications.length} results
              </span>
            </div>

            {filteredNotifications.length > 0 ? (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
                {filteredNotifications.map((notification) => (<NotificationCard key={notification.id} notification={notification} onPress={() => handleNotificationPress(notification.id)} onToggleRead={() => toggleRead(notification.id)}/>))}
              </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "12px",
            backgroundColor: WHITE,
            borderColor: BORDER,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
                <EmptyNotifications />
              </div>)}
          </div>

          {/* Clear notifications */}
          {notifications.length > 0 && (<>
              <hr color={BORDER} style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid " + BORDER
        }}/>

              <button onClick={clearAllNotifications} style={{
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
            borderRadius: "12px",
            borderColor: "#F2DCDC",
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
                <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center",
            justifyContent: "center"
        }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6"/>
                    <path d="M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                  <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: RED
        }}>
                    Clear all notifications
                  </p>
                </div>
              </button>
            </>)}
        </div>
      </div>
    </div>);
}
