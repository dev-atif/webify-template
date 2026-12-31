import React from "react";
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
// --------------------------------------------------
// Types
// --------------------------------------------------
type AccountScreenProps = {
    nav: BottomTabNavHelper;
    onEditProfile?: () => void;
    onEditAddress?: () => void;
    onAddAddress?: () => void;
    onEditCard?: (cardId: string) => void;
    onAddCard?: () => void;
    onSettings?: () => void;
    onMore?: () => void;
};
type IconName = "settings" | "edit" | "more" | "plus" | "chevron" | "map" | "card" | "user";
type AccountIconProps = {
    name: IconName;
    size?: number;
    color?: string;
};
// --------------------------------------------------
// SVG Icons
// --------------------------------------------------
function AccountIcon({ name, size = 20, color = "#000000" }: AccountIconProps) {
    const common = {
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        fill: "none" as const,
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      {name === "settings" && (<path {...common} d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.8 7.8 0 0 0-1.7-1L15 3.5h-4L10.6 6a7.8 7.8 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.8 7.8 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.8 7.8 0 0 0 1.7-1l2.4 1 2-3.4-2.1-1.4Z"/>)}

      {name === "edit" && (<>
          <path {...common} d="m14 6 4 4"/>
          <path {...common} d="M4 20l4.5-1 10.8-10.8a2.1 2.1 0 0 0-3-3L5.5 16 4 20Z"/>
        </>)}

      {name === "more" && (<>
          <circle cx="5" cy="12" r="1.4" fill={color} stroke="none"/>
          <circle cx="12" cy="12" r="1.4" fill={color} stroke="none"/>
          <circle cx="19" cy="12" r="1.4" fill={color} stroke="none"/>
        </>)}

      {name === "plus" && (<path {...common} d="M12 5v14M5 12h14" strokeWidth={2.5}/>)}

      {name === "chevron" && <path {...common} d="m9 18 6-6-6-6"/>}

      {name === "map" && (<>
          <path {...common} d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/>
          <path {...common} d="M9 3v15M15 6v15"/>
        </>)}

      {name === "card" && (<>
          <RectIcon color={color}/>
        </>)}

      {name === "user" && (<>
          <circle {...common} cx="12" cy="8" r="4"/>
          <path {...common} d="M4 21a8 8 0 0 1 16 0"/>
        </>)}
    </svg>);
}
function RectIcon({ color }: {
    color: string;
}) {
    return (<>
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z" stroke={color} strokeWidth={1.8} fill="none"/>
      <path d="M3 9h18M7 15h4" stroke={color} strokeWidth={1.8} strokeLinecap="round"/>
    </>);
}
// --------------------------------------------------
// Reusable Components
// --------------------------------------------------
function ProfileAvatar({ size }: {
    size: number;
}) {
    const { bg, colors } = useTheme();
    return (<div style={{
        position: "relative",
        display: "inline-flex",
        width: "56px",
        height: "56px"
    }}>
      <figure style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0",
        flexShrink: "0",
        borderRadius: "9999px",
        overflow: "hidden",
        backgroundColor: "#e5e7eb",
        fontWeight: "600",
        color: "#4b5563",
        width: "56px",
        height: "56px"
    }}>
      <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6YRNS1bEGyBvCXgDqPhGwPiaJimtS-XEgc1BeBdQc3VNZKXx23enW5ho&s=10"} alt="Patricia Kennedy" style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block"
    }}/>
    </figure>
      <label aria-label="Upload photo" style={{
        position: "absolute",
        bottom: "-1px",
        right: "-1px",
        width: "24px",
        height: "24px",
        borderRadius: "12px",
        backgroundColor: "#0b4b89",
        border: "2px solid #ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: "0",
        margin: "0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        zIndex: "3",
        boxSizing: "border-box",
        overflow: "hidden"
    }} onClick={e => {
    }}>
      <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => {
    }}/>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="#ffffff" style={{ display: "block", margin: "auto" }}>
        <path d="M12 9a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 5.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
        <path d="M9 3.5l-1.5 2H4a2.5 2.5 0 0 0-2.5 2.5v10A2.5 2.5 0 0 0 4 20.5h16a2.5 2.5 0 0 0 2.5-2.5v-10A2.5 2.5 0 0 0 20 5.5h-3.5L15 3.5H9zm-5 4h3.9l1.5-2h5.2l1.5 2H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z"/>
      </svg>
    </label>
    </div>);
}
function AddButton({ onPress }: {
    onPress?: () => void;
}) {
    const { colors } = useTheme();
    return (<button onClick={onPress} style={{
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
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "26px",
        height: "26px",
        backgroundColor: colors.primary[500]
    }}>
        <AccountIcon name="plus" size={17} color="#FFFFFF"/>
      </div>
    </button>);
}
function AccountSectionCard({ children }: {
    children: React.ReactNode;
}) {
    const { bg, border } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        borderRadius: "16px",
        backgroundColor: bg.surface,
        borderColor: border.default,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
      {children}
    </div>);
}
function SectionHeading({ children }: {
    children: string;
}) {
    const { text } = useTheme();
    return (<h5 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
      {children}
    </h5>);
}
function AddNewRow({ label, onPress, }: {
    label: string;
    onPress?: () => void;
}) {
    const { colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
      <button onClick={onPress} style={{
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
        <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: colors.primary[500]
    }}>
          {label}
        </p>
      </button>

      <AddButton onPress={onPress}/>
    </div>);
}
// --------------------------------------------------
// Mobile Profile Header
// --------------------------------------------------
function ProfileHeader({ onEditProfile, nav, }: Pick<AccountScreenProps, "onEditProfile" | "nav" | "onMore">) {
    const { colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "64px",
        paddingBottom: "64px",
        backgroundColor: colors.primary[500]
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        alignItems: "center"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center",
        justifyContent: "center"
    }}>
          <button onClick={() => nav.push("setting")} style={{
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
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        borderColor: "#FFFFFF55",
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <AccountIcon name="settings" color="#FFFFFF"/>
            </div>
          </button>

          <ProfileAvatar size={86}/>

          <button onClick={onEditProfile} style={{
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
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        backgroundColor: colors.secondary[500]
    }}>
              <AccountIcon name="edit" color="#FFFFFF"/>
            </div>
          </button>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        alignItems: "center"
    }}>
          <h3 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: "#FFFFFF",
        textAlign: "center"
    }}>
            Patricia Kennedy
          </h3>

          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: "#FFFFFF"
    }}>
            patricia@mail.com
          </p>
        </div>
      </div>
    </div>);
}
// --------------------------------------------------
// Desktop Profile Banner
// --------------------------------------------------
function DesktopProfileBanner({ onEditProfile, nav, onMore, }: Pick<AccountScreenProps, "onEditProfile" | "nav" | "onMore">) {
    const { text, border, colors } = useTheme();
    return (<AccountSectionCard>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "24px",
        alignItems: "center"
    }}>
        <ProfileAvatar size={104}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        flex: 1
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: colors.primary[500]
    }}>ACCOUNT PROFILE</span>

          <h3 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
            Patricia Kennedy
          </h3>

          <p style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>patricia@mail.com</p>

          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
            Manage your personal information and preferences.
          </span>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
          <button onClick={() => nav.push("setting")} style={{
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
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "8px",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        borderColor: border.default,
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <AccountIcon name="settings" color={text.secondary}/>
            </div>
          </button>
        </div>
      </div>
    </AccountSectionCard>);
}
// --------------------------------------------------
// Address Section
// --------------------------------------------------
function AddressSection({ onEditAddress, onAddAddress, }: Pick<AccountScreenProps, "onEditAddress" | "onAddAddress">) {
    const { text } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
      <SectionHeading>Address</SectionHeading>

      <button onClick={onEditAddress} style={{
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
        gap: "8px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        flex: 1
    }}>
            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Home</span>

            <p style={{
        fontFamily: "Parkinsans",
        color: text.primary,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
    }}>
              43 Bourke Street, Newbridge NSW 837 R...
            </p>
          </div>

          <AccountIcon name="chevron" color={text.secondary}/>
        </div>
      </button>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      <AddNewRow label="Add new address" onPress={onAddAddress}/>
    </div>);
}
// --------------------------------------------------
// Payment Cards Section
// --------------------------------------------------
function PaymentCardsSection({ onEditCard, onAddCard, }: Pick<AccountScreenProps, "onEditCard" | "onAddCard">) {
    const { text, border } = useTheme();
    const cards = [
        {
            id: "main",
            title: "Main card",
            number: "9432 **** **** ****",
        },
        {
            id: "oscar",
            title: "Oscar’s card",
            number: "**** 6857",
        },
    ];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
      <SectionHeading>Payment Cards</SectionHeading>

      {cards.map((card, index) => (<React.Fragment key={card.id}>
          <button onClick={() => onEditCard?.(card.id)} style={{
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
            gap: "8px",
            alignItems: "center"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            borderRadius: "8px",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            backgroundColor: border.default
        }}>
                <AccountIcon name="card" color={text.secondary}/>
              </div>

              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "0px",
            flex: 1
        }}>
                <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: text.primary
        }}>
                  {card.title}
                </p>

                <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>{card.number}</span>
              </div>

              <AccountIcon name="chevron" color={text.secondary}/>
            </div>
          </button>

          {index !== cards.length - 1 && <hr style={{
            border: "none",
            borderTop: "1px solid #EAE5DF",
            margin: "8px 0",
            width: "100%"
        }}/>}
        </React.Fragment>))}

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      <AddNewRow label="Add new card" onPress={onAddCard}/>
    </div>);
}
// --------------------------------------------------
// Account Preferences Section
// --------------------------------------------------
function AccountActionsCard({ onEditProfile, onSettings, }: Pick<AccountScreenProps, "onEditProfile" | "onSettings">) {
    const { text, border, colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px"
    }}>
        <SectionHeading>Account preferences</SectionHeading>

        <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
          Manage your account and personal details.
        </span>
      </div>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      <button onClick={onEditProfile} style={{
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
        gap: "8px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "8px",
        alignItems: "center",
        justifyContent: "center",
        width: "40px",
        height: "40px",
        backgroundColor: border.default
    }}>
            <AccountIcon name="user" color={colors.primary[500]}/>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.primary
    }}>
              Personal information
            </p>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Update your profile details
            </span>
          </div>

          <AccountIcon name="chevron" color={text.secondary}/>
        </div>
      </button>

      <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

      <button onClick={onSettings} style={{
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
        gap: "8px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "8px",
        alignItems: "center",
        justifyContent: "center",
        width: "40px",
        height: "40px",
        backgroundColor: border.default
    }}>
            <AccountIcon name="settings" color={colors.primary[500]}/>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.primary
    }}>
              Account settings
            </p>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Manage your account preferences
            </span>
          </div>

          <AccountIcon name="chevron" color={text.secondary}/>
        </div>
      </button>
    </div>);
}
// --------------------------------------------------
// Main Account Screen
// --------------------------------------------------
export default function AccountScreen(props: AccountScreenProps) {
    const { width } = useWindowDimensions();
    const { bg, text } = useTheme();
    const isDesktop = Platform.OS === "web" && width >= 768;
    const isWide = Platform.OS === "web" && width >= 1100;
    // ------------------------------------------------
    // Desktop / Tablet Dashboard
    // ------------------------------------------------
    if (isDesktop) {
        return (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1,
            width: "100%",
            backgroundColor: bg.canvas
        }}>
        <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isWide ? "2xl" : "lg"),
            gap: "24px"
        }}>
          {/* Page Heading */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "0px"
        }}>
            <h2 style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
              My Account
            </h2>

            <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
              Manage your profile, addresses and payment methods.
            </p>
          </div>

          {/* Profile Banner */}
          <DesktopProfileBanner {...props}/>

          {/* Dashboard Heading */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "0px"
        }}>
            <h4 style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
              Account Overview
            </h4>

            <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
              Your personal account information in one place.
            </span>
          </div>

          {/* Responsive Dashboard Grid */}
          <__WebifyGrid columns={isWide ? 3 : 2} style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "24px"
        }}>
            {/* Address */}
            <AccountSectionCard>
              <AddressSection {...props}/>
            </AccountSectionCard>

            {/* Payment Cards */}
            <AccountSectionCard>
              <PaymentCardsSection {...props}/>
            </AccountSectionCard>

            {/* Account Preferences */}
            <AccountSectionCard>
              <AccountActionsCard {...props}/>
            </AccountSectionCard>
          </__WebifyGrid>
        </div>
      </div>);
    }
    // ------------------------------------------------
    // Mobile Layout
    // ------------------------------------------------
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1,
        width: "100%",
        backgroundColor: bg.surface
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px"
    }}>
        <ProfileHeader {...props}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "24px",
        paddingBottom: "48px",
        marginTop: "-8px",
        borderRadius: "16px",
        backgroundColor: bg.surface
    }}>
          <AddressSection {...props}/>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "48px"
    }}>
            <PaymentCardsSection {...props}/>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "48px"
    }}>
            <AccountActionsCard {...props}/>
          </div>
        </div>
      </div>
    </div>);
}
