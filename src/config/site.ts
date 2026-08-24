import type { SiteConfig } from "./types";

export const siteConfig = {
  "directory": "garudkarmadei-blog",
  "title": "Garud Karmadei",
  "description": "The diary of Garud",
  "locale": "en",
  "timezone": "Asia/Kolkata",
  "accentColor": "#22ff4d",
  "logo": "/content/images/2024/06/ED-Avatar-v2-xbox-1.png",
  "icon": "/content/images/2024/06/ED-Avatar-v2-xbox-2.png",
  "coverImage": "/content/images/2024/06/1995520_20240619130636_1.png",
  "deploymentOrigin": null,
  "routePolicy": "legacy-root",
  "author": {
    "name": "Garud Karmadei",
    "slug": "garud",
    "bio": null,
    "location": "Nones, Innis Galia, Danu",
    "profileImage": "/content/images/2024/06/Screenshot_3.png",
    "coverImage": null,
    "website": "https://sayakm.me",
    "twitter": null
  },
  "navigation": [
    {
      "label": "Home",
      "href": "/"
    }
  ],
  "additionalFiles": [],
  "forceDraftPages": [
    "about"
  ]
} as const satisfies SiteConfig;
