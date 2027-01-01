import React from "react";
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
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const RED = "#DC4545";
interface ProfilePageProps {
    onEditProfile?: () => void;
    onMenuPress?: (id: string) => void;
    onLogout?: () => void;
}
interface IconProps {
    color?: string;
    size?: number;
}
interface ProfileMenuItemProps {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    onPress?: () => void;
    showDivider?: boolean;
}
function UserIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8"/>
      <path d="M4 21C4 16.8 7.6 14 12 14C16.4 14 20 16.8 20 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>);
}
function OrderIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M8 8H16M8 12H16M8 16H13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>);
}
function LocationIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20 10C20 15 12 22 12 22S4 15 4 10C4 5.6 7.6 2 12 2S20 5.6 20 10Z" stroke={color} strokeWidth="1.8"/>
      <circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth="1.8"/>
    </svg>);
}
function CardIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M2 10H22" stroke={color} strokeWidth="1.8"/>
      <path d="M6 15H10" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>);
}
function HeartIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20.8 4.6C18.8 2.6 15.5 2.6 13.5 4.6L12 6.1L10.5 4.6C8.5 2.6 5.2 2.6 3.2 4.6C1.2 6.6 1.2 9.9 3.2 11.9L12 20.5L20.8 11.9C22.8 9.9 22.8 6.6 20.8 4.6Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>);
}
function HelpIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M9.5 9C9.5 7.6 10.5 6.7 12 6.7C13.5 6.7 14.5 7.6 14.5 9C14.5 10.3 13.7 10.8 12.8 11.4C12.1 11.9 12 12.3 12 13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="16.5" r="0.9" fill={color}/>
    </svg>);
}
function SettingsIcon({ color = GREEN, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/>
      <path d="M19.4 15A1.7 1.7 0 0 0 19.7 17L19.8 17.1L17.1 19.8L17 19.7A1.7 1.7 0 0 0 15 19.4A1.7 1.7 0 0 0 14 21H10A1.7 1.7 0 0 0 9 19.4A1.7 1.7 0 0 0 7 19.7L6.9 19.8L4.2 17.1L4.3 17A1.7 1.7 0 0 0 4.6 15A1.7 1.7 0 0 0 3 14H2V10H3A1.7 1.7 0 0 0 4.6 9A1.7 1.7 0 0 0 4.3 7L4.2 6.9L6.9 4.2L7 4.3A1.7 1.7 0 0 0 9 4.6A1.7 1.7 0 0 0 10 3H14A1.7 1.7 0 0 0 15 4.6A1.7 1.7 0 0 0 17 4.3L17.1 4.2L19.8 6.9L19.7 7A1.7 1.7 0 0 0 19.4 9A1.7 1.7 0 0 0 21 10H22V14H21A1.7 1.7 0 0 0 19.4 15Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>);
}
function ChevronIcon({ color = MUTED, size = 18 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 18L15 12L9 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function LogoutIcon({ color = RED, size = 22 }: IconProps) {
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M10 17L15 12L10 7M15 12H3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 3H19C20.1 3 21 3.9 21 5V19C21 20.1 20.1 21 19 21H12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>);
}
function ProfileMenuItem({ title, subtitle, icon, onPress, showDivider = true, }: ProfileMenuItemProps) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
      <button onClick={onPress} style={{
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
        <div style={{
        display: "flex",
        flexDirection: "row",
        paddingTop: "8px",
        paddingBottom: "8px",
        gap: "16px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        backgroundColor: LIGHT_GREEN
    }}>
            {icon}
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "600",
        color: DARK
    }}>
              {title}
            </p>

            <span style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: MUTED
    }}>
              {subtitle}
            </span>
          </div>

          <ChevronIcon />
        </div>
      </button>

      {showDivider && <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>}
    </div>);
}
function ProfileSection({ title, children, }: {
    title: string;
    children: React.ReactNode;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
      <h5 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        {title}
      </h5>
      {children}
    </div>);
}
function StatCard({ value, label, icon, }: {
    value: string;
    label: string;
    icon: React.ReactNode;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "8px",
        gap: "4px",
        borderRadius: "12px",
        alignItems: "center",
        flex: 1,
        backgroundColor: WHITE
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        backgroundColor: LIGHT_GREEN
    }}>
        {icon}
      </div>

      <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
        {value}
      </h4>

      <span style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: MUTED
    }}>
        {label}
      </span>
    </div>);
}
// Dummy profile data
const profile = {
    name: "Jhon Deo",
    email: "Jhon@example.com",
    phone: "+92 300 1234567",
    address: "Faisalabad, Pakistan",
    memberSince: "January 2027",
    membership: "Premium Member",
    avatar: "J",
};
// Account statistics
const accountStats = [
    {
        id: "orders",
        value: "12",
        label: "Orders",
        icon: <OrderIcon />,
    },
    {
        id: "wishlist",
        value: "8",
        label: "Wishlist",
        icon: <HeartIcon />,
    },
    {
        id: "membership",
        value: "Gold",
        label: "Membership",
        icon: <UserIcon />,
    },
];
// Personal information
const personalInformation = [
    {
        id: "name",
        label: "Full Name",
        value: profile.name,
        icon: <UserIcon color={MUTED}/>,
    },
    {
        id: "email",
        label: "Email Address",
        value: profile.email,
        icon: (<p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
        @
      </p>),
    },
    {
        id: "phone",
        label: "Phone Number",
        value: profile.phone,
        icon: (<p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
        #
      </p>),
    },
    {
        id: "address",
        label: "Address",
        value: profile.address,
        icon: <LocationIcon color={MUTED}/>,
    },
];
// Shopping menu
const shoppingItems = [
    {
        id: "orders",
        title: "My Orders",
        subtitle: "Track and manage your orders",
        icon: <OrderIcon />,
    },
    {
        id: "wishlist",
        title: "My Wishlist",
        subtitle: "Your saved products",
        icon: <HeartIcon />,
    },
    {
        id: "addresses",
        title: "My Addresses",
        subtitle: "Manage delivery addresses",
        icon: <LocationIcon />,
    },
    {
        id: "payments",
        title: "Payment Methods",
        subtitle: "Manage your payment options",
        icon: <CardIcon />,
    },
];
// Preferences and support menu
const preferenceItems = [
    {
        id: "settings",
        title: "Account Settings",
        subtitle: "Manage your account preferences",
        icon: <SettingsIcon />,
    },
    {
        id: "notifications",
        title: "Notifications",
        subtitle: "Manage alerts and notifications",
        icon: <HelpIcon />,
    },
    {
        id: "help",
        title: "Help Center",
        subtitle: "Find answers to common questions",
        icon: <HelpIcon />,
    },
    {
        id: "contact",
        title: "Contact Us",
        subtitle: "Get in touch with our team",
        icon: <UserIcon />,
    },
];
export default function ProfilePage({ onEditProfile, onMenuPress, onLogout, }: ProfilePageProps) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        borderRadius: "12px",
        flex: 1,
        backgroundColor: BG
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
          {/* Header */}
          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px"
    }}>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
                My Account
              </h2>

              <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
                Manage your profile and preferences
              </span>
            </div>

            <button onClick={() => onMenuPress?.("settings")} style={{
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
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "44px",
        height: "44px",
        backgroundColor: WHITE
    }}>
                <SettingsIcon />
              </div>
            </button>
          </div>

          {/* Profile Banner */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "24px",
        gap: "16px",
        borderRadius: "16px",
        backgroundColor: GREEN
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "66px",
        height: "66px",
        backgroundColor: WHITE
    }}>
                <h2 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
                  {profile.avatar}
                </h2>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px",
        flex: 1
    }}>
                <h4 style={{
        fontFamily: "Parkinsans",
        color: WHITE
    }}>
                  {profile.name}
                </h4>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#D8E8DD"
    }}>
                  {profile.email}
                </p>

                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "2px",
        paddingRight: "2px",
        paddingTop: "2px",
        paddingBottom: "2px",
        borderRadius: "4px",
        width: "fit-content"
    }}>
                  <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        fontWeight: "600",
        whiteSpace: "nowrap",
        flexShrink: "0",
        backgroundColor: "#E8F4E9",
        color: GREEN,
        fontFamily: "Parkinsans",
        fontSize: "12px",
        padding: "2px 8px"
    }}>{profile.membership}</span>
                </div>
              </div>
            </div>

            <hr color="#47745B" style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid #47745B"
    }}/>

            <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: "#D8E8DD"
    }}>Member since</span>

                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: WHITE
    }}>
                  {profile.memberSince}
                </p>
              </div>

              <button onClick={onEditProfile} style={{
        backgroundColor: WHITE,
        color: GREEN,
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: WHITE,
        padding: "6px 12px",
        fontSize: "14px",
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
                Edit Profile
              </button>
            </div>
          </div>

          {/* Account Overview */}
          <ProfileSection title="Account Overview">
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px"
    }}>
              {accountStats.map((item) => (<StatCard key={item.id} value={item.value} label={item.label} icon={item.icon}/>))}
            </div>
          </ProfileSection>

          {/* Personal Information */}
          <ProfileSection title="Personal Information">
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        gap: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
                  Your Details
                </p>

                <button onClick={onEditProfile} style={{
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
                  <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        fontWeight: "600",
        color: GREEN
    }}>
                    Edit
                  </p>
                </button>
              </div>

              <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

              <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "16px"
    }}>
                {personalInformation.map((item, index) => (<div key={item.id} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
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
            minWidth: "0px",
            alignItems: "center",
            width: "22px"
        }}>
                        {item.icon}
                      </div>

                      <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "2px",
            flex: 1
        }}>
                        <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{item.label}</span>

                        <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: DARK
        }}>
                          {item.value}
                        </p>
                      </div>
                    </div>

                    {index !== personalInformation.length - 1 && (<hr color={BORDER} style={{
                border: "none",
                margin: "8px 0",
                width: "100%",
                borderTop: "1px solid " + BORDER
            }}/>)}
                  </div>))}
              </__WebifyGrid>
            </div>
          </ProfileSection>

          {/* Shopping */}
          <ProfileSection title="Shopping">
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE
    }}>
              <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "16px"
    }}>
                {shoppingItems.map((item, index) => (<ProfileMenuItem key={item.id} title={item.title} subtitle={item.subtitle} icon={item.icon} onPress={() => onMenuPress?.(item.id)} showDivider={index !== shoppingItems.length - 1}/>))}
              </__WebifyGrid>
            </div>
          </ProfileSection>

          {/* Preferences and Support */}
          <ProfileSection title="Preferences & Support">
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE
    }}>
              <__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "16px"
    }}>
                {preferenceItems.map((item, index) => (<ProfileMenuItem key={item.id} title={item.title} subtitle={item.subtitle} icon={item.icon} onPress={() => onMenuPress?.(item.id)} showDivider={index !== preferenceItems.length - 1}/>))}
              </__WebifyGrid>
            </div>
          </ProfileSection>

          {/* Logout */}
          <button onClick={onLogout} style={{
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
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        borderRadius: "12px",
        backgroundColor: WHITE
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center"
    }}>
                <LogoutIcon />

                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: RED
    }}>
                  Log Out
                </p>
              </div>
            </div>
          </button>

          {/* Footer */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "8px",
        gap: "4px",
        alignItems: "center"
    }}>
            <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Pharmacy Store</span>

            <span style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: MUTED
    }}>
              Version 1.0.0
            </span>

            <span style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: MUTED
    }}>
              Your health, our priority.
            </span>
          </div>
        </div>
      </div>
    </div>);
}
