import React from "react";
import { X } from "lucide-react";
import { Modal as MuiModal, Box, Fade, Backdrop } from "@mui/material";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  outline: "none",
  width: "auto",
  minWidth: "400px",
  overflow: "hidden",
};

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  return (
    <MuiModal
      open={isOpen}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
          style: {
            backgroundColor: "rgba(10, 10, 15, 0.7)",
            backdropFilter: "blur(8px)",
          },
        },
      }}
    >
      <Fade in={isOpen}>
        <Box sx={modalStyle}>
          <div className="glass-card bg-surface p-6 flex flex-col border border-border-void rounded-xl">
            <div className="flex justify-end items-center">
              <button
                onClick={onClose}
                className="text-text-muted hover:text-text-primary transition-colors p-1 rounded-lg hover:bg-surface-hover"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold text-text-primary font-body">
                  {title}
                </h2>
                <div className="flex flex-col gap-4">{children}</div>
              </div>
            </div>
          </div>
        </Box>
      </Fade>
    </MuiModal>
  );
};

export default Modal;
