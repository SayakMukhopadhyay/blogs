export const mediaLicenseUrl = 'https://creativecommons.org/licenses/by/4.0/';
export const writingLicenseUrl = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';

const licenses: Record<string, { label: string; name: string; symbols?: string }> = {
  [mediaLicenseUrl]: {
    label: 'CC BY 4.0',
    name: 'Creative Commons Attribution 4.0 International',
    symbols: '🅭 🅯',
  },
  [writingLicenseUrl]: {
    label: 'CC BY-NC-ND 4.0',
    name: 'Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International',
    symbols: '🅭 🅯 🄏 ⊜',
  },
  'https://unsplash.com/license': {
    label: 'Unsplash License',
    name: 'Unsplash License',
  },
};

export function getLicenseLabel(url: string) {
  return licenses[url] ?? { label: 'License', name: 'Image license' };
}
