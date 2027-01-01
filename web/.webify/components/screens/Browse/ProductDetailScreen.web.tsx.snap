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
type BottomTabNavHelper = { push: (route: string, params?: Record<string, any>) => void; pop: () => void; popToTop: () => void; reset: (route: string, params?: Record<string, any>) => void; switchTab: (tabId: string) => void; canGoBack: boolean; currentRoute: string; params?: Record<string, any>; stackDepth: number };
const GREEN = "#174D32";
const DARK = "#173A2B";
const LIGHT_GREEN = "#EAF5E9";
const MUTED = "#78877D";
const BORDER = "#E8EDE9";
const WHITE = "#FFFFFF";
const BG = "#F8FAF8";
const ORANGE = "#F39C36";
type Product = {
    id: number;
    name: string;
    category: string;
    description: string;
    price: number;
    oldPrice: number;
    rating: number;
    reviews: number;
    badge: string;
    stock: string;
    sku: string;
    brand: string;
    images: string[];
    benefits: string[];
    specifications: {
        label: string;
        value: string;
    }[];
};
const product: Product = {
    id: 1,
    name: "Vitamin C 1000mg",
    category: "Vitamins & Supplements",
    description: "Support your everyday wellness with Vitamin C 1000mg. A convenient daily supplement formulated to support immune health and provide antioxidant protection.",
    price: 850,
    oldPrice: 1050,
    rating: 4.8,
    reviews: 128,
    badge: "Best Seller",
    stock: "In Stock",
    sku: "VIT-C-1000",
    brand: "HealthPlus",
    images: [
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1000",
        "https://images.unsplash.com/photo-1550572017-edd951b55104?w=1000",
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1000",
    ],
    benefits: [
        "Supports immune system health",
        "Provides antioxidant protection",
        "Supports collagen production",
        "Helps maintain everyday wellness",
    ],
    specifications: [
        { label: "Brand", value: "HealthPlus" },
        { label: "Product Type", value: "Vitamin Supplement" },
        { label: "Strength", value: "1000mg" },
        { label: "Quantity", value: "60 Tablets" },
        { label: "Form", value: "Tablet" },
        { label: "SKU", value: "VIT-C-1000" },
    ],
};
function StarIcon({ size = 16, color = ORANGE, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2Z" fill={color} stroke={color} strokeWidth={1.5} strokeLinejoin="round"/>
    </svg>);
}
function HeartIcon({ size = 22, filled = false, }: {
    size?: number;
    filled?: boolean;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" fill={filled ? "#E5484D" : "none"} stroke={filled ? "#E5484D" : GREEN} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function CheckIcon({ size = 16, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="m5 12 4 4L19 6" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function TruckIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M3 6h12v12H3zM15 10h4l3 3v5h-7" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={7.5} cy={18} r={2} fill={WHITE} stroke={color} strokeWidth={1.7}/>
      <circle cx={18} cy={18} r={2} fill={WHITE} stroke={color} strokeWidth={1.7}/>
    </svg>);
}
function ShieldIcon({ size = 22, color = GREEN, }: {
    size?: number;
    color?: string;
}) {
    return (<svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="m9 12 2 2 4-4" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
function ProductBadge({ label }: {
    label: string;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        padding: "2px",
        borderRadius: "4px",
        backgroundColor: LIGHT_GREEN
    }}>
      <span style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
        {label}
      </span>
    </div>);
}
function SectionTitle({ title }: {
    title: string;
}) {
    return (<h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
      {title}
    </h3>);
}
function TextStrike({ children }: {
    children: React.ReactNode;
}) {
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    }}>
      <p style={{
        fontFamily: "Parkinsans",
        color: MUTED,
        textDecorationLine: "line-through"
    }}>
        {children}
      </p>
    </div>);
}
type ProductDetailPageProps = {
    showToast?: (message: string) => void;
    nav: BottomTabNavHelper;
};
export default function ProductDetailPage({ showToast, nav, }: ProductDetailPageProps) {
    const { width } = useWindowDimensions();
    const isDesktop = width >= 1024;
    const isTablet = width >= 700;
    const pagePadding = isDesktop || isTablet ? "xl" : "md";
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    const handleAddToCart = () => {
        showToast?.(`${product.name} added to cart (${quantity})`);
    };
    const ProductGallery = () => (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "16px",
        width: "100%"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "8px",
        position: "relative",
        width: "100%",
        backgroundColor: "#F3F7F3"
    }}>
        <img src={product.images[selectedImage]} style={{
        width: "100%",
        height: isDesktop ? 440 : isTablet ? 380 : 320,
        objectFit: "cover"
    }}/>

        <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        position: "absolute",
        top: "12px",
        left: "12px"
    }}>
          <ProductBadge label={product.badge}/>
        </div>
      </div>

      <div width="100%" style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        width: "100%"
    }}>
        {product.images.map((image, index) => (<button key={image} onClick={() => setSelectedImage(index)} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "0",
            boxSizing: "border-box",
            minWidth: "0px",
            cursor: "pointer",
            border: "none",
            backgroundColor: WHITE,
            textAlign: "left",
            fontFamily: "inherit",
            color: "inherit",
            borderRadius: "8px",
            width: "32%"
        }}>
            <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            borderRadius: "8px",
            width: "100%"
        }}>
              <img src={image} style={{
            width: "100%",
            height: isDesktop ? 110 : 90,
            objectFit: "cover"
        }}/>
            </div>
          </button>))}
      </div>
    </div>);
    const ProductInformation = () => (<div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        gap: "24px",
        width: "100%"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "8px"
    }}>
        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{product.category}</span>

        <h2 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
          {product.name}
        </h2>

        <div role="img" style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px"
    }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "2px" }}>
      {Array.from({ length: Number(5) || 5 }, (_, i) => {
        const starVal = i + 1;
        const filled = starVal <= Math.round(Number(product.rating) || 0);
        return (<span key={i} style={{
            color: filled ? (ORANGE) : ("#d1d5db"),
            fontSize: "16px",
            lineHeight: "1",
            cursor: "default"
        }}>★</span>);
    })}
    </span>
          <span style={{ fontWeight: "600", fontSize: "13px", marginLeft: "4px", color: "#382B29" }}>{product.rating}</span>
          <span style={{ color: "#817773", fontSize: "12px", marginLeft: "2px" }}>({product.reviews})</span>
        </div>
      </div>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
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
          <h2 style={{
        fontFamily: "Parkinsans",
        color: GREEN
    }}>
            Rs. {product.price.toLocaleString()}
          </h2>

          <TextStrike>Rs. {product.oldPrice.toLocaleString()}</TextStrike>

          <ProductBadge label={`${discount}% OFF`}/>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "4px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        borderRadius: "9999px",
        width: "8px",
        height: "8px",
        backgroundColor: GREEN
    }}/>

          <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: GREEN
    }}>
            {product.stock}
          </p>
        </div>

        <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>SKU: {product.sku}</span>
      </div>

      <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>{product.description}</p>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
        <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
          Quantity
        </p>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        alignItems: "center"
    }}>
          <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "0px",
        borderRadius: "8px",
        alignItems: "center"
    }}>
            <button onClick={() => setQuantity((current) => Math.max(1, current - 1))} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "8px",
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
        fontWeight: "600",
        color: DARK
    }}>
                −
              </p>
            </button>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        alignItems: "center"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
                {quantity}
              </p>
            </div>

            <button onClick={() => setQuantity((current) => current + 1)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        padding: "8px",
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
        fontWeight: "600",
        color: DARK
    }}>
                +
              </p>
            </button>
          </div>

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        flex: 1
    }}>
            <button onClick={handleAddToCart} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "16px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: GREEN,
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px"
    }}>
              <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: WHITE
    }}>
                Add to Cart
              </p>
            </button>
          </div>

          <button onClick={() => setIsFavorite((current) => !current)} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "16px",
        boxSizing: "border-box",
        minWidth: "0px",
        cursor: "pointer",
        border: "none",
        backgroundColor: "transparent",
        textAlign: "left",
        fontFamily: "inherit",
        color: "inherit",
        borderRadius: "8px",
        justifyContent: "center"
    }}>
            <HeartIcon size={22} filled={isFavorite}/>
          </button>
        </div>

        <p style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
          Subtotal: Rs. {(product.price * quantity).toLocaleString()}
        </p>
      </div>

      <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

      <div style={{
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
          <TruckIcon />

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
              Fast Delivery
            </p>
            <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>Delivered to your doorstep</span>
          </div>
        </div>

        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "8px",
        alignItems: "center"
    }}>
          <ShieldIcon />

          <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "2px",
        flex: 1
    }}>
            <p style={{
        fontFamily: "Parkinsans",
        fontWeight: "600",
        color: DARK
    }}>
              Quality Assured
            </p>
            <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
              Genuine and quality-checked products
            </span>
          </div>
        </div>
      </div>
    </div>);
    return (<div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        marginTop: "20px",
        borderRadius: "12px",
        flex: 1,
        backgroundColor: BG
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
        padding: ((v: any) => typeof v === "number" ? v + "px" : (({ "none": "0px", "3xs": "1px", "2xs": "2px", "xs": "4px", "sm": "8px", "md": "16px", "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px", "4xl": "80px", "5xl": "96px" } as Record<string, string>)[v] ?? v))(pagePadding),
        gap: "32px",
        alignSelf: "center",
        width: "100%"
    }}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
      <ol style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "4px",
        listStyle: "none",
        margin: "0px",
        padding: "0px"
    }}>
        {[
        {
            id: "home",
            label: "Home",
            onPress: () => nav.push("Home"),
        },
        {
            id: "products",
            label: "All Products",
            onPress: () => nav.push("Search"),
        },
        {
            id: "product",
            label: product.name,
            current: true,
        },
    ].map((item: any, idx: number, arr: any[]) => {
        const isLast = idx === arr.length - 1;
        return (<li key={item.id || idx} style={{ display: "inline-flex", alignItems: "center" }}>
              
                <button type="button" onClick={item.onPress} style={{
            background: "none",
            border: "none",
            padding: "0px",
            margin: "0px",
            color: isLast ? "#382B29" : "#817773",
            fontWeight: isLast ? "600" : "400",
            fontSize: "14px",
            cursor: item.onPress ? "pointer" : "default",
            textDecoration: item.onPress && !isLast ? "underline" : "none"
        }}>
                  {item.label}
                </button>
              
              {!isLast && (<span aria-hidden="true" style={{ color: "#9ca3af", margin: "0 6px", fontSize: "14px" }}>
                  {"/"}
                </span>)}
            </li>);
    })}
      </ol>
    </nav>

          {/* Product Overview */}
          {isDesktop ? (<div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            gap: "48px",
            alignItems: "flex-start",
            width: "100%"
        }}>
              <div width="50%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px",
            width: "50%"
        }}>
                <ProductGallery />
              </div>

              <div width="50%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            width: "50%"
        }}>
                <ProductInformation />
              </div>
            </div>) : (<div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            width: "100%"
        }}>
              <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "16px",
            width: "100%"
        }}>
                <ProductGallery />
              </div>

              <div width="100%" style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            gap: "24px",
            width: "100%"
        }}>
                <ProductInformation />
              </div>
            </div>)}

          {/* Product Benefits */}
          <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px",
        width: "100%"
    }}>
            <SectionTitle title="Product Benefits"/>

            <div style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px"
    }}>
              {product.benefits.map((benefit, index) => (<div key={index} style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
            alignItems: "center"
        }}>
                  <CheckIcon />

                  <p style={{
            fontFamily: "Parkinsans",
            color: DARK
        }}>{benefit}</p>
                </div>))}
            </div>
          </div>

          {/* Product Specifications */}
          <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "16px",
        width: "100%"
    }}>
            <SectionTitle title="Product Specifications"/>

            <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        gap: "0px",
        borderRadius: "8px",
        width: "100%",
        backgroundColor: WHITE
    }}>
              {product.specifications.map((specification, index) => (<React.Fragment key={specification.label}>
                  <div width="100%" style={{
            display: "flex",
            flexDirection: "row",
            padding: "16px",
            gap: "16px",
            alignItems: "center",
            width: "100%"
        }}>
                    <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            width: "40%"
        }}>
                      <p style={{
            fontFamily: "Parkinsans",
            color: MUTED
        }}>{specification.label}</p>
                    </div>

                    <div style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "0px",
            flex: 1
        }}>
                      <p style={{
            fontFamily: "Parkinsans",
            fontWeight: "600",
            color: DARK
        }}>
                        {specification.value}
                      </p>
                    </div>
                  </div>

                  {index !== product.specifications.length - 1 && (<hr color={BORDER} style={{
                border: "none",
                margin: "8px 0",
                width: "100%",
                borderTop: "1px solid " + BORDER
            }}/>)}
                </React.Fragment>))}
            </div>
          </div>

          {/* Important Information */}
          <hr color={BORDER} style={{
        border: "none",
        margin: "8px 0",
        width: "100%",
        borderTop: "1px solid " + BORDER
    }}/>

          <div width="100%" style={{
        display: "flex",
        flexDirection: "column",
        minWidth: "0px",
        padding: "24px",
        gap: "8px",
        borderRadius: "8px",
        width: "100%",
        backgroundColor: LIGHT_GREEN
    }}>
            <h3 style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
              Important Information
            </h3>

            <p style={{
        fontFamily: "Parkinsans",
        color: DARK
    }}>
              Please read the product packaging and instructions carefully
              before use. Consult your healthcare professional if you have
              questions about whether this supplement is suitable for you.
            </p>

            <span style={{
        fontFamily: "Parkinsans",
        color: MUTED
    }}>
              Store in a cool, dry place and keep out of reach of children.
            </span>
          </div>
        </div>
      </div>
    </div>);
}
