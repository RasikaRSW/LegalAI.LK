export type Language = 'en' | 'si';

export const translations = {
  en: {
    appName: 'LegalLK.AI',
    appSubtitle: 'Sri Lankan Legal Intelligence',
    heroDescription: 'Get instant, citation-backed answers to your Sri Lankan legal questions. Powered by AI, grounded in law.',
    searchPlaceholder: 'Ask your legal question here...',
    searchButton: 'Search',
    searching: 'Analyzing legal documents...',
    sources: 'Sources & Citations',
    results: 'Legal Analysis',
    trySearching: 'Try: "What are tenant rights in Sri Lanka?" or "මුදල් නීතිය"',
    poweredBy: 'Powered by AI · Grounded in Sri Lankan Law',
    navHome: 'Home',
    navSearch: 'Legal Doc Search',
    navDocuments: 'Documents',
    langToggle: 'සිං',
    disclaimer: 'This is an AI-powered legal information tool. It does not constitute legal advice. Always consult a qualified lawyer for legal matters.',
  },
  si: {
    appName: 'LegalLK.AI',
    appSubtitle: 'ශ්‍රී ලාංකික නීති බුද්ධිය',
    heroDescription: 'ඔබේ ශ්‍රී ලාංකික නීතිමය ප්‍රශ්නවලට ක්ෂණික, උපුටා දැක්වීම් සහිත පිළිතුරු ලබා ගන්න. AI මගින් බල ගැන්වුණු, නීතියේ පදනම් වූ.',
    searchPlaceholder: 'ඔබේ නීතිමය ප්‍රශ්නය මෙහි අසන්න...',
    searchButton: 'සොයන්න',
    searching: 'නීති ලේඛන විශ්ලේෂණය කරමින්...',
    sources: 'මූලාශ්‍ර සහ උපුටා දැක්වීම්',
    results: 'නීතිමය විශ්ලේෂණය',
    trySearching: 'උත්සාහ කරන්න: "කුලී නිවැසියන්ගේ අයිතිවාසිකම්" හෝ "tenant rights in Sri Lanka"',
    poweredBy: 'AI මගින් බල ගැන්වුණු · ශ්‍රී ලාංකික නීතියේ පදනම් වූ',
    navHome: 'මුල් පිටුව',
    navSearch: 'නීති ලේඛන සෙවුම',
    navDocuments: 'ලේඛන',
    langToggle: 'EN',
    disclaimer: 'මෙය AI-බලගැන්වූ නීති තොරතුරු මෙවලමකි. මෙය නීතිමය උපදෙස් නොවේ. නීතිමය කටයුතු සඳහා සුදුසුකම් ලත් නීතිඥයෙකුගෙන් උපදෙස් ලබා ගන්න.',
  },
} as const;

export function t(lang: Language, key: keyof typeof translations.en): string {
  return translations[lang][key];
}
