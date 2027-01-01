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
function __WebifyTabShell(__props: any) {
  const { items = [], activeId, initialTab, onChange, variant = "default", elevation = 3, showLabels = "always", paddingY, fixed = false, bg = "#ffffff", activePill = "#ecf1ef", inactivePill = "transparent", activeText = "#174d32", inactiveText = "#817773", activeIcon, inactiveIcon, fontFamily = "inherit", borderColor = "#EAE5DF", hideOnNested = false, pillRadius = "9999px", renderChild } = __props;
  const __activeIconCol = activeIcon ?? activeText;
  const __inactiveIconCol = inactiveIcon ?? inactiveText;
  const [__internalTab, __setInternalTab] = React.useState(initialTab);
  const __currentId = activeId !== undefined ? activeId : __internalTab;
  const [__stacks, __setStacks] = React.useState<Record<string, Array<{ route: string; params?: any }>>>(() => {
    const init: Record<string, Array<{ route: string; params?: any }>> = {};
    items.forEach((it: any) => {
      const rootR = it.initialRoute ?? (it.routes ? Object.keys(it.routes)[0] : "index");
      init[it.id] = [{ route: rootR }];
    });
    return init;
  });
  const __selectTab = (id: string) => {
    if (activeId === undefined) __setInternalTab(id);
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
    if (typeof window === "undefined") return;
    const __onResize = () => __setW(window.innerWidth);
    window.addEventListener("resize", __onResize);
    return () => window.removeEventListener("resize", __onResize);
  }, []);
  const __isDesktop = __w >= 900;
  const __isTablet = __w >= 640 && __w < 900;
  const __shellH = fixed ? "100dvh" : "100%";
  const __shellMinH = fixed ? 0 : "320px";
  if (__isDesktop) {
    return (
      <div style={{ display: "flex", flexDirection: "row", flex: 1, width: "100%", height: __shellH, maxHeight: fixed ? "100dvh" : undefined, minHeight: __shellMinH, overflow: "hidden", position: "relative" }}>
        {__showBar && (
          <aside aria-label="Sidebar Navigation" style={{ width: "228px", flexShrink: 0, backgroundColor: bg, borderRight: "1px solid " + borderColor, padding: "20px 12px", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box", overflowY: "auto" }}>
            <div style={{ padding: "4px 12px 12px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: inactiveText, opacity: 0.75, fontFamily }}>Menu</div>
            {items.map((item: any) => {
              const isActive = item.id === __currentId;
              return (
                <button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && __selectTab(item.id)} style={{ border: "none", display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 12px", borderRadius: "10px", cursor: item.disabled ? "not-allowed" : "pointer", opacity: item.disabled ? 0.4 : 1, color: isActive ? activeText : inactiveText, backgroundColor: isActive ? activePill : inactivePill, fontFamily, fontWeight: isActive ? "600" : "500", fontSize: "14px", textAlign: "left", transition: "all 0.15s ease", boxSizing: "border-box" }}>
                  {item.icon && <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: isActive ? __activeIconCol : __inactiveIconCol }}>{isActive && item.activeIcon ? item.activeIcon : item.icon}</span>}
                  <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
                  {item.badge !== undefined && item.badge !== null && item.badge !== false && (
                    <span style={{ minWidth: "20px", height: "20px", padding: "0 6px", borderRadius: "9999px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", backgroundColor: isActive ? activeText : activePill, color: isActive ? "#ffffff" : activeText }}>{item.badge}</span>
                  )}
                </button>
              );
            })}
          </aside>
        )}
        <main style={{ flex: 1, overflowY: "auto", minHeight: 0, minWidth: 0 }}>
          <div style={{ maxWidth: "1120px", width: "100%", margin: "0 auto", padding: "12px 24px 48px", boxSizing: "border-box" }}>{__page}</div>
        </main>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, width: "100%", height: __shellH, maxHeight: fixed ? "100dvh" : undefined, minHeight: __shellMinH, overflow: "hidden", position: "relative" }}>
      <main style={{ flex: 1, overflowY: "auto", minHeight: 0, WebkitOverflowScrolling: "touch" as any, paddingBottom: (fixed && __showBar) ? "96px" : undefined }}>
        <div style={{ maxWidth: __isTablet ? "760px" : undefined, width: "100%", margin: __isTablet ? "0 auto" : undefined, boxSizing: "border-box" }}>{__page}</div>
      </main>
      {__showBar && (
        <nav aria-label="Bottom Navigation" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", padding: __navPad, backgroundColor: bg, borderTop: __isFloating ? "none" : ("1px solid " + borderColor), border: __isFloating ? ("1px solid " + borderColor) : undefined, borderRadius: __isFloating ? "9999px" : undefined, margin: __isFloating ? "8px auto 12px" : undefined, boxShadow: __noShadow ? "none" : (__isFloating ? "0 8px 20px -4px rgba(15, 23, 42, 0.14)" : undefined), width: __isFloating ? "calc(100% - 24px)" : "100%", maxWidth: __isFloating ? "480px" : undefined, boxSizing: "border-box", flexShrink: 0, position: fixed ? "absolute" : "sticky", left: fixed ? 0 : undefined, right: fixed ? 0 : undefined, bottom: 0, zIndex: 50 }}>
          {items.map((item: any) => {
            const isActive = item.id === __currentId;
            const showTabLabel = showLabels === "always" || (showLabels === "active" && isActive);
            return (
              <button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && __selectTab(item.id)} style={{ background: "none", border: "none", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", cursor: item.disabled ? "not-allowed" : "pointer", opacity: item.disabled ? 0.4 : 1, color: isActive ? activeText : inactiveText, fontFamily, fontWeight: isActive ? "600" : "500", fontSize: "12px", position: "relative", padding: showLabels === "never" ? "6px 8px" : "4px 8px", backgroundColor: "transparent", transition: "all 0.15s ease" }}>
                {item.icon && (
                  <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px 16px", borderRadius: pillRadius, backgroundColor: isActive ? activePill : inactivePill, color: isActive ? __activeIconCol : __inactiveIconCol, transition: "background-color 0.15s ease" }}>
                    {isActive && item.activeIcon ? item.activeIcon : item.icon}
                    {item.badge !== undefined && item.badge !== null && item.badge !== false && (
                      <span style={{ position: "absolute", top: "-2px", right: "6px", minWidth: "16px", height: "16px", padding: "0 4px", borderRadius: "9999px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", backgroundColor: "#ef4444", color: "#ffffff" }}>{item.badge}</span>
                    )}
                  </span>
                )}
                {showTabLabel && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
function __WebifyTimer(__props: any) {
  const { ms = 4000, onTrigger, resetKey } = __props;
  const __cb = React.useRef(onTrigger);
  __cb.current = onTrigger;
  React.useEffect(() => {
    if (!ms || ms <= 0 || !__cb.current) return;
    const __t = setTimeout(() => __cb.current?.(), ms);
    return () => clearTimeout(__t);
  }, [ms, resetKey]);
  return null;
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
type BottomTabScreenItem = { id: string; label: string; icon?: any; activeIcon?: any; badge?: string | number | boolean; disabled?: boolean; initialRoute?: string; content?: any; render?: (nav: BottomTabNavHelper) => any; component?: (nav: BottomTabNavHelper) => any; routes?: Record<string, (nav: BottomTabNavHelper) => any> };
import { useTheme } from "../theme.web";
import HomeScreen from "./screens/Browse/HomeScreen.web";
import NotificationsScreen from "./screens/Notification/Notification.web";
import AllProductsPage from "./screens/Browse/SearchScreen.web";
import ProductDetailPage from "./screens/Browse/ProductDetailScreen.web";
import CartPage from "./screens/cart/CartPage.web";
import CheckoutPage from "./screens/cart/Checkout.web";
import ConfirmPage from "./screens/cart/ConfrimCheckout.web";
import OrderPage from "./screens/Orders/OrderPage.web";
import ProfilePage from "./screens/Account/Account.web";
const GREEN = "#174D32";
const WHITE = "#FFFFFF";
interface TabIconProps {
    color?: string;
    size?: number;
}
// Browse / Home Icon
const HomeIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 10.5L12 3L21 10.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 9.5V20H19V9.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 20V13H15V20" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>);
// Shopping Cart Icon
const CartIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 3H5L7.2 14.2C7.4 15.2 8.2 16 9.2 16H18C19 16 19.8 15.3 20 14.3L21 8H6" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="10" cy="20" r="1.5" stroke={color} strokeWidth={1.8}/>
    <circle cx="18" cy="20" r="1.5" stroke={color} strokeWidth={1.8}/>
  </svg>);
// Orders / Package Icon
const OrdersIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 7L12 2.5L21 7V17L12 21.5L3 17V7Z" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.5 7.2L12 11.5L20.5 7.2" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 11.5V21" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
    <path d="M7.5 4.8L16.5 9.2" stroke={color} strokeWidth={1.5} strokeLinecap="round"/>
  </svg>);
// Notifications / Bell Icon
const NotificationIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M18 8C18 4.7 15.3 2 12 2C8.7 2 6 4.7 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 21H14" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
  </svg>);
// Account / User Icon
const AccountIcon = ({ color = GREEN, size = 22 }: TabIconProps) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.8}/>
    <path d="M4 21C4 17.1 7.1 14 11 14H13C16.9 14 20 17.1 20 21" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>);
export const AppTabs: React.FC = () => {
    const { bg, text, border, colors } = useTheme();
    const [activeTabId, setActiveTabId] = useState("home");
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMsg, setToastMsg] = useState("");
    const { width } = useWindowDimensions();
    const isDesktop = width >= 768;
    const showToast = (message: string) => {
        setToastMsg(message);
        setToastVisible(true);
    };
    const tabs: BottomTabScreenItem[] = [
        // Browse
        {
            id: "home",
            label: "Browse",
            icon: <HomeIcon color={activeTabId === "home" ? WHITE : GREEN}/>,
            routes: {
                Home: (nav: BottomTabNavHelper) => <HomeScreen nav={nav}/>,
                Search: (nav: BottomTabNavHelper) => (<AllProductsPage nav={nav} showToast={showToast}/>),
                productDetail: (nav: BottomTabNavHelper) => (<ProductDetailPage nav={nav}/>),
            },
        },
        // Cart
        {
            id: "cart",
            label: "Cart",
            icon: <CartIcon color={activeTabId === "cart" ? WHITE : GREEN}/>,
            routes: {
                Cart: (nav: BottomTabNavHelper) => <CartPage nav={nav}/>,
                checkout: (nav: BottomTabNavHelper) => <CheckoutPage nav={nav}/>,
                ConfirmCheckout: (nav: BottomTabNavHelper) => <ConfirmPage nav={nav}/>,
            },
        },
        // Orders
        {
            id: "orders",
            label: "Orders",
            icon: <OrdersIcon color={activeTabId === "orders" ? WHITE : GREEN}/>,
            routes: {
                Orders: (_nav: BottomTabNavHelper) => <OrderPage />,
            },
        },
        // Notifications
        {
            id: "notifications",
            label: "Notifications",
            icon: (<NotificationIcon color={activeTabId === "notifications" ? WHITE : GREEN}/>),
            routes: {
                Notifications: (_nav: BottomTabNavHelper) => <NotificationsScreen />,
            },
        },
        // Account
        {
            id: "account",
            label: "Account",
            icon: <AccountIcon color={activeTabId === "account" ? WHITE : GREEN}/>,
            routes: {
                Account: (_nav: BottomTabNavHelper) => <ProfilePage />,
            },
        },
    ];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
      <__WebifyTabShell items={tabs || []} activeId={activeTabId} initialTab={(activeTabId)} onChange={setActiveTabId} variant={"default"} elevation={0} showLabels={"always"} bg={bg.surface} activePill={colors.primary[500]} inactivePill={"transparent"} activeText={isDesktop ? WHITE : "#000000"} inactiveText={text.secondary} activeIcon={WHITE} fontFamily={"Parkinsans"} borderColor={border.default} fixed={Boolean(true)} hideOnNested={Boolean(true)} pillRadius={"9999px"} renderChild={undefined}></__WebifyTabShell>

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
