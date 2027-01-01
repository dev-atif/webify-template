import React, { useState } from "react";
const Platform = { OS: "web", select: (obj: any) => (obj && "web" in obj ? obj.web : obj?.default) };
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
function __WebifyCalendar(__props: {
    value?: any;
    onChange?: (date: string) => void;
    [key: string]: any;
}) {
    const { value, onChange, minDate, maxDate, surface, headerColor, selectedDayColor, selectedTextColor, todayColor, todayTextColor, borderColor, textColor, mutedColor, defaultTodayBg, defaultTodayCol, radius, dayRadius, todayBorderColor } = __props;
    const parse = (v: any) => { const d = v ? new Date(v + (typeof v === "string" && v.length === 10 ? "T00:00:00" : "")) : new Date(); return isNaN(d.getTime()) ? new Date() : d; };
    const initial = parse(value);
    const [view, setView] = React.useState(() => ({ yr: initial.getFullYear(), mo: initial.getMonth() }));
    const yr = view.yr;
    const mo = view.mo;
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const firstDay = new Date(yr, mo, 1).getDay();
    const daysInMonth = new Date(yr, mo + 1, 0).getDate();
    const selIso = value ? String(value).slice(0, 10) : "";
    const today = new Date();
    const todayIso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    const startTs = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const minTs = minDate ? startTs(parse(minDate)) : null;
    const maxTs = maxDate ? startTs(parse(maxDate)) : null;
    const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) => i < firstDay ? null : i - firstDay + 1);
    return (<div className="webify-cal" style={{ width: "100%", backgroundColor: surface, borderRadius: radius, border: "1px solid " + borderColor, padding: "14px", boxSizing: "border-box", fontFamily: "inherit" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <button type="button" aria-label="Previous month" onClick={() => setView((p: any) => p.mo === 0 ? { yr: p.yr - 1, mo: 11 } : { yr: p.yr, mo: p.mo - 1 })} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid " + borderColor, backgroundColor: defaultTodayBg, color: defaultTodayCol, cursor: "pointer", fontWeight: "700" }}>‹</button>
        <span style={{ fontSize: "14px", fontWeight: "700", color: headerColor }}>{months[mo] + " " + yr}</span>
        <button type="button" aria-label="Next month" onClick={() => setView((p: any) => p.mo === 11 ? { yr: p.yr + 1, mo: 0 } : { yr: p.yr, mo: p.mo + 1 })} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid " + borderColor, backgroundColor: defaultTodayBg, color: defaultTodayCol, cursor: "pointer", fontWeight: "700" }}>›</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", textAlign: "center", marginBottom: "6px" }}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} style={{ fontSize: "11px", fontWeight: "600", color: mutedColor }}>{d}</span>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
        {cells.map((day, idx) => {
            if (!day)
                return <span key={"empty-" + idx}/>;
            const iso = yr + "-" + String(mo + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
            const ts = new Date(yr, mo, day).getTime();
            const dis = (minTs !== null && ts < minTs) || (maxTs !== null && ts > maxTs);
            const isSel = selIso === iso;
            const isToday = todayIso === iso;
            return (<button key={iso} type="button" disabled={dis} onClick={() => !dis && onChange?.(iso)} style={{ width: "32px", height: "32px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: dayRadius, border: isToday && !isSel ? ("1.5px solid " + todayBorderColor) : "none", backgroundColor: isSel ? selectedDayColor : isToday ? todayColor : "transparent", color: isSel ? selectedTextColor : isToday ? todayTextColor : textColor, fontSize: "12px", fontWeight: isSel || isToday ? "700" : "500", cursor: dis ? "not-allowed" : "pointer", opacity: dis ? 0.35 : 1 }}>{day}</button>);
        })}
      </div>
    </div>);
}
type BottomTabNavHelper = {
    push: (route: string, params?: Record<string, any>) => void;
    pop: () => void;
    popToTop: () => void;
    reset: (route: string, params?: Record<string, any>) => void;
    switchTab: (tabId: string) => void;
    canGoBack: boolean;
    currentRoute: string;
    params?: Record<string, any>;
    stackDepth: number;
};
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
            minWidth: "0px",
            alignItems: ((v: any) => v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "stretch"),
            justifyContent: ((v: any) => v === "between" ? "space-between" : v === "around" ? "space-around" : v === "evenly" ? "space-evenly" : v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "start"),
            width: "100%",
            height: isLargeScreen ? Math.max(height - 200, 0) : undefined
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            width: isLargeScreen ? 1100 : "100%"
        }}>
          <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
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
            minWidth: "0px"
        }}>
                <__WebifyCalendar value={selectedDate} onChange={setSelectedDate} minDate={undefined} maxDate={undefined} surface={bg.surface} headerColor={text.primary} selectedDayColor={colors.primary[500]} selectedTextColor={"#ffffff"} todayColor={colors.primary[500]} todayTextColor={((bg: any) => {
            const h = String(bg || "").replace("#", "");
            if (/^[0-9a-fA-F]{6}$/.test(h)) {
                const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
                return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 0.5 ? "#ffffff" : "#07335d";
            }
            return "#07335d";
        })(colors.primary[500])} borderColor={"#EAE5DF"} textColor={"#382B29"} mutedColor={"#988f8c"} defaultTodayBg={"#ebf1f6"} defaultTodayCol={"#07335d"} radius={"12px"} dayRadius={"9999px"} todayBorderColor={"#0b4b89"}/>
              </div>

              {/* Available time and options */}
              <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "48px",
            width: "100%"
        }}>
                <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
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
            width: "100%",
            minWidth: "0px",
            maxWidth: "100%",
            boxSizing: "border-box",
            gap: "8px",
            overflowX: "auto",
            overflowY: "hidden",
            alignItems: "stretch",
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
                    minWidth: "0px",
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
                    minWidth: "0px",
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
            minWidth: "0px",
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
            cursor: "pointer",
            opacity: 1,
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
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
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
            minWidth: "0px",
            padding: "24px",
            alignItems: "center",
            width: "100%"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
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
