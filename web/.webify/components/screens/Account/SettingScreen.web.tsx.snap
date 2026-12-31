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
        minWidth: 0,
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
        minWidth: 0,
        flex: 1
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>{label}</p>
      </div>

      <button onClick={() => onChange(!value)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "2px",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: value ? "#4CD964" : "#E5E5EA",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "9999px",
        width: "52px",
        height: "30px"
    }}>
        <div width="100%" height="100%" style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: ((v: any) => v === "between" ? "space-between" : v === "around" ? "space-around" : v === "evenly" ? "space-evenly" : v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(value ? "end" : "start"),
        width: "100%",
        height: "100%"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        width: "25px",
        height: "25px",
        backgroundColor: "#FFFFFF"
    }}/>
        </div>
      </button>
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
        minWidth: 0,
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
        minWidth: 0,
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
        minWidth: 0,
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
        minWidth: 0,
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
        minWidth: 0
    }}>
            <AccountRow icon="lock" label="Change Password"/>
            <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          </div>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
            <AccountRow icon="bell" label="Notifications"/>
            <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          </div>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
            <AccountRow icon="hand" label="Privacy Settings"/>
            <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          </div>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
            <AccountRow icon="logout" label="Sign Out"/>
            <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          </div>
        </__WebifyGrid>

        <SettingsSectionTitle title="More Options"/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px"
    }}>
          <ToggleRow label="Newsletter" value={newsletter} onChange={setNewsletter}/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          <ToggleRow label="Text Messages" value={textMessages} onChange={setTextMessages}/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          <ToggleRow label="Phone Calls" value={phoneCalls} onChange={setPhoneCalls}/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          <OptionRow label="Currency" value="$-USD"/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          <OptionRow label="Languages" value="English"/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
          <OptionRow label="Linked Accounts" value="Facebook, Google"/>
          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>
        </div>
      </div>
    </div>);
}
