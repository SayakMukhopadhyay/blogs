import type { SiteConfig } from "./types";

export const siteConfig = {
  "directory": "sayakm-me",
  "title": "Sayak's Blog",
  "description": "Overengineering everything",
  "locale": "en",
  "timezone": "Asia/Kolkata",
  "accentColor": "#e3c859",
  "logo": "/content/images/2021/10/blog-logo-1.png",
  "icon": "/content/images/2021/10/blog-logo.png",
  "coverImage": "/content/images/2021/09/josh-redd-u_RiRTA_TtY-unsplash.jpg",
  "deploymentOrigin": null,
  "routePolicy": "legacy-root",
  "author": {
    "name": "Sayak Mukhopadhyay",
    "slug": "sayak",
    "bio": "Developer, engineer, running after the next shiny piece of technology",
    "location": "Kolkata, India",
    "profileImage": "/content/images/2024/02/Self_manali.jpg",
    "coverImage": "/content/images/2024/02/IMG_20220601_122440.jpg",
    "website": null,
    "twitter": "@defineSayak"
  },
  "navigation": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Uses",
      "pageSlug": "uses"
    },
    {
      "label": "About Me",
      "pageSlug": "about-me"
    },
    {
      "label": "GitHub",
      "href": "https://github.com/SayakMukhopadhyay"
    },
    {
      "label": "LinkedIn",
      "href": "https://www.linkedin.com/in/sayak-mukhopadhyay-90852790/"
    }
  ],
  "additionalFiles": [
    "2026/01/Sayak-Mukhopadhyay---Platform-Engineer.pdf",
    "2026/01/Platform-Engineer-Simple.pdf"
  ],
  "forceDraftPages": [
    "about"
  ]
} as const satisfies SiteConfig;
