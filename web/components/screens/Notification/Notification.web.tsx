import React, { useState } from "react";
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
import { useTheme } from "../../../theme.web";
type NotificationItem = {
    id: string;
    type: "booking" | "offer";
    title: string;
    message: string;
    time: string;
};
type NotificationFilter = "all" | "booking" | "offer";
const notifications: NotificationItem[] = [
    {
        id: "1",
        type: "booking",
        title: "Newburgh Auto Spa",
        message: "Your booking has been approved by ....",
        time: "34 minutes ago",
    },
    {
        id: "2",
        type: "booking",
        title: "Blauvelt Auto Spa",
        message: "Your order is still in Process",
        time: "2 hours ago",
    },
    {
        id: "3",
        type: "booking",
        title: "LMC Car Wash & Lube",
        message: "Your order is not approved by LMC C....",
        time: "4 hours ago",
    },
    {
        id: "4",
        type: "offer",
        title: "Offers",
        message: "Get additional Discounts when you b....",
        time: "A day ago",
    },
    {
        id: "5",
        type: "booking",
        title: "Xclusive Car Spa",
        message: "Your order has been Canceled",
        time: "2 days ago",
    },
    {
        id: "6",
        type: "booking",
        title: "Hand Car Wash",
        message: "Your order is still in Process",
        time: "4 days ago",
    },
    {
        id: "7",
        type: "offer",
        title: "Offers",
        message: "30% discount for 10th customer in ....",
        time: "34 minutes ago",
    },
];
function FilterIcon({ color }: {
    color: string;
}) {
    return (<svg width={22} height={22} viewBox="0 0 24 24">
      <path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" fill={color}/>
    </svg>);
}
function MoreIcon({ color }: {
    color: string;
}) {
    return (<svg width={24} height={24} viewBox="0 0 24 24">
      <circle cx={5} cy={12} r={2} fill={color}/>
      <circle cx={12} cy={12} r={2} fill={color}/>
      <circle cx={19} cy={12} r={2} fill={color}/>
    </svg>);
}
function NotificationIcon({ type, backgroundColor, }: {
    type: "booking" | "offer";
    backgroundColor: string;
}) {
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            borderRadius: "8px",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            backgroundColor: backgroundColor
        }}>
      {type === "offer" ? (<svg width={25} height={25} viewBox="0 0 24 24">
          <path d="M12 2.8 14.2 4l2.5-.1 1.1 2.2 2.2 1.1-.1 2.5 1.2 2.3-1.2 2.2.1 2.5-2.2 1.1-1.1 2.2-2.5-.1-2.2 1.2-2.3-1.2-2.5.1-1.1-2.2-2.2-1.1.1-2.5L2.8 12l1.2-2.3-.1-2.5 2.2-1.1 1.1-2.2 2.5.1L12 2.8Z" fill="white"/>
          <path d="M9 9h.01M15 15h.01M15 9l-6 6" stroke={backgroundColor} strokeWidth={1.7} strokeLinecap="round"/>
        </svg>) : (<svg width={25} height={25} viewBox="0 0 24 24">
          <path d="M5 14.5 6.6 8h10.8l1.6 6.5V19h-2v-2H7v2H5v-4.5Z" stroke="white" strokeWidth={1.6} strokeLinejoin="round" fill="none"/>
          <path d="M7 8 8.5 5h7L17 8M7 12h.01M17 12h.01M9 14h6" stroke="white" strokeWidth={1.6} strokeLinecap="round"/>
          <path d="M9 3v1M15 3v1" stroke="white" strokeWidth={1.6} strokeLinecap="round"/>
        </svg>)}
    </div>);
}
function NotificationRow({ item, primaryColor, secondaryColor, text, }: {
    item: NotificationItem;
    primaryColor: string;
    secondaryColor: string;
    text: any;
}) {
    return (<button onClick={() => console.log("Selected notification:", item.id)} style={{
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
            color: "inherit",
            width: "100%"
        }}>
      <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "8px",
            paddingBottom: "8px",
            gap: "16px",
            alignItems: "center",
            width: "100%"
        }}>
        <NotificationIcon type={item.type} backgroundColor={item.type === "offer" ? secondaryColor : primaryColor}/>

        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "0px",
            flex: 1
        }}>
          <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>{item.title}</span>

          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: text.primary,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
        }}>
            {item.message}
          </p>

          <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>{item.time}</span>
        </div>
      </div>
    </button>);
}
export default function NotificationsScreen() {
    const { bg, text, border, colors } = useTheme();
    const [selectedFilter, setSelectedFilter] = useState<NotificationFilter>("all");
    const filteredNotifications = notifications.filter((item) => {
        if (selectedFilter === "all")
            return true;
        return item.type === selectedFilter;
    });
    const primaryColor = colors.primary[500];
    const secondaryColor = colors.secondary[500];
    const selectedFilterLabel = selectedFilter === "all"
        ? "All Notifications"
        : selectedFilter === "booking"
            ? "Bookings"
            : "Offers";
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            backgroundColor: bg.surface
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1,
            backgroundColor: bg.surface
        }}>
        <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            paddingLeft: "16px",
            paddingRight: "16px",
            paddingTop: "8px",
            paddingBottom: "16px",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingBottom: "8px"
        }}>
            <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "28px",
            color: text.primary
        }}>
              Notifications
            </h1>
          </div>
          {/* Filter menu */}
          <details className="webify-menu custom-select-popover" onToggle={e => {
            const d = e.currentTarget;
            const m = d.querySelector("[role=\"menu\"]") as HTMLElement | null;
            if (d.open && m) {
                m.style.left = "0";
                m.style.right = "auto";
                const r = m.getBoundingClientRect();
                if (r.right > window.innerWidth - 8) {
                    m.style.left = "auto";
                    m.style.right = "0";
                }
            }
        }} style={{
            position: "relative",
            display: "inline-block"
        }}>
            <summary style={{
            listStyle: "none",
            cursor: "pointer",
            display: "inline-flex",
            outline: "none"
        }}>
          <span style={{
            display: "inline-flex",
            pointerEvents: "none"
        }}>{<button style={{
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
                <FilterIcon color={text.primary}/>
              </button>}</span>
        </summary>
            <div role="menu" style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: "0",
            minWidth: "190px",
            maxWidth: "calc(100vw - 24px)",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #EAE5DF",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12)",
            padding: "6px",
            zIndex: 1050,
            display: "flex",
            flexDirection: "column",
            gap: "2px"
        }}>
            <button type="button" role="menuitem" disabled={false} onClick={e => {
            (() => setSelectedFilter("all"))();
            e.currentTarget.closest("details")?.removeAttribute("open");
        }} style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "8px 10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "transparent",
            color: "#382B29",
            fontSize: "13px",
            fontWeight: "500",
            fontFamily: "inherit",
            cursor: "pointer",
            opacity: 1,
            textAlign: "left"
        }}>
      <span>{"All Notifications"}</span>
      {selectedFilter === "all" ? "\u2713" : undefined}
    </button>

            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "4px 0" }}/>

            <button type="button" role="menuitem" disabled={false} onClick={e => {
            (() => setSelectedFilter("booking"))();
            e.currentTarget.closest("details")?.removeAttribute("open");
        }} style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "8px 10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "transparent",
            color: "#382B29",
            fontSize: "13px",
            fontWeight: "500",
            fontFamily: "inherit",
            cursor: "pointer",
            opacity: 1,
            textAlign: "left"
        }}>
      <span>{"Bookings"}</span>
      {selectedFilter === "booking" ? "\u2713" : undefined}
    </button>

            <button type="button" role="menuitem" disabled={false} onClick={e => {
            (() => setSelectedFilter("offer"))();
            e.currentTarget.closest("details")?.removeAttribute("open");
        }} style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "8px 10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "transparent",
            color: "#382B29",
            fontSize: "13px",
            fontWeight: "500",
            fontFamily: "inherit",
            cursor: "pointer",
            opacity: 1,
            textAlign: "left"
        }}>
      <span>{"Offers"}</span>
      {selectedFilter === "offer" ? "\u2713" : undefined}
    </button>
          </div>
          </details>
        </div>

        {/* Heading */}

        {/* Current filter */}
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingLeft: "16px",
            paddingRight: "16px",
            paddingBottom: "4px"
        }}>
          <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>{selectedFilterLabel}</span>
        </div>

        {/* Notification list */}
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            marginTop: "20px",
            gap: "0px",
            flex: 1
        }}>
          {filteredNotifications.length > 0 ? (filteredNotifications.map((item, index) => (<div key={item.id} style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "24px",
                width: "100%"
            }}>
                <div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                paddingLeft: "16px",
                paddingRight: "16px"
            }}>
                  <NotificationRow item={item} primaryColor={primaryColor} secondaryColor={secondaryColor} text={text}/>
                </div>

                
              </div>))) : (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "8px",
                alignItems: "center",
                justifyContent: "center",
                flex: 1
            }}>
              <h1 style={{
                fontFamily: "Parkinsans",
                fontSize: "18px",
                color: text.primary
            }}>
                No notifications found
              </h1>

              <p style={{
                fontFamily: "Parkinsans",
                color: text.secondary
            }}>
                There are no notifications in this category.
              </p>

              <button onClick={() => setSelectedFilter("all")} style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                padding: "16px",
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
                fontWeight: "600",
                color: colors.primary[500]
            }}>
                  Show all notifications
                </p>
              </button>
            </div>)}
        </div>
      </div>
    </div>);
}
