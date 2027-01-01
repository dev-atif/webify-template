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
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
import { useTheme } from "../../../theme.web";
// --------------------------------------------------
// IMAGES
// --------------------------------------------------
const IMAGES = [
    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200",
    "https://images.unsplash.com/photo-1605164599901-8b8e8c7b3a7c?w=1200",
    "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1200",
    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200",
    "https://images.unsplash.com/photo-1605164599901-8b8e8c7b3a7c?w=1200",
];
// --------------------------------------------------
// SVG ICON COMPONENT
// --------------------------------------------------
type IconName = "seat" | "vacuum" | "dashboard" | "protection" | "engine" | "tire" | "polish" | "interior" | "ceramic" | "leather" | "window" | "wax" | "back" | "more" | "heart" | "plus" | "navigation";
type AppIconProps = {
    name: IconName;
    size?: number;
    color?: string;
    filled?: boolean;
};
function AppIcon({ name, size = 20, color = "#64748b", filled = false, }: AppIconProps) {
    const common = {
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        fill: "none",
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      {name === "seat" && (<>
          <path {...common} d="M7 4v7a3 3 0 0 0 3 3h5a3 3 0 0 1 3 3v3"/>
          <path {...common} d="M7 11H5a2 2 0 0 0-2 2v3h15"/>
          <path {...common} d="M9 4h2v4H9z"/>
        </>)}

      {name === "vacuum" && (<>
          <path {...common} d="M4 5h16v14H4z"/>
          <path {...common} d="M8 9h8M8 13h8M8 16h5"/>
        </>)}

      {name === "dashboard" && (<>
          <path {...common} d="M3 17a9 9 0 1 1 18 0"/>
          <path {...common} d="m12 14 4-5"/>
          <circle {...common} cx="12" cy="17" r="1"/>
        </>)}

      {name === "protection" && (<>
          <path {...common} d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>
          <path {...common} d="m8 12 3 3 5-6"/>
        </>)}

      {name === "engine" && (<>
          <path {...common} d="M4 9h3l2-3h6l2 3h3v9H4z"/>
          <path {...common} d="M7 9v9M17 9v9M9 13h6"/>
          <path {...common} d="M11 3v3M15 3v3"/>
        </>)}

      {name === "tire" && (<>
          <circle {...common} cx="12" cy="12" r="9"/>
          <circle {...common} cx="12" cy="12" r="4"/>
          <path {...common} d="M12 3v5M12 16v5M3 12h5M16 12h5"/>
        </>)}

      {name === "polish" && (<path {...common} d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>)}

      {name === "interior" && (<>
          <path {...common} d="M5 20V8a7 7 0 0 1 14 0v12"/>
          <path {...common} d="M5 14h14M9 20v-6M15 20v-6"/>
        </>)}

      {name === "ceramic" && (<>
          <path {...common} d="M12 2c-3 4-7 8-7 13a7 7 0 0 0 14 0c0-5-4-9-7-13z"/>
          <path {...common} d="m9 15 2 2 4-4"/>
        </>)}

      {name === "leather" && (<>
          <path {...common} d="M5 4h14v16H5z"/>
          <path {...common} d="M5 9h14M5 15h14M12 4v16"/>
        </>)}

      {name === "window" && (<>
          <path {...common} d="M3 5h18v14H3z"/>
          <path {...common} d="M12 5v14M3 12h18"/>
        </>)}

      {name === "wax" && (<path {...common} d="M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11z"/>)}

      {name === "back" && <path {...common} d="m15 18-6-6 6-6"/>}

      {name === "more" && (<>
          <circle cx="5" cy="12" r="1.5" fill={color}/>
          <circle cx="12" cy="12" r="1.5" fill={color}/>
          <circle cx="19" cy="12" r="1.5" fill={color}/>
        </>)}

      {name === "heart" && (<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" stroke={color} strokeWidth={1.8} fill={filled ? color : "none"}/>)}

      {name === "plus" && (<>
          <line {...common} x1="12" y1="5" x2="12" y2="19"/>
          <line {...common} x1="5" y1="12" x2="19" y2="12"/>
        </>)}

      {name === "navigation" && <path {...common} d="m21 3-7 18-3-8-8-3z"/>}
    </svg>);
}
// --------------------------------------------------
// SERVICES
// --------------------------------------------------
const SERVICES = [
    { icon: "seat", title: "Seat Cleaning" },
    { icon: "vacuum", title: "Trunk Vacuum" },
    { icon: "dashboard", title: "Dashboard Clean" },
    { icon: "protection", title: "Paint Protection" },
    { icon: "engine", title: "Engine Steam" },
    { icon: "tire", title: "Tire Dressing" },
] as const;
const EXTRA_SERVICES = [
    { icon: "polish", title: "Full Body Polish" },
    { icon: "interior", title: "Interior Detailing" },
    { icon: "ceramic", title: "Ceramic Coating" },
    { icon: "leather", title: "Leather Treatment" },
    { icon: "window", title: "Window Cleaning" },
    { icon: "wax", title: "Wax Treatment" },
    { icon: "engine", title: "Engine Detailing" },
] as const;
// --------------------------------------------------
// REVIEWS
// --------------------------------------------------
const REVIEWS = [
    {
        id: "1",
        name: "Sri Wedari Soekarno",
        avatar: "https://i.pravatar.cc/100?img=47",
        rating: 5,
        time: "15 minutes ago",
        comment: "I'm definitely not one to sweat the small stuff anymore. I can't describe how great it is to be able to go home to your wife, kids and family and get back to normal life.",
    },
    {
        id: "2",
        name: "James Anderson",
        avatar: "https://i.pravatar.cc/100?img=12",
        rating: 4.8,
        time: "2 hours ago",
        comment: "Excellent service! The staff was professional and my car looks absolutely amazing. Definitely coming back again.",
    },
];
// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------
type Props = {
    nav: BottomTabNavHelper;
};
export default function CarWashDetails({ nav }: Props) {
    const { width } = useWindowDimensions();
    const isLargeScreen = width >= 768;
    const { colors, text, bg } = useTheme();
    const [isFavorite, setIsFavorite] = useState(false);
    const [expandedDescription, setExpandedDescription] = useState(false);
    const [showAllServices, setShowAllServices] = useState(false);
    const [showAllReviews, setShowAllReviews] = useState(false);
    const description = "Unlike with exterior-only, express washes, we offer solutions to all of your wash needs, including full-service wash packages, professional detailing, headlight restoration and waxing services. What really sets us apart is our commitment to quality and customer satisfaction.";
    const visibleServices = showAllServices
        ? [...SERVICES, ...EXTRA_SERVICES]
        : SERVICES;
    const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 1);
    // --------------------------------------------------
    // SERVICES SECTION
    // --------------------------------------------------
    const servicesSection = (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
        <h5 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700"
    }}>
          Services
        </h5>

        <div style={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap"
    }}>
          {visibleServices.map((service, index) => (<div key={index} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingTop: "4px",
            paddingBottom: "4px",
            width: "50%"
        }}>
              <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                <AppIcon name={service.icon} size={20} color={text.secondary}/>

                <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: text.primary
        }}>
                  {service.title}
                </p>
              </div>
            </div>))}
        </div>

        <button onClick={() => setShowAllServices(!showAllServices)} style={{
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
        gap: "4px",
        alignItems: "center",
        justifyContent: "center"
    }}>
            <AppIcon name="plus" size={16} color={text.secondary}/>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              {showAllServices ? "Show Less" : "7 More Services"}
            </span>
          </div>
        </button>
      </div>
    </div>);
    // --------------------------------------------------
    // DESCRIPTION SECTION
    // --------------------------------------------------
    const descriptionSection = (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <h5 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700"
    }}>
          Description
        </h5>

        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: text.primary
    }}>
          {expandedDescription
            ? description
            : description.slice(0, 170) + "..."}
        </p>

        <button onClick={() => setExpandedDescription(!expandedDescription)} style={{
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
          <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.brand
    }}>
            {expandedDescription ? "Read less" : "Read more"}
          </span>
        </button>
      </div>
    </div>);
    // --------------------------------------------------
    // LOCATION SECTION
    // --------------------------------------------------
    const locationSection = (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
        <h5 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700"
    }}>
          Location
        </h5>

        <p style={{
        fontFamily: "Parkinsans",
        color: text.primary
    }}>
          43 Bourke Street, Newbridge NSW 837 Raffles Place, Boat Band M83
        </p>

        <div style={{
        display: "flex",
        flexDirection: "row",
        paddingLeft: "16px",
        paddingRight: "16px",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "48px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Distance</span>

              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500"
    }}>10.23 km</p>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
              <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Time</span>

              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500"
    }}>24 min</p>
            </div>
          </div>

          <button style={{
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
        width: "42px",
        height: "42px",
        borderColor: colors.primary[500],
        borderWidth: "1px",
        borderStyle: "solid"
    }}>
              <AppIcon name="navigation" size={20} color={colors.primary[500]}/>
            </div>
          </button>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        width: "100%",
        height: "220px",
        backgroundColor: colors.neutral[100]
    }}>
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000" style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
        </div>
      </div>
    </div>);
    // --------------------------------------------------
    // REVIEWS SECTION
    // --------------------------------------------------
    const reviewsSection = (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
        <h5 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700"
    }}>
          Reviews
        </h5>

        {visibleReviews.map((review) => (<div key={review.id} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "8px"
        }}>
            <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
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
            width: "40px",
            height: "40px"
        }}>
                <img src={review.avatar} alt="Avatar" style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
        }}/>
              </figure>

              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px",
            flex: 1
        }}>
                <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "500",
            color: text.primary
        }}>
                  {review.name}
                </p>

                <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            alignItems: "center",
            flexWrap: "wrap"
        }}>
                  <div role="img" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px"
        }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "2px" }}>
      {Array.from({ length: Number(5) || 5 }, (_, i) => {
            const starVal = i + 1;
            const filled = starVal <= Math.round(Number(review.rating) || 0);
            return (<span key={i} style={{
                color: filled ? (colors.warning[500]) : ("#d1d5db"),
                fontSize: "16px",
                lineHeight: "1",
                cursor: "default"
            }}>★</span>);
        })}
    </span>
                    <span style={{ fontWeight: "600", fontSize: "13px", marginLeft: "4px", color: "#382B29" }}>{review.rating}</span>
                  </div>

                  <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>{review.time}</span>
                </div>
              </div>
            </div>

            <p style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: text.primary
        }}>
              {review.comment}
            </p>
          </div>))}

        <button onClick={() => setShowAllReviews(!showAllReviews)} style={{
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
        gap: "4px",
        alignItems: "center",
        justifyContent: "center"
    }}>
            <AppIcon name="plus" size={16} color={text.secondary}/>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              {showAllReviews ? "Show Less" : "7 More Reviews"}
            </span>
          </div>
        </button>
      </div>
    </div>);
    // --------------------------------------------------
    // MAIN LAYOUT
    // --------------------------------------------------
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1,
        backgroundColor: bg.canvas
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
        gap: "0px",
        flex: 1
    }}>
          {/* HERO IMAGE SLIDER */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        position: "relative",
        width: "100%",
        backgroundColor: colors.neutral[200]
    }}>
            <div role="region" aria-label="Image slider" style={{
        position: "relative",
        width: "100%",
        height: ((h: any) => typeof h === "number" ? h + "px" : (h || "200px"))(isLargeScreen ? 400 : 360),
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
        {(IMAGES || []).map((src: any, idx: number) => (<img key={idx} src={src} alt={"Slide " + (idx + 1)} style={{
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
          {(IMAGES || []).map((_: any, idx: number) => (<button key={idx} type="button" className="slider-dot" aria-label={"Go to slide " + (idx + 1)} onClick={e => {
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

            {/* TOP NAVIGATION */}

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "16px",
        paddingRight: "16px",
        position: "absolute",
        top: "35px",
        right: "0px",
        left: "0px",
        zIndex: 10
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
                <button onClick={() => nav.pop()} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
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
                  <AppIcon name="back" size={28} color={colors.common.white}/>
                </button>
              </div>
            </div>
          </div>

          {/* FAVORITE BUTTON */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        position: "relative",
        zIndex: 20,
        height: "0px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        position: "absolute",
        top: "-60px",
        right: "16px"
    }}>
              <button onClick={() => setIsFavorite(!isFavorite)} style={{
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
        width: "42px",
        height: "42px",
        boxShadow: "0 2px 6px -1px rgba(0, 0, 0, 0.1), 0 1px 3px -1px rgba(0, 0, 0, 0.06)",
        backgroundColor: colors.common.white
    }}>
                  <AppIcon name="heart" size={22} color={isFavorite ? colors.error[500] : colors.neutral[500]} filled={isFavorite}/>
                </div>
              </button>
            </div>
          </div>

          {/* RESPONSIVE CONTENT */}
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "16px",
        marginTop: "20px",
        marginBottom: "20px",
        zIndex: 5,
        backgroundColor: colors.primary[500]
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        flex: 1
    }}>
              <div style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        flexWrap: "wrap"
    }}>
                <h2 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.common.white
    }}>
                  Newburgh Auto Spa
                </h2>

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
                    <span style={{ fontWeight: "600", fontSize: "13px", marginLeft: "4px", color: colors.common.white }}>{4.9}</span>
                  </div>

                  <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: colors.common.white
    }}>
                    (146 ratings)
                  </p>
                </div>
              </div>
            </div>
          </div>
          {isLargeScreen ? (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            padding: "16px",
            borderRadius: "12px",
            backgroundColor: "#ffffff"
        }}>
              <__WebifyGrid columns={{ base: 1, lg: 2 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
            gap: "16px"
        }}>
                {/* LEFT COLUMN */}

                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
                  {servicesSection}
                  {descriptionSection}
                  {reviewsSection}
                </div>

                {/* RIGHT COLUMN */}

                <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
                  {locationSection}
                  {" "}
                  <button onClick={() => nav.push("PackageScreen")} style={{
            backgroundColor: colors.primary[700],
            color: colors.common.white,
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
            flexShrink: "1",
            fontFamily: "Parkinsans",
            width: "100%"
        }}>
                    Book Now
                  </button>
                </div>
              </__WebifyGrid>
            </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "0px"
        }}>
              {servicesSection}
              {descriptionSection}
              {locationSection}
              {reviewsSection}
              <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            paddingLeft: "16px",
            paddingRight: "16px"
        }}>
                <button onClick={() => nav.push("PackageScreen")} style={{
            backgroundColor: colors.primary[700],
            color: colors.common.white,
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
            flexShrink: "1",
            fontFamily: "Parkinsans",
            width: "100%"
        }}>
                  Book Now
                </button>
              </div>
            </div>)}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        height: "100px"
    }}/>
        </div>
      </div>
    </div>);
}
