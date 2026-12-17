import { EMAIL, PHONE_PRIMARY } from "./utils";

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.xrxtechnologies.co.ke/#business",
  name: "XRX Technologies Limited",
  url: "https://www.xrxtechnologies.co.ke/",
  logo: "https://www.xrxtechnologies.co.ke/images/xrx-logo.png",
  slogan: "Smart Solutions. Focused Expertise.",
  email: EMAIL,
  telephone: PHONE_PRIMARY.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Centenary House, 2nd Floor, Ring Road, Westlands",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.2667001,
    longitude: 36.8015556,
  },
  openingHours: "Mo-Fr 08:00-17:00",
};
