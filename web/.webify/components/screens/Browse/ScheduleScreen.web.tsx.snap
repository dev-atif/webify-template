import React, { useState } from "react";
const Platform = { OS: "web", select: (obj: any) => (obj && "web" in obj ? obj.web : obj?.default) };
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
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
const availableTimes = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
];
export default function ScheduleScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { bg, colors, text, border } = useTheme();
    const { width, height } = useWindowDimensions();
    const isLargeScreen = Platform.OS === "web" && width >= 763;
    const [selectedDate, setSelectedDate] = useState("2026-12-30");
    const [selectedTime, setSelectedTime] = useState("10:00 AM");
    const [pickupDelivery, setPickupDelivery] = useState(true);
    const unavailableTimes = ["12:00 PM"];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        marginTop: "20px",
        borderRadius: "12px",
        backgroundColor: bg.surface
    }}>
      {/* MAIN SCHEDULE CONTENT */}
      <div width="100%" height={isLargeScreen ? Math.max(height - 200, 0) : undefined} style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        alignItems: ((v: any) => v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "stretch"),
        justifyContent: ((v: any) => v === "between" ? "space-between" : v === "around" ? "space-around" : v === "evenly" ? "space-evenly" : v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "start"),
        width: "100%",
        height: isLargeScreen ? Math.max(height - 200, 0) : undefined
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: isLargeScreen ? 1100 : "100%"
    }}>
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isLargeScreen ? "lg" : "none"),
        gap: "16px",
        width: "100%"
    }}>
            {/* Back button */}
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
              <ChevronLeftIcon color={text.primary}/>
            </button>

            {/* Calendar and scheduling options */}
            <__WebifyGrid columns={{ base: 1, lg: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "24px"
    }}>
              {/* Calendar */}
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
                <div className="webify-cal" style={{
        width: "100%",
        backgroundColor: bg.surface,
        borderRadius: "12px",
        border: "1px solid #EAE5DF",
        padding: "14px",
        boxSizing: "border-box",
        fontFamily: "inherit"
    }}>
      {(() => {
        const parsed = selectedDate ? new Date(selectedDate + (String(selectedDate).length === 10 ? "T00:00:00" : "")) : new Date();
        const safe = isNaN(parsed.getTime()) ? new Date() : parsed;
        const yr = safe.getFullYear();
        const mo = safe.getMonth();
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const firstDay = new Date(yr, mo, 1).getDay();
        const daysInMonth = new Date(yr, mo + 1, 0).getDate();
        const selIso = selectedDate ? String(selectedDate).slice(0, 10) : "";
        const today = new Date();
        const todayIso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
        const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) => i < firstDay ? null : i - firstDay + 1);
        return (<>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <button type="button" aria-label="Previous month" onClick={() => {
            const prev = new Date(yr, mo - 1, 1);
            const iso = prev.getFullYear() + "-" + String(prev.getMonth() + 1).padStart(2, "0") + "-01";
            (setSelectedDate)(iso);
        }} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid #EAE5DF", backgroundColor: "#ebf1f6", color: "#07335d", cursor: "pointer", fontWeight: "700" }}>‹</button>
              <span style={{ fontSize: "14px", fontWeight: "700", color: text.primary }}>{months[mo] + " " + yr}</span>
              <button type="button" aria-label="Next month" onClick={() => {
            const next = new Date(yr, mo + 1, 1);
            const iso = next.getFullYear() + "-" + String(next.getMonth() + 1).padStart(2, "0") + "-01";
            (setSelectedDate)(iso);
        }} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid #EAE5DF", backgroundColor: "#ebf1f6", color: "#07335d", cursor: "pointer", fontWeight: "700" }}>›</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", textAlign: "center", marginBottom: "6px" }}>
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (<span key={d} style={{ fontSize: "11px", fontWeight: "600", color: "#988f8c" }}>{d}</span>))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
              {cells.map((day, idx) => {
            if (!day)
                return <span key={"empty-" + idx}/>;
            const iso = yr + "-" + String(mo + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
            const isSel = selIso === iso;
            const isToday = todayIso === iso;
            return (<button key={iso} type="button" onClick={() => { (setSelectedDate)(iso); }} style={{
                width: "32px",
                height: "32px",
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9999px",
                border: isToday && !isSel ? "1.5px solid #0b4b89" : "none",
                backgroundColor: isSel ? (colors.primary[500]) : isToday ? (colors.primary[500]) : "transparent",
                color: isSel ? ("#ffffff") : isToday ? (((bg: any) => { const h = String(bg || "").replace("#", ""); if (/^[0-9a-fA-F]{6}$/.test(h)) {
                    const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
                    return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 0.5 ? "#ffffff" : "#07335d";
                } return "#07335d"; })(colors.primary[500])) : "#382B29",
                fontSize: "12px",
                fontWeight: isSel || isToday ? "700" : "500",
                cursor: "pointer"
            }}>{day}</button>);
        })}
            </div>
          </>);
    })()}
    </div>
              </div>

              {/* Available time and options */}
              <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "48px",
        width: "100%"
    }}>
                <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px",
        width: "100%"
    }}>
                  <h4 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
                    Available Time
                  </h4>

                  <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
        overflowX: "auto",
        alignItems: "center",
        scrollbarWidth: "none"
    }}>{availableTimes.map(time => {
        const selected = selectedTime === time;
        const unavailable = unavailableTimes.includes(time);
        return <button disabled={unavailable} onClick={() => setSelectedTime(time)} style={{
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
        }} key={time}>
                          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            paddingLeft: "8px",
            paddingRight: "8px",
            paddingTop: "8px",
            paddingBottom: "8px",
            borderRadius: "9999px",
            alignItems: "center",
            width: "125px",
            backgroundColor: selected ? colors.primary[500] : bg.surface,
            borderColor: selected ? colors.primary[500] : border.default,
            borderWidth: "1px",
            borderStyle: "solid"
        }}>
                            <span style={{
            fontFamily: "Parkinsans",
            color: selected
                ? colors.light
                : unavailable
                    ? text.secondary
                    : text.brand
        }}>
                              {time.replace(" ", "\u00A0")}
                            </span>
                          </div>
                        </button>;
    })}</div>
                </div>

                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
                  <h4 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
                    Option
                  </h4>

                  <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                    <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>Use pickup and delivery</p>

                    <label style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "12px",
        width: "auto",
        cursor: false ? "not-allowed" : "pointer",
        opacity: false ? 0.5 : 1,
        userSelect: "none"
    }}>
      
      <input type="checkbox" role="switch" aria-checked={pickupDelivery} checked={pickupDelivery} disabled={false} onChange={e => ((setPickupDelivery) as any)?.(e.target.checked)} style={{ display: "none" }}/>
      <span style={{
        width: "44px",
        height: "24px",
        borderRadius: "12px",
        backgroundColor: pickupDelivery ? ("#0b4b89") : ("#cbd5e1"),
        transition: "background-color 0.2s ease",
        position: "relative",
        display: "inline-block",
        flexShrink: 0
    }}>
        <span style={{
        width: "18px",
        height: "18px",
        borderRadius: "9px",
        backgroundColor: "#ffffff",
        position: "absolute",
        top: "3px",
        left: pickupDelivery ? "23px" : "3px",
        transition: "left 0.2s ease",
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.2)"
    }}/>
      </span>
    </label>
                  </div>

                  <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
                </div>
              </div>
            </__WebifyGrid>
          </div>
        </div>
      </div>

      {/* NEXT BUTTON */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        alignItems: "center",
        width: "100%"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: isLargeScreen ? "30%" : "100%"
    }}>
          <button onClick={() => {
            nav.push("ReviewBookingScreen");
        }} style={{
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
            Next
          </button>
        </div>
      </div>
    </div>);
}
