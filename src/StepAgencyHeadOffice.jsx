import InputField from "./InputField";
import { useEffect, useRef, useState } from "react";
import TextAreaField from "./TextAreaField";
import { mapFormDataToDE } from "./mapFormDataToDE";
import { API_URL } from "./apiConfig";

function StepAgencyHeadOffice({
  formData,
  setFormData,
  currentStep,
  setCurrentStep,
  onBack,
}) {
  useEffect(() => {
    // Copy head office info only if agency fields are empty
    {
      setFormData({
        ...formData,
        agencyOfficeStreet: formData.headOfficeStreet,
        agencyOfficeCity: formData.headOfficeCity,
        agencyOfficeState: formData.headOfficeState,
        agencyOfficeZip: formData.headOfficeZip,
      });
    }
  }, []); // run only once on Step mount

  const [formError, setFormError] = useState(false);
  const [loading, setLoading] = useState(false);

  const agencyOfficeStreetRef = useRef(null);
  const agencyOfficeCityRef = useRef(null);
  const agencyOfficeStateRef = useRef(null);
  const agencyOfficeZipRef = useRef(null);
  const agencyQuestionsRef = useRef(null);

  const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US ZIP or ZIP+4

  const validateAgencyOfficeStreet = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (trimmed.length > 50) {
      setError("Street can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateAgencyOfficeCity = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (trimmed.length > 50) {
      setError("City can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateAgencyOfficeState = (value, setError, setIsActive) => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("State is required.");
      setIsActive(false);
      return false;
    }
    if (trimmed.length > 50) {
      setError("State can't exceed 50 characters.");
      setIsActive(true);
      return false;
    }

    setError("");
    setIsActive(true);
    return true;
  };

  const validateAgencyOfficeZip = (value, setError, setIsActive) => {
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

  const validateAgencyQuestions = (value, setError, setIsActive) => {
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
      agencyOfficeStreetRef.current?.validate(),
      agencyOfficeCityRef.current?.validate(),
      agencyOfficeStateRef.current?.validate(),
      agencyOfficeZipRef.current?.validate(),
      agencyQuestionsRef.current?.validate(),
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
        agencyOfficeStreetRef.current?.validate(),
        agencyOfficeCityRef.current?.validate(),
        agencyOfficeStateRef.current?.validate(),
        agencyOfficeZipRef.current?.validate(),
        agencyQuestionsRef.current?.validate(),
      ];
      const allValid = results.every((r) => r === true);
      if (allValid) {
        setFormError(false);
      }
    }
  }, [formData, formError]); // runs whenever formData changes

  return (
    <div className="form-step active">
      <h2 className="grid-span-2">Step 3 – Agency Head Office</h2>

      <InputField
        ref={agencyOfficeStreetRef}
        id="agencyOfficeStreet"
        label="Street"
        value={formData.agencyOfficeStreet || ""}
        setValue={(val) =>
          setFormData({ ...formData, agencyOfficeStreet: val })
        }
        validator={validateAgencyOfficeStreet}
        maxLength={50}
        placeHolder="123 Main St"
        readOnly={true}
      />

      <InputField
        ref={agencyOfficeCityRef}
        id="agencyOfficeCity"
        label="City"
        value={formData.agencyOfficeCity || ""}
        setValue={(val) => setFormData({ ...formData, agencyOfficeCity: val })}
        validator={validateAgencyOfficeCity}
        maxLength={50}
        placeHolder="New York"
        readOnly={true}
      />

      <InputField
        ref={agencyOfficeStateRef}
        id="agencyOfficeState"
        label="State"
        value={formData.agencyOfficeState || ""}
        setValue={(val) => setFormData({ ...formData, agencyOfficeState: val })}
        validator={validateAgencyOfficeState}
        maxLength={50}
        placeHolder=""
        readOnly={true}
      />

      <InputField
        ref={agencyOfficeZipRef}
        id="agencyOfficeZip"
        label="Zip/Postal Code"
        value={formData.agencyOfficeZip || ""}
        setValue={(val) => setFormData({ ...formData, agencyOfficeZip: val })}
        validator={validateAgencyOfficeZip}
        maxLength={50}
        placeHolder=""
        readOnly={true}
      />

      <div className="form-column grid-span-2">
        <label htmlFor="agencyOfficeCountry">Country</label>
        <div className="input-container">
          <input
            id="agencyOfficeCountry"
            name="agencyOfficeCountry"
            type="text"
            value={formData.agencyOfficeCountry || ""}
            readOnly
          />
        </div>
      </div>

      <TextAreaField
        ref={agencyQuestionsRef}
        id="agencyQuestions"
        label="Questions or Comments?"
        value={formData.agencyQuestions || ""}
        setValue={(val) => setFormData({ ...formData, agencyQuestions: val })}
        validator={validateAgencyQuestions}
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

export default StepAgencyHeadOffice;
