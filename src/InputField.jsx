import { useState, forwardRef, useImperativeHandle } from "react";
import SvgIcon from "./SvgIcon";

const InputField = forwardRef(
  (
    {
      id,
      label,
      value,
      setValue,
      validator,
      maxLength,
      isRequired = true,
      autoComplete,
      placeHolder,
      type = "text",
      gridSpan = false,
      readOnly = false,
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
      if (touched || error) runValidation(newValue);
    };

    const handleBlur = () => {
      setTouched(true);
      runValidation(value);
    };

    // 👇 expose validate() method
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
        <div
          className={`input-container ${
            type === "tel" ? "input__telephone" : ""
          }`}
        >
          <input
            id={id}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={maxLength}
            autoComplete={autoComplete}
            placeholder={placeHolder}
            type={type}
            readOnly={readOnly}
          />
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

export default InputField;
