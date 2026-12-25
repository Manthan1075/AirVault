import MuiButton from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

/**
 * AirVault reusable Button
 *
 * Variants:
 * primary | secondary | outlined | text | danger | success
 *
 * Sizes:
 * small | medium | large
 */

const variantStyles = {
  primary: {
    muiVariant: "contained",
    sx: {
      backgroundColor: "#1766A5",
      color: "#FFFFFF",
      "&:hover": {
        backgroundColor: "#125486",
      },
      "&:active": {
        backgroundColor: "#0F456F",
      },
    },
  },

  secondary: {
    muiVariant: "contained",
    sx: {
      backgroundColor: "#172B45",
      color: "#FFFFFF",
      "&:hover": {
        backgroundColor: "#243F60",
      },
      "&:active": {
        backgroundColor: "#102035",
      },
    },
  },

  outlined: {
    muiVariant: "outlined",
    sx: {
      backgroundColor: "#FFFFFF",
      color: "#1766A5",
      borderColor: "#1766A5",
      "&:hover": {
        backgroundColor: "#F1F7FC",
        borderColor: "#125486",
      },
      "&:active": {
        backgroundColor: "#E5F0F8",
      },
    },
  },

  text: {
    muiVariant: "text",
    sx: {
      backgroundColor: "transparent",
      color: "#1766A5",
      "&:hover": {
        backgroundColor: "#F1F7FC",
      },
      "&:active": {
        backgroundColor: "#E5F0F8",
      },
    },
  },

  danger: {
    muiVariant: "contained",
    sx: {
      backgroundColor: "#DC2626",
      color: "#FFFFFF",
      "&:hover": {
        backgroundColor: "#B91C1C",
      },
      "&:active": {
        backgroundColor: "#991B1B",
      },
    },
  },

  success: {
    muiVariant: "contained",
    sx: {
      backgroundColor: "#15803D",
      color: "#FFFFFF",
      "&:hover": {
        backgroundColor: "#166534",
      },
      "&:active": {
        backgroundColor: "#14532D",
      },
    },
  },
};

const sizeStyles = {
  small: {
    minHeight: 32,
    padding: "5px 12px",
    fontSize: "12px",
    borderRadius: "6px",
  },

  medium: {
    minHeight: 40,
    padding: "8px 16px",
    fontSize: "14px",
    borderRadius: "8px",
  },

  large: {
    minHeight: 48,
    padding: "12px 22px",
    fontSize: "15px",
    borderRadius: "8px",
  },
};

function Button({
  children,
  variant = "primary",
  size = "medium",

  startIcon,
  endIcon,

  loading = false,
  loadingText,

  disabled = false,
  fullWidth = false,

  href,
  target,
  rel,

  type = "button",

  className = "",
  sx = {},

  ...rest
}) {
  const selectedVariant = variantStyles[variant] || variantStyles.primary;

  const selectedSize = sizeStyles[size] || sizeStyles.medium;

  const isDisabled = disabled || loading;

  const spinnerSize = size === "small" ? 15 : 18;

  const buttonStyles = {
    ...selectedSize,

    fontFamily: "inherit",
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: "0.01em",
    textTransform: "none",

    boxShadow: "none",
    whiteSpace: "nowrap",

    transition:
      "background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease",

    "&:focus-visible": {
      outline: "3px solid rgba(23, 102, 165, 0.25)",
      outlineOffset: "2px",
    },

    "&.Mui-disabled": {
      backgroundColor:
        variant === "outlined" || variant === "text" ? "#F1F5F9" : "#CBD5E1",

      color: "#64748B",

      borderColor: "#CBD5E1",

      cursor: "not-allowed",
      boxShadow: "none",
    },

    ...selectedVariant.sx,
  };

  const spinner = (
    <CircularProgress
      size={spinnerSize}
      thickness={5}
      sx={{
        color: "currentColor",
      }}
    />
  );

  return (
    <MuiButton
      variant={selectedVariant.muiVariant}
      size="medium"
      fullWidth={fullWidth}
      disabled={isDisabled}
      href={href}
      target={target}
      rel={rel}
      type={href ? undefined : type}
      disableElevation
      startIcon={loading ? spinner : startIcon}
      endIcon={loading ? undefined : endIcon}
      className={className}
      sx={[buttonStyles, sx]}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && loadingText ? loadingText : children}
    </MuiButton>
  );
}

export default Button;
