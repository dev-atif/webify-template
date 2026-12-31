import React, { useMemo, useState } from "react";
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
type IconName = "location" | "search" | "close" | "chevron" | "star" | "heart" | "filter" | "map" | "sort" | "browse" | "booking" | "bell" | "user";
type CarWash = {
    id: number;
    name: string;
    distance: number;
    rating: number;
    reviews: number;
    image: string;
};
const CAR_WASHES: CarWash[] = [
    {
        id: 1,
        name: "Newburgh Auto Spa",
        distance: 0.31,
        rating: 4,
        reviews: 12,
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 2,
        name: "Blauvelt Auto Spa",
        distance: 1.23,
        rating: 3,
        reviews: 23,
        image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 3,
        name: "Xclusive Car Spa",
        distance: 0.48,
        rating: 4,
        reviews: 36,
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 4,
        name: "Hydros Auto Spa",
        distance: 1.2,
        rating: 5,
        reviews: 531,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 5,
        name: "Best Auto Spa",
        distance: 0.31,
        rating: 5,
        reviews: 12,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop&q=85",
    },
];
const POPULAR_WASHES = [
    {
        id: 5,
        name: "Best Auto Spa",
        distance: 0.31,
        rating: 5,
        reviews: 12,
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 4,
        name: "Hydros Auto Spa",
        distance: 1.2,
        rating: 5,
        reviews: 531,
        image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500&auto=format&fit=crop&q=85",
    },
    {
        id: 6,
        name: "VIP Car Wash",
        distance: 0.8,
        rating: 4,
        reviews: 86,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop&q=85",
    },
];
// -----------------------------------------------------------------------------
// Icons
// -----------------------------------------------------------------------------
function BrowseIcon({ name, color, size = 20, filled = false, }: {
    name: IconName;
    color: string;
    size?: number;
    filled?: boolean;
}) {
    const { colors } = useTheme();
    const common = {
        fill: "none" as const,
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      {name === "location" && (<>
          <path d="M12 22s8-7.2 8-13a8 8 0 1 0-16 0c0 5.8 8 13 8 13Z" fill={color} stroke={color} strokeWidth={1.5}/>
          <circle cx="12" cy="9" r="2.7" fill={colors.light} stroke="none"/>
        </>)}

      {name === "search" && (<>
          <circle {...common} cx="10.8" cy="10.8" r="7"/>
          <path {...common} d="m16 16 5 5"/>
        </>)}

      {name === "close" && <path {...common} d="m6 6 12 12M18 6 6 18"/>}

      {name === "chevron" && <path {...common} d="m9 5 7 7-7 7"/>}

      {name === "star" && (<path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" fill={color} stroke={color} strokeWidth={1}/>)}

      {name === "heart" && (<path d="M20.8 8.8c0 4.3-8.8 10.2-8.8 10.2S3.2 13.1 3.2 8.8A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.5Z" fill={filled ? color : "none"} stroke={color} strokeWidth={1.8} strokeLinejoin="round"/>)}

      {name === "filter" && (<path {...common} d="M4 5h16l-6.3 7.2v5.5l-3.4 1.8v-7.3L4 5Z"/>)}

      {name === "map" && (<>
          <path {...common} d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/>
          <path {...common} d="M9 3v15M15 6v15"/>
        </>)}

      {name === "sort" && <path {...common} d="M5 7h14M8 12h8M10 17h4"/>}

      {name === "browse" && (<>
          <circle {...common} cx="10.5" cy="10.5" r="7.5"/>
          <path {...common} d="m16 16 5 5"/>
        </>)}

      {name === "booking" && (<>
          <path {...common} d="M5 3h14v18H5z"/>
          <path {...common} d="M8 7h8M8 11h2M13 11h3M8 15h2M13 15h3M8 18h8"/>
        </>)}

      {name === "bell" && (<>
          <path {...common} d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/>
          <path {...common} d="M10 21h4"/>
        </>)}

      {name === "user" && (<>
          <circle {...common} cx="12" cy="8" r="4"/>
          <path {...common} d="M4 21a8 8 0 0 1 16 0"/>
        </>)}
    </svg>);
}
// -----------------------------------------------------------------------------
// Rating
// -----------------------------------------------------------------------------
function Rating({ rating, reviews }: {
    rating: number;
    reviews: number;
}) {
    const { colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "1px",
        alignItems: "center"
    }}>
      {Array.from({ length: 5 }).map((_, index) => (<BrowseIcon key={index} name="star" size={12} color={index < rating ? colors.warning[500] : colors.gray[300]}/>))}

      <span style={{
        fontFamily: "Parkinsans",
        color: colors.gray[400]
    }}>{reviews}</span>
    </div>);
}
// -----------------------------------------------------------------------------
// Promotional card
// -----------------------------------------------------------------------------
function PromoCard({ width = 326 }: {
    width?: number;
}) {
    const { colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "12px",
        width: width,
        height: "190px",
        backgroundColor: colors.gray[500]
    }}>
      <div width="100%" height={190} style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        position: "relative",
        width: "100%",
        height: "190px"
    }}>
        <img src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1000&auto=format&fit=crop&q=90" style={{
        width: "100%",
        height: "190px",
        borderRadius: "12px",
        objectFit: "cover"
    }}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        borderRadius: "12px",
        position: "absolute",
        top: "0px",
        right: "0px",
        bottom: "0px",
        left: "0px",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "190px",
        backgroundColor: "rgba(0,0,0,0.48)"
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        color: colors.light
    }}>Richard's Autospa</span>

          <h3 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.light,
        textAlign: "center"
    }}>
            Car Wash & Detailing
          </h3>

          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: colors.success[500]
    }}>
            Get 30% off
          </p>
        </div>
      </div>
    </div>);
}
// -----------------------------------------------------------------------------
// Popular car wash card
// -----------------------------------------------------------------------------
function PopularCard({ item, onPress, }: {
    item: (typeof POPULAR_WASHES)[number];
    onPress: () => void;
}) {
    const { text, colors } = useTheme();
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
        color: "inherit",
        width: "155px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "8px",
        width: "155px",
        height: "102px"
    }}>
        <img src={item.image} style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "4px",
        gap: "1px"
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.primary,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
    }}>
          {item.name}
        </p>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "1px",
        alignItems: "center"
    }}>
          <BrowseIcon name="location" size={13} color={colors.gray[400]}/>
          <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>{item.distance} mi away</span>
        </div>

        <Rating rating={item.rating} reviews={item.reviews}/>
      </div>
    </button>);
}
// -----------------------------------------------------------------------------
// Car wash list item
// -----------------------------------------------------------------------------
function CarWashRow({ item, favorite, onFavorite, onPress, }: {
    item: CarWash;
    favorite: boolean;
    onFavorite: () => void;
    onPress: () => void;
}) {
    const { text, colors } = useTheme();
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        paddingTop: "8px",
        paddingBottom: "8px",
        gap: "16px",
        alignItems: "center"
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
        color: "inherit",
        flex: 1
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
        minWidth: 0,
        borderRadius: "8px",
        width: "80px",
        height: "80px"
    }}>
            <img src={item.image} style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "1px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: text.primary
    }}>
              {item.name}
            </p>

            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "1px",
        alignItems: "center"
    }}>
              <BrowseIcon name="location" color={colors.gray[500]} size={13}/>
              <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
                {item.distance.toFixed(2)} mi away
              </span>
            </div>

            <Rating rating={item.rating} reviews={item.reviews}/>
          </div>
        </div>
      </button>

      <button onClick={onFavorite} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: colors.gray[100],
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "9999px",
        justifyContent: "center",
        width: "36px",
        height: "36px"
    }}>
        <BrowseIcon name="heart" size={20} color={favorite ? colors.error[500] : colors.gray[400]} filled={favorite}/>
      </button>
    </div>);
}
// -----------------------------------------------------------------------------
// Filter chip
// -----------------------------------------------------------------------------
function FilterChip({ label, icon, active, onPress, }: {
    label: string;
    icon: IconName;
    active?: boolean;
    onPress: () => void;
}) {
    const { colors, border } = useTheme();
    return (<button onClick={onPress} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: active ? colors.primary[500] : colors.gray[100],
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        paddingLeft: "4px",
        paddingRight: "4px",
        paddingTop: "8px",
        paddingBottom: "8px",
        borderRadius: "8px",
        flex: 1
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center",
        justifyContent: "center"
    }}>
        <BrowseIcon name={icon} size={15} color={active ? colors.light : colors.gray[500]}/>

        <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "500",
        color: active ? colors.light : colors.gray[500]
    }}>
          {label}
        </span>
      </div>
    </button>);
}
// -----------------------------------------------------------------------------
// Map preview
// -----------------------------------------------------------------------------
function MiniMap({ items }: {
    items: CarWash[];
}) {
    const { colors } = useTheme();
    const positions = [
        { x: 95, y: 75 },
        { x: 240, y: 145 },
        { x: 275, y: 55 },
        { x: 155, y: 165 },
        { x: 55, y: 145 },
    ];
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "12px",
        width: "100%",
        height: "220px",
        backgroundColor: colors.gray[100]
    }}>
      <svg width="100%" height="220" viewBox="0 0 340 220">
        <path d="M-10 40 350 180M-20 150 350 30M80-10 160 240M270-10 210 240" stroke={colors.light} strokeWidth={13}/>

        <path d="M-10 40 350 180M-20 150 350 30M80-10 160 240M270-10 210 240" stroke={colors.gray[300]} strokeWidth={1.5}/>

        <path d="M0 105 340 105M170 0 170 220" stroke={colors.light} strokeWidth={7}/>

        {items.slice(0, 5).map((item, index) => {
            const position = positions[index];
            return (<React.Fragment key={item.id}>
              <circle cx={position.x} cy={position.y} r={12} fill={colors.primary[500]}/>
              <circle cx={position.x} cy={position.y} r={4} fill={colors.light}/>
            </React.Fragment>);
        })}
      </svg>
    </div>);
}
// -----------------------------------------------------------------------------
// Home screen
// -----------------------------------------------------------------------------
export default function HomeScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const { bg, text, colors } = useTheme();
    const isDesktop = Platform.OS === "web" && width >= 1024;
    const isTablet = width >= 600 && width < 1024;
    const horizontalPadding = isDesktop ? 60 : isTablet ? 24 : 16;
    const contentMaxWidth = 1100;
    const promoWidth = Math.min(isDesktop ? 380 : isTablet ? 340 : width - horizontalPadding * 2, contentMaxWidth);
    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [sortBy, setSortBy] = useState<"Top Rated" | "Nearest">("Top Rated");
    const [showSort, setShowSort] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [topRatedOnly, setTopRatedOnly] = useState(false);
    const [showMap, setShowMap] = useState(false);
    const [activeTab, setActiveTab] = useState("Browse");
    const [favorites, setFavorites] = useState<number[]>([]);
    const filteredWashes = useMemo(() => {
        let result = CAR_WASHES.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase()));
        if (topRatedOnly) {
            result = result.filter((item) => item.rating >= 4);
        }
        if (activeTab === "Favorites") {
            result = result.filter((item) => favorites.includes(item.id));
        }
        return [...result].sort((a, b) => sortBy === "Nearest" ? a.distance - b.distance : b.rating - a.rating);
    }, [search, sortBy, topRatedOnly, activeTab, favorites]);
    const toggleFavorite = (id: number) => {
        setFavorites((current) => current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id]);
    };
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        paddingTop: "40px",
        borderRadius: "12px",
        width: "100%",
        backgroundColor: bg.surface
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        flex: 1
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
          {/* Location header */}

          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
              <BrowseIcon name="location" color={colors.primary[500]} size={23}/>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px"
    }}>
                <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>Your Location</span>
                <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
                  Brooklyn, New York City
                </p>
              </div>
            </div>

            <button onClick={() => nav.push("Search")} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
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
        width: "40px",
        height: "40px"
    }}>
              <BrowseIcon name={"search"} color={text.primary} size={24}/>
            </button>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "16px",
        width: "100%"
    }}>
            <div style={{
        overflowX: "auto",
        display: "flex",
        flexDirection: "row"
    }}>
              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginRight: "16px"
    }}>
                <PromoCard width={promoWidth}/>
              </div>

              <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginRight: "16px"
    }}>
                <PromoCard width={promoWidth}/>
              </div>
            </div>
          </div>

          {/* Popular heading */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "32px",
        paddingBottom: "16px"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
              <h4 style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: text.primary
    }}>
                Popular Car Wash
              </h4>

              <button onClick={() => {
            setActiveTab("Browse");
            setSearch("");
        }} style={{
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
        gap: "1px",
        alignItems: "center"
    }}>
                  <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>See all</span>
                  <BrowseIcon name="chevron" color={text.secondary} size={14}/>
                </div>
              </button>
            </div>
          </div>

          {/* Popular car washes */}

          <div style={{
        overflowX: "auto",
        display: "flex",
        flexDirection: "row"
    }}>
            {POPULAR_WASHES.map((item) => (<div key={item.id} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            marginRight: "16px"
        }}>
                <PopularCard item={item} onPress={() => {
                setActiveTab("Browse");
                setSearch(item.name);
                setShowSearch(true);
            }}/>
              </div>))}
          </div>

          {/* Filter controls */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "24px",
        width: "100%"
    }}>
            <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        padding: "4px",
        gap: "4px",
        borderRadius: "8px",
        alignItems: "center",
        width: "100%",
        backgroundColor: colors.gray[100]
    }}>
              <FilterChip label={sortBy} icon="sort" active={showSort} onPress={() => {
            setShowSort((current) => !current);
            setShowFilters(false);
        }}/>

              <FilterChip label={showMap ? "List" : "Map"} icon="map" active={showMap} onPress={() => setShowMap((current) => !current)}/>

              <FilterChip label="Filter" icon="filter" active={showFilters} onPress={() => {
            setShowFilters((current) => !current);
            setShowSort(false);
        }}/>
            </div>
          </div>

          {/* Sorting options */}

          {showSort && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "8px",
            gap: "8px",
            borderRadius: "8px",
            width: "100%",
            backgroundColor: bg.surfaceElevated
        }}>
              {(["Top Rated", "Nearest"] as const).map((option) => (<button key={option} onClick={() => {
                    setSortBy(option);
                    setShowSort(false);
                }} style={{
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
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                    <p style={{
                fontFamily: "Parkinsans",
                color: text.primary
            }}>{option}</p>

                    {sortBy === option && (<span style={{
                    fontFamily: "Parkinsans",
                    color: colors.primary[500]
                }}>Selected</span>)}
                  </div>
                </button>))}
            </div>)}

          {/* Filter options */}

          {showFilters && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "16px",
            gap: "8px",
            borderRadius: "8px",
            width: "100%",
            backgroundColor: bg.surfaceElevated
        }}>
              <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: text.primary
        }}>
                  Filters
                </p>

                <button onClick={() => setTopRatedOnly(false)} style={{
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
                  <span style={{
            fontFamily: "Parkinsans",
            color: colors.primary[500]
        }}>Clear</span>
                </button>
              </div>

              <button onClick={() => setTopRatedOnly((current) => !current)} style={{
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
            alignItems: "center",
            justifyContent: "space-between"
        }}>
                  <p style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>4 stars and above</p>

                  <label style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "10px",
            cursor: (false) ? "not-allowed" : "pointer",
            opacity: (false) ? 0.5 : 1,
            userSelect: "none",
            padding: "4px 0",
            position: "relative"
        }}>
      <input type="checkbox" checked={Boolean(topRatedOnly)} disabled={Boolean(false)} onChange={e => ((setTopRatedOnly) as any)?.(e.target.checked)} style={{
            position: "absolute",
            opacity: 0,
            width: 0,
            height: 0,
            margin: 0,
            pointerEvents: "none"
        }}/>
      <span aria-hidden="true" style={{
            width: "20px",
            height: "20px",
            borderRadius: "9999px",
            border: "1.5px solid " + (Boolean(topRatedOnly) ? (colors.success[500]) : ("#EAE5DF")),
            backgroundColor: Boolean(topRatedOnly) ? (colors.success[500]) : ("#ffffff"),
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
        {Boolean(topRatedOnly) && (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={"#ffffff"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>)}
      </span>
      
    </label>
                </div>
              </button>
            </div>)}

          {/* Results */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "16px",
        width: "100%"
    }}>
            {showMap ? (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "8px"
        }}>
                <h4 style={{
            fontFamily: "Parkinsans",
            color: text.primary
        }}>
                  Car Wash Locations
                </h4>

                <MiniMap items={filteredWashes}/>

                <span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>
                  Map preview of car wash locations.
                </span>
              </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            gap: "0px"
        }}>
                {filteredWashes.length > 0 ? (filteredWashes.map((item) => (<React.Fragment key={item.id}>
                      <CarWashRow item={item} favorite={favorites.includes(item.id)} onFavorite={() => toggleFavorite(item.id)} onPress={() => {
                    setSearch(item.name);
                    setShowSearch(true);
                }}/>

                      <hr style={{
                border: "none",
                borderTop: "1px solid #EAE5DF",
                margin: "8px 0",
                width: "100%"
            }}/>
                    </React.Fragment>))) : (<div style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                paddingTop: "48px",
                paddingBottom: "48px",
                alignItems: "center"
            }}>
                    <p style={{
                fontFamily: "Parkinsans",
                color: text.secondary
            }}>
                      {activeTab === "Favorites"
                    ? "You haven't saved any favorites yet."
                    : "No car washes found."}
                    </p>
                  </div>)}
              </div>)}
          </div>
        </div>
      </div>
    </div>);
}
