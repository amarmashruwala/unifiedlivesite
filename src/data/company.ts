// Public, verified information only. Empty values stay hidden.
export const company = {
  legalName: process.env.BUSINESS_LEGAL_NAME?.trim(),
  abn: process.env.BUSINESS_ABN?.trim(),
  phone: process.env.BUSINESS_PHONE?.trim(),
  email: process.env.BUSINESS_EMAIL?.trim(),
  region: process.env.SERVICE_REGION?.trim(),
  location: process.env.BUSINESS_ADDRESS?.trim(),
  linkedin: process.env.BUSINESS_LINKEDIN?.startsWith("https://")
    ? process.env.BUSINESS_LINKEDIN
    : undefined,
};
