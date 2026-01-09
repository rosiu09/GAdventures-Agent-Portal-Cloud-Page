import InputField from "./InputField";
import { useEffect, useRef, useState } from "react";
import SelectField from "./SelectField";
import RadioGroup from "./RadioGroup";
import StepRemotely from "./StepRemotely";
import StepAgencyHeadOffice from "./StepAgencyHeadOffice";

function StepHomeAndRetail({
  formData,
  setFormData,
  currentStep,
  setCurrentStep,
  onBack,
}) {
  const [formError, setFormError] = useState(false);

  const step3Reset = {
    remoteAgencyName: "",
    remoteOfficeStreet: "",
    remoteOfficeCity: "",
    remoteOfficeState: "",
    remoteOfficeZip: "",
    remoteQuestions: "",
    agencyOfficeStreet: "",
    agencyOfficeCity: "",
    agencyOfficeState: "",
    agencyOfficeZip: "",
    agencyQuestions: "",
  };

  const agencyNameRef = useRef(null);
  const industryIdRef = useRef(null);
  const industryNumberRef = useRef(null);
  const headPhoneRef = useRef(null);
  const headOfficeStreetRef = useRef(null);
  const headOfficeCityRef = useRef(null);
  const headOfficeStateRef = useRef(null);
  const headOfficeZipRef = useRef(null);
  const workLocationRef = useRef(null);

  // ✅ Regex: allows letters, numbers, spaces, apostrophes, dashes
  const alphaNumericRegex = /^[A-Za-z0-9\s'-]+$/;
  const phoneRegex = /^\+1\s?(?:\d\s?){1,29}$/;
  const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US ZIP or ZIP+4

  const validateAgencyName = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Agency name is required.");
      setIsActive(false);
      return false;
    }
    if (!alphaNumericRegex.test(trimmed)) {
      setError("Agency name can only contain letters and numbers.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateIndustryId = (value, setError, setIsActive) => {
    if (!value) {
      setError("Please select an Industry ID.");
      setIsActive(false);
      return false;
    }
    setError("");
    setIsActive(true);
    return true;
  };

  const industryOptions = [
    { value: "IATA", label: "IATA" },
    { value: "CLIA", label: "CLIA" },
    { value: "BUSINESS_TAX", label: "Business Tax ID or Registration Number" },
    { value: "OTHER", label: "Other" },
  ];

  const validateIndustryNumber = (value, setError, setIsActive) => {
    const selectedType = formData.industryId;

    if (!value.trim()) {
      setError("This field is required.");
      setIsActive(false);
      return false;
    }

    if (selectedType === "IATA" || selectedType === "CLIA") {
      const regex = /^\d{8}$/; // exactly 8 digits
      if (!regex.test(value)) {
        setError("Must be 8 digits (numbers only).");
        setIsActive(true);
        return false;
      }
    }

    if (selectedType === "BUSINESS_TAX" || selectedType === "OTHER") {
      const regex = /^[A-Za-z0-9]+$/;
      if (!regex.test(value)) {
        setError("Alphanumeric only.");
        setIsActive(true);
        return false;
      }
      if (value.length > 25) {
        setError("Can't be longer than 25 characters.");
        setIsActive(true);
        return false;
      }
    }

    setError("");
    setIsActive(true);
    return true;
  };

  // function validateHeadPhone(value, setError, setIsActive) {
  //   const trimmed = value.trim();
  //   if (!trimmed) {
  //     setError("Agency head office phone number is required.");
  //     setIsActive(false);
  //     return false;
  //   }
  //   if (!phoneRegex.test(trimmed)) {
  //     setError(
  //       "Please enter a valid agency head office phone number starting with +1 and numbers only."
  //     );
  //     setIsActive(true);
  //     return false;
  //   }
  //   setError("");
  //   setIsActive(true);
  //   return true;
  // }

  function validateHeadPhone(value, setError, setIsActive) {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Agency head office phone number is required.");
      setIsActive(false);
      return false;
    }

    // Regex: must start with +1 followed by exactly 10 digits
    const phoneRegex = /^\d{10}$/;

    if (!phoneRegex.test(trimmed)) {
      setError(
        "Agency head office phone number must contain exactly 10 digits (no spaces or dashes)."
      );
      setIsActive(true);
      return false;
    }

    setIsActive(true);
    setError("");
    return true;
  }

  const validateHeadOfficeStreet = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    const streetRegex = /^[A-Za-z0-9\s,#.-]+$/;

    if (!trimmed) {
      setError("Head office street is required.");
      setIsActive(false);
      return false;
    }

    if (trimmed.length > 50) {
      setError("Street can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    if (!streetRegex.test(trimmed)) {
      setError(
        "Head office street can only contain letters, numbers, spaces, commas, hyphens, #, and periods."
      );
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateHeadOfficeCity = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    const cityRegex = /^[A-Za-zÀ-ž\s]+$/; // only letters and spaces

    if (!trimmed) {
      setError("Head office city is required.");
      setIsActive(false);
      return false;
    }

    if (trimmed.length > 50) {
      setError("Head office city can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    if (!cityRegex.test(trimmed)) {
      setError("Head office city can only contain letters and spaces.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const stateOptions = [
    { value: "AL", label: "AL" },
    { value: "AK", label: "AK" },
    { value: "AZ", label: "AZ" },
    { value: "AR", label: "AR" },
    { value: "CA", label: "CA" },
    { value: "CO", label: "CO" },
    { value: "CT", label: "CT" },
    { value: "DE", label: "DE" },
    { value: "FL", label: "FL" },
    { value: "GA", label: "GA" },
    { value: "HI", label: "HI" },
    { value: "ID", label: "ID" },
    { value: "IL", label: "IL" },
    { value: "IN", label: "IN" },
    { value: "IA", label: "IA" },
    { value: "KS", label: "KS" },
    { value: "KY", label: "KY" },
    { value: "LA", label: "LA" },
    { value: "ME", label: "ME" },
    { value: "MD", label: "MD" },
    { value: "MA", label: "MA" },
    { value: "MI", label: "MI" },
    { value: "MN", label: "MN" },
    { value: "MS", label: "MS" },
    { value: "MO", label: "MO" },
    { value: "MT", label: "MT" },
    { value: "NE", label: "NE" },
    { value: "NV", label: "NV" },
    { value: "NH", label: "NH" },
    { value: "NJ", label: "NJ" },
    { value: "NM", label: "NM" },
    { value: "NY", label: "NY" },
    { value: "NC", label: "NC" },
    { value: "ND", label: "ND" },
    { value: "OH", label: "OH" },
    { value: "OK", label: "OK" },
    { value: "OR", label: "OR" },
    { value: "PA", label: "PA" },
    { value: "RI", label: "RI" },
    { value: "SC", label: "SC" },
    { value: "SD", label: "SD" },
    { value: "TN", label: "TN" },
    { value: "TX", label: "TX" },
    { value: "UT", label: "UT" },
    { value: "VT", label: "VT" },
    { value: "VA", label: "VA" },
    { value: "WA", label: "WA" },
    { value: "WV", label: "WV" },
    { value: "WI", label: "WI" },
    { value: "WY", label: "WY" },
  ];

  const validateHeadOfficeState = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Head office state is required.");
      setIsActive(false);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateHeadOfficeZip = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Zip code is required.");
      setIsActive(false);
      return false;
    }
    if (!zipRegex.test(trimmed)) {
      setError("Enter a valid US ZIP code.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const workLocationOptions = [
    {
      value: "Remotely",
      label: "Remotely",
      category: "Remotely",
    },
    {
      value: "Agency Head Office",
      label: "Agency Head Office",
      category: "Agency Head Office",
    },
  ];

  // Handling next and validation
  const handleNext = () => {
    const results = [
      agencyNameRef.current?.validate(),
      industryIdRef.current?.validate(),
      industryNumberRef.current?.validate(),
      headPhoneRef.current?.validate(),
      headOfficeStreetRef.current?.validate(),
      headOfficeCityRef.current?.validate(),
      headOfficeStateRef.current?.validate(),
      headOfficeZipRef.current?.validate(),
      workLocationRef.current?.validate(),
    ];
    const allValid = results.every((r) => r === true);

    if (allValid) {
      setFormError(false); // ✅ hide error
      setCurrentStep((prev) => prev + 1);
    } else {
      setFormError(true); // ✅ show error message
    }
  };

  // 👇 auto-hide error once fields are valid
  useEffect(() => {
    if (formError) {
      const results = [
        agencyNameRef.current?.validate(),
        industryIdRef.current?.validate(),
        industryNumberRef.current?.validate(),
        headPhoneRef.current?.validate(),
        headOfficeStreetRef.current?.validate(),
        headOfficeCityRef.current?.validate(),
        headOfficeStateRef.current?.validate(),
        headOfficeZipRef.current?.validate(),
        workLocationRef.current?.validate(),
      ];
      const allValid = results.every((r) => r === true);
      if (allValid) {
        setFormError(false);
      }
    }
  }, [formData, formError]); // runs whenever formData changes

  return (
    <>
      {currentStep === 2 && (
        <>
          <div className="form-step active">
            <h2 className="grid-span-2">
              Step 2 – {formData.position === "HOME" ? "HOME" : "RETAIL"}
            </h2>
            <InputField
              ref={agencyNameRef}
              id="agencyName"
              label="What is the name of your agency?"
              value={formData.agencyName || ""}
              setValue={(val) => setFormData({ ...formData, agencyName: val })}
              validator={validateAgencyName}
              maxLength={50}
              placeHolder="Your agency name"
              gridSpan={true}
            />

            <SelectField
              ref={industryIdRef}
              id="industryId"
              label="Please select which Industry ID your head office uses"
              value={formData.industryId || ""}
              setValue={(val) =>
                setFormData({
                  ...formData,
                  industryId: val,
                  industryNumber: "", // always reset
                })
              }
              validator={validateIndustryId}
              options={industryOptions}
              gridSpan={true}
            />

            {/* Conditional InputField */}
            {formData.industryId && (
              <InputField
                ref={industryNumberRef}
                id="industryNumber"
                label={
                  formData.industryId === "IATA"
                    ? "IATA ID"
                    : formData.industryId === "CLIA"
                    ? "CLIA ID"
                    : "Business Registration Number"
                }
                value={formData.industryNumber || ""}
                setValue={(val) =>
                  setFormData({ ...formData, industryNumber: val })
                }
                validator={validateIndustryNumber}
                maxLength={
                  formData.industryId === "IATA" ||
                  formData.industryId === "CLIA"
                    ? 8
                    : 25
                }
                placeHolder={
                  formData.industryId === "IATA" ||
                  formData.industryId === "CLIA"
                    ? "12345678"
                    : "ABC123XYZ"
                }
                gridSpan={true}
              />
            )}

            <InputField
              ref={headPhoneRef}
              id="headPhone"
              label="Agency Head Office Phone Number"
              value={formData.headPhone}
              setValue={(val) => setFormData({ ...formData, headPhone: val })}
              validator={validateHeadPhone}
              maxLength={30}
              type="tel"
              gridSpan={true}
            />

            <div className="title-sub grid-span-2">
              <p>Please provide Agency Head Office address:</p>
            </div>

            <InputField
              ref={headOfficeStreetRef}
              id="headOfficeStreet"
              label="Head Office Street"
              value={formData.headOfficeStreet || ""}
              setValue={(val) =>
                setFormData({ ...formData, headOfficeStreet: val })
              }
              validator={validateHeadOfficeStreet}
              maxLength={50}
              placeHolder="123 Main St"
            />

            <InputField
              ref={headOfficeCityRef}
              id="headOfficeCity"
              label="Head Office City"
              value={formData.headOfficeCity || ""}
              setValue={(val) =>
                setFormData({ ...formData, headOfficeCity: val })
              }
              validator={validateHeadOfficeCity}
              maxLength={50}
              placeHolder="New York"
            />

            <SelectField
              ref={headOfficeStateRef}
              id="headOfficeState"
              label="Head Office State"
              value={formData.headOfficeState || ""}
              setValue={(val) =>
                setFormData({ ...formData, headOfficeState: val })
              }
              validator={validateHeadOfficeState}
              options={stateOptions}
            />

            <InputField
              ref={headOfficeZipRef}
              id="headOfficeZip"
              label="Head Office Zip/Postal Code"
              value={formData.headOfficeZip || ""}
              setValue={(val) =>
                setFormData({ ...formData, headOfficeZip: val })
              }
              validator={validateHeadOfficeZip}
              maxLength={50}
              placeHolder=""
            />

            <div className="form-column grid-span-2">
              <label htmlFor="headOfficeCountry">Head Office Country</label>
              <div className="input-container">
                <input
                  id="headOfficeCountry"
                  name="headOfficeCountry"
                  type="text"
                  value={formData.headOfficeCountry || ""}
                  readOnly
                />
              </div>
            </div>

            <RadioGroup
              ref={workLocationRef}
              id="workLocation"
              label="Do you work remotely (at a different location) or at your agency’s head office?"
              options={workLocationOptions}
              value={formData.workLocation}
              setValue={(val) =>
                setFormData({
                  ...formData,
                  workLocation: val,
                  ...step3Reset, // reset Step 3 fields
                })
              }
              validator={(val, setError) => {
                if (!val) {
                  setError("Please select an option.");
                  return false;
                }
                return true;
              }}
            />

            <button type="button" className="back-btn btn" onClick={onBack}>
              Back
            </button>
            <button type="button" className="next-btn btn" onClick={handleNext}>
              Next
            </button>

            {formError && (
              <p className="error-input error-submit grid-span-2">
                ⚠️ Please complete all required fields with valid information
                before submitting.
              </p>
            )}
          </div>
        </>
      )}

      {currentStep === 3 && formData.workLocation === "Remotely" && (
        <>
          <StepRemotely
            formData={formData}
            setFormData={setFormData}
            onBack={onBack}
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
          />
        </>
      )}

      {currentStep === 3 && formData.workLocation === "Agency Head Office" && (
        <>
          <StepAgencyHeadOffice
            formData={formData}
            setFormData={setFormData}
            onBack={onBack}
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
          />
        </>
      )}
    </>
  );
}

export default StepHomeAndRetail;
