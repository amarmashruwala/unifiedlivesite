import { z } from "zod";
export const fields = [
  "First name",
  "Last name",
  "Company",
  "Business email",
  "Phone (optional)",
  "Country or region",
  "Area of interest",
  "Project type",
  "Locations (optional)",
  "Timeframe (optional)",
  "Project description",
  "Privacy acknowledgement",
];
const required = z.string().trim().min(1).max(160);
export const schema = z.object({
  first: required,
  last: required,
  company: required,
  email: z.email().max(254),
  phone: z.string().max(50),
  country: required,
  interest: required,
  project: required,
  locations: z.string().max(60),
  timeframe: z.string().max(100),
  message: z.string().trim().min(10).max(4000),
  privacy: z.literal("on"),
  website: z.literal(""),
});
