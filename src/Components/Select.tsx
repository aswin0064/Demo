import * as React from "react";
import { ChevronDown } from "lucide-react";
import "./Styles/Ui/Select.scss";

export type SelectVariant =
  | "default"
  | "primary"
  | "icon";


interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: SelectVariant;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      variant = "default",
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const classes = `select select--${variant} ${className}`;

    return (
      <div className="select-wrapper">

        <select
          ref={ref}
          className={classes}
          {...props}
        >
            {children}
        </select>

        <span className="select__icon select__icon--end">
            <ChevronDown size={18} />
        </span>
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };