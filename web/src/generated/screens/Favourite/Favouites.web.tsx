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
type FavoriteCarWash = {
    id: number;
    name: string;
    distance: number;
    rating: number;
    reviews: number;
    image: string;
    isFavorite: boolean;
};
type SortOption = "nearest" | "rating" | "reviews" | "name";
const initialFavorites: FavoriteCarWash[] = [
    {
        id: 1,
        name: "Newburgh Auto Spa",
        distance: 0.31,
        rating: 4.5,
        reviews: 12,
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=240&h=240&fit=crop",
        isFavorite: true,
    },
    {
        id: 2,
        name: "Blauvelt Auto Spa",
        distance: 1.23,
        rating: 3,
        reviews: 23,
        image: "https://images.unsplash.com/photo-1605164599901-4f7e5b6e3c8d?w=240&h=240&fit=crop",
        isFavorite: true,
    },
    {
        id: 3,
        name: "Xclusive Car Spa",
        distance: 0.48,
        rating: 5,
        reviews: 58,
        image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=240&h=240&fit=crop",
        isFavorite: true,
    },
    {
        id: 4,
        name: "LMC Car Wash & Lube",
        distance: 1.23,
        rating: 3,
        reviews: 23,
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=240&h=240&fit=crop",
        isFavorite: true,
    },
    {
        id: 5,
        name: "Hand Car Wash",
        distance: 0.48,
        rating: 5,
        reviews: 58,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=240&h=240&fit=crop",
        isFavorite: true,
    },
];
const COLORS = {
    primary: "#00506A",
    secondary: "#0293F2",
    text: "#000000",
    muted: "#85858A",
    border: "#EEEEEE",
    star: "#F2AB27",
    heart: "#F04444",
    selected: "#EAF4F7",
};
function BackIcon() {
    return (<svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke="#000000" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function SearchIcon() {
    return (<svg width={23} height={23} viewBox="0 0 24 24" fill="none">
      <circle cx={10.8} cy={10.8} r={7.2} stroke="#000000" strokeWidth={1.8}/>
      <path d="M16.2 16.2L21 21" stroke="#000000" strokeWidth={1.8} strokeLinecap="round"/>
    </svg>);
}
function SortIcon() {
    return (<svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="M8 4V20M8 4L5 7M8 4L11 7M16 20V4M16 20L13 17M16 20L19 17" stroke="#85858A" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function FilterIcon() {
    return (<svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="M3 5H21L14 13V19L10 21V13L3 5Z" fill="#85858A"/>
    </svg>);
}
function HeartIcon({ filled }: {
    filled: boolean;
}) {
    return (<svg width={21} height={21} viewBox="0 0 24 24">
      <path d="M20.8 4.9C18.6 2.7 15 3.1 12 6.2C9 3.1 5.4 2.7 3.2 4.9C.6 7.5 1.5 11.2 4.1 13.8L12 21L19.9 13.8C22.5 11.2 23.4 7.5 20.8 4.9Z" fill={filled ? COLORS.heart : "none"} stroke={filled ? COLORS.heart : "#85858A"} strokeWidth={1.5} strokeLinejoin="round"/>
    </svg>);
}
function LocationIcon() {
    return (<svg width={13} height={13} viewBox="0 0 24 24" fill="none">
      <path d="M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z" fill="#B9B9BE"/>
      <circle cx={12} cy={10} r={2.5} fill="#FFFFFF"/>
    </svg>);
}
function StarRating({ rating, reviews }: {
    rating: number;
    reviews: number;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "2px",
        alignItems: "center"
    }}>
        {Array.from({ length: 5 }).map((_, index) => (<span key={index} style={{
            fontFamily: "Parkinsans",
            fontSize: "13px",
            color: index < Math.round(rating) ? COLORS.star : "#D0D0D0"
        }}>
            ★
          </span>))}
      </div>

      <span style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: COLORS.muted
    }}>
        ({reviews})
      </span>
    </div>);
}
function FilterOption({ label, selected, onPress, }: {
    label: string;
    selected: boolean;
    onPress: () => void;
}) {
    return (<button onClick={onPress} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "16px",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: selected ? COLORS.selected : "#F7F7F8",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        width: "100%"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        color: selected ? COLORS.primary : COLORS.text
    }}>
          {label}
        </p>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "9999px",
        alignItems: "center",
        justifyContent: "center",
        width: "20px",
        height: "20px",
        backgroundColor: selected ? COLORS.primary : "#FFFFFF",
        borderColor: selected ? COLORS.primary : "#C9C9CE",
        borderWidth: "1.5px",
        borderStyle: "solid"
    }}>
          {selected && (<svg width={12} height={12} viewBox="0 0 24 24">
              <path d="M5 12L10 17L20 7" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>)}
        </div>
      </div>
    </button>);
}
export default function FavoritesScreen({ nav, onBack, }: {
    nav?: BottomTabNavHelper;
    onBack?: () => void;
}) {
    const { width } = useWindowDimensions();
    const isDesktop = Platform.OS === "web" && width >= 768;
    const [favorites, setFavorites] = useState(initialFavorites);
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterVisible, setFilterVisible] = useState(false);
    const [sortOption, setSortOption] = useState<SortOption>("nearest");
    const [minRating, setMinRating] = useState(0);
    const [maxDistance, setMaxDistance] = useState(0);
    const [draftRating, setDraftRating] = useState(0);
    const [draftDistance, setDraftDistance] = useState(0);
    const sortLabels: Record<SortOption, string> = {
        nearest: "Nearest",
        rating: "Highest rated",
        reviews: "Most reviews",
        name: "Name A–Z",
    };
    const sortedFavorites = useMemo(() => {
        let result = favorites.filter((item) => item.isFavorite);
        if (searchQuery.trim()) {
            const query = searchQuery.trim().toLowerCase();
            result = result.filter((item) => item.name.toLowerCase().includes(query));
        }
        if (minRating > 0) {
            result = result.filter((item) => item.rating >= minRating);
        }
        if (maxDistance > 0) {
            result = result.filter((item) => item.distance <= maxDistance);
        }
        return [...result].sort((a, b) => {
            switch (sortOption) {
                case "rating":
                    return b.rating - a.rating;
                case "reviews":
                    return b.reviews - a.reviews;
                case "name":
                    return a.name.localeCompare(b.name);
                case "nearest":
                default:
                    return a.distance - b.distance;
            }
        });
    }, [favorites, searchQuery, minRating, maxDistance, sortOption]);
    const toggleFavorite = (id: number) => {
        setFavorites((previous) => previous.map((item) => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item));
    };
    const openFilter = () => {
        setDraftRating(minRating);
        setDraftDistance(maxDistance);
        setFilterVisible(true);
    };
    const applyFilters = () => {
        setMinRating(draftRating);
        setMaxDistance(draftDistance);
        setFilterVisible(false);
    };
    const clearFilters = () => {
        setDraftRating(0);
        setDraftDistance(0);
        setMinRating(0);
        setMaxDistance(0);
    };
    const cycleSort = () => {
        const options: SortOption[] = ["nearest", "rating", "reviews", "name"];
        const currentIndex = options.indexOf(sortOption);
        setSortOption(options[(currentIndex + 1) % options.length]);
    };
    const renderFavorite = (item: FavoriteCarWash) => (<div key={item.id} width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center",
        width: "100%"
    }}>
      <img src={item.image} style={{
        width: "80px",
        height: "80px",
        borderRadius: "8px",
        objectFit: "cover"
    }}/>

      <button onClick={() => {
            if (nav) {
                nav.push("placeDetails");
            }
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
        color: "inherit",
        flex: 1
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "2px"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "600",
        color: COLORS.text
    }}>
            {item.name}
          </p>

          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
            <LocationIcon />
            <span style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: COLORS.muted
    }}>
              {item.distance.toFixed(2)} mi away
            </span>
          </div>

          <StarRating rating={item.rating} reviews={item.reviews}/>
        </div>
      </button>

      <button onClick={() => toggleFavorite(item.id)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "#F7F7F7",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "9999px",
        justifyContent: "center",
        width: "38px",
        height: "38px"
    }}>
        <HeartIcon filled={item.isFavorite}/>
      </button>
    </div>);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        backgroundColor: "#FFFFFF"
    }}>
      <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "0px",
        alignItems: "center",
        flex: 1,
        width: "100%"
    }}>
        {/* Header */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "8px",
        paddingBottom: "16px",
        width: "100%"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <button onClick={onBack ?? (() => nav?.pop())} style={{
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
        width: "36px",
        height: "36px"
    }}>
              <BackIcon />
            </button>

            {searchVisible ? (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            paddingLeft: "8px",
            paddingRight: "8px",
            flex: 1
        }}>
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search favorites" style={{
            width: "100%",
            borderRadius: "8px",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "#EAE5DF",
            backgroundColor: "#ffffff",
            color: "#382B29",
            padding: "10px 14px",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            fontFamily: "Parkinsans"
        }} onFocus={e => {
            e.currentTarget.style.borderColor = "#0b4b89";
        }} onBlur={e => {
            e.currentTarget.style.borderColor = "#EAE5DF";
        }}/>
              </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1
        }}/>)}

            <button onClick={() => {
            setSearchVisible((previous) => !previous);
            if (searchVisible)
                setSearchQuery("");
        }} style={{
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
        width: "36px",
        height: "36px"
    }}>
              <SearchIcon />
            </button>
          </div>

          <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        fontWeight: "700",
        color: "#000000"
    }}>
            Favorites
          </h1>
        </div>

        {/* Sort and Filter */}
        <div width="100%" height={48} style={{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        height: "48px",
        borderWidth: "0px",
        borderStyle: "solid"
    }}>
          <button onClick={cycleSort} style={{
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
        flex: 1
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
              <SortIcon />
              <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                Sort
              </p>
            </div>
          </button>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        width: "1px",
        backgroundColor: COLORS.border
    }}/>

          <button onClick={openFilter} style={{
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
        flex: 1
    }}>
            <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
              <FilterIcon />
              <p style={{
        fontFamily: "Parkinsans",
        fontSize: "13px",
        color: "#777777"
    }}>
                Filter
              </p>

              {(minRating > 0 || maxDistance > 0) && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            borderRadius: "9999px",
            width: "7px",
            height: "7px",
            backgroundColor: COLORS.secondary
        }}/>)}
            </div>
          </button>
        </div>

        {/* Current sorting */}
        {sortOption !== "nearest" && (<div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            paddingLeft: "16px",
            paddingRight: "16px",
            paddingTop: "8px",
            paddingBottom: "8px",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
        }}>
            <span style={{
            fontFamily: "Parkinsans",
            color: COLORS.muted
        }}>
              Sorted by: {sortLabels[sortOption]}
            </span>

            <button onClick={() => setSortOption("nearest")} style={{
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
            fontWeight: "600",
            color: COLORS.primary
        }}>
                Reset
              </span>
            </button>
          </div>)}

        {/* Favorites list */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "20px",
        flex: 1,
        width: "100%"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "16px",
        paddingBottom: "48px",
        width: "100%"
    }}>
            {sortedFavorites.length > 0 ? (<__WebifyGrid columns={{ base: 1, sm: 1, md: 2 }} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
            gap: "32px"
        }}>
                {sortedFavorites.map((item) => (<div key={item.id} style={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                width: "100%"
            }}>
                    {renderFavorite(item)}
                  </div>))}
              </__WebifyGrid>) : (<div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            paddingTop: "48px",
            gap: "8px",
            alignItems: "center",
            width: "100%"
        }}>
                <HeartIcon filled={false}/>

                <h1 style={{
            fontFamily: "Parkinsans",
            fontSize: "18px",
            color: "#000000"
        }}>
                  No favorites found
                </h1>

                <p style={{
            fontFamily: "Parkinsans",
            color: COLORS.muted,
            textAlign: "center"
        }}>
                  Try changing your search or filter settings.
                </p>

                <button onClick={() => {
                setSearchQuery("");
                clearFilters();
            }} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "16px",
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
            fontWeight: "600",
            color: COLORS.primary
        }}>
                    Clear search and filters
                  </p>
                </button>
              </div>)}
          </div>
        </div>
      </div>

      {/* Filter Drawer */}

      <>{filterVisible && <div className="rn-drawer-root" style={{ display: "contents" }}>
        {("overlay" as string) === "pinned" || ("overlay" as string) === "rail" ? (<aside role="complementary" style={{
        width: ("overlay" as string) === "rail" ? ((72) + "px") : ((260) + "px"),
        flexShrink: 0,
        backgroundColor: "#ffffff",
        borderRight: ("right" as string) === "left" ? "1px solid #EAE5DF" : "none",
        borderLeft: ("right" as string) === "right" ? "1px solid #EAE5DF" : "none",
        padding: ("overlay" as string) === "rail" ? "12px 8px" : "20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        transition: "width 0.2s ease"
    }}>
            {("overlay" as string) !== "rail" && (false || true) && (<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #EAE5DF", paddingBottom: "10px" }}>
                <span style={{ fontSize: "15px", fontWeight: "700", color: "#382B29" }}></span>
                <button type="button" aria-label="Close drawer" onClick={() => setFilterVisible(false)} style={{ border: "none", background: "#f1f5f9", color: "#817773", width: "26px", height: "26px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              </div>)}
            {("overlay" as string) === "rail" && ([]).length > 0 ? (<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                {([]).map((item: any) => (<button key={item.id} type="button" title={item.label || item.id} aria-label={item.label || item.id} onClick={() => item.onPress && item.onPress()} style={{
        width: "44px",
        height: "44px",
        borderRadius: "10px",
        border: "none",
        backgroundColor: item.active ? "#ebf1f6" : "transparent",
        color: item.active ? "#0b4b89" : "#817773",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600"
    }}>
                    {item.icon}
                  </button>))}
              </div>) : (<div className="rn-drawer-body-slot" style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
        <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px",
        width: "100%"
    }}>
          {/* HEADER */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%"
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "22px",
        color: "#000000"
    }}>
              Filters
            </h1>

            <button onClick={() => setFilterVisible(false)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "4px",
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
        fontSize: "13px",
        color: COLORS.muted
    }}>
                Close
              </span>
            </button>
          </div>

          {/* MINIMUM RATING */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        width: "100%"
    }}>
            <h2 style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: "#000000"
    }}>
              Minimum rating
            </h2>

            <FilterOption label="Any rating" selected={draftRating === 0} onPress={() => setDraftRating(0)}/>

            <FilterOption label="3 stars & above" selected={draftRating === 3} onPress={() => setDraftRating(3)}/>

            <FilterOption label="4 stars & above" selected={draftRating === 4} onPress={() => setDraftRating(4)}/>

            <FilterOption label="5 stars" selected={draftRating === 5} onPress={() => setDraftRating(5)}/>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* MAXIMUM DISTANCE */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        width: "100%"
    }}>
            <h3 style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: "#000000"
    }}>
              Maximum distance
            </h3>

            <FilterOption label="Any distance" selected={draftDistance === 0} onPress={() => setDraftDistance(0)}/>

            <FilterOption label="Within 1 mile" selected={draftDistance === 1} onPress={() => setDraftDistance(1)}/>

            <FilterOption label="Within 2 miles" selected={draftDistance === 2} onPress={() => setDraftDistance(2)}/>

            <FilterOption label="Within 5 miles" selected={draftDistance === 5} onPress={() => setDraftDistance(5)}/>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* ACTION BUTTONS */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        width: "100%"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
              <button onClick={clearFilters} style={{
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
                Clear
              </button>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
              <button onClick={applyFilters} style={{
        backgroundColor: "#0b4b89",
        color: "#ffffff",
        border: "none",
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>)}
          </aside>) : (<div role="presentation" onClick={() => setFilterVisible(false)} style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        zIndex: 9999,
        display: "flex",
        justifyContent: ("right" as string) === "left" ? "flex-start" : "flex-end",
        alignItems: "stretch"
    }}>
            <aside role="dialog" aria-modal="true" onClick={e => e.stopPropagation()} style={{
        width: ((w: any) => typeof w === "number" ? (w <= 1 ? Math.round(w * 100) + "%" : w + "px") : (w || "320px"))(isDesktop ? 400 : width * 0.88),
        maxWidth: "92vw",
        height: "100%",
        backgroundColor: "#ffffff",
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
        padding: "20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        overflowY: "auto"
    }}>
              
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #EAE5DF", paddingBottom: "12px" }}>
                <span style={{ fontSize: "16px", fontWeight: "700", color: "#382B29" }}></span>
                <button type="button" aria-label="Close drawer" onClick={() => setFilterVisible(false)} style={{ border: "none", background: "#f1f5f9", color: "#817773", width: "28px", height: "28px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              </div>
              <div className="rn-drawer-body-slot" style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
        <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px",
        width: "100%"
    }}>
          {/* HEADER */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%"
    }}>
            <h1 style={{
        fontFamily: "Parkinsans",
        fontSize: "22px",
        color: "#000000"
    }}>
              Filters
            </h1>

            <button onClick={() => setFilterVisible(false)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "4px",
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
        fontSize: "13px",
        color: COLORS.muted
    }}>
                Close
              </span>
            </button>
          </div>

          {/* MINIMUM RATING */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        width: "100%"
    }}>
            <h2 style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: "#000000"
    }}>
              Minimum rating
            </h2>

            <FilterOption label="Any rating" selected={draftRating === 0} onPress={() => setDraftRating(0)}/>

            <FilterOption label="3 stars & above" selected={draftRating === 3} onPress={() => setDraftRating(3)}/>

            <FilterOption label="4 stars & above" selected={draftRating === 4} onPress={() => setDraftRating(4)}/>

            <FilterOption label="5 stars" selected={draftRating === 5} onPress={() => setDraftRating(5)}/>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* MAXIMUM DISTANCE */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        width: "100%"
    }}>
            <h3 style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: "#000000"
    }}>
              Maximum distance
            </h3>

            <FilterOption label="Any distance" selected={draftDistance === 0} onPress={() => setDraftDistance(0)}/>

            <FilterOption label="Within 1 mile" selected={draftDistance === 1} onPress={() => setDraftDistance(1)}/>

            <FilterOption label="Within 2 miles" selected={draftDistance === 2} onPress={() => setDraftDistance(2)}/>

            <FilterOption label="Within 5 miles" selected={draftDistance === 5} onPress={() => setDraftDistance(5)}/>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* ACTION BUTTONS */}
          <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        width: "100%"
    }}>
            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
              <button onClick={clearFilters} style={{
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
                Clear
              </button>
            </div>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1
    }}>
              <button onClick={applyFilters} style={{
        backgroundColor: "#0b4b89",
        color: "#ffffff",
        border: "none",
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
        flexShrink: "1",
        fontFamily: "Parkinsans",
        width: "100%"
    }}>
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
            </aside>
          </div>)}
      </div>}</>
    </div>);
}
