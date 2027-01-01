import React, { useState } from "react";
function __WebifyTabs(__props: any) {
    const { tabs = [], activeTab, onChange, variant = "fixed", equalWidth = false, centered = false, activeBg = "#0b4b89", inactiveBg = "#f3f4f6", activeText = "#0b4b89", inactiveText = "#64748b", radius = "8px", fontFamily = "inherit" } = __props;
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
export default function AdditionalComponentCatalog() {
    const [activeTab, setActiveTab] = useState("overview");
    const [variant, setVariant] = useState("medium");
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [quantity, setQuantity] = React.useState(2);
    const [commandPaletteVisible, setCommandPaletteVisible] = useState(false);
    const navigationItems = [
        { id: "home", label: "Home" },
        { id: "products", label: "Products" },
        { id: "profile", label: "Profile" },
    ];
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "24px"
        }}>
      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Accordion</h3>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
            <h3 style={{
            fontFamily: "Parkinsans"
        }}>Frequently Asked Questions</h3>

            <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "100%"
        }}>
      {[
            {
                id: "webify",
                title: "What is Webify?",
                content: "A React Native component toolkit.",
            },
            {
                id: "how-it-works",
                title: "How does it work?",
                content: "It provides reusable components.",
            },
        ].map((item: any, idx: number, arr: any[]) => (<details key={item.id || idx} name="webify-acc-1435" style={{
                borderRadius: "12px",
                border: "1px solid #EAE5DF",
                overflow: "hidden",
                backgroundColor: "#ffffff",
                boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)"
            }}>
          <summary style={{
                padding: "14px 18px",
                fontWeight: "600",
                cursor: "pointer",
                backgroundColor: "#f9fafb",
                color: "#382B29",
                fontSize: "15px",
                userSelect: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                listStyle: "none"
            }}>
            <span>{item.title}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </summary>
          <div style={{
                padding: "14px 18px",
                borderTop: "1px solid #EAE5DF",
                backgroundColor: "#ffffff",
                color: "#817773",
                fontSize: "14px",
                lineHeight: "1.6"
            }}>
            {item.content}
          </div>
        </details>))}
    </div>
          </div>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Tabs</h3>
          <__WebifyTabs tabs={[
            { id: "overview", label: "Overview" },
            { id: "details", label: "Details" },
        ]} activeTab={activeTab} onChange={setActiveTab} variant={"fixed"} equalWidth={Boolean(false)} centered={Boolean(false)} activeBg={"#0b4b89"} inactiveBg={"#f3f4f6"} activeText={"#0b4b89"} inactiveText={"#817773"} radius={"8px"} fontFamily={"Parkinsans"}></__WebifyTabs>
          <p style={{
            fontFamily: "Parkinsans"
        }}>Selected tab: {activeTab}</p>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Skeleton</h3>
          <div aria-busy="true" style={{
            backgroundColor: "#e5e7eb",
            borderRadius: "2px",
            animation: "rn-pulse 1.5s ease-in-out infinite",
            width: "100%",
            height: "20px"
        }}/>
          <div aria-busy="true" style={{
            backgroundColor: "#e5e7eb",
            borderRadius: "2px",
            animation: "rn-pulse 1.5s ease-in-out infinite",
            width: "70%",
            height: "20px"
        }}/>
          <div aria-busy="true" style={{
            backgroundColor: "#e5e7eb",
            borderRadius: "2px",
            animation: "rn-pulse 1.5s ease-in-out infinite",
            width: "45%",
            height: "20px"
        }}/>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Table</h3>

          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
            borderRadius: "8px",
            border: "1px solid #EAE5DF",
            backgroundColor: "#ffffff",
            overflow: "hidden"
        }}>
            <thead>
              <tr style={{
            borderBottom: "1px solid #e8e7e6"
        }}>
                <th style={{
            padding: "10px 14px",
            fontWeight: "600",
            fontSize: "12px",
            color: "#817773",
            backgroundColor: "#f3f4f6",
            borderBottom: "1px solid #EAE5DF"
        }}>Name</th>
                <th style={{
            padding: "10px 14px",
            fontWeight: "600",
            fontSize: "12px",
            color: "#817773",
            backgroundColor: "#f3f4f6",
            borderBottom: "1px solid #EAE5DF"
        }}>Role</th>
              </tr>
            </thead>

            <tbody>
              <tr style={{
            borderBottom: "1px solid #e8e7e6"
        }}>
                <td style={{
            padding: "12px 14px",
            fontSize: "13px",
            color: "#382B29",
            borderBottom: "1px solid #e8e7e6"
        }}>Ayesha</td>
                <td style={{
            padding: "12px 14px",
            fontSize: "13px",
            color: "#382B29",
            borderBottom: "1px solid #e8e7e6"
        }}>Developer</td>
              </tr>

              <tr style={{
            borderBottom: "1px solid #e8e7e6"
        }}>
                <td style={{
            padding: "12px 14px",
            fontSize: "13px",
            color: "#382B29",
            borderBottom: "1px solid #e8e7e6"
        }}>Hamza</td>
                <td style={{
            padding: "12px 14px",
            fontSize: "13px",
            color: "#382B29",
            borderBottom: "1px solid #e8e7e6"
        }}>Designer</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Timeline</h3>
          <ul style={{ listStyle: "none", padding: "0px", margin: "0px", display: "flex", flexDirection: "column" }}>
      {[
            {
                title: "Account created",
                status: "completed",
                time: "09:00 AM",
            },
            {
                title: "Profile completed",
                status: "completed",
                time: "10:30 AM",
            },
            { title: "Review pending", status: "pending", time: "11:00 AM" },
        ].map((item: any, idx: number, arr: any[]) => {
            const isLast = idx === arr.length - 1;
            const st = item.status || "pending";
            const dotColor = st === "completed" ? ("#10b981") : st === "current" ? ("#0b4b89") : ("#D8CEC5");
            return (<li key={item.id || idx} style={{ display: "flex", gap: "12px", position: "relative", paddingBottom: isLast ? "0" : "20px", listStyle: "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "9999px",
                    backgroundColor: dotColor,
                    border: st === "current" ? "3px solid #d3dfea" : "none",
                    zIndex: 1,
                    marginTop: "4px"
                }}/>
              {!isLast && (<div style={{
                        position: "absolute",
                        top: "16px",
                        bottom: "0",
                        left: "5px",
                        width: "2px",
                        backgroundColor: st === "completed" ? ("#10b981") : ("#EAE5DF")
                    }}/>)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#382B29" }}>{item.title}</span>
                {item.time && <span style={{ fontSize: "11px", color: "#988f8c" }}>{item.time}</span>}
              </div>
              {item.description && <p style={{ margin: "0px", fontSize: "12px", color: "#817773" }}>{item.description}</p>}
            </div>
          </li>);
        })}
    </ul>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Shelf</h3>
          <section style={{
            display: "flex",
            overflowX: "auto",
            gap: "16px",
            padding: "12px 4px",
            WebkitOverflowScrolling: "touch"
        }}>
            <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "16px"
        }}>
              <p style={{
            fontFamily: "Parkinsans"
        }}>Shelf item 1</p>
            </article>
            <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "16px"
        }}>
              <p style={{
            fontFamily: "Parkinsans"
        }}>Shelf item 2</p>
            </article>
          </section>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>TreeView</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "#382B29" }}>
      {[
            {
                id: "1",
                label: "Development",
                children: [
                    { id: "2", label: "Frontend" },
                    { id: "3", label: "Backend" },
                ],
            },
        ].map((item: any) => {
            const isSel = item.id === ("");
            const hasChildren = item.children && item.children.length > 0;
            return (<div key={item.id} style={{ display: "flex", flexDirection: "column" }}>
            <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    backgroundColor: isSel ? "#ebf1f6" : "transparent",
                    color: isSel ? "#0b4b89" : "#382B29",
                    fontWeight: isSel ? "600" : "400",
                    cursor: "pointer"
                }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "16px" }}>
                {hasChildren ? (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>) : (<span style={{ width: "6px", height: "6px", borderRadius: "9999px", backgroundColor: isSel ? "#0b4b89" : "#988f8c", display: "inline-block" }}/>)}
              </span>
              <span>{item.label}</span>
            </div>
            {hasChildren && (<div style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "2px" }}>
                {(item.children || []).map((child: any) => {
                        const isChildSel = child.id === ("");
                        return (<div key={child.id} style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "3px 8px",
                                borderRadius: "6px",
                                backgroundColor: isChildSel ? "#ebf1f6" : "transparent",
                                color: isChildSel ? "#0b4b89" : "#817773",
                                fontWeight: isChildSel ? "600" : "400",
                                cursor: "pointer"
                            }}>
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "16px" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "9999px", backgroundColor: isChildSel ? "#0b4b89" : "#988f8c", display: "inline-block" }}/>
                      </span>
                      <span>{child.label}</span>
                    </div>);
                    })}
              </div>)}
          </div>);
        })}
    </div>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>List</h3>
          <ul>
            <li style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            padding: "12px 16px",
            borderBottom: "none",
            cursor: "default",
            listStyle: "none"
        }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: "0px" }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0px" }}>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#382B29" }}>{"First item"}</span>
          
        </div>
      </div>
      
    </li>
            <li style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            padding: "12px 16px",
            borderBottom: "none",
            cursor: "default",
            listStyle: "none"
        }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: "0px" }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0px" }}>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#382B29" }}>{"Second item"}</span>
          
        </div>
      </div>
      
    </li>
            <li style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            padding: "12px 16px",
            borderBottom: "none",
            cursor: "default",
            listStyle: "none"
        }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: "0px" }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0px" }}>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#382B29" }}>{"Third item"}</span>
          
        </div>
      </div>
      
    </li>
          </ul>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>EmptyState</h3>
          <section style={{
            textAlign: "center",
            padding: "32px 16px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px"
        }}>
      <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "56px", height: "56px", borderRadius: "28px", backgroundColor: "#ebf1f6", color: "#0b4b89", marginBottom: "4px" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
          <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
        </svg>
      </div>
      <h4 style={{ margin: "0px", fontSize: "16px", fontWeight: "600", color: "#382B29" }}>{"No data found"}</h4>
      <p style={{ margin: "0px", fontSize: "13px", color: "#817773", maxWidth: "320px" }}>{"There are currently no items to display."}</p>
      
    </section>
        </div>
      </article>

      {/* MEDIA */}
      <h2 style={{
            fontFamily: "Parkinsans"
        }}>Media</h2>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Image</h3>
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800" style={{
            width: "300px",
            height: "180px"
        }}/>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>ImageSlider</h3>
          <div role="region" aria-label="Image slider" style={{
            position: "relative",
            width: "100%",
            height: "220px",
            borderRadius: "8px",
            overflow: "hidden",
            backgroundColor: "#f3f4f6",
            userSelect: "none"
        }}>
      <div className="slider-track" onScroll={e => {
            const track = e.currentTarget;
            const w = track.clientWidth || 1;
            const idx = Math.round(track.scrollLeft / w);
            const root = track.parentElement;
            if (root) {
                const dots = root.querySelectorAll(".slider-dot");
                dots.forEach((dot: any, i: number) => {
                    const isActive = i === idx;
                    dot.style.width = isActive ? "18px" : "6px";
                    dot.style.backgroundColor = isActive ? "#0b4b89" : "rgba(255, 255, 255, 0.7)";
                });
                const scope = root.parentElement?.querySelector(".slider-thumbs") ? root.parentElement : root;
                const thumbs = scope?.querySelectorAll(".slider-thumb");
                thumbs?.forEach((th: any, i: number) => {
                    const isActive = i === idx;
                    th.style.borderColor = isActive ? ("#0b4b89") : "transparent";
                    th.style.opacity = isActive ? "1" : "0.75";
                });
                const counter = root.querySelector(".slider-counter");
                if (counter && dots.length > 0)
                    counter.textContent = (idx + 1) + " / " + dots.length;
            }
        }} style={{
            display: "flex",
            flexDirection: "row",
            width: "100%",
            height: "100%",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollBehavior: "smooth",
            scrollbarWidth: "none"
        }}>
        {[
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
        ].map((src: any, idx: number) => (<img key={idx} src={src} alt={"Slide " + (idx + 1)} style={{
                flex: "0 0 100%",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                scrollSnapAlign: "start",
                display: "block"
            }}/>))}
      </div>

      
        <button type="button" aria-label="Previous image" onClick={e => {
            const root = e.currentTarget.parentElement;
            const track = root?.querySelector(".slider-track") as HTMLElement;
            if (track) {
                const w = track.clientWidth || 1;
                const curIdx = Math.round(track.scrollLeft / w);
                const total = track.children.length;
                const prevIdx = (curIdx - 1 + total) % total;
                track.scrollTo({ left: prevIdx * w, behavior: "smooth" });
                const dots = root?.querySelectorAll(".slider-dot");
                dots?.forEach((dot: any, i: number) => {
                    const isActive = i === prevIdx;
                    dot.style.width = isActive ? "18px" : "6px";
                    dot.style.backgroundColor = isActive ? "#0b4b89" : "rgba(255, 255, 255, 0.7)";
                });
                const scope = root?.parentElement?.querySelector(".slider-thumbs") ? root.parentElement : root;
                const thumbs = scope?.querySelectorAll(".slider-thumb");
                thumbs?.forEach((th: any, i: number) => {
                    const isActive = i === prevIdx;
                    th.style.borderColor = isActive ? ("#0b4b89") : "transparent";
                    th.style.opacity = isActive ? "1" : "0.75";
                });
                const counter = root?.querySelector(".slider-counter");
                if (counter && total > 0)
                    counter.textContent = (prevIdx + 1) + " / " + total;
            }
        }} style={{
            position: "absolute",
            left: "8px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "32px",
            height: "32px",
            borderRadius: "16px",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: "700",
            color: "#1f2937",
            boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
            zIndex: 5
        }}>
          ‹
        </button>

        <button type="button" aria-label="Next image" onClick={e => {
            const root = e.currentTarget.parentElement;
            const track = root?.querySelector(".slider-track") as HTMLElement;
            if (track) {
                const w = track.clientWidth || 1;
                const curIdx = Math.round(track.scrollLeft / w);
                const total = track.children.length;
                const nextIdx = (curIdx + 1) % total;
                track.scrollTo({ left: nextIdx * w, behavior: "smooth" });
                const dots = root?.querySelectorAll(".slider-dot");
                dots?.forEach((dot: any, i: number) => {
                    const isActive = i === nextIdx;
                    dot.style.width = isActive ? "18px" : "6px";
                    dot.style.backgroundColor = isActive ? "#0b4b89" : "rgba(255, 255, 255, 0.7)";
                });
                const scope = root?.parentElement?.querySelector(".slider-thumbs") ? root.parentElement : root;
                const thumbs = scope?.querySelectorAll(".slider-thumb");
                thumbs?.forEach((th: any, i: number) => {
                    const isActive = i === nextIdx;
                    th.style.borderColor = isActive ? ("#0b4b89") : "transparent";
                    th.style.opacity = isActive ? "1" : "0.75";
                });
                const counter = root?.querySelector(".slider-counter");
                if (counter && total > 0)
                    counter.textContent = (nextIdx + 1) + " / " + total;
            }
        }} style={{
            position: "absolute",
            right: "8px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "32px",
            height: "32px",
            borderRadius: "16px",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: "700",
            color: "#1f2937",
            boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
            zIndex: 5
        }}>
          ›
        </button>
      

      
        <div className="slider-dots" style={{
            position: "absolute",
            bottom: "10px",
            left: "0",
            right: "0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
            zIndex: 5
        }}>
          {[
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
        ].map((_: any, idx: number) => (<button key={idx} type="button" className="slider-dot" aria-label={"Go to slide " + (idx + 1)} onClick={e => {
                const root = e.currentTarget.closest("[role=\"region\"]");
                const track = root?.querySelector(".slider-track") as HTMLElement;
                if (track) {
                    const w = track.clientWidth || 1;
                    track.scrollTo({ left: idx * w, behavior: "smooth" });
                    const dots = root?.querySelectorAll(".slider-dot");
                    dots?.forEach((dot: any, i: number) => {
                        const isActive = i === idx;
                        dot.style.width = isActive ? "18px" : "6px";
                        dot.style.backgroundColor = isActive ? "#0b4b89" : "rgba(255, 255, 255, 0.7)";
                    });
                    const scope = root?.parentElement?.querySelector(".slider-thumbs") ? root.parentElement : root;
                    const thumbs = scope?.querySelectorAll(".slider-thumb");
                    thumbs?.forEach((th: any, i: number) => {
                        const isActive = i === idx;
                        th.style.borderColor = isActive ? ("#0b4b89") : "transparent";
                        th.style.opacity = isActive ? "1" : "0.75";
                    });
                    const counter = root?.querySelector(".slider-counter");
                    if (counter && dots)
                        counter.textContent = (idx + 1) + " / " + dots.length;
                }
            }} style={{
                width: idx === 0 ? "18px" : "6px",
                height: "6px",
                borderRadius: "3px",
                backgroundColor: idx === 0 ? "#0b4b89" : "rgba(255,255,255,0.7)",
                border: "none",
                cursor: "pointer",
                padding: "0px",
                transition: "all 0.2s ease"
            }}/>))}
        </div>
      

      
    </div>
        </div>
      </article>

      {/* OVERLAYS & MENUS */}
      <h2 style={{
            fontFamily: "Parkinsans"
        }}>Overlays &amp; Menus</h2>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>CommandPalette</h3>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
            <button onClick={() => setCommandPaletteVisible(true)} style={{
            backgroundColor: "transparent",
            color: "#382B29",
            borderWidth: "1.5px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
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
              Open Command Palette
            </button>

            <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
              <button onClick={() => setCommandPaletteVisible(true)} style={{
            backgroundColor: "transparent",
            color: "#382B29",
            borderWidth: "1.5px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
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
                Open Command Palette
              </button>

              {commandPaletteVisible && <dialog open role="dialog" aria-modal="true" onClick={() => setCommandPaletteVisible(false)} style={{
                position: "fixed",
                top: "0px",
                left: "0px",
                right: "0px",
                bottom: "0px",
                width: "100%",
                height: "100%",
                maxWidth: "100%",
                maxHeight: "100%",
                margin: "0px",
                padding: "0px",
                border: "none",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                paddingTop: "15vh",
                zIndex: 9999,
                backdropFilter: "blur(4px)"
            }}>
      <div onClick={e => e.stopPropagation()} style={{
                backgroundColor: "#ffffff",
                border: "1px solid #EAE5DF",
                borderRadius: "12px",
                width: "100%",
                maxWidth: "540px",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.2)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column"
            }}>
        <div style={{ display: "flex", alignItems: "center", padding: "12px 16px", borderBottom: "1px solid #EAE5DF" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px", flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" placeholder="Type a command or search..." autoFocus onKeyDown={e => {
                if (e.key === "Escape")
                    (() => setCommandPaletteVisible(false))?.();
                if (e.key === "Enter") {
                    const first = e.currentTarget.closest("dialog")?.querySelector("[data-cp-item]:not([hidden])") as HTMLElement | null;
                    first?.click();
                }
            }} onChange={e => {
                const q = e.currentTarget.value.toLowerCase();
                const root = e.currentTarget.closest("dialog");
                root?.querySelectorAll("[data-cp-item]").forEach((el: any) => {
                    const text = (el.getAttribute("data-cp-text") || "").toLowerCase();
                    el.style.display = !q || text.includes(q) ? "flex" : "none";
                    if (!q || text.includes(q))
                        el.removeAttribute("hidden");
                    else
                        el.setAttribute("hidden", "");
                });
            }} style={{
                width: "100%",
                border: "none",
                outline: "none",
                fontSize: "14px",
                color: "#382B29",
                backgroundColor: "transparent"
            }}/>
          <button type="button" onClick={() => setCommandPaletteVisible(false)} style={{ background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: "14px" }}>
            ESC
          </button>
        </div>
        <div style={{ maxHeight: "300px", overflowY: "auto", padding: "8px" }}>
          {[
                {
                    title: "Navigation",
                    items: [
                        {
                            id: "home",
                            label: "Go to Home",
                            description: "Open the home page",
                            onSelect: () => {
                                console.log("Home selected");
                                setCommandPaletteVisible(false);
                            },
                        },
                        {
                            id: "settings",
                            label: "Open Settings",
                            description: "Manage your preferences",
                            onSelect: () => {
                                console.log("Settings selected");
                                setCommandPaletteVisible(false);
                            },
                        },
                    ],
                },
            ].map((grp: any, gIdx: number) => (<div key={grp.title || gIdx} style={{ marginBottom: "8px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "#817773", textTransform: "uppercase", padding: "4px 8px" }}>
                {grp.title}
              </div>
              {(grp.items || []).map((it: any) => (<div key={it.id} data-cp-item="true" data-cp-text={(it.label || "") + " " + (it.description || "")} onClick={() => {
                        it.onSelect?.();
                        (() => setCommandPaletteVisible(false))?.();
                    }} style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "13px",
                        color: "#382B29"
                    }}>
                  <div>
                    <div style={{ fontWeight: "500" }}>{it.label}</div>
                    {it.description && <div style={{ fontSize: "11px", color: "#817773" }}>{it.description}</div>}
                  </div>
                  {it.shortcut && (<kbd style={{
                            padding: "2px 6px",
                            borderRadius: "4px",
                            backgroundColor: "#f1f5f9",
                            border: "1px solid #EAE5DF",
                            fontSize: "11px",
                            color: "#817773"
                        }}>
                      {it.shortcut}
                    </kbd>)}
                </div>))}
            </div>))}
        </div>
      </div>
    </dialog>}
            </div>
          </div>
          <p style={{
            fontFamily: "Parkinsans",
            color: "#817773"
        }}>
            Command palette preview using the component's default configuration.
          </p>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Menu</h3>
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
                backgroundColor: "transparent",
                color: "#382B29",
                borderWidth: "1.5px",
                borderStyle: "solid",
                borderColor: "#EAE5DF",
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
            }}>Open Menu</button>}</span>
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
            (() => console.log("Edit selected"))();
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
      <span>{"Edit"}</span>
      
    </button>

            <button type="button" role="menuitem" disabled={false} onClick={e => {
            (() => console.log("Duplicate selected"))();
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
      <span>{"Duplicate"}</span>
      
    </button>

            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "4px 0" }}/>

            <button type="button" role="menuitem" disabled={false} onClick={e => {
            (() => console.log("Delete selected"))();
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
            color: "#dc2626",
            fontSize: "13px",
            fontWeight: "500",
            fontFamily: "inherit",
            cursor: "pointer",
            opacity: 1,
            textAlign: "left"
        }}>
      <span>{"Delete"}</span>
      
    </button>
          </div>
          </details>
          <p style={{
            fontFamily: "Parkinsans",
            color: "#817773"
        }}>
            Menu preview using the component's default configuration.
          </p>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Tooltip</h3>
          <div className="webify-tooltip-wrapper" style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={e => {
            const bubble = e.currentTarget.querySelector(".webify-tooltip-bubble") as HTMLElement;
            if (bubble)
                bubble.style.display = "block";
        }} onMouseLeave={e => {
            const bubble = e.currentTarget.querySelector(".webify-tooltip-bubble") as HTMLElement;
            if (bubble)
                bubble.style.display = "none";
        }}>
            <button style={{
            backgroundColor: "transparent",
            color: "#382B29",
            borderWidth: "1.5px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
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
        }}>Hover me</button>
          <div className="webify-tooltip-bubble" role="tooltip" style={{
            display: "none",
            position: "absolute",
            bottom: "calc(100% + 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#111827",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: "500",
            padding: "5px 10px",
            borderRadius: "6px",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 1070,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
        }}>Helpful information</div>
          </div>
        </div>
      </article>

      {/* NAVIGATION */}
      <h2 style={{
            fontFamily: "Parkinsans"
        }}>Navigation</h2>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>BottomTabLayout</h3>
          <__WebifyTabShell items={navigationItems || []} activeId={undefined} initialTab={((navigationItems || [])[0]?.id ?? "")} onChange={undefined} variant={"default"} elevation={3} showLabels={"always"} bg={"#ffffff"} activePill={"#ebf1f6"} inactivePill={"transparent"} activeText={"#0b4b89"} inactiveText={"#817773"} fontFamily={"inherit"} borderColor={"#EAE5DF"} fixed={Boolean(false)} hideOnNested={Boolean(false)} pillRadius={"9999px"} renderChild={undefined}></__WebifyTabShell>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>BottomNavigation</h3>
          <nav style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            padding: ("8px 12px"),
            backgroundColor: "#ffffff",
            borderTop: ("1px solid " + ("#EAE5DF")),
            border: undefined,
            borderRadius: undefined,
            margin: undefined,
            width: "100%",
            boxSizing: "border-box",
            position: "sticky",
            left: undefined,
            right: undefined,
            bottom: "0px",
            zIndex: 50
        }}>
      {(navigationItems || []).map((item: any) => {
            const isActive = item.id === ("home");
            return (<button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && (id => console.log("Selected navigation item:", id))(item.id)} style={{
                    backgroundColor: "transparent",
                    border: "none",
                    flex: 1,
                    padding: "4px 8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                    cursor: item.disabled ? "not-allowed" : "pointer",
                    color: isActive ? ("#0b4b89") : ("#817773"),
                    fontFamily: "inherit",
                    fontWeight: isActive ? "600" : "500",
                    fontSize: "12px",
                    position: "relative",
                    transition: "all 0.15s ease"
                }}>
            {item.icon && (<span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "4px 16px",
                        borderRadius: "9999px",
                        backgroundColor: isActive ? ("#ebf1f6") : ("transparent"),
                        color: isActive ? ("#0b4b89") : ("#817773"),
                        transition: "background-color 0.15s ease"
                    }}>
                {isActive && item.activeIcon ? item.activeIcon : item.icon}
              </span>)}
            {<span>{item.label}</span>}
            {item.badge !== undefined && item.badge !== null && item.badge !== false ? (<span style={{
                        position: "absolute",
                        top: typeof item.badge === "boolean" ? "2px" : "-4px",
                        right: typeof item.badge === "boolean" ? "14px" : "-4px",
                        backgroundColor: "#ef4444",
                        color: "#ffffff",
                        borderRadius: "9999px",
                        fontSize: "10px",
                        fontWeight: "700",
                        padding: typeof item.badge === "boolean" ? "0" : "1px 5px",
                        width: typeof item.badge === "boolean" ? "8px" : undefined,
                        height: typeof item.badge === "boolean" ? "8px" : undefined
                    }}>
                {typeof item.badge === "boolean" ? null : item.badge}
              </span>) : null}
          </button>);
        })}
    </nav>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>NavigationDrawer</h3>
          <button onClick={() => setDrawerVisible(true)} style={{
            backgroundColor: "transparent",
            color: "#382B29",
            borderWidth: "1.5px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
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
            Open navigation drawer
          </button>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Steps</h3>
          <nav aria-label="Progress Steps" style={{ width: "100%" }}>
      <ol style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            listStyle: "none",
            margin: "0px",
            padding: "0px",
            width: "100%"
        }}>
        {[
            { title: "Account" },
            { title: "Profile" },
            { title: "Complete" },
        ].map((step: any, idx: number, arr: any[]) => {
            const isDone = idx < (1);
            const isCurrent = idx === (1);
            const bg = isCurrent ? ("#0b4b89") : isDone ? ("#10b981") : ("#e5e7eb");
            const fg = isCurrent ? ("#ffffff") : isDone ? "#ffffff" : "#6b7280";
            const lineBg = isDone ? ("#10b981") : ("#e5e7eb");
            return (<li key={step.id || idx} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flex: "1",
                    cursor: "default"
                }}>
              <div style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "9999px",
                    backgroundColor: bg,
                    color: fg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "700",
                    flexShrink: 0
                }}>
                {isDone ? "\u2713" : idx + 1}
              </div>
              <div style={{ display: "flex", flexDirection: "column", minWidth: "0px", overflow: "hidden" }}>
                <span style={{ fontSize: "11px", fontWeight: isCurrent ? "700" : "600", color: isCurrent ? "#382B29" : "#817773", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {step.title}
                </span>
                {step.description && (<span style={{ fontSize: "10px", color: "#9ca3af", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{step.description}</span>)}
              </div>
              {idx < arr.length - 1 && (<div style={{ flex: 1, height: "2px", backgroundColor: lineBg, margin: "0 8px" }}/>)}
            </li>);
        })}
      </ol>
    </nav>
        </div>
      </article>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Breadcrumb</h3>
        </div>
      </article>

      {/* SITE COMPONENTS */}
      <h2 style={{
            fontFamily: "Parkinsans"
        }}>Site Components</h2>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>Footer</h3>
          <footer style={{
            backgroundColor: "#f9fafb",
            borderTop: "1px solid #EAE5DF",
            padding: "32px 24px 20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            width: "100%",
            boxSizing: "border-box"
        }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "24px" }}>
        
        {[].map((col: any, idx: number) => (<div key={idx} style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "100px" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "#382B29", textTransform: "uppercase", letterSpacing: "0.8px" }}>{col.title}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {(col.links || []).map((l: any, lIdx: number) => (<button key={lIdx} type="button" onClick={l.onPress} style={{ background: "none", border: "none", padding: "0px", textAlign: "left", fontSize: "13px", color: "#817773", cursor: "pointer" }}>
                  {l.label}
                </button>))}
            </div>
          </div>))}
        
      </div>
      <hr style={{ border: "none", borderTop: "1px solid #EAE5DF", margin: "0px" }}/>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "12px", color: "#9ca3af" }}>{"\u00A9 2026 All rights reserved."}</span>
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {[].map((l: any, idx: number) => (<button key={idx} type="button" onClick={l.onPress} style={{ background: "none", border: "none", padding: "0px", fontSize: "12px", color: "#817773", cursor: "pointer" }}>
              {l.label}
            </button>))}
        </div>
      </div>
    </footer>
        </div>
      </article>

      {/* E-COMMERCE */}
      <h2 style={{
            fontFamily: "Parkinsans"
        }}>E-commerce</h2>

      <article style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            padding: "24px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>VariantSelector</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      
      <div role="radiogroup" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
        {[
            { id: "small", label: "Small", value: "small" },
            { id: "medium", label: "Medium", value: "medium" },
            { id: "large", label: "Large", value: "large" },
        ].map((opt: any) => {
            const isSelected = opt.id === (variant);
            if (false) {
                const swatch = opt.value || opt.id;
                return (<button key={opt.id} type="button" role="radio" aria-checked={isSelected} disabled={opt.disabled} onClick={() => !opt.disabled && (setVariant)(opt.id)} title={opt.label || opt.id} style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "9999px",
                        backgroundColor: swatch,
                        border: isSelected ? ("2px solid " + ("#0b4b89")) : ("1px solid " + ("#EAE5DF")),
                        outline: isSelected ? "2px solid #6d93b8" : "none",
                        outlineOffset: "1px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: opt.disabled ? "not-allowed" : "pointer",
                        opacity: opt.disabled ? 0.35 : 1,
                        boxSizing: "border-box"
                    }}>
                {isSelected && (<span style={{ color: swatch === "#ffffff" || swatch === "white" ? "#111827" : "#ffffff", fontSize: "14px", fontWeight: "bold" }}>✓</span>)}
              </button>);
            }
            return (<button key={opt.id} type="button" role="radio" aria-checked={isSelected} disabled={opt.disabled} onClick={() => !opt.disabled && (setVariant)(opt.id)} style={{
                    minWidth: "44px",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: isSelected ? ("2px solid " + ("#0b4b89")) : ("1px solid " + ("#EAE5DF")),
                    backgroundColor: isSelected ? ("#ebf1f6") : opt.disabled ? "#f3f4f6" : "#ffffff",
                    color: isSelected ? ("#07335d") : opt.disabled ? "#9ca3af" : ("#382B29"),
                    fontWeight: isSelected ? "700" : "500",
                    fontSize: "13px",
                    textDecoration: opt.disabled ? "line-through" : "none",
                    cursor: opt.disabled ? "not-allowed" : "pointer",
                    opacity: opt.disabled ? 0.45 : 1
                }}>
              {opt.label || opt.id}
            </button>);
        })}
      </div>
    </div>
          <p style={{
            fontFamily: "Parkinsans"
        }}>Selected size: {variant}</p>
        </div>
      </article>

    
        <article style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #EAE5DF",
            gap: "12px",
            boxSizing: "border-box"
        }}>
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "14px", flex: "1 1 180px", minWidth: "0px" }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "8px", backgroundColor: "#f3f4f6", flexShrink: 0 }}/>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#382B29" }}>{"Sample Product"}</span>
          <span style={{ fontSize: "12px", color: "#817773" }}>{"Medium"}</span>
          <span style={{ fontSize: "14px", fontWeight: "700", color: "#382B29" }}>
            ${typeof 49.99 === "number" ? (49.99).toFixed(2) : 49.99}
          </span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "12px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #EAE5DF", borderRadius: "6px" }}>
          <button type="button" onClick={() => (setQuantity)(Math.max(1, (quantity) - 1))} style={{ width: "28px", height: "28px", border: "none", background: "none", color: "#382B29", cursor: "pointer", fontWeight: "bold" }}>
            -
          </button>
          <span style={{ minWidth: "24px", textAlign: "center", fontSize: "13px", fontWeight: "600", color: "#382B29" }}>{quantity}</span>
          <button type="button" onClick={() => (setQuantity)((quantity) + 1)} style={{ width: "28px", height: "28px", border: "none", background: "none", color: "#382B29", cursor: "pointer", fontWeight: "bold" }}>
            +
          </button>
        </div>
        <button type="button" onClick={() => {
            setQuantity(0);
            console.log("Product removed");
        }} title="Remove item" aria-label="Remove item" style={{ border: "none", background: "none", color: "#ef4444", cursor: "pointer", padding: "6px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
      </div>
    </article>
     
 
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
          <h3 style={{
            fontFamily: "Parkinsans"
        }}>CartSummary</h3>
          <aside role="region" aria-label="Order Summary" style={{
            backgroundColor: "#f9fafb",
            border: "1px solid #EAE5DF",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            boxSizing: "border-box"
        }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ fontSize: "16px", fontWeight: "700", margin: "0px", color: "#382B29" }}>Order Summary</h4>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#817773" }}>
          <span>Subtotal</span>
          <span style={{ fontWeight: "600", color: "#382B29" }}>${Number(99.98).toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#817773" }}>
          <span>Estimated Shipping</span>
          <span style={{ fontWeight: "600", color: "#16a34a" }}>{5}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#817773" }}>
          <span>Estimated Tax</span>
          <span style={{ fontWeight: "600", color: "#382B29" }}>${Number(8).toFixed(2)}</span>
        </div>
        {Number(10) > 0 && (<div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#16a34a" }}>
            <span>Discount </span>
            <span style={{ fontWeight: "600" }}>-${Number(10).toFixed(2)}</span>
          </div>)}
      </div>
      <form onSubmit={e => {
            e.preventDefault();
            const input = e.currentTarget.elements.namedItem("promo") as HTMLInputElement;
            if (input && input.value) {
                ((_code: string) => { })(input.value);
            }
        }} style={{ display: "flex", gap: "8px" }}>
        <input name="promo" placeholder="Promo code" style={{ flex: 1, minWidth: "0px", padding: "8px 12px", borderRadius: "6px", border: "1px solid #EAE5DF", backgroundColor: "#ffffff", color: "#382B29", fontSize: "13px", boxSizing: "border-box" }}/>
        <button type="submit" style={{ padding: "8px 14px", backgroundColor: "#ffffff", color: "#382B29", border: "1px solid #EAE5DF", borderRadius: "6px", fontSize: "13px", fontWeight: "600", cursor: "pointer", flexShrink: 0 }}>
          Apply
        </button>
      </form>
      <hr style={{ border: "none", borderTop: "1px solid #EAE5DF", margin: "0px" }}/>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "15px", fontWeight: "700", color: "#382B29" }}>Total</span>
        <span style={{ fontSize: "20px", fontWeight: "800", color: "#382B29" }}>
          ${Math.max(0, Number(99.98) + Number(8) - Number(10)).toFixed(2)}
        </span>
      </div>
      <button type="button" onClick={() => console.log("Proceeding to checkout")} style={{ width: "100%", padding: "12px", backgroundColor: "#0b4b89", color: "#ffffff", border: "none", borderRadius: "8px", fontWeight: "700", fontSize: "14px", cursor: "pointer" }}>
        Proceed to Checkout
      </button>
    </aside>
        </div>
    
    </div>);
}
