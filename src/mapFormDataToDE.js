export function mapFormDataToDE(formData) {
  return {
    // ===== Agent / Contact =====
    FirstName: formData.firstName?.trim() || "",
    LastName: formData.lastName?.trim() || "",
    Email: formData.email?.trim() || "",
    Agent_Phone_Primary__c: formData.phone?.trim() || "",

    // ===== Agency =====
    Company:
      formData.agencyName?.trim() || formData.remoteAgencyName?.trim() || "",
    Agency_Category__c: formData.position || "",

    // ===== Industry IDs =====
    Business_Registration_Number__c:
      formData.industryId === "BUSINESS_TAX" || formData.industryId === "OTHER"
        ? formData.industryNumber?.trim()
        : "",
    CLIA_ID__c:
      formData.industryId === "CLIA" ? formData.industryNumber?.trim() : "",
    IATA_ID__c:
      formData.industryId === "IATA" ? formData.industryNumber?.trim() : "",

    // ===== Head Office =====
    Phone_Primary__c: formData.headPhone?.trim() || "",

    Street:
      formData.remoteOfficeStreet?.trim() ||
      formData.headOfficeStreet?.trim() ||
      "",
    City:
      formData.remoteOfficeCity?.trim() ||
      formData.headOfficeCity?.trim() ||
      "",
    State:
      formData.remoteOfficeState?.trim() ||
      formData.headOfficeState?.trim() ||
      "",
    PostalCode:
      formData.remoteOfficeZip?.trim() || formData.headOfficeZip?.trim() || "",
    Country:
      formData?.remoteOfficeCountry?.trim() ||
      formData?.headOfficeCountry?.trim() ||
      "United States",

    // ===== Remote Office (if applicable) =====
    Additional_Street__c:
      formData.workLocation === "Remotely"
        ? formData.headOfficeStreet?.trim()
        : formData.remoteOfficeStreet?.trim() || "",
    Additional_City__c:
      formData.workLocation === "Remotely"
        ? formData.headOfficeCity?.trim()
        : formData.remoteOfficeCity?.trim() || "",
    Additional_State_Province__c:
      formData.workLocation === "Remotely"
        ? formData.headOfficeState?.trim()
        : formData.remoteOfficeState?.trim() || "",
    Additional_Zip_Postal_Code__c:
      formData.workLocation === "Remotely"
        ? formData.headOfficeZip?.trim()
        : formData.remoteOfficeZip?.trim() || "",
    Additional_Country__c:
      formData.workLocation === "Remotely"
        ? formData?.headOfficeCountry?.trim()
        : formData.remoteOfficeCountry || "United States",

    // ===== Agency Office (for new Agency flow) =====
    // (if agency owners/managers are registering a new agency)
    Office_Public_Phone__c: formData.headPhone?.trim() || "",
    Number_2__c: formData.headPhone?.trim() || "",

    // ===== Emails =====
    Agency_Email__c: formData.agencyAdminEmail?.trim() || "",

    // ===== Affiliation =====
    Registration_Suggested_Agency_Chain__c:
      formData.affiliationOther?.trim() || formData.affiliation?.trim() || "",

    // ===== Role / Title =====
    Agent_Title__c: "",
    Role__c:
      formData.agencyRole === "Manager"
        ? "Store Manager"
        : formData.agencyRole === "Owner"
        ? "Store Manager"
        : formData.agencyRole === "Agent"
        ? "Agent User"
        : formData.agencyRole === "Other"
        ? "Agent User"
        : formData.position === "Home"
        ? "Store Manager"
        : formData.position === "Retail"
        ? "Agent User"
        : "",

    // ⚡ Finance email not in DE yet (commented so you can add DE field later if needed)
    // AgencyFinanceEmail: formData.agencyFinanceEmail?.trim() || "",
  };
}
