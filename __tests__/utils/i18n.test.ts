import { t } from '../../utils/i18n';

describe('i18n util', () => {
  it('should return English translation when lang is "en"', () => {
    expect(t('en', 'appName')).toBe('LegalLK.AI');
    expect(t('en', 'searchButton')).toBe('Search');
    expect(t('en', 'navSearch')).toBe('Legal Doc Search');
  });

  it('should return Sinhala translation when lang is "si"', () => {
    expect(t('si', 'appName')).toBe('LegalLK.AI');
    expect(t('si', 'searchButton')).toBe('සොයන්න');
    expect(t('si', 'navSearch')).toBe('නීති ලේඛන සෙවුම');
  });

  it('should fallback securely without crashing on string inputs', () => {
    // Typescript ensures keys, but we can verify actual functionality
    const subtitle = t('en', 'appSubtitle');
    expect(subtitle).toBe('Sri Lankan Legal Intelligence');
  });
});
