export const site = {
  name: "Golf Box",
  domain: "https://golf-box.ca",
  contactEmail: "evanabysshchc@gmail.com",
  socials: {
    instagram: "",
    facebook: ""
  },
  defaultLocale: "en",
  locales: ["en", "fr-CA"] as const,
};

export type Locale = (typeof site.locales)[number];
