import React from "react";

const SplitHero = ({
  title,
  subtitle = "",
  categoryName,
  imagePath,
  className = "",
  minHeight = 520,
  leftPercent = 60,
  rightBgColor,
  curveWidthPx = 260,
  seamOverlapPx = 0,
  hideCurveOnMobile = true,
}) => {
  const minH = `${minHeight}px`;
  const rightPercent = 100 - leftPercent;

  // stacking order: image < curve < right panel < text
  const zImage = 10;
  const zCurve = 20;
  const zRight = 30;
  const zText = 40;

  // place the curve so its RIGHT edge aligns with the seam:
  // left = calc(leftPercent% - (curveWidthPx)px)
  const curveLeft = `calc(${leftPercent}% - ${curveWidthPx}px)`;

  // visibility helper for mobile
  const curveVisibilityClass = hideCurveOnMobile ? "hidden lg:block" : "block";

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      aria-label="Split hero with curved seam"
      style={{ minHeight: minH }}
    >
      {/* Two columns */}
      <div className="flex flex-col lg:flex-row items-stretch" style={{ minHeight: minH }}>
        {/* LEFT: Image */}
        <div
          className="relative w-full lg:w-[55%]"
          style={{
            minHeight: minH,
            zIndex: zImage,
            flexShrink: 0,
          }}
        >
          {imagePath ? (
            <>
              <img
                src={imagePath}
                alt={categoryName ? `${categoryName} product` : "Hero image"}
                style={{ display: "block", width: "100%", height: minH, objectFit: "cover" }}
              />
              {/* Optional subtle overlay for contrast if needed */}
              <div
                className="absolute inset-0"
                style={{ backgroundColor: "rgba(0,0,0,0.06)", zIndex: zImage + 1 }}
                aria-hidden
              />
            </>
          ) : (
            <div className="w-full h-full bg-gray-100" style={{ minHeight: minH }} />
          )}
        </div>

        {/* RIGHT: text + background */}
        <div
          className={`absolute inset-0 flex items-center justify-center lg:relative lg:w-[45%] ${rightBgColor ? "" : "bg-primary"}`}
          style={{
            minHeight: minH,
            zIndex: zRight,
            backgroundColor: rightBgColor ?? undefined,
            flexShrink: 0,
          }}
        >
          {/* Gradient overlay for mobile */}
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background: `linear-gradient(to top, ${rightBgColor || '#718ba1'} 0%, transparent 100%)`,
              zIndex: zRight + 1,
            }}
            aria-hidden
          />
          <div className="relative text-white max-w-[90%] p-8" style={{ zIndex: zText }}>
            {categoryName && <p className="text-sm lg:text-base font-medium mb-1">{categoryName}</p>}
            <h1 className="text-2xl lg:text-4xl font-extrabold leading-tight mb-3">{title}</h1>
            {subtitle && <p className="text-sm lg:text-base font-medium">{subtitle}</p>}
          </div>
        </div>
      </div>

      {/* CURVE (sigmoid-like S-curve). Right edge of SVG aligns with seam (x = 200). */}
      <div
        className={`${curveVisibilityClass} pointer-events-none`}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: curveLeft,
          width: `${curveWidthPx}px`,
          // small negative margin-left to hide hairlines if you set seamOverlapPx > 0
          marginLeft: `${-seamOverlapPx}px`,
          zIndex: zCurve,
        }}
      >
        <svg
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            shapeRendering: "geometricPrecision",
          }}
          // when rightBgColor is not provided, use text-primary so currentColor is defined
          className={rightBgColor ? undefined : "text-primary"}
          role="img"
          aria-hidden
        >
          {/* Sigmoid-like path:
              - Right edge stays at x=200 (so it meets the right panel seam)
              - Two cubic beziers produce a smooth S (sigmoid) bulge into the image side
              Adjust the control points below to make the S deeper/shallower. */}
          <path
            d="
              M200 0
              L200 100
              L135 100
              C125 85 110 60 100 50
              C110 40 125 15 135 0
              L200 0
              Z
            "
            stroke="none"
            fill={rightBgColor ?? "currentColor"}
            fillRule="evenodd"
          />
        </svg>
      </div>
    </section>
  );
};

export default SplitHero;
