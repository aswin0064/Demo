import * as React from "react";
import "./Styles/Ui/Button.scss";

export type ButtonVariant =
  | "primary"
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost";

export type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;

  startIcon?: React.ReactNode; 
  endIcon?: React.ReactNode; 
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "default",
      size = "default",
      className = "",
      startIcon,
      endIcon,
      children,
      ...props
    },
    ref
  ) => {
    const classes = `btn btn--${variant} btn--size-${size} ${className}`;

    return (
      <button
        ref={ref}
        className={classes}
        {...props}
      >
      {startIcon && (
          <span className="btn__icon btn__icon--start">
            {startIcon}
          </span>
        )}

        
        {children && <span className="btn__text">{children}</span>}

        
        {endIcon && (
          <span className="btn__icon btn__icon--end">
            {endIcon}
          </span>
        )}
        </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
