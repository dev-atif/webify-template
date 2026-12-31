import React from "react";
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../theme.web";
import { ChevronRightIcon } from "@groooh/react-native-webify/icons";
// --------------------------------------------------
// PROFILE ICONS
// --------------------------------------------------
const ProfileIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.7} fill="none"/>
    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" stroke={color} strokeWidth={1.7} fill="none" strokeLinecap="round"/>
  </svg>);
const ShoppingBagIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <path d="M4 8h16l-1 13H5L4 8Z" stroke={color} strokeWidth={1.7} fill="none" strokeLinejoin="round"/>
    <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke={color} strokeWidth={1.7} fill="none" strokeLinecap="round"/>
  </svg>);
const CardIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <RectPlaceholder color={color}/>
  </svg>);
const RectPlaceholder = ({ color }: {
    color: string;
}) => (<>
    <path d="M3 6h18v12H3z" stroke={color} strokeWidth={1.7} fill="none" strokeLinejoin="round"/>
    <path d="M3 10h18" stroke={color} strokeWidth={1.7}/>
    <path d="M7 15h4" stroke={color} strokeWidth={1.7} strokeLinecap="round"/>
  </>);
const LocationIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" stroke={color} strokeWidth={1.7} fill="none"/>
    <circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth={1.7} fill="none"/>
  </svg>);
const SettingsIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth={1.7} fill="none"/>
    <path d="m19.4 15 .1.1 1.1 1.9-2 3.5-2.2-.5a8 8 0 0 1-1.8 1l-.7 2h-4l-.7-2a8 8 0 0 1-1.8-1l-2.2.5-2-3.5 1.1-1.9a8 8 0 0 1 0-2.1l-1.1-1.9 2-3.5 2.2.5a8 8 0 0 1 1.8-1l.7-2h4l.7 2a8 8 0 0 1 1.8 1l2.2-.5 2 3.5-1.1 1.9a8 8 0 0 1-.1 2.1Z" stroke={color} strokeWidth={1.2} fill="none" transform="translate(0 -2) scale(1 0.9)"/>
  </svg>);
const HelpIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.7} fill="none"/>
    <path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01" stroke={color} strokeWidth={1.7} strokeLinecap="round" fill="none"/>
  </svg>);
const LogoutIcon = ({ color }: {
    color: string;
}) => (<svg width={24} height={24} viewBox="0 0 24 24">
    <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M15 16l4-4-4-4M19 12H9" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>);
// --------------------------------------------------
// PROFILE MENU ITEM
// --------------------------------------------------
type ProfileMenuItemProps = {
    title: string;
    description: string;
    icon: React.ReactNode;
    onPress: () => void;
    danger?: boolean;
};
const ProfileMenuItem = ({ title, description, icon, onPress, danger = false, }: ProfileMenuItemProps) => {
    const { text } = useTheme();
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
        flexDirection: "row",
        padding: "8px",
        gap: "16px",
        alignItems: "center"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "12px",
        alignItems: "center",
        justifyContent: "center",
        width: "46px",
        height: "46px",
        backgroundColor: danger ? "#3A2020" : "#29272B"
    }}>
          {icon}
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        flex: 1
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: danger ? "#FF8A80" : text.primary
    }}>
            {title}
          </p>

          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
            {description}
          </p>
        </div>

        <ChevronRightIcon color={text.secondary}/>
      </div>
    </button>);
};
type ProfileScreenProps = {
    nav: BottomTabNavHelper;
};
const ProfileScreen = ({ nav }: ProfileScreenProps) => {
    const { bg, text } = useTheme();
    const menuItems = [
        {
            title: "My Orders",
            description: "Track and manage your orders",
            icon: <ShoppingBagIcon color={text.brand}/>,
            onPress: () => nav.push("Orders"),
        },
        {
            title: "Payment Methods",
            description: "Manage your saved cards and accounts",
            icon: <CardIcon color={text.brand}/>,
            onPress: () => nav.push("PaymentMethods"),
        },
        {
            title: "My Addresses",
            description: "Manage your delivery addresses",
            icon: <LocationIcon color={text.brand}/>,
            onPress: () => nav.push("Addresses"),
        },
        {
            title: "Settings",
            description: "Account preferences and notifications",
            icon: <SettingsIcon color={text.brand}/>,
            onPress: () => nav.push("Settings"),
        },
        {
            title: "Help & Support",
            description: "Get help with your shopping experience",
            icon: <HelpIcon color={text.brand}/>,
            onPress: () => nav.push("Help"),
        },
    ];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        gap: "24px",
        flex: 1
    }}>
        {/* HEADER */}

        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <h2 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
            My Profile
          </h2>

          <button onClick={() => nav.push("EditProfile")} style={{
        backgroundColor: "transparent",
        color: text.brand,
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: text.brand,
        padding: "6px 12px",
        fontSize: "14px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "12px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans"
    }}>
            Edit Profile
          </button>
        </div>

     

        <article style={{
        backgroundColor: bg.surface,
        borderRadius: "24px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        boxShadow: "none",
        padding: "24px"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center"
    }}>
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85" style={{
        objectFit: "cover",
        width: 82,
        height: 82,
        borderRadius: 50
    }}/>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        flex: 1
    }}>
              <h2 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
                Alex Morgan
              </h2>

              <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: text.secondary
    }}>
                alex.morgan@email.com
              </p>

              <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        fontWeight: "700",
        color: text.brand
    }}>
                Premium Member
              </p>
            </div>
          </div>
        </article>

        {/* ACCOUNT INFORMATION */}

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
          <h2 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
            Account
          </h2>

          <article style={{
        backgroundColor: bg.surface,
        borderRadius: "24px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        boxShadow: "none",
        padding: "8px"
    }}>
            {menuItems.map((item, index) => (<div key={item.title} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0
        }}>
                <ProfileMenuItem title={item.title} description={item.description} icon={item.icon} onPress={item.onPress}/>

               
              </div>))}
          </article>
        </div>

        {/* LOGOUT */}

        <article style={{
        backgroundColor: bg.surface,
        borderRadius: "24px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        boxShadow: "none",
        padding: "8px"
    }}>
          <ProfileMenuItem title="Log Out" description="Sign out from your account" icon={<LogoutIcon color="#FF8A80"/>} danger onPress={() => {
            // Connect your logout action here.
        }}/>
        </article>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}/>

       

        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.secondary
    }}>
          OUTFITRY • VERSION 1.0.0
        </p>
      </div>
    </div>);
};
export default ProfileScreen;
