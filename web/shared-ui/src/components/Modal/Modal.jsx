import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

function Modal({
  open,
  onClose,
  title,
  children,
  actions,
  size = "sm",
  showCloseButton = true,
  closeOnBackdrop = true,
  className = "",
}) {
  const handleClose = (event, reason) => {
    if (!closeOnBackdrop && reason === "backdropClick") {
      return;
    }

    onClose?.();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={size}
      fullWidth
      fullScreen={false}
      scroll="paper"
      aria-labelledby="airvault-modal-title"
      PaperProps={{
        className: `!rounded-xl !shadow-2xl ${className}`,
      }}
    >
      <DialogTitle
        id="airvault-modal-title"
        className="!flex !items-center !justify-between !border-b !border-slate-200 !px-6 !py-4"
      >
        <Typography
          component="span"
          className="!text-lg !font-semibold !text-[#172B45]"
        >
          {title}
        </Typography>

        {showCloseButton && (
          <IconButton onClick={onClose} size="small" aria-label="Close modal">
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent className="!px-6 !py-5">{children}</DialogContent>

      {actions && (
        <DialogActions className="!border-t !border-slate-200 !px-6 !py-4">
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
}

export default Modal;
