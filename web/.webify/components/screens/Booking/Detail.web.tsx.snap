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
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
import { ChevronLeftIcon } from "@groooh/react-native-webify/icons";
export default function BookingDetailsScreen({ nav, }: {
    nav: BottomTabNavHelper;
}) {
    const { text } = useTheme();
    const { width } = useWindowDimensions();
    const isDesktop = Platform.OS === "web" && width >= 768;
    const handleCancel = () => {
        console.log("Cancel booking");
    };
    const handleCall = () => {
        console.log("Call Newburgh Auto Spa");
    };
    const handleEdit = () => {
        console.log("Edit booking date and time");
    };
    const handleMore = () => {
        console.log("More booking options");
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        backgroundColor: "#FFFFFF"
    }}>
      <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        alignItems: "center",
        flex: 1,
        width: "100%"
    }}>
        <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        flex: 1,
        width: "100%"
    }}>
          <div style={{
        overflowY: "auto",
        display: "flex",
        flexDirection: "column"
    }}>
            <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingTop: "16px",
        paddingBottom: "24px",
        gap: "32px",
        width: "100%"
    }}>
              {/* Header */}
              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <button onClick={() => nav.pop()} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "4px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
                  <ChevronLeftIcon color={text.primary} size={25}/>
                </button>

                <button onClick={handleMore} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "4px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        justifyContent: "center"
    }}>
                  <svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                    <circle cx="5" cy="12" r="1.7" fill="#333333"/>
                    <circle cx="12" cy="12" r="1.7" fill="#333333"/>
                    <circle cx="19" cy="12" r="1.7" fill="#333333"/>
                  </svg>
                </button>
              </div>

              {/* Business Information */}
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center"
    }}>
                <img src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=300&h=300&fit=crop" style={{
        width: "72px",
        height: "72px",
        borderRadius: "8px",
        objectFit: "cover"
    }}/>

                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px",
        flex: 1
    }}>
                  <h3 style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
                    Newburgh Auto Spa
                  </h3>

                  {/* Status Tag */}
                  <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center"
    }}>
                    <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "8px",
        paddingRight: "8px",
        paddingTop: "2px",
        paddingBottom: "2px",
        borderRadius: "9999px",
        backgroundColor: "#E4F8EA"
    }}>
                      <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        fontWeight: "600",
        whiteSpace: "nowrap",
        flexShrink: "0",
        backgroundColor: "#e3efe6",
        color: "#35573d",
        fontFamily: "Parkinsans",
        fontSize: "12px",
        padding: "2px 8px"
    }}>Active</span>
                    </div>
                  </div>
                </div>

                {/* Call Button */}
                <button onClick={handleCall} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "#F0F6F8",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "9999px",
        justifyContent: "center",
        width: "44px",
        height: "44px"
    }}>
                  <svg width={21} height={21} viewBox="0 0 24 24" fill="none">
                    <path d="M7.2 3.5L9.8 3L11.5 7.2L9.4 9.1C10.4 11.3 12.2 13.1 14.4 14.1L16.3 12L20.5 13.7L20 16.3C19.8 17.5 18.7 18.3 17.5 18.2C10.1 17.6 6.4 13.9 5.8 6.5C5.7 5.3 6.5 4.2 7.2 3.5Z" stroke="#00506A" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Date & Time */}
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
                <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                  <span style={{
        fontFamily: "Parkinsans",
        color: "#85858A"
    }}>Date &amp; Time</span>

                  <button onClick={handleEdit} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "4px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit"
    }}>
                    <svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                      <path d="M12 20H21" stroke="#85858A" strokeWidth={1.8} strokeLinecap="round"/>
                      <path d="M16.5 3.5C17.3 2.7 18.7 2.7 19.5 3.5C20.3 4.3 20.3 5.7 19.5 6.5L8 18L4 19L5 15L16.5 3.5Z" stroke="#85858A" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        fontWeight: "600",
        color: text.primary
    }}>
                  Monday, October 24
                </p>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                  10:00 AM
                </p>
              </div>

              {/* Address */}
              <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px",
        flex: 1
    }}>
                  <span style={{
        fontFamily: "Parkinsans",
        color: "#85858A"
    }}>Address</span>

                  <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        fontWeight: "600",
        color: text.primary
    }}>
                    San Francisco, California
                  </p>

                  <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                      <path d="M12 21S19 14.5 19 9.5A7 7 0 1 0 5 9.5C5 14.5 12 21 12 21Z" stroke="#85858A" strokeWidth={1.7}/>
                      <circle cx="12" cy="9.5" r="2.3" stroke="#85858A" strokeWidth={1.7}/>
                    </svg>

                    <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                      0.31 mi away
                    </p>
                  </div>
                </div>

                {/* Map Preview */}
                <button onClick={() => console.log("Open location")} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "#E8ECE9",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        justifyContent: "center",
        width: "82px",
        height: "82px"
    }}>
                  <svg width={48} height={48} viewBox="0 0 48 48" fill="none">
                    <path d="M24 43S10 29 10 18A14 14 0 1 1 38 18C38 29 24 43 24 43Z" fill="#E74C4C"/>
                    <circle cx="24" cy="18" r="5" fill="#FFFFFF"/>
                  </svg>
                </button>
              </div>

              {/* Vehicle Type */}
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: "#85858A"
    }}>Vehicle Type</span>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        fontWeight: "600",
        color: text.primary
    }}>
                  Regular Car
                </p>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                  Sedan, Van, Hatchback
                </p>
              </div>

              {/* Packages */}
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: "#85858A"
    }}>Packages</span>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        fontWeight: "600",
        color: text.primary
    }}>
                  Basic Hand Wash
                </p>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                  For 30 minutes
                </p>
              </div>

              {/* Cost */}
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: "#85858A"
    }}>Cost</span>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "18px",
        fontWeight: "600",
        color: text.primary
    }}>
                  Total $15.75
                </p>

                <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                  No Tax
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Cancel Button */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "xl" : "md"),
        paddingTop: "8px",
        paddingBottom: "24px",
        width: "100%",
        backgroundColor: "#FFFFFF"
    }}>
            <button onClick={handleCancel} style={{
        backgroundColor: "transparent",
        color: "#382B29",
        borderWidth: "1.5px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>);
}
