import React, { useState } from "react";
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
function __WebifyTabShell(__props: any) {
    const { items = [], activeId, initialTab, onChange, variant = "default", elevation = 3, showLabels = "always", paddingY, fixed = false, bg = "#ffffff", activePill = "#ebf1f6", inactivePill = "transparent", activeText = "#0b4b89", inactiveText = "#817773", activeIcon, inactiveIcon, fontFamily = "inherit", borderColor = "#EAE5DF", hideOnNested = false, pillRadius = "9999px", renderChild } = __props;
    const __activeIconCol = activeIcon ?? activeText;
    const __inactiveIconCol = inactiveIcon ?? inactiveText;
    const [__internalTab, __setInternalTab] = React.useState(initialTab);
    const __currentId = activeId !== undefined ? activeId : __internalTab;
    const [__stacks, __setStacks] = React.useState<Record<string, Array<{
        route: string;
        params?: any;
    }>>>(() => {
        const init: Record<string, Array<{
            route: string;
            params?: any;
        }>> = {};
        items.forEach((it: any) => {
            const rootR = it.initialRoute ?? (it.routes ? Object.keys(it.routes)[0] : "index");
            init[it.id] = [{ route: rootR }];
        });
        return init;
    });
    const __selectTab = (id: string) => {
        if (activeId === undefined)
            __setInternalTab(id);
        onChange?.(id);
    };
    const __activeItem = items.find((i: any) => i.id === __currentId) || items[0];
    const __activeStack = __stacks[__currentId] || [{ route: __activeItem?.initialRoute ?? "index" }];
    const __entry = __activeStack[__activeStack.length - 1] || { route: "index" };
    const __nav = {
        push: (route: string, params?: any) => __setStacks((prev) => ({ ...prev, [__currentId]: [...(prev[__currentId] || [{ route: "index" }]), { route, params }] })),
        pop: () => __setStacks((prev) => { const c = prev[__currentId] || []; return c.length <= 1 ? prev : { ...prev, [__currentId]: c.slice(0, -1) }; }),
        popToTop: () => __setStacks((prev) => { const c = prev[__currentId] || []; return c.length <= 1 ? prev : { ...prev, [__currentId]: [c[0]] }; }),
        reset: (route: string, params?: any) => __setStacks((prev) => ({ ...prev, [__currentId]: [{ route, params }] })),
        switchTab: __selectTab,
        canGoBack: __activeStack.length > 1,
        currentRoute: __entry.route,
        params: __entry.params,
        stackDepth: __activeStack.length,
    };
    const __routeFn = __activeItem?.routes?.[__entry.route];
    const __page = renderChild ? renderChild(__currentId, __nav) : (__routeFn ? __routeFn(__nav) : (__activeItem?.render ? __activeItem.render(__nav) : (__activeItem?.content ?? null)));
    const __showBar = !(hideOnNested && __activeStack.length > 1);
    const __isFloating = variant === "floating";
    const __navPad = paddingY !== undefined ? (paddingY + "px 12px") : (showLabels === "never" ? "10px 12px" : "8px 12px");
    const __noShadow = elevation === 0 || elevation === "none" || elevation === "0";
    const [__w, __setW] = React.useState(() => (typeof window !== "undefined" ? window.innerWidth : 1024));
    React.useEffect(() => {
        if (typeof window === "undefined")
            return;
        const __onResize = () => __setW(window.innerWidth);
        window.addEventListener("resize", __onResize);
        return () => window.removeEventListener("resize", __onResize);
    }, []);
    const __isDesktop = __w >= 900;
    const __isTablet = __w >= 640 && __w < 900;
    const __shellH = fixed ? "100dvh" : "100%";
    const __shellMinH = fixed ? 0 : "320px";
    if (__isDesktop) {
        return (<div style={{ display: "flex", flexDirection: "row", flex: 1, width: "100%", height: __shellH, maxHeight: fixed ? "100dvh" : undefined, minHeight: __shellMinH, overflow: "hidden", position: "relative" }}>
        {__showBar && (<aside aria-label="Sidebar Navigation" style={{ width: "228px", flexShrink: 0, backgroundColor: bg, borderRight: "1px solid " + borderColor, padding: "20px 12px", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box", overflowY: "auto" }}>
            <div style={{ padding: "4px 12px 12px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: inactiveText, opacity: 0.75, fontFamily }}>Menu</div>
            {items.map((item: any) => {
                    const isActive = item.id === __currentId;
                    return (<button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && __selectTab(item.id)} style={{ border: "none", display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 12px", borderRadius: "10px", cursor: item.disabled ? "not-allowed" : "pointer", opacity: item.disabled ? 0.4 : 1, color: isActive ? activeText : inactiveText, backgroundColor: isActive ? activePill : inactivePill, fontFamily, fontWeight: isActive ? "600" : "500", fontSize: "14px", textAlign: "left", transition: "all 0.15s ease", boxSizing: "border-box" }}>
                  {item.icon && <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: isActive ? __activeIconCol : __inactiveIconCol }}>{isActive && item.activeIcon ? item.activeIcon : item.icon}</span>}
                  <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
                  {item.badge !== undefined && item.badge !== null && item.badge !== false && (<span style={{ minWidth: "20px", height: "20px", padding: "0 6px", borderRadius: "9999px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", backgroundColor: isActive ? activeText : activePill, color: isActive ? "#ffffff" : activeText }}>{item.badge}</span>)}
                </button>);
                })}
          </aside>)}
        <main style={{ flex: 1, overflowY: "auto", minHeight: 0, minWidth: 0 }}>
          <div style={{ maxWidth: "1120px", width: "100%", margin: "0 auto", padding: "12px 24px 48px", boxSizing: "border-box" }}>{__page}</div>
        </main>
      </div>);
    }
    return (<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, width: "100%", height: __shellH, maxHeight: fixed ? "100dvh" : undefined, minHeight: __shellMinH, overflow: "hidden", position: "relative" }}>
      <main style={{ flex: 1, overflowY: "auto", minHeight: 0, WebkitOverflowScrolling: "touch" as any, paddingBottom: (fixed && __showBar) ? "96px" : undefined }}>
        <div style={{ maxWidth: __isTablet ? "760px" : undefined, width: "100%", margin: __isTablet ? "0 auto" : undefined, boxSizing: "border-box" }}>{__page}</div>
      </main>
      {__showBar && (<nav aria-label="Bottom Navigation" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", padding: __navPad, backgroundColor: bg, borderTop: __isFloating ? "none" : ("1px solid " + borderColor), border: __isFloating ? ("1px solid " + borderColor) : undefined, borderRadius: __isFloating ? "9999px" : undefined, margin: __isFloating ? "8px auto 12px" : undefined, boxShadow: __noShadow ? "none" : (__isFloating ? "0 8px 20px -4px rgba(15, 23, 42, 0.14)" : undefined), width: __isFloating ? "calc(100% - 24px)" : "100%", maxWidth: __isFloating ? "480px" : undefined, boxSizing: "border-box", flexShrink: 0, position: fixed ? "absolute" : "sticky", left: fixed ? 0 : undefined, right: fixed ? 0 : undefined, bottom: 0, zIndex: 50 }}>
          {items.map((item: any) => {
                const isActive = item.id === __currentId;
                const showTabLabel = showLabels === "always" || (showLabels === "active" && isActive);
                return (<button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && __selectTab(item.id)} style={{ background: "none", border: "none", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", cursor: item.disabled ? "not-allowed" : "pointer", opacity: item.disabled ? 0.4 : 1, color: isActive ? activeText : inactiveText, fontFamily, fontWeight: isActive ? "600" : "500", fontSize: "12px", position: "relative", padding: showLabels === "never" ? "6px 8px" : "4px 8px", backgroundColor: "transparent", transition: "all 0.15s ease" }}>
                {item.icon && (<span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px 16px", borderRadius: pillRadius, backgroundColor: isActive ? activePill : inactivePill, color: isActive ? __activeIconCol : __inactiveIconCol, transition: "background-color 0.15s ease" }}>
                    {isActive && item.activeIcon ? item.activeIcon : item.icon}
                    {item.badge !== undefined && item.badge !== null && item.badge !== false && (<span style={{ position: "absolute", top: "-2px", right: "6px", minWidth: "16px", height: "16px", padding: "0 4px", borderRadius: "9999px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", backgroundColor: "#ef4444", color: "#ffffff" }}>{item.badge}</span>)}
                  </span>)}
                {showTabLabel && <span>{item.label}</span>}
              </button>);
            })}
        </nav>)}
    </div>);
}
function __WebifyTimer(__props: any) {
    const { ms = 4000, onTrigger, resetKey } = __props;
    const __cb = React.useRef(onTrigger);
    __cb.current = onTrigger;
    React.useEffect(() => {
        if (!ms || ms <= 0 || !__cb.current)
            return;
        const __t = setTimeout(() => __cb.current?.(), ms);
        return () => clearTimeout(__t);
    }, [ms, resetKey]);
    return null;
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
type BottomTabScreenItem = {
    id: string;
    label: string;
    icon?: any;
    activeIcon?: any;
    badge?: string | number | boolean;
    disabled?: boolean;
    initialRoute?: string;
    content?: any;
    render?: (nav: BottomTabNavHelper) => any;
    component?: (nav: BottomTabNavHelper) => any;
    routes?: Record<string, (nav: BottomTabNavHelper) => any>;
};
import { useTheme } from "../theme.web";
import HomeScreen from "./screens/Browse/HomeScreen.web";
import SearchScreen from "./screens/Browse/FindWashScreen.web";
import CarWashDetails from "./screens/Browse/PlaceDetails.web";
import ChoosePackageScreen from "./screens/Browse/ChosePackage.web";
import ScheduleScreen from "./screens/Browse/ScheduleScreen.web";
import ReviewBookingScreen from "./screens/Browse/ConfirmBooking.web";
import PaymentMethodScreen from "./screens/Browse/ConfirmPayment.web";
import BookingsScreen from "./screens/Booking/Booking.web";
import BookingDetailsScreen from "./screens/Booking/Detail.web";
import FavoritesScreen from "./screens/Favourite/Favouites.web";
import NotificationsScreen from "./screens/Notification/Notification.web";
import AccountScreen from "./screens/Account/Account.web";
import SettingsScreen from "./screens/Account/SettingScreen.web";
import BrowseScreen from "./screens/Browse/SearchScreen.web";
import AllProductsPage from "./screens/Browse/SearchScreen.web";
import ProductDetailPage from "./screens/Browse/ProductDetailScreen.web";
export const AppTabs: React.FC = () => {
    const { bg, text, border, colors } = useTheme();
    const { width } = useWindowDimensions();
    const isDesktop = width >= 768;
    const [activeTabId, setActiveTabId] = useState("home");
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMsg, setToastMsg] = useState("");
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");
    const showToast = (msg: string) => {
        setToastMsg(msg);
        setToastVisible(true);
    };
    const showSnackbar = (msg: string) => {
        setSnackbarMsg(msg);
        setSnackbarVisible(true);
    };
    const tabs: BottomTabScreenItem[] = [
        // Browse
        {
            id: "home",
            label: "Browse",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={11} cy={11} r={8}/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>),
            routes: {
                Home: (nav: BottomTabNavHelper) => <HomeScreen nav={nav}/>,
                Search: (nav: BottomTabNavHelper) => (<AllProductsPage nav={nav} showToast={showToast}/>),
                productDetail: (nav: BottomTabNavHelper) => <ProductDetailPage nav={nav}/>,
                // placeDetails: (nav: BottomTabNavHelper) => <CarWashDetails nav={nav} />,
                PackageScreen: (nav: BottomTabNavHelper) => (<ChoosePackageScreen nav={nav}/>),
                ScheduleScreen: (nav: BottomTabNavHelper) => (<ScheduleScreen nav={nav}/>),
                ReviewBookingScreen: (nav: BottomTabNavHelper) => (<ReviewBookingScreen nav={nav}/>),
                PaymentReview: (nav: BottomTabNavHelper) => (<PaymentMethodScreen nav={nav} showToast={showToast}/>),
            },
        },
        // Bookings
        {
            id: "booking",
            label: "Bookings",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x={3} y={4} width={18} height={18} rx={2} ry={2}/>
          <path d="M16 2v4"/>
          <path d="M8 2v4"/>
          <path d="M3 10h18"/>
        </svg>),
            routes: {
                Booking: (nav: BottomTabNavHelper) => <BookingsScreen nav={nav}/>,
                detail: (nav: BottomTabNavHelper) => <BookingDetailsScreen nav={nav}/>,
            },
        },
        // Favorites
        {
            id: "favorites",
            label: "Favorites",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>),
            routes: {
                Favorites: (nav: BottomTabNavHelper) => <FavoritesScreen nav={nav}/>,
            },
        },
        // Notification
        {
            id: "notifications",
            label: "Notifications",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>),
            routes: {
                Notifications: () => <NotificationsScreen />,
            },
        },
        // Account
        {
            id: "account",
            label: "Account",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx={12} cy={7} r={4}/>
        </svg>),
            routes: {
                Account: (nav: BottomTabNavHelper) => <AccountScreen nav={nav}/>,
                setting: (nav: BottomTabNavHelper) => <SettingsScreen nav={nav}/>,
            },
        },
    ];
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1
        }}>
      <__WebifyTabShell items={tabs || []} activeId={activeTabId} initialTab={(activeTabId)} onChange={setActiveTabId} variant={"default"} elevation={0} showLabels={"always"} bg={bg.surface} activePill={colors.primary[500]} inactivePill={"transparent"} activeText={isDesktop ? "#ffff" : "#000000"} inactiveText={text.secondary} activeIcon={"#FFFFFF"} fontFamily={"Parkinsans"} borderColor={border.default} fixed={Boolean(true)} hideOnNested={Boolean(true)} pillRadius={"9999px"} renderChild={undefined}></__WebifyTabShell>

      {snackbarVisible && <aside role="status" aria-live="polite" style={{
                position: "fixed",
                bottom: "24px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#1e293b",
                color: "#ffffff",
                padding: "10px 18px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)",
                zIndex: 9999,
                maxWidth: "90vw"
            }}>
      <__WebifyTimer ms={4000} onTrigger={() => setSnackbarVisible(false)} resetKey={snackbarMsg}/>
      <span style={{ fontSize: "13px", fontWeight: "500" }}>{snackbarMsg}</span>
      {(<button type="button" onClick={() => {
                    ({
                        label: "OK",
                        onPress: () => setSnackbarVisible(false),
                    }).onPress?.();
                    (() => setSnackbarVisible(false))?.();
                }} style={{
                    background: "none",
                    border: "none",
                    color: "#376b9e",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer",
                    padding: "2px 6px"
                }}>
          {({
                    label: "OK",
                    onPress: () => setSnackbarVisible(false),
                }).label}
        </button>)}
      <button type="button" onClick={() => setSnackbarVisible(false)} style={{
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                fontSize: "14px",
                padding: "0px"
            }}>
        ✕
      </button>
    </aside>}

      {toastVisible && <div role="alert" aria-live="polite" style={{
                position: "fixed",
                bottom: "24px",
                right: "24px",
                backgroundColor: "#16a34a",
                color: "#ffffff",
                padding: "12px 20px",
                borderRadius: "8px",
                boxShadow: "0 10px 15px -3px rgba(0,0,0,0.15)",
                zIndex: 9999,
                display: "flex",
                alignItems: "center",
                gap: "12px"
            }}>
        <__WebifyTimer ms={3000} onTrigger={() => setToastVisible(false)} resetKey={toastMsg}/>
        {toastMsg}
        <button onClick={() => setToastVisible(false)} style={{ background: "none", border: "none", color: "#ffffff", cursor: "pointer", fontWeight: "bold", padding: "0 4px", marginLeft: "8px" }}>✕</button>
      </div>}
    </div>);
};
export default AppTabs;
