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
import { useTheme } from "../../../theme.web";
// --------------------------------------------------
// TYPES
// --------------------------------------------------
type VehicleType = "Regular Size Car" | "Medium Size Car" | "Compact SUV" | "Minivan" | "Pickup Truck" | "Cargo Truck";
type SortOption = "popularity" | "rating_high" | "rating_low" | "best_reviewed" | "most_reviewed";
type CarWash = {
    id: string;
    name: string;
    distance: string;
    rating: number;
    reviews: number;
    image: string;
    vehicleTypes: VehicleType[];
};
type FilterState = {
    sort: SortOption;
    vehicleType: VehicleType | null;
    minRating: number;
};
// --------------------------------------------------
// FILTER DATA
// --------------------------------------------------
const DEFAULT_FILTERS: FilterState = {
    sort: "rating_high",
    vehicleType: null,
    minRating: 1,
};
const SORT_OPTIONS: {
    label: string;
    value: SortOption;
}[] = [
    { label: "Popularity", value: "popularity" },
    {
        label: "Star Rating (highest first)",
        value: "rating_high",
    },
    {
        label: "Star Rating (lowest first)",
        value: "rating_low",
    },
    {
        label: "Best Reviewed First",
        value: "best_reviewed",
    },
    {
        label: "Most Reviewed First",
        value: "most_reviewed",
    },
];
const VEHICLE_TYPES: VehicleType[] = [
    "Regular Size Car",
    "Medium Size Car",
    "Compact SUV",
    "Minivan",
    "Pickup Truck",
    "Cargo Truck",
];
// --------------------------------------------------
// DATA
// --------------------------------------------------
const CAR_WASHES: CarWash[] = [
    {
        id: "1",
        name: "Newburgh Auto Spa",
        distance: "0.31 mi away",
        rating: 4,
        reviews: 12,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&h=300&fit=crop",
        vehicleTypes: ["Regular Size Car", "Medium Size Car", "Compact SUV"],
    },
    {
        id: "2",
        name: "Blauvelt Auto Spa",
        distance: "1.23 mi away",
        rating: 3,
        reviews: 23,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop",
        vehicleTypes: [
            "Regular Size Car",
            "Medium Size Car",
            "Minivan",
            "Pickup Truck",
        ],
    },
    {
        id: "3",
        name: "Xclusive Car Spa",
        distance: "0.48 mi away",
        rating: 5,
        reviews: 58,
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=300&fit=crop",
        vehicleTypes: [
            "Regular Size Car",
            "Medium Size Car",
            "Compact SUV",
            "Minivan",
            "Pickup Truck",
            "Cargo Truck",
        ],
    },
];
const RECENT_SEARCHES = [
    "Alpha Car Wash",
    "LMC Car Wash & Lube",
    "Prestige Hand Car Wash",
];
// --------------------------------------------------
// SVG STAR RATING
// --------------------------------------------------
type RatingProps = {
    rating: number;
    size?: number;
};
const StarRating = ({ rating, size = 15 }: RatingProps) => {
    const { colors } = useTheme();
    const starPath = "M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.5L12 17.4L6.2 20.5L7.3 13.9L2.6 9.3L9.1 8.4Z";
    return (<div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
      <svg width={size * 5} height={size} viewBox="0 0 120 24">
        {[0, 1, 2, 3, 4].map((index) => (<path key={index} d={starPath} transform={`translate(${index * 24}, 0) scale(0.95)`} fill={index < rating ? colors.secondary[500] : colors.gray[300]} stroke="none"/>))}
      </svg>
    </div>);
};
// --------------------------------------------------
// FILTER ICON
// --------------------------------------------------
const FilterIcon = () => {
    const { text } = useTheme();
    return (<svg width={22} height={22} viewBox="0 0 24 24">
      <path d="M4 7H20M7 12H17M10 17H14" stroke={text.primary} strokeWidth={1.8} strokeLinecap="round" fill="none"/>
    </svg>);
};
// --------------------------------------------------
// SEARCH SCREEN
// --------------------------------------------------
export default function SearchScreen({ nav }: {
    nav: BottomTabNavHelper;
}) {
    const { bg, text, colors, border } = useTheme();
    const { width, height } = useWindowDimensions();
    // Desktop breakpoint
    const isLargeScreen = Platform.OS === "web" && width >= 1024;
    const [search, setSearch] = useState("");
    const [filterOpen, setFilterOpen] = useState(false);
    const [appliedFilters, setAppliedFilters] = useState<FilterState>({
        ...DEFAULT_FILTERS,
    });
    const [draftFilters, setDraftFilters] = useState<FilterState>({
        ...DEFAULT_FILTERS,
    });
    // --------------------------------------------------
    // FILTER ACTIONS
    // --------------------------------------------------
    const openFilters = () => {
        setDraftFilters({ ...appliedFilters });
        setFilterOpen(true);
    };
    const resetFilters = () => {
        setDraftFilters({ ...DEFAULT_FILTERS });
    };
    const applyFilters = () => {
        setAppliedFilters({ ...draftFilters });
        setFilterOpen(false);
    };
    const updateDraft = (updates: Partial<FilterState>) => {
        setDraftFilters((previous) => ({
            ...previous,
            ...updates,
        }));
    };
    // --------------------------------------------------
    // FILTER AND SORT RESULTS
    // --------------------------------------------------
    const filteredCarWashes = useMemo(() => {
        const query = search.trim().toLowerCase();
        let results = CAR_WASHES.filter((item) => {
            const matchesSearch = !query || item.name.toLowerCase().includes(query);
            const matchesVehicle = !appliedFilters.vehicleType ||
                item.vehicleTypes.includes(appliedFilters.vehicleType);
            const matchesRating = item.rating >= appliedFilters.minRating;
            return matchesSearch && matchesVehicle && matchesRating;
        });
        results = [...results];
        switch (appliedFilters.sort) {
            case "popularity":
                results.sort((a, b) => b.rating * b.reviews - a.rating * a.reviews);
                break;
            case "rating_high":
                results.sort((a, b) => b.rating - a.rating);
                break;
            case "rating_low":
                results.sort((a, b) => a.rating - b.rating);
                break;
            case "best_reviewed":
                results.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
                break;
            case "most_reviewed":
                results.sort((a, b) => b.reviews - a.reviews);
                break;
        }
        return results;
    }, [search, appliedFilters]);
    // --------------------------------------------------
    // RECENT SEARCHES
    // --------------------------------------------------
    const filteredRecent = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query)
            return RECENT_SEARCHES;
        return RECENT_SEARCHES.filter((item) => item.toLowerCase().includes(query));
    }, [search]);
    // --------------------------------------------------
    // CAR WASH ITEM
    // --------------------------------------------------
    const renderCarWash = (item: CarWash) => (<button key={item.id} onClick={() => nav.push("placeDetails")} style={{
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
        paddingTop: "8px",
        paddingBottom: "8px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
        <img src={item.image} style={{
        width: "80px",
        height: "80px",
        borderRadius: "8px",
        objectFit: "cover"
    }}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px",
        flex: 1
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "600",
        color: text.primary
    }}>
            {item.name}
          </p>

          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>{item.distance}</span>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
            <StarRating rating={item.rating}/>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>({item.reviews})</span>
          </div>
        </div>
      </div>
    </button>);
    // --------------------------------------------------
    // SORT OPTION
    // --------------------------------------------------
    const renderSortOption = (label: string, value: SortOption) => {
        const selected = draftFilters.sort === value;
        return (<button key={value} onClick={() => updateDraft({ sort: value })} style={{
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
            paddingTop: "8px",
            paddingBottom: "8px"
        }}>
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            fontSize: "15px",
            color: text.primary
        }}>
            {label}
          </p>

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
      <input type="checkbox" checked={Boolean(selected)} disabled={Boolean(false)} onChange={e => ((checked => {
            if (checked) {
                updateDraft({ sort: value });
            }
        }) as any)?.(e.target.checked)} style={{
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
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#382B29" }}>{""}</span>
    </label>
        </div>
      </button>);
    };
    // --------------------------------------------------
    // VEHICLE TYPE OPTION
    // --------------------------------------------------
    const renderVehicleOption = (vehicle: VehicleType) => {
        const selected = draftFilters.vehicleType === vehicle;
        return (<button key={vehicle} onClick={() => updateDraft({
                vehicleType: selected ? null : vehicle,
            })} style={{
            backgroundColor: selected ? bg.canvas : bg.surface,
            color: selected ? colors.primary[500] : text.secondary,
            borderWidth: "1.5px",
            borderStyle: "solid",
            borderColor: selected ? colors.primary[500] : border.default,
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
        {vehicle}
      </button>);
    };
    // --------------------------------------------------
    // UI
    // --------------------------------------------------
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "20px"
    }}>
      {/* MAIN SEARCH CONTENT */}

      <div width="100%" height={isLargeScreen ? Math.max(height - 100, 0) : undefined} style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        alignItems: ((v: any) => v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "stretch"),
        justifyContent: ((v: any) => v === "between" ? "space-between" : v === "around" ? "space-around" : v === "evenly" ? "space-evenly" : v === "start" ? "flex-start" : v === "end" ? "flex-end" : v)(isLargeScreen ? "center" : "start"),
        width: "100%",
        height: isLargeScreen ? Math.max(height - 100, 0) : undefined
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "12px",
        width: isLargeScreen ? 1100 : "100%",
        backgroundColor: "#ffffff"
    }}>
          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "16px",
        gap: "16px",
        width: "100%"
    }}>
            {/* SEARCH HEADER */}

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
        flex: 1
    }}>
                <div style={{
        position: "relative",
        width: "100%",
        display: "flex",
        alignItems: "center"
    }}>
                  <style>{".webify-ph-input::placeholder{color:var(--webify-ph)!important;opacity:1;}"}</style>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "12px", pointerEvents: "none" }}>
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.3-4.3"/>
    </svg>
                  <input value={search} onChange={e => setSearch(e.target.value)} onClear={() => setSearch("")} placeholder="Search" type="search" style={{
        ["--webify-ph" as any]: text.secondary,
        width: "100%",
        borderRadius: "8px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#EAE5DF",
        backgroundColor: bg.canvas,
        color: text.primary,
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans",
        height: "40px",
        padding: "10px 14px 10px 36px"
    }} onFocus={e => {
        e.currentTarget.style.borderColor = "#0b4b89";
    }} onBlur={e => {
        e.currentTarget.style.borderColor = "#EAE5DF";
    }} className="webify-ph-input"/>
                </div>
              </div>

              <button onClick={openFilters} style={{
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
                <FilterIcon />
              </button>
            </div>

            {/* CAR WASH RESULTS */}

            <__WebifyGrid columns={{
            base: 1,
            sm: 1,
            md: 2,
            lg: 3,
        }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(346px, 1fr))",
        gap: "0px"
    }}>
              {filteredCarWashes.map(renderCarWash)}

              {filteredCarWashes.length === 0 && (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            padding: "16px"
        }}>
                  <p style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>No car washes found.</p>
                </div>)}
            </__WebifyGrid>

            {/* RECENT SEARCHES */}

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
                Recent
              </p>

              {filteredRecent.map((item, index) => (<React.Fragment key={item}>
                  <button onClick={() => setSearch(item)} style={{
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
            paddingTop: "4px",
            paddingBottom: "4px"
        }}>
                    <p style={{
            fontFamily: "Parkinsans",
            fontSize: "15px",
            color: text.primary
        }}>
                      {item}
                    </p>
                  </button>

                  {index !== filteredRecent.length - 1 && <hr style={{
            border: "none",
            borderTop: "1px solid #EAE5DF",
            margin: "8px 0",
            width: "100%"
        }}/>}
                </React.Fragment>))}

              {filteredRecent.length === 0 && (<span style={{
            fontFamily: "Parkinsans",
            color: text.secondary
        }}>No recent searches.</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER DRAWER */}

      <>{filterOpen && <div className="rn-drawer-root" style={{ display: "contents" }}>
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
                <button type="button" aria-label="Close drawer" onClick={() => setFilterOpen(false)} style={{ border: "none", background: "#f1f5f9", color: "#817773", width: "26px", height: "26px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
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
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
          {/* HEADER */}

          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        fontWeight: "700",
        color: text.primary
    }}>
              Filter
            </p>

            <button onClick={resetFilters} style={{
        backgroundColor: "transparent",
        color: text.secondary,
        border: "none",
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
              Reset
            </button>
          </div>

          {/* SORT OPTIONS */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Sort Options
            </p>

            {SORT_OPTIONS.map((option, index) => (<React.Fragment key={option.value}>
                {renderSortOption(option.label, option.value)}

                {index !== SORT_OPTIONS.length - 1 && <hr style={{
            border: "none",
            borderTop: "1px solid #EAE5DF",
            margin: "8px 0",
            width: "100%"
        }}/>}
              </React.Fragment>))}
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* VEHICLE TYPE */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Vehicle Type
            </p>

            <__WebifyGrid columns={{
            base: 2,
            sm: 1,
            md: 2,
        }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "8px"
    }}>
              {VEHICLE_TYPES.map(renderVehicleOption)}
            </__WebifyGrid>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* STAR RATING */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Star Rating
            </p>

            <fieldset style={{ border: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px", width: "100%" }}>
      
      <div role="radiogroup" style={{
        display: "flex",
        flexDirection: ("horizontal") === "horizontal" ? "row" : "column",
        flexWrap: ("horizontal") === "horizontal" ? "wrap" : "nowrap",
        gap: "10px",
        width: "100%"
    }}>
        {([
        { label: "1 ", value: "1" },
        { label: "2 ", value: "2" },
        { label: "3 ", value: "3" },
        { label: "4 ", value: "4" },
        { label: "5 ", value: "5" },
    ] || []).map((opt: any) => {
        const isSelected = opt.value === (String(draftFilters.minRating));
        const isDisabled = Boolean(false) || Boolean(opt.disabled);
        const accent = ("#0b4b89") || "#0b4b89";
        const accentBg = ("#ebf1f6") || "#ebf1f6";
        const primaryText = "#ffffff";
        const v = ("buttons") || "radio";
        const isButtons = v === "buttons";
        const isBox = v === "box";
        const isCards = v === "cards";
        const radiusMd = "8px";
        const radiusLg = "12px";
        return (<button key={opt.value} type="button" role="radio" aria-checked={isSelected} disabled={isDisabled} onClick={() => !isDisabled && (value => updateDraft({
            minRating: Number(value),
        }))?.(opt.value)} style={{
            display: "flex",
            alignItems: "center",
            justifyContent: isButtons ? "center" : isBox ? "space-between" : "flex-start",
            gap: isCards ? "12px" : "8px",
            padding: isCards ? "14px 16px" : isBox ? "10px 14px" : isButtons ? "8px 16px" : "6px 4px",
            borderRadius: isButtons ? (radiusMd === "0px" ? "0px" : "9999px") : isBox ? radiusMd : isCards ? radiusLg : "6px",
            border: isButtons ? (isSelected ? "1.5px solid " + accent : "1.5px solid #EAE5DF") : isBox ? (isSelected ? "2px solid " + accent : "1.5px solid #EAE5DF") : isCards ? (isSelected ? "1.5px solid " + accent : "1.5px solid #EAE5DF") : "none",
            backgroundColor: isButtons ? (isSelected ? accent : "#ffffff") : (isCards || isBox) ? (isSelected ? accentBg : "#ffffff") : "transparent",
            boxShadow: isCards && !isSelected ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
            cursor: isDisabled ? "not-allowed" : "pointer",
            opacity: isDisabled ? 0.5 : 1,
            textAlign: isButtons ? "center" : "left",
            flex: isCards && ("horizontal") === "horizontal" ? "1 1 120px" : undefined,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
              {!isButtons && !isBox && (<span style={{
            width: "20px",
            height: "20px",
            padding: 0,
            lineHeight: 0,
            borderRadius: "9999px",
            border: isSelected ? "2px solid " + accent : "2px solid #EAE5DF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: "#ffffff",
            boxSizing: "border-box"
        }}>
                  {isSelected && (<span style={{ width: "10px", height: "10px", borderRadius: "9999px", backgroundColor: accent, display: "block" }}/>)}
                </span>)}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: isCards ? 1 : undefined }}>
                <span style={{ fontSize: "14px", fontWeight: isSelected ? "600" : "500", color: isButtons ? (isSelected ? primaryText : "#382B29") : isBox ? (isSelected ? "#07335d" : "#382B29") : "#382B29" }}>
                  {opt.label}
                </span>
                {opt.description && !isButtons && (<span style={{ fontSize: "12px", color: "#817773" }}>{opt.description}</span>)}
              </span>
              {isBox && (<span style={{
            width: "14px",
            height: "14px",
            borderRadius: radiusMd === "0px" ? "0px" : "7px",
            border: "2px solid " + (isSelected ? accent : "#94a3b8"),
            backgroundColor: isSelected ? accent : "transparent",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxSizing: "border-box"
        }}>
                  {isSelected && <span style={{ width: "5px", height: "5px", borderRadius: radiusMd === "0px" ? "0px" : "3px", backgroundColor: primaryText }}/>}
                </span>)}
            </button>);
    })}
      </div>
    </fieldset>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Show car washes with at least {draftFilters.minRating} star
              {draftFilters.minRating > 1 ? "s" : ""}.
            </span>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* APPLY FILTERS */}

          <button onClick={applyFilters} style={{
        backgroundColor: colors.primary[500],
        color: colors.light,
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
            Apply Filters
          </button>
        </div>
      </div>)}
          </aside>) : (<div role="presentation" onClick={() => setFilterOpen(false)} style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        zIndex: 9999,
        display: "flex",
        justifyContent: ("right" as string) === "left" ? "flex-start" : "flex-end",
        alignItems: "stretch"
    }}>
            <aside role="dialog" aria-modal="true" onClick={e => e.stopPropagation()} style={{
        width: "600px",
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
                <button type="button" aria-label="Close drawer" onClick={() => setFilterOpen(false)} style={{ border: "none", background: "#f1f5f9", color: "#817773", width: "28px", height: "28px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              </div>
              <div className="rn-drawer-body-slot" style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px"
    }}>
          {/* HEADER */}

          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "28px",
        fontWeight: "700",
        color: text.primary
    }}>
              Filter
            </p>

            <button onClick={resetFilters} style={{
        backgroundColor: "transparent",
        color: text.secondary,
        border: "none",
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
              Reset
            </button>
          </div>

          {/* SORT OPTIONS */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "4px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Sort Options
            </p>

            {SORT_OPTIONS.map((option, index) => (<React.Fragment key={option.value}>
                {renderSortOption(option.label, option.value)}

                {index !== SORT_OPTIONS.length - 1 && <hr style={{
            border: "none",
            borderTop: "1px solid #EAE5DF",
            margin: "8px 0",
            width: "100%"
        }}/>}
              </React.Fragment>))}
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* VEHICLE TYPE */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Vehicle Type
            </p>

            <__WebifyGrid columns={{
            base: 2,
            sm: 1,
            md: 2,
        }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(520px, 1fr))",
        gap: "8px"
    }}>
              {VEHICLE_TYPES.map(renderVehicleOption)}
            </__WebifyGrid>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* STAR RATING */}

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px"
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        fontWeight: "700",
        color: text.primary
    }}>
              Star Rating
            </p>

            <fieldset style={{ border: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px", width: "100%" }}>
      
      <div role="radiogroup" style={{
        display: "flex",
        flexDirection: ("horizontal") === "horizontal" ? "row" : "column",
        flexWrap: ("horizontal") === "horizontal" ? "wrap" : "nowrap",
        gap: "10px",
        width: "100%"
    }}>
        {([
        { label: "1 ", value: "1" },
        { label: "2 ", value: "2" },
        { label: "3 ", value: "3" },
        { label: "4 ", value: "4" },
        { label: "5 ", value: "5" },
    ] || []).map((opt: any) => {
        const isSelected = opt.value === (String(draftFilters.minRating));
        const isDisabled = Boolean(false) || Boolean(opt.disabled);
        const accent = ("#0b4b89") || "#0b4b89";
        const accentBg = ("#ebf1f6") || "#ebf1f6";
        const primaryText = "#ffffff";
        const v = ("buttons") || "radio";
        const isButtons = v === "buttons";
        const isBox = v === "box";
        const isCards = v === "cards";
        const radiusMd = "8px";
        const radiusLg = "12px";
        return (<button key={opt.value} type="button" role="radio" aria-checked={isSelected} disabled={isDisabled} onClick={() => !isDisabled && (value => updateDraft({
            minRating: Number(value),
        }))?.(opt.value)} style={{
            display: "flex",
            alignItems: "center",
            justifyContent: isButtons ? "center" : isBox ? "space-between" : "flex-start",
            gap: isCards ? "12px" : "8px",
            padding: isCards ? "14px 16px" : isBox ? "10px 14px" : isButtons ? "8px 16px" : "6px 4px",
            borderRadius: isButtons ? (radiusMd === "0px" ? "0px" : "9999px") : isBox ? radiusMd : isCards ? radiusLg : "6px",
            border: isButtons ? (isSelected ? "1.5px solid " + accent : "1.5px solid #EAE5DF") : isBox ? (isSelected ? "2px solid " + accent : "1.5px solid #EAE5DF") : isCards ? (isSelected ? "1.5px solid " + accent : "1.5px solid #EAE5DF") : "none",
            backgroundColor: isButtons ? (isSelected ? accent : "#ffffff") : (isCards || isBox) ? (isSelected ? accentBg : "#ffffff") : "transparent",
            boxShadow: isCards && !isSelected ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
            cursor: isDisabled ? "not-allowed" : "pointer",
            opacity: isDisabled ? 0.5 : 1,
            textAlign: isButtons ? "center" : "left",
            flex: isCards && ("horizontal") === "horizontal" ? "1 1 120px" : undefined,
            transition: "all 0.15s ease",
            boxSizing: "border-box"
        }}>
              {!isButtons && !isBox && (<span style={{
            width: "20px",
            height: "20px",
            padding: 0,
            lineHeight: 0,
            borderRadius: "9999px",
            border: isSelected ? "2px solid " + accent : "2px solid #EAE5DF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: "#ffffff",
            boxSizing: "border-box"
        }}>
                  {isSelected && (<span style={{ width: "10px", height: "10px", borderRadius: "9999px", backgroundColor: accent, display: "block" }}/>)}
                </span>)}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: isCards ? 1 : undefined }}>
                <span style={{ fontSize: "14px", fontWeight: isSelected ? "600" : "500", color: isButtons ? (isSelected ? primaryText : "#382B29") : isBox ? (isSelected ? "#07335d" : "#382B29") : "#382B29" }}>
                  {opt.label}
                </span>
                {opt.description && !isButtons && (<span style={{ fontSize: "12px", color: "#817773" }}>{opt.description}</span>)}
              </span>
              {isBox && (<span style={{
            width: "14px",
            height: "14px",
            borderRadius: radiusMd === "0px" ? "0px" : "7px",
            border: "2px solid " + (isSelected ? accent : "#94a3b8"),
            backgroundColor: isSelected ? accent : "transparent",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxSizing: "border-box"
        }}>
                  {isSelected && <span style={{ width: "5px", height: "5px", borderRadius: radiusMd === "0px" ? "0px" : "3px", backgroundColor: primaryText }}/>}
                </span>)}
            </button>);
    })}
      </div>
    </fieldset>

            <span style={{
        fontFamily: "Parkinsans",
        color: text.secondary
    }}>
              Show car washes with at least {draftFilters.minRating} star
              {draftFilters.minRating > 1 ? "s" : ""}.
            </span>
          </div>

          <hr style={{
        border: "none",
        borderTop: "1px solid #EAE5DF",
        margin: "8px 0",
        width: "100%"
    }}/>

          {/* APPLY FILTERS */}

          <button onClick={applyFilters} style={{
        backgroundColor: colors.primary[500],
        color: colors.light,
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
            Apply Filters
          </button>
        </div>
      </div>
            </aside>
          </div>)}
      </div>}</>
    </div>);
}
