import { useState, useRef, useEffect } from "react";
import InputField from "./InputField";
import RadioGroup from "./RadioGroup";
import StepHomeAndRetail from "./StepHomeAndRetail";
import StepOnline from "./StepOnline";
import SuccessPage from "./SuccessPage";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    headPhone: "",
    headOfficeCountry: "United States",
    remoteOfficeCountry: "United States",
    agencyOfficeCountry: "United States",
    remoteAgencyName: "",
  });

  const [formError, setFormError] = useState(false);

  const step2Reset = {
    agencyName: "",
    industryId: "",
    industryNumber: "",
    headPhone: "",
    headOfficeStreet: "",
    headOfficeCity: "",
    headOfficeState: "",
    headOfficeZip: "",
    workLocation: "",
  };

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

  const stepOnlineReset = {
    agencyName: "",
    headPhone: "",
    industryId: "",
    industryNumber: "",
    headOfficeStreet: "",
    headOfficeCity: "",
    headOfficeState: "",
    headOfficeZip: "",
    headOfficeCountry: "United States", // default if needed

    affiliation: "",
    affiliationOther: "",

    agencyRole: "",
    agencyAdminEmail: "",
    agencyFinanceEmail: "",
    agencyQuestions: "",
  };

  const [currentStep, setCurrentStep] = useState(1);

  // refs
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const positionRef = useRef(null);

  const lettersOnlyRegex = /^[A-Za-zÀ-ž\s'-]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+1\s?(?:\d\s?){1,29}$/;

  function validateFirstName(value, setError, setIsActive) {
    const trimmed = value.trim();
    if (!trimmed) {
      setError("First name is required.");
      setIsActive(false);
      return false;
    }
    if (!lettersOnlyRegex.test(trimmed)) {
      setError("Please enter a valid first name (letters only).");
      setIsActive(true);
      return false;
    }
    if (trimmed.length > 30) {
      setError("Can't be longer than 30 characters.");
      setIsActive(true);
      return false;
    }
    setIsActive(true);
    setError("");
    return true;
  }

  function validateLastName(value, setError, setIsActive) {
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Last name is required.");
      setIsActive(false);
      return false;
    }
    if (!lettersOnlyRegex.test(trimmed)) {
      setError("Please enter a valid last name (letters only).");
      setIsActive(true);
      return false;
    }
    if (trimmed.length > 30) {
      setError("Can't be longer than 30 characters.");
      setIsActive(true);
      return false;
    }
    setIsActive(true);
    setError("");
    return true;
  }

  function validateEmail(value, setError, setIsActive) {
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Email address is required.");
      setIsActive(false);
      return false;
    }
    if (!emailRegex.test(trimmed)) {
      setError("Please enter a valid email address.");
      setIsActive(true);
      return false;
    }
    setIsActive(true);
    setError("");
    return true;
  }

  function validatePhone(value, setError, setIsActive) {
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Direct phone number is required.");
      setIsActive(false);
      return false;
    }

    // Regex: must start with +1 followed by exactly 10 digits
    const phoneRegex = /^\d{10}$/;

    if (!phoneRegex.test(trimmed)) {
      setError(
        "Phone number must contain exactly 10 digits (no spaces or dashes)."
      );
      setIsActive(true);
      return false;
    }

    setIsActive(true);
    setError("");
    return true;
  }

  const positionOptions = [
    {
      value: "Independent Contractor",
      label:
        "Independent Contractor/Affiliate Through Host or Franchise Agency",
      category: "Home",
    },
    {
      value: "Employee",
      label: "Employee of an Agency",
      category: "Retail",
    },
    {
      value: "Owner",
      label: "Agency Owners/Managers/Franchisees (Register A New Agency)",
      category: "Online",
    },
  ];

  const handleNext = () => {
    const results = [
      firstNameRef.current?.validate(),
      lastNameRef.current?.validate(),
      emailRef.current?.validate(),
      phoneRef.current?.validate(),
      positionRef.current?.validate(),
    ];

    const allValid = results.every((r) => r === true);

    if (allValid) {
      setFormError(false); // ✅ hide error
      setCurrentStep((prev) => prev + 1);
    } else {
      setFormError(true); // ✅ show error message
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  // inside your App component
  useEffect(() => {
    // Scroll to top smoothly when step changes
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentStep]);

  // 👇 auto-hide error once fields are valid
  useEffect(() => {
    if (formError) {
      const results = [
        firstNameRef.current?.validate?.(),
        lastNameRef.current?.validate?.(),
        emailRef.current?.validate?.(),
        phoneRef.current?.validate?.(),
        positionRef.current?.validate?.(),
      ];
      const allValid = results.every((r) => r === true);
      if (allValid) {
        setFormError(false);
      }
    }
  }, [formData, formError]); // runs whenever formData changes

  if (currentStep === "success") {
    return <SuccessPage />;
  }

  return (
    <div>
      <section className="form-container">
        <p className="main--text">
          <span className="span-required">*</span>Indicates required question
        </p>
        <form className="form" action="" method="POST">
          {currentStep === 1 && (
            <div className="form-step active">
              <InputField
                ref={firstNameRef}
                id="firstName"
                label="First Name"
                value={formData.firstName}
                setValue={(val) => setFormData({ ...formData, firstName: val })}
                validator={validateFirstName}
                maxLength={30}
                autoComplete="given-name"
                placeHolder="Jon"
              />
              <InputField
                ref={lastNameRef}
                id="lastName"
                label="Last Name"
                value={formData.lastName}
                setValue={(val) => setFormData({ ...formData, lastName: val })}
                validator={validateLastName}
                maxLength={30}
                autoComplete="family-name"
                placeHolder="Doe"
              />
              <InputField
                ref={emailRef}
                id="email"
                label="Email"
                value={formData.email}
                setValue={(val) => setFormData({ ...formData, email: val })}
                validator={validateEmail}
                maxLength={50}
                autoComplete="email"
                placeHolder="jon@example.com"
                type="email"
              />
              <InputField
                ref={phoneRef}
                id="phone"
                label="Direct Phone Number"
                value={formData.phone}
                setValue={(val) => setFormData({ ...formData, phone: val })}
                validator={validatePhone}
                maxLength={30}
                autoComplete="phone"
                type="tel"
              />
              <RadioGroup
                ref={positionRef}
                id="position"
                label="What best describes your position within the agency?"
                options={positionOptions}
                value={formData.position}
                setValue={(val) =>
                  setFormData({
                    ...formData,
                    position: val,
                    ...step2Reset, // reset step 2 fields
                    ...step3Reset,
                    ...stepOnlineReset, // reset step 3 fields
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
              <button
                type="button"
                className="next-btn btn"
                onClick={handleNext}
              >
                Next
              </button>
              {formError && (
                <p className="error-input error-submit grid-span-2">
                  ⚠️ Please complete all required fields with valid information
                  before submitting.
                </p>
              )}
            </div>
          )}
          {currentStep !== 1 &&
            (formData.position === "Home" ||
              formData.position === "Retail") && (
              <StepHomeAndRetail
                formData={formData}
                setFormData={setFormData}
                onBack={handleBack}
                setCurrentStep={setCurrentStep}
                currentStep={currentStep}
              />
            )}

          {currentStep !== 1 && formData.position === "Online" && (
            <StepOnline
              formData={formData}
              setFormData={setFormData}
              onBack={handleBack}
              setCurrentStep={setCurrentStep}
              currentStep={currentStep}
            />
          )}

          <div>
            <br />
            <hr />
            <p className="footer-bottom">
              ©G Adventures 2025. 19 Charlotte St, Toronto, Ontario,{" "}
              <br className="mbl-hide" />
              Canada, M5V&nbsp;2H5
              <br />
              <br />
              <a
                href="https://www.gadventures.com/terms-conditions/privacy/"
                target="_blank"
              >
                View our Privacy&nbsp;Policy
              </a>
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}

export default App;
