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
function __WebifyTabs(__props: any) {
  const { tabs = [], activeTab, onChange, variant = "fixed", equalWidth = false, centered = false, activeBg = "#0b4b89", inactiveBg = "#f3f4f6", activeText = "#0b4b89", inactiveText = "#64748b", radius = "8px", fontFamily = "inherit" } = __props;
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
function __WebifyGrid(__props: any) {
  const { columns = 2, style, children } = __props;
  if (typeof columns === "number" || typeof columns !== "object" || columns === null) {
    const __n = Math.max(1, Number(columns) || 2);
    return <div style={{ ...style, display: "grid", gridTemplateColumns: "repeat(" + __n + ", minmax(0, 1fr))" }}>{children}</div>;
  }
  const __bps: Array<[string, number]> = [["base", 0], ["sm", 640], ["md", 768], ["lg", 1024], ["xl", 1280]];
  const __sig = __bps.filter(([k]) => columns[k] !== undefined).map(([k]) => k + "-" + Math.max(1, Number(columns[k]) || 1)).join("_") || "default";
  const __cls = "wfy-grid-" + __sig;
  const __css = __bps.filter(([k]) => columns[k] !== undefined).map(([k, min]) => {
    const __decl = "grid-template-columns: repeat(" + Math.max(1, Number(columns[k]) || 1) + ", minmax(0, 1fr));";
    return min === 0 ? "." + __cls + " { " + __decl + " }" : "@media (min-width: " + min + "px) { ." + __cls + " { " + __decl + " } }";
  }).join("\n");
  return (
    <>
      <style data-webify-css={__cls} dangerouslySetInnerHTML={{ __html: __css }} />
      <div className={__cls} style={{ ...style, display: "grid" }}>{children}</div>
    </>
  );
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
type Booking = {
    id: string;
    name: string;
    service: string;
    date: string;
    price: string;
    image: string;
};
const activeBookings: Booking[] = [
    {
        id: "1",
        name: "Newburgh Auto Spa",
        service: "Washing Services",
        date: "9 Feb 2019 - 09:00 PM",
        price: "$15.75",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&h=300&fit=crop",
    },
    {
        id: "2",
        name: "LMC Car Wash & Lube",
        service: "Washing Packages",
        date: "4 Feb 2019 - 09:00 PM",
        price: "$18",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
    },
    {
        id: "3",
        name: "Hand Car Wash",
        service: "Washing Packages",
        date: "11 Jan 2019 - 10:00 PM",
        price: "$49",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=300&fit=crop",
    },
    {
        id: "4",
        name: "Blauvelt Auto Spa",
        service: "Washing Services",
        date: "7 Jan 2019 - 09:00 PM",
        price: "$17.25",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=300&fit=crop",
    },
    {
        id: "5",
        name: "Xclusive Car Spa",
        service: "Washing Packages",
        date: "5 Jan 2019 - 08:00 PM",
        price: "$49",
        image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=300&h=300&fit=crop",
    },
];
const completedBookings: Booking[] = [
    {
        id: "6",
        name: "Premium Auto Care",
        service: "Full Car Detailing",
        date: "20 Dec 2018 - 10:00 AM",
        price: "$35",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
    },
    {
        id: "7",
        name: "Elite Car Wash",
        service: "Exterior Washing",
        date: "15 Dec 2018 - 02:00 PM",
        price: "$22",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=300&fit=crop",
    },
    {
        id: "8",
        name: "City Auto Spa",
        service: "Interior Cleaning",
        date: "10 Dec 2018 - 11:00 AM",
        price: "$28",
        image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=300&h=300&fit=crop",
    },
];
export default function OrderScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { text, bg } = useTheme();
    const { width } = useWindowDimensions();
    const isDesktop = Platform.OS === "web" && width >= 768;
    const isSmallScreen = width < 380;
    const [activeTab, setActiveTab] = useState("Active");
    const bookings = activeTab === "Active" ? activeBookings : completedBookings;
    const renderBooking = (item: Booking, nav: BottomTabNavHelper) => (<button key={item.id} onClick={() => nav.push("detail")} style={{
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
        flexDirection: "row",
        paddingTop: "8px",
        paddingBottom: "8px",
        gap: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isSmallScreen ? "sm" : "md"),
        alignItems: "flex-start"
    }}>
        <img src={item.image} style={{
        width: isDesktop ? 100 : isSmallScreen ? 68 : 80,
        height: isDesktop ? 100 : isSmallScreen ? 68 : 80,
        borderRadius: "8px",
        objectFit: "cover"
    }}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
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
        fontWeight: "500",
        color: text.primary,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        flex: 1
    }}>
              {item.name}
            </p>

            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: text.primary
    }}>
              {item.price}
            </p>
          </div>

          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.primary
    }}>
            {item.service}
          </p>

          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>{item.date}</span>
        </div>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        marginLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? 116 : isSmallScreen ? 76 : 92)
    }}>
        <hr style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #EAE5DF"
    }}/>
      </div>
    </button>);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "12px",
        backgroundColor: bg.surface
    }}>
      <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        alignItems: "center",
        width: "100%"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingTop: "16px",
        width: "100%",
        backgroundColor: "#FFFFFF"
    }}>
          {/* Title */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingTop: "16px",
        paddingBottom: "16px"
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
              Bookings
            </h1>
          </div>

          {/* Tabs */}
          <__WebifyTabs tabs={[
        { id: "Active", label: "Active" },
        { id: "Completed", label: "Completed" },
    ]} activeTab={activeTab} onChange={setActiveTab} variant={"fixed"} equalWidth={Boolean(false)} centered={Boolean(false)} activeBg={"#0b4b89"} inactiveBg={"#f3f4f6"} activeText={"#0b4b89"} inactiveText={"#817773"} radius={"8px"} fontFamily={"Parkinsans"}></__WebifyTabs>

          {/* Booking list */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        marginTop: "20px"
    }}>
            <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "24px"
    }}>
              {bookings.length > 0 ? (bookings.map((item) => renderBooking(item, nav))) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "48px",
            alignItems: "center"
        }}>
                  <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>No bookings found.</p>
                </div>)}
            </__WebifyGrid>
          </div>
        </div>
      </div>
    </div>);
}
