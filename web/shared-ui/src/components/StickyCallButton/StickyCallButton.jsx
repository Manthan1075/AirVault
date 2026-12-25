import PhoneIcon from "@mui/icons-material/Phone";

function StickyCallButton({
  phoneNumber = "",
  label = "Call Us",
  position = "bottom-right",
  showLabel = true,
  className = "",
}) {
  if (!phoneNumber?.trim()) {
    return null;
  }

  const cleanPhoneNumber = phoneNumber.replace(/[^\d+]/g, "");

  const positionStyles = {
    "bottom-right": "bottom-6 right-5",
    "bottom-left": "bottom-6 left-5",
  };

  return (
    <div
      className={`fixed z-[1000] ${
        positionStyles[position] || positionStyles["bottom-right"]
      } ${className}`}
    >
      <a
        href={`tel:${cleanPhoneNumber}`}
        aria-label={`Call AirVault at ${phoneNumber}`}
        className="
          flex items-center justify-center gap-2
          rounded-full
          bg-[#1766A5]
          px-5 py-3
          text-sm font-semibold text-white
          shadow-lg shadow-blue-900/20
          transition-all duration-200
          hover:-translate-y-1
          hover:bg-[#125486]
          hover:shadow-xl
          active:scale-95
          focus-visible:outline-none
          focus-visible:ring-4
          focus-visible:ring-blue-300
        "
      >
        <PhoneIcon sx={{ fontSize: 19 }} />

        {showLabel && <span>{label}</span>}
      </a>
    </div>
  );
}

export default StickyCallButton;
