import React, { PropsWithChildren } from "react";

interface LabelButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: "filled" | "outlined" | "light" | "red";
  customSize?: {
    width?: string;
    height?: string;
  };
}

const LabelButton = ({
  children,
  className,
  variant = "filled",
  customSize,
  disabled,
  ...props
}: PropsWithChildren<LabelButtonProps>) => {
  const baseStyles = `
    relative px-5 py-2.5
    rounded-pill
    text-sm font-mono font-bold uppercase tracking-wider
    flex items-center justify-center
    transition-all duration-300 ease-out
    cursor-pointer
  `;

  const variantStyles = {
    filled: `
      bg-neon text-void-deep
      hover:shadow-neon-strong hover:scale-[1.02]
      active:scale-[0.98]
      ${disabled ? "opacity-40 cursor-not-allowed hover:shadow-none hover:scale-100" : ""}
    `,
    outlined: `
      border border-neon/40 bg-transparent text-neon
      hover:border-neon hover:bg-neon/5 hover:shadow-neon
      active:scale-[0.98]
      ${disabled ? "opacity-40 border-text-muted text-text-muted cursor-not-allowed hover:shadow-none hover:border-text-muted hover:bg-transparent" : ""}
    `,
    light: `
      bg-neon/10 text-neon
      hover:bg-neon/20
      active:scale-[0.98]
      ${disabled ? "opacity-40 bg-surface text-text-muted cursor-not-allowed" : ""}
    `,
    red: `
      bg-coral text-white
      hover:shadow-coral hover:scale-[1.02]
      active:scale-[0.98]
      ${disabled ? "opacity-40 bg-surface text-text-muted cursor-not-allowed hover:shadow-none hover:scale-100" : ""}
    `,
  };

  return (
    <button
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${className || ""}
      `}
      style={{
        ...(customSize?.width ? { width: customSize.width } : { width: "100%" }),
        ...(customSize?.height ? { height: customSize.height } : { height: "45px" }),
      }}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default LabelButton;
