import { useState, forwardRef, useImperativeHandle } from "react";
import SvgIcon from "./SvgIcon";

const RadioGroup = forwardRef(
  (
    { id, label, options, value, setValue, validator, isRequired = true },
    ref
  ) => {
    const [error, setError] = useState("");
    const [touched, setTouched] = useState(false);

    const runValidation = (val) => {
      const isValid = validator ? validator(val, setError) : true;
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

    useImperativeHandle(ref, () => ({
      validate: () => runValidation(value),
    }));

    return (
      <div
        className={`form-column grid-span-2 radio-column ${
          error ? "isError" : ""
        }`}
        data-group={id}
      >
        <label htmlFor={id}>
          {label} {isRequired && <span className="span-required">*</span>}
        </label>
        <div className="radio-group" onBlur={handleBlur}>
          {options.map((opt) => (
            <label key={opt.value}>
              <input
                type="radio"
                name={id}
                value={opt.category}
                checked={value === opt.category}
                onChange={handleChange}
                data-category={opt.category || ""}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
        <div className={`error-input error-${id}`}>{error}</div>
      </div>
    );
  }
);

export default RadioGroup;
