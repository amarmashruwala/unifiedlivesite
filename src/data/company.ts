// Public contact details shared by pages, email links and structured data.
export const company = {
  legalName: process.env.BUSINESS_LEGAL_NAME?.trim(),
  abn: process.env.BUSINESS_ABN?.trim(),
  phone: process.env.BUSINESS_PHONE?.trim(),
  email: process.env.BUSINESS_EMAIL?.trim() || "support@unifiedlive.co",
  offices: [
    {
      city: "Sydney",
      country: "Australia",
      countryCode: "AU",
      street: ["1 Reid Avenue"],
      locality: "Westmead",
      state: "NSW",
      postcode: "2145",
      zone: "Australia/Sydney",
    },
    {
      city: "Mumbai",
      country: "India",
      countryCode: "IN",
      street: ["4th Floor Shreyas Building", "Madame Cama Road"],
      locality: "Mumbai",
      state: "",
      postcode: "400020",
      zone: "Asia/Kolkata",
    },
  ],
  linkedin: process.env.BUSINESS_LINKEDIN?.startsWith("https://")
    ? process.env.BUSINESS_LINKEDIN
    : undefined,
};
