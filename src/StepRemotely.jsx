import InputField from "./InputField";
import { useEffect, useRef, useState } from "react";
import TextAreaField from "./TextAreaField";
import { mapFormDataToDE } from "./mapFormDataToDE";
import SelectField from "./SelectField";
import { API_URL } from "./apiConfig";

function StepRemotely({
  formData,
  setFormData,
  currentStep,
  setCurrentStep,
  onBack,
}) {
  const [formError, setFormError] = useState(false);
  const [loading, setLoading] = useState(false);

  const remoteAgencyNameRef = useRef(null);
  const remoteOfficeStreetRef = useRef(null);
  const remoteOfficeCityRef = useRef(null);
  const remoteOfficeStateRef = useRef(null);
  const remoteOfficeZipRef = useRef(null);
  const remoteQuestionsRef = useRef(null);

  // ✅ Regex: allows letters, numbers, spaces, apostrophes, dashes
  const alphaNumericRegex = /^[A-Za-z0-9\s'-]*$/;
  const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US ZIP or ZIP+4

  const validateRemoteAgencyName = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!alphaNumericRegex.test(trimmed)) {
      setError("Agency name can only contain letters and numbers.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateRemoteOfficeStreet = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    const streetRegex = /^[A-Za-z0-9\s,#.-]+$/;

    if (!trimmed) {
      setError("Street is required.");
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
        "Street can only contain letters, numbers, spaces, commas, hyphens, #, and periods."
      );
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateRemoteOfficeCity = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    const cityRegex = /^[A-Za-zÀ-ž\s]+$/; // only letters and spaces

    if (!trimmed) {
      setError("City is required.");
      setIsActive(false);
      return false;
    }

    if (trimmed.length > 50) {
      setError("City can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    if (!cityRegex.test(trimmed)) {
      setError("City can only contain letters and spaces.");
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

  const validateRemoteOfficeState = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("State is required.");
      setIsActive(false);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateRemoteOfficeZip = (value, setError, setIsActive) => {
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

  const validateRemoteQuestions = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (trimmed.length > 1000) {
      setError("Questions can't exceed 1000 characters.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  // Handling next and validation
  const handleSubmit = async () => {
    const results = [
      remoteAgencyNameRef.current?.validate(),
      remoteOfficeStreetRef.current?.validate(),
      remoteOfficeCityRef.current?.validate(),
      remoteOfficeStateRef.current?.validate(),
      remoteOfficeZipRef.current?.validate(),
      remoteQuestionsRef.current?.validate(),
    ];
    const allValid = results.every((r) => r === true);

    if (allValid) {
      setFormError(false);
      setLoading(true); // 👈 start loading

      const mappedData = mapFormDataToDE(formData);

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(mappedData),
        });

        const result = await response.json();
        console.log("API Response:", result);

        if (result.status === 200) {
          setCurrentStep("success");
        } else {
          alert(
            "⚠️ Something went wrong: Please reach out to the GPS team at usagps@gadventures.com"
          );
        }
      } catch (err) {
        console.error("API Error:", err);
        alert("❌ Failed to submit. Please try again later.");
      } finally {
        setLoading(false); // 👈 stop loading
      }
    } else {
      setFormError(true);
    }
  };

  // 👇 auto-hide error once fields are valid
  useEffect(() => {
    if (formError) {
      const results = [
        remoteAgencyNameRef.current?.validate(),
        remoteOfficeStreetRef.current?.validate(),
        remoteOfficeCityRef.current?.validate(),
        remoteOfficeStateRef.current?.validate(),
        remoteOfficeZipRef.current?.validate(),
        remoteQuestionsRef.current?.validate(),
      ];
      const allValid = results.every((r) => r === true);
      if (allValid) {
        setFormError(false);
      }
    }
  }, [formData, formError]); // runs whenever formData changes

  return (
    <div className="form-step active">
      <h2 className="grid-span-2">Step 3 – Remotely</h2>
      <InputField
        ref={remoteAgencyNameRef}
        id="remoteAgencyName"
        label="Agency Name if different from Head Office (DBA or LLC)"
        value={formData.remoteAgencyName || ""}
        setValue={(val) => setFormData({ ...formData, remoteAgencyName: val })}
        validator={validateRemoteAgencyName}
        maxLength={50}
        placeHolder="Your remote agency name"
        isRequired={false}
        gridSpan={true}
      />

      <div className="title-sub grid-span-2">
        <p>Please provide your Local / Remote address:</p>
      </div>

      <InputField
        ref={remoteOfficeStreetRef}
        id="remoteOfficeStreet"
        label="Street"
        value={formData.remoteOfficeStreet || ""}
        setValue={(val) =>
          setFormData({ ...formData, remoteOfficeStreet: val })
        }
        validator={validateRemoteOfficeStreet}
        maxLength={50}
        placeHolder="123 Main St"
      />

      <InputField
        ref={remoteOfficeCityRef}
        id="remoteOfficeCity"
        label="City"
        value={formData.remoteOfficeCity || ""}
        setValue={(val) => setFormData({ ...formData, remoteOfficeCity: val })}
        validator={validateRemoteOfficeCity}
        maxLength={50}
        placeHolder="New York"
      />

      <SelectField
        ref={remoteOfficeStateRef}
        id="remoteOfficeState"
        label="State"
        value={formData.remoteOfficeState || ""}
        setValue={(val) => setFormData({ ...formData, remoteOfficeState: val })}
        validator={validateRemoteOfficeState}
        options={stateOptions}
      />

      <InputField
        ref={remoteOfficeZipRef}
        id="remoteOfficeZip"
        label="Zip/Postal Code"
        value={formData.remoteOfficeZip || ""}
        setValue={(val) => setFormData({ ...formData, remoteOfficeZip: val })}
        validator={validateRemoteOfficeZip}
        maxLength={50}
        placeHolder=""
      />

      <div className="form-column grid-span-2">
        <label htmlFor="remoteOfficeCountry">Country</label>
        <div className="input-container">
          <input
            id="remoteOfficeCountry"
            name="remoteOfficeCountry"
            type="text"
            value={formData.remoteOfficeCountry || ""}
            readOnly
          />
        </div>
      </div>

      <TextAreaField
        ref={remoteQuestionsRef}
        id="remoteQuestions"
        label="Questions or Comments?"
        value={formData.remoteQuestions || ""}
        setValue={(val) => setFormData({ ...formData, remoteQuestions: val })}
        validator={validateRemoteQuestions}
        maxLength={1000}
        placeHolder=""
        isRequired={false}
        gridSpan={true}
      />

      <button
        type="button"
        className="back-btn btn"
        onClick={onBack}
        disabled={loading}
      >
        Back
      </button>
      <button
        type="button"
        className="next-btn btn"
        onClick={handleSubmit}
        disabled={loading} // 👈 disable while loading
      >
        {loading ? (
          <span className="flex items-center justify-center">
            Submit <span className="loader ml-2"></span> {/* 👈 spinner */}
          </span>
        ) : (
          "Submit"
        )}
      </button>

      {formError && (
        <p className="error-input error-submit grid-span-2">
          ⚠️ Please complete all required fields with valid information before
          submitting.
        </p>
      )}
    </div>
  );
}

export default StepRemotely;
