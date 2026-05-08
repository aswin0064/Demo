import * as React from "react";
import "./Styles/Ui/Input.scss";

export type InputVariant =
  | "default"
  | "primary"
  | "icon";


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "default",
      className = "",
      startIcon,
      endIcon,
      ...props
    },
    ref
  ) => {
    const classes = `input input--${variant} ${className}`;

    return (
      <div className="input-wrapper">
        {startIcon && (
          <span className="input__icon input__icon--start">
            {startIcon}
          </span>
        )}

        <input
          ref={ref}
          className={classes}
          {...props}
        />

        {endIcon && (
          <span className="input__icon input__icon--end">
            {endIcon}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };