import React, { useState } from "react";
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
        if (card) card.style.display = "none";
      }
    });
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      document.querySelectorAll("details.custom-select-popover[open], details.custom-calendar-details[open], details.custom-time-details[open]").forEach(function (el) {
        el.removeAttribute("open");
      });
      document.querySelectorAll(".webify-popover-card").forEach(function (card: any) {
        if (card?.style) card.style.display = "none";
      });
    }
  }, true);
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
type IconName = "location" | "car" | "suv" | "truck" | "calendar" | "search" | "booking" | "heart" | "bell" | "user" | "check";
type SvgIconProps = {
    name: IconName;
    size?: number;
    color?: string;
    filled?: boolean;
};
const SvgIcon = ({ name, size = 24, color = "#888888", filled = false, }: SvgIconProps) => {
    const common = {
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        fill: "none",
    };
    const icons: Record<IconName, React.ReactNode> = {
        location: (<>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" {...common} fill={color}/>
        <circle cx="12" cy="10" r="2.5" fill="#FFFFFF" stroke="none"/>
      </>),
        car: (<>
        <path d="M3 14.5 5 9.5c.5-1.2 1.3-1.8 2.7-1.8h8.6c1.4 0 2.2.6 2.7 1.8l2 5" {...common}/>
        <path d="M2.5 14.5h19v4h-19z" {...common}/>
        <circle cx="6.5" cy="18.5" r="1.5" {...common}/>
        <circle cx="17.5" cy="18.5" r="1.5" {...common}/>
        <path d="M7 8l2 4h6l2-4" {...common}/>
      </>),
        suv: (<>
        <path d="M2.5 14.5 4 9h12l3 5.5" {...common}/>
        <path d="M2.5 14.5h19v4h-19z" {...common}/>
        <path d="M6 9V6.5h8L17 9" {...common}/>
        <circle cx="6.5" cy="18.5" r="1.5" {...common}/>
        <circle cx="17.5" cy="18.5" r="1.5" {...common}/>
      </>),
        truck: (<>
        <path d="M2 6h12v12H2z" {...common}/>
        <path d="M14 10h5l3 4v4h-8z" {...common}/>
        <circle cx="6" cy="18.5" r="1.5" {...common}/>
        <circle cx="18" cy="18.5" r="1.5" {...common}/>
        <path d="M17 10v4h5" {...common}/>
      </>),
        calendar: (<>
        <rect x="3" y="5" width="18" height="16" rx="2" {...common}/>
        <path d="M7 3v4M17 3v4M3 10h18" {...common}/>
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" {...common}/>
      </>),
        search: (<>
        <circle cx="10.5" cy="10.5" r="7.5" {...common}/>
        <path d="m16 16 5 5" {...common}/>
      </>),
        booking: (<>
        <rect x="5" y="3" width="14" height="18" rx="1.5" {...common}/>
        <path d="M8 7h8M8 11h8M8 15h3M8 18h8" {...common}/>
      </>),
        heart: (<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" {...common} fill={filled ? color : "none"}/>),
        bell: (<>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" {...common} fill={filled ? color : "none"}/>
        <path d="M10 21h4" {...common}/>
      </>),
        user: (<>
        <circle cx="12" cy="8" r="4" {...common} fill={filled ? color : "none"}/>
        <path d="M4 21a8 8 0 0 1 16 0" {...common} fill={filled ? color : "none"}/>
      </>),
        check: <path d="m5 12 4 4L19 6" {...common} strokeWidth={2.5}/>,
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {icons[name]}
    </svg>);
};
const VEHICLES = [
    {
        id: "regular",
        name: "Regular Car",
        price: "$10",
        icon: "car" as const,
    },
    {
        id: "suv",
        name: "SUV",
        price: "$12",
        icon: "suv" as const,
    },
    {
        id: "truck",
        name: "Truck",
        price: "$15",
        icon: "truck" as const,
    },
];
const MAP_IMAGE = "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=85";
export default function BrowseScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 768;
    const { colors, text, bg } = useTheme();
    const [selectedVehicle, setSelectedVehicle] = useState("regular");
    const [location] = useState("Brooklyn, New York City");
    const [treatment, setTreatment] = useState("");
    const [date, setDate] = useState("");
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "25px",
        gap: "8px",
        borderRadius: "12px",
        backgroundColor: bg.surface
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        padding: "8px",
        gap: "16px",
        alignItems: "center"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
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
            <input placeholder={location} type="search" style={{
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        backgroundColor: "#ffffff",
        color: "#382B29",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        padding: "10px 14px 10px 36px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }}/>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        display: "flex",
        flexDirection: "row",
        paddingLeft: "8px",
        paddingRight: "8px",
        gap: "4px"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: "53%"
    }}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      
      <details className="custom-select-popover" style={{ position: "relative", width: "100%" }} onToggle={e => {
        const d = e.currentTarget;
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
          <span style={{ color: treatment ? "#382B29" : "#988f8c" }}>{([
        { label: "All Treatments", value: "All treatments" },
        { label: "Full Wash", value: "Full Wash" },
        { label: "Exterior Wash", value: "Exterior Wash" },
        { label: "Interior Wash", value: "Interior Wash" },
        { label: "Premium Wash", value: "Premium Wash" },
    ] || []).find((o: any) => o.value === treatment)?.label || "Treatment Type"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0b4b89" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </summary>
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, zIndex: 50, backgroundColor: "#ffffff", border: "1.5px solid #EAE5DF", borderRadius: "8px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)", overflow: "hidden", padding: "4px", boxSizing: "border-box" }}>
          {([
        { label: "All Treatments", value: "All treatments" },
        { label: "Full Wash", value: "Full Wash" },
        { label: "Exterior Wash", value: "Exterior Wash" },
        { label: "Interior Wash", value: "Interior Wash" },
        { label: "Premium Wash", value: "Premium Wash" },
    ] || []).map((option: any) => {
        const isSelected = option.value === treatment;
        return (<div key={option.value} role="option" aria-selected={isSelected} onClick={e => {
            const d = e.currentTarget.closest("details");
            if (d)
                d.removeAttribute("open");
            const val = option.value;
            (setTreatment)?.(val);
        }} onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = "#ebf1f6";
            e.currentTarget.style.color = "#0b4b89";
        }} onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = isSelected ? "#ebf1f6" : "transparent";
            e.currentTarget.style.color = isSelected ? "#0b4b89" : "#382B29";
        }} style={{
            height: "40px",
            minHeight: "40px",
            padding: "10px 14px",
            borderRadius: "6px",
            cursor: "pointer",
            backgroundColor: isSelected ? "#ebf1f6" : "transparent",
            color: isSelected ? "#0b4b89" : "#382B29",
            fontWeight: isSelected ? "600" : "500",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.15s ease",
            boxSizing: "border-box",
        }}>
                <span>{option.label}</span>
                {isSelected && <span style={{ color: "#0b4b89", fontWeight: "700" }}>✓</span>}
              </div>);
    })}
        </div>
        <select id="select-5266" value={treatment || ""} style={{ display: "none" }} onChange={() => { }}>
          {([
        { label: "All Treatments", value: "All treatments" },
        { label: "Full Wash", value: "Full Wash" },
        { label: "Exterior Wash", value: "Exterior Wash" },
        { label: "Interior Wash", value: "Interior Wash" },
        { label: "Premium Wash", value: "Premium Wash" },
    ] || []).map((opt: any) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </details>
      
      
    </div>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: isDesktop ? "50%" : "46%"
    }}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      
      <details className="custom-calendar-details" style={{ position: "relative", width: "100%" }} onToggle={e => {
        if (e.target !== e.currentTarget)
            return;
        const details = e.currentTarget;
        const wrapper = details.parentElement;
        if (details.open) {
            document.querySelectorAll("details.custom-select-popover[open]:not(.cal-dropdown), details.custom-calendar-details[open], details.custom-time-details[open]").forEach(el => {
                if (el !== details)
                    el.removeAttribute("open");
            });
            details.style.zIndex = "9999";
            if (wrapper)
                wrapper.style.zIndex = "9999";
            const popover = details.querySelector(".calendar-popover-card") as HTMLElement;
            if (popover) {
                const rect = details.getBoundingClientRect();
                const spaceBelow = window.innerHeight - rect.bottom;
                const flipUp = spaceBelow < 320 && rect.top > 320;
                popover.style.top = flipUp ? "auto" : "calc(100% + 6px)";
                popover.style.bottom = flipUp ? "calc(100% + 6px)" : "auto";
            }
            if (popover && (popover as any).__syncCal) {
                const now = new Date();
                const curY = parseInt(popover.getAttribute("data-year") || String(now.getFullYear()), 10);
                const curM = parseInt(popover.getAttribute("data-month") || String(now.getMonth()), 10);
                (popover as any).__syncCal(curY, curM);
            }
        }
        else {
            details.style.zIndex = "";
            if (wrapper)
                wrapper.style.zIndex = "";
        }
    }}>
        <summary style={{ listStyle: "none", width: "100%", height: "42px", minHeight: "42px", boxSizing: "border-box", borderRadius: "8px", border: "1.5px solid #EAE5DF", padding: "10px 14px", fontSize: "14px", fontFamily: "inherit", fontWeight: "500", backgroundColor: "#ffffff", color: "#382B29", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", outline: "none", userSelect: "none" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0b4b89" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span className="cal-val-display" style={{ color: date ? "#382B29" : "#988f8c" }}>{date || "Select date..."}</span>
          </span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#988f8c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </summary>

        <div className="calendar-popover-card" data-year="2026" data-month="8" ref={popover => {
        if (!popover || (popover as any).__syncCal)
            return;
        const monthsArr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const sync = (y: number, m: number) => {
            popover.setAttribute("data-year", String(y));
            popover.setAttribute("data-month", String(m));
            const mLabel = popover.querySelector(".cal-month-label");
            const yLabel = popover.querySelector(".cal-year-label");
            if (mLabel)
                mLabel.textContent = monthsArr[m] || "";
            if (yLabel)
                yLabel.textContent = String(y);
            popover.querySelectorAll(".cal-month-opt").forEach((opt: any) => {
                const isS = parseInt(opt.getAttribute("data-val"), 10) === m;
                opt.style.backgroundColor = isS ? "#ebf1f6" : "transparent";
                opt.style.color = isS ? "#0b4b89" : "#382B29";
                opt.style.fontWeight = isS ? "600" : "500";
                const chk = opt.querySelector(".cal-opt-check");
                if (chk)
                    chk.style.display = isS ? "inline" : "none";
            });
            popover.querySelectorAll(".cal-year-opt").forEach((opt: any) => {
                const isS = parseInt(opt.getAttribute("data-val"), 10) === y;
                opt.style.backgroundColor = isS ? "#ebf1f6" : "transparent";
                opt.style.color = isS ? "#0b4b89" : "#382B29";
                opt.style.fontWeight = isS ? "600" : "500";
                const chk = opt.querySelector(".cal-opt-check");
                if (chk)
                    chk.style.display = isS ? "inline" : "none";
            });
            const grid = popover.querySelector(".cal-days-grid") as HTMLElement;
            if (grid) {
                const daysInMonth = new Date(y, m + 1, 0).getDate();
                const firstDay = new Date(y, m, 1).getDay();
                grid.innerHTML = "";
                for (let i = 0; i < firstDay; i++) {
                    grid.appendChild(document.createElement("span"));
                }
                for (let d = 1; d <= daysInMonth; d++) {
                    const dayStr = String(d).padStart(2, "0");
                    const mStr = String(m + 1).padStart(2, "0");
                    const dateStr = y + "-" + mStr + "-" + dayStr;
                    const isSelected = String(date || "").endsWith(dayStr) && String(date || "").startsWith(y + "-" + mStr);
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.textContent = String(d);
                    btn.style.cssText = "width: 32px; height: 32px; border-radius: 16px; border: none; padding: 0; line-height: 1; text-align: center; box-sizing: border-box; background-color: " + (isSelected ? "#0b4b89" : "transparent") + "; color: " + (isSelected ? "#ffffff" : "#382B29") + "; font-weight: " + (isSelected ? "700" : "500") + "; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; margin: auto; transition: all 0.15s ease;";
                    btn.onmouseenter = () => { if (!isSelected) {
                        btn.style.backgroundColor = "#ebf1f6";
                        btn.style.color = "#0b4b89";
                    } };
                    btn.onmouseleave = () => { if (!isSelected) {
                        btn.style.backgroundColor = "transparent";
                        btn.style.color = "#382B29";
                    } };
                    btn.onclick = ev => {
                        ev.stopPropagation();
                        const details = popover.closest("details");
                        if (details)
                            details.removeAttribute("open");
                        const disp = details?.querySelector(".cal-val-display");
                        if (disp)
                            disp.textContent = dateStr;
                        (setDate)?.(dateStr);
                    };
                    grid.appendChild(btn);
                }
            }
        };
        (popover as any).__syncCal = sync;
        const initialDate = String(date || "");
        const nowInit = new Date();
        let initY = nowInit.getFullYear(), initM = nowInit.getMonth();
        if (initialDate.includes("-")) {
            const parts = initialDate.split("-");
            if (parts.length >= 2) {
                initY = parseInt(parts[0], 10);
                initM = parseInt(parts[1], 10) - 1;
            }
        }
        sync(initY, initM);
    }} style={{
        position: "absolute",
        top: "calc(100% + 6px)",
        left: 0,
        zIndex: 1000,
        width: "min(310px, 100%)",
        minWidth: 0,
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        border: "1.5px solid #EAE5DF",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.08)",
        padding: "10px",
        boxSizing: "border-box"
    }} onClick={e => e.stopPropagation()}>
          
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", gap: "4px", minWidth: 0 }}>
            <button type="button" aria-label="Previous month" onClick={e => {
        e.stopPropagation();
        const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
        if (!popover)
            return;
        const sync = (popover as any).__syncCal;
        let y = parseInt(popover.getAttribute("data-year") || "2026", 10);
        let m = parseInt(popover.getAttribute("data-month") || "8", 10) - 1;
        if (m < 0) {
            m = 11;
            y--;
        }
        if (sync)
            sync(y, m);
    }} onMouseEnter={e => {
        e.currentTarget.style.backgroundColor = "#d3dfea";
        e.currentTarget.style.borderColor = "#EAE5DF";
        e.currentTarget.style.color = "#0b4b89";
    }} onMouseLeave={e => {
        e.currentTarget.style.backgroundColor = "#ebf1f6";
        e.currentTarget.style.borderColor = "#d3dfea";
        e.currentTarget.style.color = "#0b4b89";
    }} style={{ border: "1px solid #d3dfea", background: "#ebf1f6", color: "#0b4b89", borderRadius: "7px", width: "32px", height: "32px", minHeight: "32px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", flexShrink: 0, transition: "all 0.15s ease", boxSizing: "border-box" }}>
              ‹
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "4px", minWidth: 0, flexShrink: 1 }}>
              
              <details className="custom-select-popover cal-dropdown cal-month-dd" style={{ position: "relative" }} onToggle={e => {
        e.stopPropagation();
        if (e.currentTarget.open) {
            const parent = e.currentTarget.closest(".calendar-popover-card");
            parent?.querySelectorAll(".cal-dropdown").forEach((d: any) => {
                if (d !== e.currentTarget)
                    d.removeAttribute("open");
            });
        }
    }}>
                <summary onMouseEnter={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
        e.currentTarget.style.backgroundColor = "#f8fafc";
    }} onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#d3dfea";
        e.currentTarget.style.backgroundColor = "#ffffff";
    }} style={{
        listStyle: "none",
        height: "30px",
        minHeight: "30px",
        lineHeight: "28px",
        padding: "0 7px",
        fontWeight: "600",
        fontSize: "12px",
        fontFamily: "inherit",
        color: "#382B29",
        backgroundColor: "#ffffff",
        border: "1.5px solid #d3dfea",
        borderRadius: "7px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        outline: "none",
        userSelect: "none",
        boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        transition: "all 0.15s ease",
        boxSizing: "border-box"
    }}>
                  <span className="cal-month-label">September</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0b4b89" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </summary>
                <div className="cal-dd-menu" style={{
        position: "absolute",
        top: "calc(100% + 4px)",
        left: 0,
        zIndex: 1200,
        backgroundColor: "#ffffff",
        border: "1.5px solid #EAE5DF",
        borderRadius: "8px",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.08)",
        maxHeight: "180px",
        overflowY: "auto",
        width: "125px",
        padding: "4px",
        boxSizing: "border-box"
    }}>
                  {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, idx) => {
        const isSelected = idx === 8;
        return (<div key={idx} className="cal-month-opt" data-val={idx} role="option" onClick={e => {
            e.stopPropagation();
            const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
            const dd = e.currentTarget.closest("details");
            if (dd)
                dd.removeAttribute("open");
            if (!popover)
                return;
            const sync = (popover as any).__syncCal;
            let y = parseInt(popover.getAttribute("data-year") || "2026", 10);
            if (sync)
                sync(y, idx);
        }} onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = "#ebf1f6";
            e.currentTarget.style.color = "#0b4b89";
        }} onMouseLeave={e => {
            const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
            const curr = popover ? parseInt(popover.getAttribute("data-month") || "8", 10) : 8;
            const isSel = idx === curr;
            e.currentTarget.style.backgroundColor = isSel ? "#ebf1f6" : "transparent";
            e.currentTarget.style.color = isSel ? "#0b4b89" : "#382B29";
        }} style={{
            height: "30px",
            minHeight: "30px",
            padding: "0 8px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: isSelected ? "600" : "500",
            backgroundColor: isSelected ? "#ebf1f6" : "transparent",
            color: isSelected ? "#0b4b89" : "#382B29",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
                        <span>{m}</span>
                        <span className="cal-opt-check" style={{ display: isSelected ? "inline" : "none", color: "#0b4b89", fontWeight: "700" }}>✓</span>
                      </div>);
    })}
                </div>
              </details>

              
              <details className="custom-select-popover cal-dropdown cal-year-dd" style={{ position: "relative" }} onToggle={e => {
        e.stopPropagation();
        if (e.currentTarget.open) {
            const parent = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
            parent?.querySelectorAll(".cal-dropdown").forEach((d: any) => {
                if (d !== e.currentTarget)
                    d.removeAttribute("open");
            });
            const menu = e.currentTarget.querySelector(".cal-dd-menu") as HTMLElement;
            const activeYear = parent?.getAttribute("data-year") || String(new Date().getFullYear());
            const activeOpt = menu?.querySelector(".cal-year-opt[data-val=\"" + activeYear + "\"]") as HTMLElement;
            if (menu && activeOpt) {
                menu.scrollTop = Math.max(0, activeOpt.offsetTop - menu.clientHeight / 2 + activeOpt.clientHeight / 2);
            }
        }
    }}>
                <summary onMouseEnter={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
        e.currentTarget.style.backgroundColor = "#f8fafc";
    }} onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#d3dfea";
        e.currentTarget.style.backgroundColor = "#ffffff";
    }} style={{
        listStyle: "none",
        height: "30px",
        minHeight: "30px",
        lineHeight: "28px",
        padding: "0 7px",
        fontWeight: "600",
        fontSize: "12px",
        fontFamily: "inherit",
        color: "#382B29",
        backgroundColor: "#ffffff",
        border: "1.5px solid #d3dfea",
        borderRadius: "7px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        outline: "none",
        userSelect: "none",
        boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        transition: "all 0.15s ease",
        boxSizing: "border-box"
    }}>
                  <span className="cal-year-label">2026</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0b4b89" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </summary>
                <div className="cal-dd-menu" style={{
        position: "absolute",
        top: "calc(100% + 4px)",
        left: 0,
        zIndex: 1200,
        backgroundColor: "#ffffff",
        border: "1.5px solid #EAE5DF",
        borderRadius: "8px",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.08)",
        maxHeight: "180px",
        overflowY: "auto",
        width: "90px",
        padding: "4px",
        boxSizing: "border-box"
    }}>
                  {[2036, 2035, 2034, 2033, 2032, 2031, 2030, 2029, 2028, 2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000, 1999, 1998, 1997, 1996, 1995, 1994, 1993, 1992, 1991, 1990, 1989, 1988, 1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978, 1977, 1976, 1975, 1974, 1973, 1972, 1971, 1970, 1969, 1968, 1967, 1966, 1965, 1964, 1963, 1962, 1961, 1960, 1959, 1958, 1957, 1956, 1955, 1954, 1953, 1952, 1951, 1950, 1949, 1948, 1947, 1946, 1945, 1944, 1943, 1942, 1941, 1940, 1939, 1938, 1937, 1936, 1935, 1934, 1933, 1932, 1931, 1930, 1929, 1928, 1927, 1926, 1925, 1924, 1923, 1922, 1921, 1920].map(y => {
        const isSelected = y === 2026;
        return (<div key={y} className="cal-year-opt" data-val={y} role="option" onClick={e => {
            e.stopPropagation();
            const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
            const dd = e.currentTarget.closest("details");
            if (dd)
                dd.removeAttribute("open");
            if (!popover)
                return;
            const sync = (popover as any).__syncCal;
            let m = parseInt(popover.getAttribute("data-month") || "8", 10);
            if (sync)
                sync(y, m);
        }} onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = "#ebf1f6";
            e.currentTarget.style.color = "#0b4b89";
        }} onMouseLeave={e => {
            const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
            const curr = popover ? parseInt(popover.getAttribute("data-year") || "2026", 10) : 2026;
            const isSel = y === curr;
            e.currentTarget.style.backgroundColor = isSel ? "#ebf1f6" : "transparent";
            e.currentTarget.style.color = isSel ? "#0b4b89" : "#382B29";
        }} style={{
            height: "30px",
            minHeight: "30px",
            padding: "0 8px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: isSelected ? "600" : "500",
            backgroundColor: isSelected ? "#ebf1f6" : "transparent",
            color: isSelected ? "#0b4b89" : "#382B29",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
                        <span>{y}</span>
                        <span className="cal-opt-check" style={{ display: isSelected ? "inline" : "none", color: "#0b4b89", fontWeight: "700" }}>✓</span>
                      </div>);
    })}
                </div>
              </details>
            </div>

            <button type="button" aria-label="Next month" onClick={e => {
        e.stopPropagation();
        const popover = e.currentTarget.closest(".calendar-popover-card") as HTMLElement;
        if (!popover)
            return;
        const sync = (popover as any).__syncCal;
        let y = parseInt(popover.getAttribute("data-year") || "2026", 10);
        let m = parseInt(popover.getAttribute("data-month") || "8", 10) + 1;
        if (m > 11) {
            m = 0;
            y++;
        }
        if (sync)
            sync(y, m);
    }} onMouseEnter={e => {
        e.currentTarget.style.backgroundColor = "#d3dfea";
        e.currentTarget.style.borderColor = "#EAE5DF";
        e.currentTarget.style.color = "#0b4b89";
    }} onMouseLeave={e => {
        e.currentTarget.style.backgroundColor = "#ebf1f6";
        e.currentTarget.style.borderColor = "#d3dfea";
        e.currentTarget.style.color = "#0b4b89";
    }} style={{ border: "1px solid #d3dfea", background: "#ebf1f6", color: "#0b4b89", borderRadius: "7px", width: "32px", height: "32px", minHeight: "32px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", flexShrink: 0, transition: "all 0.15s ease", boxSizing: "border-box" }}>
              ›
            </button>
          </div>

          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", textAlign: "center", marginBottom: "8px" }}>
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (<span key={d} style={{ fontSize: "11px", fontWeight: "600", color: "#988f8c" }}>{d}</span>))}
          </div>

          
          <div className="cal-days-grid" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
          </div>

          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px", paddingTop: "8px", borderTop: "1px solid #EAE5DF" }}>
            <button type="button" onClick={e => {
        e.stopPropagation();
        const d = e.currentTarget.closest("details");
        if (d)
            d.removeAttribute("open");
        const popover = d?.querySelector(".calendar-popover-card") as HTMLElement;
        const today = new Date();
        const tY = today.getFullYear();
        const tM = String(today.getMonth() + 1).padStart(2, "0");
        const tD = String(today.getDate()).padStart(2, "0");
        const dateStr = tY + "-" + tM + "-" + tD;
        const disp = d?.querySelector(".cal-val-display");
        if (disp)
            disp.textContent = dateStr;
        if (popover && (popover as any).__syncCal) {
            (popover as any).__syncCal(tY, today.getMonth());
        }
        (setDate)?.(dateStr);
    }} style={{ border: "none", background: "none", color: "#0b4b89", fontSize: "12px", fontWeight: "600", cursor: "pointer", padding: "4px 8px" }}>
              Today
            </button>
            <button type="button" onClick={e => {
        e.stopPropagation();
        const d = e.currentTarget.closest("details");
        if (d)
            d.removeAttribute("open");
        const dateStr = "";
        const disp = d?.querySelector(".cal-val-display");
        if (disp)
            disp.textContent = "Select date...";
        (setDate)?.(dateStr);
    }} style={{ border: "none", background: "none", color: "#988f8c", fontSize: "12px", fontWeight: "500", cursor: "pointer", padding: "4px 8px" }}>
              Clear
            </button>
          </div>
        </div>
        <input type="date" id="date-5843" value={date || ""} style={{ display: "none" }} onChange={() => { }}/>
      </details>
      
      
    </div>
        </div>
      </div>

      {/* Map with Absolute Vehicle Cards */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginBottom: "75px",
        borderRadius: "12px",
        position: "relative",
        width: "100%",
        height: "360px",
        backgroundColor: colors.common.white
    }}>
        <img src={MAP_IMAGE} style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>

        {/* Absolute Vehicle Cards */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        position: "absolute",
        right: "0px",
        bottom: "-55px",
        left: "0px",
        zIndex: 10
    }}>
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
        paddingInline: "8px"
    }}>{VEHICLES.map(vehicle => {
        const selected = selectedVehicle === vehicle.id;
        return <button onClick={() => setSelectedVehicle(vehicle.id)} style={{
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
        }} key={vehicle.id}>
                  <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "16px",
            marginBottom: "10px",
            borderRadius: "12px",
            zIndex: ((v: any) => typeof v === "string" ? (({ "hide": -1, "base": 0, "raised": 10, "dropdown": 100, "sticky": 200, "fixed": 300, "backdrop": 400, "overlay": 500, "modal": 600, "popover": 700, "toast": 800, "tooltip": 900, "max": 9999 } as Record<string, number>)[v] ?? v) : v)(selected ? 2 : 1),
            width: isDesktop ? 200 : 170,
            boxShadow: "0 2px 6px -1px rgba(0, 0, 0, 0.1), 0 1px 3px -1px rgba(0, 0, 0, 0.06)",
            backgroundColor: colors.common.white
        }}>
                    <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "4px",
            flex: 1
        }}>
                      <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                        <SvgIcon name={vehicle.icon} size={35} color={text.secondary}/>

                        <label style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "10px",
            cursor: (false) ? "not-allowed" : "pointer",
            opacity: (false) ? 0.5 : 1,
            userSelect: "none",
            padding: "4px 0",
            position: "relative"
        }}>
      <input type="checkbox" checked={Boolean(selected)} disabled={Boolean(false)} onChange={e => ((() => setSelectedVehicle(vehicle.id)) as any)?.(e.target.checked)} style={{
            position: "absolute",
            opacity: 0,
            width: 0,
            height: 0,
            margin: 0,
            pointerEvents: "none"
        }}/>
      <span aria-hidden="true" style={{
            width: "20px",
            height: "20px",
            borderRadius: "9999px",
            border: "1.5px solid " + (Boolean(selected) ? (colors.success[500]) : ("#EAE5DF")),
            backgroundColor: Boolean(selected) ? (colors.success[500]) : ("#ffffff"),
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
        {Boolean(selected) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      
    </label>
                      </div>

                      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
                        {vehicle.name}
                      </p>

                      <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
                        From {vehicle.price}
                      </span>
                    </div>
                  </div>
                </button>;
    })}</div>
        </div>
      </div>

      {/* Find Car Wash Button */}
      <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        padding: "8px",
        gap: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "lg" : "none")
    }}>
        <button onClick={() => nav.push("findwash")} style={{
        backgroundColor: colors.primary[500],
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
          Find Car Wash
        </button>
        <button onClick={() => nav.pop()} style={{
        backgroundColor: "transparent",
        color: "#382B29",
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}><span style={{
        display: "inline-flex",
        alignItems: "center",
        marginRight: "6px"
    }}>{<ChevronLeftIcon />}</span>
          Go Back
        </button>
      </__WebifyGrid>
    </div>);
}
