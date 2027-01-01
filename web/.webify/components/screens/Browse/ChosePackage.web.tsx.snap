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
const packages = [
    {
        id: "basic",
        name: "Basic Hand Wash",
        price: "$18",
        duration: "30 min",
        features: ["Exterior Wash", "Towel Dry"],
    },
    {
        id: "deluxe",
        name: "Deluxe Wash",
        price: "$30",
        duration: "45 min",
        features: ["Wheel Shine", "Tire Dressing"],
    },
    {
        id: "ultimate",
        name: "Ultimate Shine",
        price: "$49",
        duration: "80 min",
        features: ["Towel Dry", "Windows In & Out"],
    },
    {
        id: "platinum",
        name: "Platinum Works",
        price: "$78",
        duration: "120 min",
        features: ["Trunk Vacuum", "Dashboard Clean"],
    },
];
const services = [
    {
        id: "tire-dressing",
        name: "Tire Dressing",
        duration: "7 min",
        price: "$4.25",
    },
    {
        id: "dashboard-clean",
        name: "Dashboard Clean",
        duration: "10 min",
        price: "$2.50",
    },
    {
        id: "trunk-vacuum",
        name: "Trunk Vacuum",
        duration: "15 min",
        price: "$3.50",
    },
    {
        id: "rain-x-complete",
        name: "Rain-X Complete",
        duration: "5 min",
        price: "$5.50",
    },
    {
        id: "windows-in-out",
        name: "Windows In & Out",
        duration: "10 min",
        price: "$10.95",
    },
    {
        id: "sealer-hand-wax",
        name: "Sealer Hand Wax",
        duration: "8 min",
        price: "$4.75",
    },
];
export default function ChoosePackageScreen({ nav, }: {
    nav: BottomTabNavHelper;
}) {
    const [activeTab, setActiveTab] = useState("Packages");
    const [selectedPackage, setSelectedPackage] = useState("basic");
    const { bg, colors, text, border } = useTheme();
    const [selectedServices, setSelectedServices] = useState([
        "tire-dressing",
        "trunk-vacuum",
    ]);
    const toggleService = (id: string) => {
        setSelectedServices((current) => current.includes(id)
            ? current.filter((serviceId) => serviceId !== id)
            : [...current, id]);
    };
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "16px",
            marginTop: "20px",
            borderRadius: "12px",
            backgroundColor: bg.surface
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "0px",
            flex: 1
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
            <button onClick={() => {
            nav.pop();
        }} style={{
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
              <ChevronLeftIcon />
            </button>

            {/* Business information */}
            <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
              <h1 style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>
                Newburgh Auto Spa
              </h1>

              <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                <div role="img" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px"
        }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "2px" }}>
      {Array.from({ length: Number(5) || 5 }, (_, i) => {
            const starVal = i + 1;
            const filled = starVal <= Math.round(Number(4.9) || 0);
            return (<span key={i} style={{
                    color: filled ? (colors.warning[500]) : ("#d1d5db"),
                    fontSize: "16px",
                    lineHeight: "1",
                    cursor: "default"
                }}>★</span>);
        })}
    </span>
                  <span style={{ fontWeight: "600", fontSize: "13px", marginLeft: "4px", color: "#382B29" }}>{4.9}</span>
                  <span style={{ color: "#817773", fontSize: "12px", marginLeft: "2px" }}>({146})</span>
                </div>
              </div>

              <p style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: text.secondary
        }}>
                Choose a washing package or washing service that suits your
                car's needs
              </p>
            </div>

            {/* Tabs */}
            <__WebifyTabs tabs={[
            { id: "Packages", label: "Packages" },
            { id: "Services", label: "Services" },
        ]} activeTab={activeTab} onChange={setActiveTab} variant={"fixed"} equalWidth={Boolean(false)} centered={Boolean(false)} activeBg={"#0b4b89"} inactiveBg={"#f3f4f6"} activeText={"#0b4b89"} inactiveText={"#817773"} radius={"8px"} fontFamily={"Parkinsans"}></__WebifyTabs>

            {/* Package cards */}
            {activeTab === "Packages" && (<__WebifyGrid columns={{ base: 1, sm: 1, md: 2, lg: 3 }} style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(346px, 1fr))",
                gap: "16px"
            }}>
                {packages.map((item) => {
                const selected = selectedPackage === item.id;
                return (<article onClick={() => setSelectedPackage(item.id)} key={item.id} style={{
                        backgroundColor: selected ? text.brand : bg.surface,
                        borderRadius: "8px",
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderColor: selected ? text.brand : border.default,
                        boxShadow: "none",
                        padding: "24px"
                    }}>
                      <div style={{
                        display: "flex",
                        flexDirection: "column",
                        minWidth: "0px",
                        gap: "4px",
                        flex: 1
                    }}>
                        {/* Selection checkbox */}
                        <div style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                          <p style={{
                        fontFamily: "Parkinsans",
                        fontWeight: "600",
                        color: selected ? colors.light : text.primary
                    }}>
                            {item.name}
                          </p>

                          <label style={{
                        display: "inline-flex",
                        alignItems: "center",
                        alignSelf: "flex-start",
                        gap: "10px",
                        cursor: "pointer",
                        opacity: 1,
                        userSelect: "none",
                        padding: "4px 0",
                        position: "relative"
                    }}>
      <input type="checkbox" checked={Boolean(selected)} disabled={Boolean(false)} onChange={e => ((() => setSelectedPackage(item.id)) as any)?.(e.target.checked)} style={{
                        position: "absolute",
                        opacity: 0,
                        width: "0px",
                        height: "0px",
                        margin: "0px",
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

                        {/* Price and duration */}
                        <div style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "10px",
                        gap: "8px",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                          <h4 style={{
                        fontFamily: "Parkinsans",
                        color: selected ? colors.light : text.primary
                    }}>
                            {item.price}
                          </h4>

                          <span style={{
                        fontFamily: "Parkinsans",
                        color: selected ? colors.light : text.secondary
                    }}>
                            {item.duration}
                          </span>
                        </div>

                        {/* Package features */}
                        <div style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "10px",
                        gap: "4px",
                        alignItems: "center",
                        justifyContent: "center",
                        flexWrap: "wrap"
                    }}>
                          {item.features.map((feature, index) => (<React.Fragment key={feature}>
                              {index > 0 && (<span style={{
                                fontFamily: "Parkinsans",
                                color: selected ? colors.light : text.secondary
                            }}>
                                  ·
                                </span>)}

                              <span style={{
                            fontFamily: "Parkinsans",
                            color: selected ? colors.light : text.secondary
                        }}>
                                {feature}
                              </span>
                            </React.Fragment>))}

                          <span style={{
                        fontFamily: "Parkinsans",
                        color: colors.secondary[500]
                    }}>
                            · More
                          </span>
                        </div>
                      </div>
                    </article>);
            })}
              </__WebifyGrid>)}

            {/* Individual services */}
            {activeTab === "Services" && (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "0px",
                gap: "0px"
            }}>
                {services.map((item, index) => {
                return (<React.Fragment key={item.id}>
                      <div style={{
                        display: "flex",
                        flexDirection: "row",
                        paddingTop: "16px",
                        paddingBottom: "16px",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                        {/* Service name and duration */}
                        <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "4px",
                        alignItems: "center"
                    }}>
                          <p style={{
                        fontFamily: "Parkinsans",
                        fontWeight: "600",
                        color: text.primary
                    }}>
                            {item.name}
                          </p>

                          <span style={{
                        fontFamily: "Parkinsans",
                        color: text.secondary
                    }}>
                            · {item.duration}
                          </span>
                        </div>

                        {/* Price */}
                        <div style={{
                        display: "flex",
                        flexDirection: "column",
                        minWidth: "0px",
                        alignItems: "center",
                        width: "75px"
                    }}>
                          <p style={{
                        fontFamily: "Parkinsans",
                        fontWeight: "700",
                        color: text.primary
                    }}>
                            {item.price}
                          </p>
                        </div>

                        {/* Selection checkbox */}
                        <div style={{
                        display: "flex",
                        flexDirection: "column",
                        minWidth: "0px",
                        alignItems: "flex-end",
                        width: "30px"
                    }}>
                          <label style={{
                        display: "inline-flex",
                        alignItems: "center",
                        alignSelf: "flex-start",
                        gap: "10px",
                        cursor: "pointer",
                        opacity: 1,
                        userSelect: "none",
                        padding: "4px 0",
                        position: "relative"
                    }}>
      <input type="checkbox" checked={Boolean(selectedServices.includes(item.id))} disabled={Boolean(false)} onChange={e => ((() => toggleService(item.id)) as any)?.(e.target.checked)} style={{
                        position: "absolute",
                        opacity: 0,
                        width: "0px",
                        height: "0px",
                        margin: "0px",
                        pointerEvents: "none"
                    }}/>
      <span aria-hidden="true" style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "9999px",
                        border: "1.5px solid " + (Boolean(selectedServices.includes(item.id)) ? (colors.success[500]) : ("#EAE5DF")),
                        backgroundColor: Boolean(selectedServices.includes(item.id)) ? (colors.success[500]) : ("#ffffff"),
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.15s ease",
                        boxSizing: "border-box"
                    }}>
        {Boolean(selectedServices.includes(item.id)) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      
    </label>
                        </div>
                      </div>

                      {index < services.length - 1 && <hr style={{
                            border: "none",
                            margin: "8px 0",
                            width: "100%",
                            borderTop: "1px solid #EAE5DF"
                        }}/>}
                    </React.Fragment>);
            })}
              </div>)}
          </div>
        </div>

        <button onClick={() => {
            nav.push("ScheduleScreen");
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
            fontFamily: "Parkinsans",
            marginTop: "10px"
        }}>
          Next
        </button>
      </div>
    </div>);
}
