import { useState, forwardRef, useImperativeHandle } from "react";
import SvgIcon from "./SvgIcon";

const SelectField = forwardRef(
  (
    {
      id,
      label,
      options = [],
      value,
      setValue,
      validator,
      isRequired = true,
      gridSpan = false,
    },
    ref
  ) => {
    const [error, setError] = useState("");
    const [isActive, setIsActive] = useState(false);
    const [touched, setTouched] = useState(false);

    const runValidation = (val) => {
      const isValid = validator ? validator(val, setError, setIsActive) : true;
      if (isValid) setError("");
      return isValid;
    };

    const handleChange = (e) => {
      const newValue = e.target.value;
      setValue(newValue);

      if (touched || error) {
        runValidation(newValue);
      }
    };

    const handleBlur = () => {
      setTouched(true);
      runValidation(value);
    };

    useImperativeHandle(ref, () => ({
      validate: () => runValidation(value),
    }));

    return (
      <div
        className={`form-column ${isActive ? "active" : ""} ${
          error ? "isError" : ""
        } ${gridSpan ? "grid-span-2" : ""}`}
      >
        <label htmlFor={id}>
          {label} {isRequired && <span className="span-required">*</span>}
        </label>
        <div className="input-container">
          <select
            id={id}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">-- Please Select --</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {error && (
            <div className="error-icon">
              <SvgIcon />
            </div>
          )}
        </div>
        <div className={`error-input error-${id}`}>{error}</div>
      </div>
    );
  }
);

export default SelectField;
