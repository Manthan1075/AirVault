import { useState } from "react";

import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import Button from "../Button/Button";

function Input({
  label,
  name,
  placeholder,
  type = "text",

  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,

  required = false,
  error = false,
  helperText,
  disabled = false,
  readOnly = false,

  size = "medium",
  variant = "outlined",
  fullWidth = true,
  multiline = false,
  rows = 3,
  maxRows,

  startIcon,
  endIcon,

  actionLabel,
  onAction,
  actionHref,
  actionVariant = "primary",
  actionDisabled = false,

  autoComplete,
  autoFocus = false,
  maxLength,
  min,
  max,
  step,
  inputMode,
  id,
  className = "",
  sx = {},

  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const isSearch = type === "search";

  const actualType = isPassword && showPassword ? "text" : type;

  const inputHeight = size === "small" ? 36 : 44;

  const handleAction = () => {
    onAction?.(value ?? defaultValue ?? "");
  };

  const startAdornment = isSearch ? (
    <InputAdornment position="start">
      <SearchIcon sx={{ fontSize: 19, color: "#536982" }} />
    </InputAdornment>
  ) : startIcon ? (
    <InputAdornment position="start">{startIcon}</InputAdornment>
  ) : undefined;

  const endAdornment = (
    <>
      {endIcon && <InputAdornment position="end">{endIcon}</InputAdornment>}

      {isPassword && (
        <InputAdornment position="end">
          <IconButton
            onClick={() => setShowPassword((previous) => !previous)}
            edge="end"
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={0}
            size="small"
          >
            {showPassword ? (
              <VisibilityOffIcon fontSize="small" />
            ) : (
              <VisibilityIcon fontSize="small" />
            )}
          </IconButton>
        </InputAdornment>
      )}

      {actionLabel && (
        <InputAdornment position="end">
          <Button
            size="small"
            variant={actionVariant}
            disabled={disabled || actionDisabled}
            href={actionHref}
            onClick={actionHref ? undefined : handleAction}
          >
            {actionLabel}
          </Button>
        </InputAdornment>
      )}
    </>
  );

  return (
    <TextField
      id={id}
      name={name}
      label={label}
      placeholder={placeholder}
      type={actualType}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      required={required}
      error={error}
      helperText={helperText}
      disabled={disabled}
      fullWidth={fullWidth}
      variant={variant}
      size={size}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      maxRows={multiline ? maxRows : undefined}
      autoComplete={autoComplete}
      autoFocus={autoFocus}
      className={className}
      slotProps={{
        htmlInput: {
          maxLength,
          min,
          max,
          step,
          inputMode,
          readOnly,
          ...rest,
        },
        input: {
          startAdornment,
          endAdornment: endAdornment.props?.children?.some?.(
            (child) => child !== null && child !== false,
          )
            ? endAdornment
            : undefined,
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          minHeight: multiline ? "auto" : inputHeight,
          borderRadius: "8px",
          backgroundColor: disabled ? "#F1F5F9" : "#FFFFFF",
          fontSize: "14px",
          color: "#172B45",

          "& fieldset": {
            borderColor: "#CBD5E1",
          },

          "&:hover fieldset": {
            borderColor: "#94A3B8",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#1766A5",
            borderWidth: "1.5px",
          },

          "&.Mui-error fieldset": {
            borderColor: "#DC2626",
          },

          "&.Mui-disabled fieldset": {
            borderColor: "#E2E8F0",
          },
        },

        "& .MuiInputLabel-root": {
          color: "#536982",
          fontSize: "14px",
        },

        "& .MuiInputLabel-root.Mui-focused": {
          color: "#1766A5",
        },

        "& .MuiFormHelperText-root": {
          marginLeft: "2px",
          fontSize: "12px",
        },

        "& input::placeholder, & textarea::placeholder": {
          color: "#94A3B8",
          opacity: 1,
        },

        ...sx,
      }}
    />
  );
}

export default Input;
