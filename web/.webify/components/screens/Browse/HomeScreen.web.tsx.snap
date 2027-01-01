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
function __WebifyFileUpload(__props: any) {
  const { label, helperText = "SVG, PNG, JPG, or PDF (max. 10MB)", error, accept = "image/*,.pdf", multiple = false, maxSizeMB = 10, disabled = false, files: controlledFiles, onFilesChange, onUpload, onChange, borderColor, textColor = "#817773", highlightTextColor = "#14412b" } = __props;
  const [internalFiles, setInternalFiles] = React.useState<any[]>([]);
  const [sizeError, setSizeError] = React.useState<string | undefined>(undefined);
  const [isDragOver, setIsDragOver] = React.useState(false);
  const files = controlledFiles ?? internalFiles;
  const displayedError = error || sizeError;
  const updateFiles = (next: any[]) => {
    if (controlledFiles === undefined) setInternalFiles(next);
    onFilesChange?.(next);
  };
  const applyList = (rawFiles: File[]) => {
    if (disabled || !rawFiles.length) return;
    const maxBytes = maxSizeMB > 0 ? maxSizeMB * 1024 * 1024 : Infinity;
    const valid = rawFiles.filter((f) => f.size <= maxBytes);
    setSizeError(valid.length < rawFiles.length ? ("Some files exceeded the " + maxSizeMB + "MB size limit.") : undefined);
    if (!valid.length) return;
    const mapped = valid.map((f, i) => ({
      id: f.name + "-" + Date.now() + "-" + i + "-" + Math.random(),
      name: f.name,
      size: f.size,
      type: f.type || "application/octet-stream",
      uri: typeof URL !== "undefined" && URL.createObjectURL ? URL.createObjectURL(f) : undefined,
      status: "completed",
    }));
    const limited = multiple ? mapped : mapped.slice(0, 1);
    updateFiles(multiple ? [...files, ...limited] : limited);
    onUpload?.();
  };
  const formatSize = (b: number) => (b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%", fontFamily: "Parkinsans" }}>
      {label && <label style={{ fontSize: "14px", fontWeight: "600", color: "#382B29", display: "block" }}>{label}</label>}
      <label
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragOver(false); if (!disabled && e.dataTransfer?.files) applyList(Array.from(e.dataTransfer.files)); }}
        style={{
          position: "relative",
          width: "100%",
          padding: "24px 16px",
          borderRadius: "8px",
          border: "2px dashed " + (displayedError ? "#ef4444" : isDragOver ? "#174d32" : (borderColor ?? "#EAE5DF")),
          backgroundColor: isDragOver ? "#ecf1ef" : disabled ? "#f8fafc" : "#ffffff",
          opacity: disabled ? 0.5 : 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          cursor: disabled ? "not-allowed" : "pointer",
          boxSizing: "border-box",
          transition: "border-color 0.15s ease, background-color 0.15s ease"
        }}
      >
        <input
          type="file"
          accept={accept}
          multiple={Boolean(multiple)}
          disabled={Boolean(disabled)}
          onChange={(e) => {
            if (e.target.files) applyList(Array.from(e.target.files));
            onChange?.(e);
            e.target.value = "";
          }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: disabled ? "not-allowed" : "pointer", zIndex: 10 }}
        />
        <div style={{ width: "48px", height: "48px", borderRadius: "24px", backgroundColor: "#ecf1ef", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={"#14412b"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <div style={{ fontSize: "14px", fontWeight: "600", color: textColor, textAlign: "center" }}>
          Click to upload <span style={{ color: highlightTextColor }}>or drag and drop</span>
        </div>
        {helperText && <div style={{ fontSize: "12px", color: "#988f8c", textAlign: "center" }}>{helperText}</div>}
      </label>
      {displayedError && <span style={{ fontSize: "12px", color: "#ef4444", fontWeight: "500" }}>{displayedError}</span>}
      {files.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
          {files.map((f: any) => (
            <div key={f.id} style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderRadius: "4px", backgroundColor: "#f8fafc", border: "1px solid " + "#EAE5DF" }}>
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px", flex: 1, minWidth: 0, marginRight: "8px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "4px", backgroundColor: "#ecf1ef", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={"#14412b"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: "500", color: "#382B29", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                  <div style={{ fontSize: "11px", color: "#988f8c" }}>{formatSize(f.size || 0)}</div>
                </div>
              </div>
              <button type="button" aria-label={"Remove " + f.name} onClick={() => updateFiles(files.filter((x: any) => x.id !== f.id))} style={{ width: "24px", height: "24px", borderRadius: "12px", border: "none", backgroundColor: "#e2e8f0", color: "#817773", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0 }}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
type UploadedFile = { id: string; name: string; size: number; type: string; uri?: string; status?: "uploading" | "completed" | "error"; progress?: number };
import { BottomTabNavHelper } from "@groooh/react-native-webify/web";
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
type Category = {
    title: string;
    description: string;
    image: string;
};
type Promotion = {
    title: string;
    description: string;
    offer: string;
    background: string;
    image: string;
};
const categories: Category[] = [
    {
        title: "Pain Relief",
        description: "Body & joint care",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",
    },
    {
        title: "Diabetes Care",
        description: "Daily glucose care",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500",
    },
    {
        title: "Kidney Care",
        description: "Specialized wellness",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500",
    },
    {
        title: "Liver Care",
        description: "Support your health",
        image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
    },
    {
        title: "Respiratory",
        description: "Breathe comfortably",
        image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=500",
    },
    {
        title: "Eye Care",
        description: "Everyday eye health",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
    },
];
const promotions: Promotion[] = [
    {
        title: "Mother & Baby Care",
        description: "Care for every little moment.",
        offer: "5% Cashback",
        background: "#F8E9DF",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600",
    },
    {
        title: "Headache & Migraine",
        description: "Find everyday relief.",
        offer: "10% OFF",
        background: "#E3F0E9",
        image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600",
    },
    {
        title: "Cold & Flu Care",
        description: "Feel better, sooner.",
        offer: "10% OFF",
        background: "#F8F0D9",
        image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600",
    },
];
// BRAND
function Brand() {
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
        minWidth: "0px",
        borderRadius: "12px",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        backgroundColor: GREEN
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: WHITE
    }}>
            M
          </h4>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px"
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
            Medicare
          </h4>

          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>YOUR HEALTH PARTNER</span>
        </div>
      </div>
    </button>);
}
// SEARCH BAR
function SearchBar() {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingLeft: "24px",
        paddingRight: "24px",
        paddingTop: "16px",
        paddingBottom: "16px",
        borderRadius: "9999px",
        width: "100%",
        backgroundColor: "#F5F7F5"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center"
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>⌕</p>

        <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Search medicines, products and healthcare...</p>
      </div>
    </div>);
}
// HEADER
// HERO SECTION
function HeroSection({ isDesktop, nav, }: {
    isDesktop: boolean;
    nav: BottomTabNavHelper;
}) {
    const HeroContent = () => (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px",
        flex: 1
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "8px",
        paddingBottom: "8px",
        borderRadius: "9999px",
        alignSelf: "flex-start",
        backgroundColor: "#D7EBD9"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
          YOUR HEALTH, MADE SIMPLE
        </span>
      </div>

      <h1 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        Better health.{"\n"}Delivered to you.
      </h1>

      <p style={{
        fontFamily: "Parkinsans",
        color: "#526B5A"
    }}>
        Get your medicines and healthcare essentials delivered conveniently to
        your doorstep. Trusted care, whenever you need it.
      </p>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <button onClick={() => nav.push("Search")} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: GREEN,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        paddingLeft: "32px",
        paddingRight: "32px",
        paddingTop: "24px",
        paddingBottom: "24px",
        borderRadius: "9999px",
        alignSelf: "flex-start"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: WHITE
    }}>
            Explore medicines →
          </p>
        </button>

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
        color: "inherit",
        paddingTop: "8px",
        paddingBottom: "8px",
        alignSelf: "flex-start"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
            Learn more
          </p>
        </button>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "24px",
        flexWrap: "wrap"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
            100%
          </h4>
          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Genuine products</span>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
            24/7
          </h4>
          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Online ordering</span>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
          <h4 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
            Easy
          </h4>
          <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Home delivery</span>
        </div>
      </div>
    </div>);
    const HeroImage = () => (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        borderRadius: "24px",
        width: "100%",
        height: isDesktop ? 420 : 230,
        backgroundColor: "#D5E8D7"
    }}>
      <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000" style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
    </div>);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "lg"),
        borderRadius: "24px",
        width: "100%",
        backgroundColor: LIGHT_GREEN
    }}>
      {isDesktop ? (<div style={{
            display: "flex",
            flexDirection: "row",
            gap: "48px",
            alignItems: "center"
        }}>
          <HeroContent />

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
            <HeroImage />
          </div>
        </div>) : (<div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "32px"
        }}>
          <HeroContent />
          <HeroImage />
        </div>)}
    </div>);
}
// SERVICE HIGHLIGHTS
function ServiceHighlights({ isDesktop }: {
    isDesktop: boolean;
}) {
    const services = [
        {
            icon: "✓",
            title: "Verified products",
            description: "Quality you can trust.",
        },
        {
            icon: "↗",
            title: "Convenient delivery",
            description: "Healthcare at your door.",
        },
        {
            icon: "♡",
            title: "Customer care",
            description: "Support when you need it.",
        },
    ];
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        gap: "24px",
        borderRadius: "16px",
        width: "100%",
        backgroundColor: "#F7F9F7"
    }}>
      {services.map((service) => (<div key={service.title} style={{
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
            width: "44px",
            height: "44px",
            backgroundColor: "#E2EFE4"
        }}>
            <h4 style={{
            fontFamily: "Parkinsans",
            color: GREEN
        }}>
              {service.icon}
            </h4>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "4px"
        }}>
            <h5 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
              {service.title}
            </h5>

            <span style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{service.description}</span>
          </div>
        </div>))}
    </div>);
}
// SECTION HEADER
function SectionHeader({ eyebrow, title, description, action, }: {
    eyebrow: string;
    title: string;
    description: string;
    action?: string;
}) {
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "8px",
        width: "100%"
    }}>
      <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
        {eyebrow}
      </span>

      <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
        {title}
      </h2>

      <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{description}</p>

      {action && (<button style={{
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
            alignSelf: "flex-start"
        }}>
          <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "700",
            color: GREEN
        }}>
            {action} →
          </p>
        </button>)}
    </div>);
}
// CATEGORY CARD
function CategoryCard({ category, isDesktop, }: {
    category: Category;
    isDesktop: boolean;
}) {
    return (<button style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "8px",
        boxSizing: "border-box",
        minWidth: 0,
        cursor: "pointer",
        border: "none",
        backgroundColor: "#F7F9F7",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        gap: "16px",
        borderRadius: "16px",
        width: isDesktop ? "31%" : "47%"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        width: "100%",
        height: isDesktop ? 150 : 105,
        backgroundColor: "#E8EFE9"
    }}>
        <img src={category.image} style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "4px"
    }}>
        <h5 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          {category.title}
        </h5>

        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{category.description}</span>

        <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
          Explore →
        </p>
      </div>
    </button>);
}
// CATEGORIES SECTION
function CategoriesSection({ isDesktop }: {
    isDesktop: boolean;
}) {
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "32px",
        width: "100%"
    }}>
      <SectionHeader eyebrow="SHOP BY CATEGORY" title="Healthcare essentials" description="Find the right care for your everyday needs." action="View all categories"/>

      <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        flexWrap: "wrap",
        width: "100%"
    }}>
        {categories.map((category) => (<CategoryCard key={category.title} category={category} isDesktop={isDesktop}/>))}
      </div>
    </div>);
}
// PRESCRIPTION UPLOAD
function PrescriptionUploadCard({ isDesktop }: {
    isDesktop: boolean;
}) {
    const [files, setFiles] = useState<UploadedFile[]>([]);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "32px",
        borderRadius: "16px",
        width: "100%",
        backgroundColor: GREEN
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "24px"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: "#B9DCC1"
    }}>
          QUICK & EASY ORDERING
        </span>

        <h3 style={{
        fontFamily: "Parkinsans",
        color: WHITE
    }}>
          Have a prescription?
        </h3>

        <p style={{
        fontFamily: "Parkinsans",
        color: "#E2EFE5"
    }}>
          Upload your prescription and let us take care of the rest.
        </p>

        <__WebifyFileUpload label="Upload prescription" helperText="Choose JPG, PNG or PDF · Maximum 10 MB" accept="image/jpeg,image/png,application/pdf" multiple={false} maxSizeMB={10} files={files} onFilesChange={setFiles} borderColor="#B9DCC1" textColor="#FFFFFF" highlightTextColor="#FFFFFF"/>

        <span style={{
        fontFamily: "Parkinsans",
        color: "#B9DCC1"
    }}>Accepted formats: JPG, PNG and PDF.</span>
      </div>
    </div>);
}
// PROMOTION CARD
function PromotionCard({ promotion, isDesktop, }: {
    promotion: Promotion;
    isDesktop: boolean;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "24px",
        gap: "16px",
        borderRadius: "16px",
        width: isDesktop ? "31%" : "100%",
        backgroundColor: promotion.background
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingTop: "4px",
        paddingBottom: "4px",
        borderRadius: "9999px",
        alignSelf: "flex-start",
        backgroundColor: WHITE
    }}>
          <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: GREEN
    }}>
            SPECIAL OFFER
          </span>
        </div>

        <h4 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          {promotion.title}
        </h4>

        <span style={{
        fontFamily: "Parkinsans",
        color: "#536258"
    }}>{promotion.description}</span>

        <h3 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
          {promotion.offer}
        </h3>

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
        color: "inherit",
        alignSelf: "flex-start"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: DARK
    }}>
            Shop now →
          </p>
        </button>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "12px",
        width: "100%",
        height: isDesktop ? 155 : 145
    }}>
        <img src={promotion.image} style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}/>
      </div>
    </div>);
}
// PROMOTIONS SECTION
function PromotionsSection({ isDesktop }: {
    isDesktop: boolean;
}) {
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "32px",
        width: "100%"
    }}>
      <SectionHeader eyebrow="EXCLUSIVE DEALS" title="Offers worth exploring" description="Discover special savings on selected healthcare essentials." action="View all offers"/>

      <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        flexWrap: "wrap",
        width: "100%"
    }}>
        {promotions.map((promotion) => (<PromotionCard key={promotion.title} promotion={promotion} isDesktop={isDesktop}/>))}
      </div>
    </div>);
}
// NEWSLETTER
function NewsletterSection({ isDesktop }: {
    isDesktop: boolean;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "32px",
        borderRadius: "16px",
        width: "100%",
        backgroundColor: "#EAF5E9"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "24px"
    }}>
        <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          Stay informed. Stay healthy.
        </h3>

        <p style={{
        fontFamily: "Parkinsans",
        color: "#617366"
    }}>
          Get healthcare updates, wellness tips and exclusive offers.
        </p>

        <button style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "0",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: GREEN,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        paddingLeft: "32px",
        paddingRight: "32px",
        paddingTop: "24px",
        paddingBottom: "24px",
        borderRadius: "9999px",
        alignSelf: "flex-start"
    }}>
          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "700",
        color: WHITE
    }}>
            Join our community →
          </p>
        </button>
      </div>
    </div>);
}
// FOOTER
export function Footer({ isDesktop }: {
    isDesktop: boolean;
}) {
    const footerGroups = [
        {
            title: "Company",
            links: ["About Medicare", "Our services", "Contact us"],
        },
        {
            title: "Customer care",
            links: ["Help center", "Shipping information", "Returns"],
        },
        {
            title: "Legal",
            links: ["Privacy policy", "Terms of service", "Disclaimer"],
        },
    ];
    return (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        paddingTop: "32px",
        gap: "32px",
        width: "100%"
    }}>
      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <__WebifyGrid columns={{ base: 1, sm: 2, xl: 4 }} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "32px"
    }}>
        {/* Brand */}
        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
          <Brand />

          <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
            Making healthcare more accessible, convenient and simple.
          </p>

          <span style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>Your health is our priority.</span>
        </div>

        {/* Footer groups */}
        {footerGroups.map((group) => (<div key={group.title} style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px"
        }}>
            <h5 style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>
              {group.title}
            </h5>

            {group.links.map((link) => (<button key={link} style={{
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
                color: MUTED
            }}>{link}</span>
              </button>))}
          </div>))}
      </__WebifyGrid>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        width: "100%"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>© 2027 Medicare. All rights reserved.</span>

        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Made with care for your wellbeing.</span>
      </div>
    </div>);
}
// MAIN PHARMACY HOME SCREEN
export default function PharmacyHomeScreen({ nav, }: {
    nav: BottomTabNavHelper;
}) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 1024;
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        flex: 1,
        width: "100%",
        backgroundColor: WHITE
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
        paddingLeft: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "md"),
        paddingRight: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "md"),
        paddingTop: "16px",
        paddingBottom: "16px",
        gap: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(isDesktop ? "2xl" : "xl"),
        alignSelf: "center",
        width: "100%"
    }}>
          <HeroSection isDesktop={isDesktop} nav={nav}/>

          <ServiceHighlights isDesktop={isDesktop}/>

          <CategoriesSection isDesktop={isDesktop}/>

          <PrescriptionUploadCard isDesktop={isDesktop}/>

          <PromotionsSection isDesktop={isDesktop}/>

          <NewsletterSection isDesktop={isDesktop}/>

          <Footer isDesktop={isDesktop}/>
        </div>
      </div>
    </div>);
}
