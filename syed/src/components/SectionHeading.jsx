/* src/components/SectionHeading.jsx */
const TEXT_ALIGN = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const UNDERLINE_JUSTIFY = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

export default function SectionHeading({
  title,
  subtitle,
  align = "center",   // "left" | "center" | "right"
  as: Tag = "h2",      // change heading level if needed
  className = "",
}) {
  const textAlign = TEXT_ALIGN[align] || TEXT_ALIGN.center;
  const underlineAlign = UNDERLINE_JUSTIFY[align] || UNDERLINE_JUSTIFY.center;
  const subtitleCentering = align === "center" ? "mx-auto" : "";

  return (
    <div className={`mb-8 ${textAlign} ${className}`}>
      {/* Title */}
      <Tag
        className="
          text-2xl sm:text-3xl lg:text-4xl 
          font-bold text-gray-800 tracking-tight
        "
      >
        {title}
      </Tag>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`
            mt-2 text-sm sm:text-base lg:text-lg 
            text-gray-500 max-w-md sm:max-w-xl lg:max-w-2xl 
            ${subtitleCentering}
          `}
        >
          {subtitle}
        </p>
      )}

      {/* Underline */}
      <div className={`mt-3 flex ${underlineAlign}`}>
        <span className="h-1 w-12 sm:w-16 lg:w-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-600"></span>
      </div>
    </div>
  );
}
