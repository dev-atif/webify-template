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
type SettingsIconName = "back" | "lock" | "bell" | "hand" | "logout" | "chevron";
type SettingsIconProps = {
    name: SettingsIconName;
    color?: string;
    size?: number;
};
function SettingsIcon({ name, color = "#FFFFFF", size = 20, }: SettingsIconProps) {
    const common = {
        fill: "none" as const,
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      {name === "back" && <path {...common} d="M15 4 7 12l8 8"/>}

      {name === "lock" && (<>
          <path {...common} d="M6.5 10V7.5a5.5 5.5 0 0 1 11 0V10"/>
          <path {...common} d="M5 10h14v11H5z"/>
          <path {...common} d="M12 14v3"/>
          <path {...common} d="M11 14a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z"/>
        </>)}

      {name === "bell" && (<>
          <path {...common} d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/>
          <path {...common} d="M10 21h4"/>
        </>)}

      {name === "hand" && (<path {...common} d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10 4.5a1.5 1.5 0 0 1 3 0V10 6a1.5 1.5 0 0 1 3 0v6-1a1.5 1.5 0 0 1 3 0v4.5a6.5 6.5 0 0 1-6.5 6.5h-1a6 6 0 0 1-5-2.7L4 14a1.5 1.5 0 0 1 2.5-1.7L8 14"/>)}

      {name === "logout" && (<>
          <path {...common} d="M13 4h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6"/>
          <path {...common} d="M10 8l4 4-4 4"/>
          <path {...common} d="M14 12H3"/>
        </>)}

      {name === "chevron" && <path {...common} d="m9 5 7 7-7 7"/>}
    </svg>);
}
function AccountIconBadge({ name, }: {
    name: Exclude<SettingsIconName, "back" | "chevron">;
}) {
    const { colors } = useTheme();
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            borderRadius: "4px",
            alignItems: "center",
            justifyContent: "center",
            width: "30px",
            height: "30px",
            backgroundColor: colors.primary[500]
        }}>
      <SettingsIcon name={name} size={18}/>
    </div>);
}
function AccountRow({ icon, label, }: {
    icon: Exclude<SettingsIconName, "back" | "chevron">;
    label: string;
}) {
    const { text } = useTheme();
    return (<button style={{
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
      <div style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "8px",
            paddingBottom: "8px",
            gap: "16px",
            alignItems: "center"
        }}>
        <AccountIconBadge name={icon}/>

        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{label}</p>
        </div>

        <SettingsIcon name="chevron" color="#C7C7CC" size={19}/>
      </div>
    </button>);
}
function ToggleRow({ label, value, onChange, }: {
    label: string;
    value: boolean;
    onChange: (value: boolean) => void;
}) {
    const { text } = useTheme();
    return (<div style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "8px",
            paddingBottom: "8px",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
        <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{label}</p>
      </div>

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
      
      <input type="checkbox" role="switch" aria-checked={value} checked={value} disabled={false} onChange={e => ((onChange) as any)?.(e.target.checked)} style={{ display: "none" }}/>
      <span style={{
            width: "44px",
            height: "24px",
            borderRadius: "12px",
            backgroundColor: value ? ("#0b4b89") : ("#cbd5e1"),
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
            left: value ? "23px" : "3px",
            transition: "left 0.2s ease",
            boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.2)"
        }}/>
      </span>
    </label>
    </div>);
}
function OptionRow({ label, value }: {
    label: string;
    value: string;
}) {
    const { text } = useTheme();
    return (<button style={{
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
      <div style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "8px",
            paddingBottom: "8px",
            gap: "8px",
            alignItems: "center"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>{label}</p>
        </div>

        <p style={{
            fontFamily: "Parkinsans",
            color: "#999999"
        }}>{value}</p>

        <SettingsIcon name="chevron" color="#C7C7CC" size={18}/>
      </div>
    </button>);
}
function SettingsSectionTitle({ title }: {
    title: string;
}) {
    const { text } = useTheme();
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            paddingTop: "24px",
            paddingBottom: "8px"
        }}>
      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
        {title}
      </p>
    </div>);
}
export default function SettingsScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const { bg, text } = useTheme();
    const isDesktop = Platform.OS === "web" && width >= 768;
    const [newsletter, setNewsletter] = useState(true);
    const [textMessages, setTextMessages] = useState(false);
    const [phoneCalls, setPhoneCalls] = useState(false);
    return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1,
            width: "100%",
            backgroundColor: bg.surface
        }}>
      <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "md"),
            paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "md"),
            paddingTop: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "sm"),
            gap: "0px",
            flex: 1,
            width: "100%"
        }}>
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
            color: "inherit",
            justifyContent: "center",
            width: "36px",
            height: "36px"
        }}>
          <SettingsIcon name="back" color={text.primary} size={25}/>
        </button>

        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingTop: "8px",
            paddingBottom: "16px"
        }}>
          <h2 style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
            Settings
          </h2>
        </div>

        <SettingsSectionTitle title="Account"/>

        <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
            gap: "24px"
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px"
        }}>
            <AccountRow icon="lock" label="Change Password"/>
            <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          </div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px"
        }}>
            <AccountRow icon="bell" label="Notifications"/>
            <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          </div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px"
        }}>
            <AccountRow icon="hand" label="Privacy Settings"/>
            <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          </div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px"
        }}>
            <AccountRow icon="logout" label="Sign Out"/>
            <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          </div>
        </__WebifyGrid>

        <SettingsSectionTitle title="More Options"/>

        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "0px"
        }}>
          <ToggleRow label="Newsletter" value={newsletter} onChange={setNewsletter}/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          <ToggleRow label="Text Messages" value={textMessages} onChange={setTextMessages}/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          <ToggleRow label="Phone Calls" value={phoneCalls} onChange={setPhoneCalls}/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          <OptionRow label="Currency" value="$-USD"/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          <OptionRow label="Languages" value="English"/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
          <OptionRow label="Linked Accounts" value="Facebook, Google"/>
          <hr style={{
            border: "none",
            margin: "8px 0",
            width: "100%",
            borderTop: "1px solid #EAE5DF"
        }}/>
        </div>
      </div>
    </div>);
}
