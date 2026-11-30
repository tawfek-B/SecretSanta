import { useState, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { US, SA, DE, GR, ES, IE, CN, JP, KR, SE, FI, PL, RU, PT, NL, TR, IR, PK, TH, IT, FR, VN, IN, ID, MY, RO, UA, NO, DK, CZ, HU, BG } from "country-flag-icons/react/3x2";
import React from "react";

const FlagComponents = {
    en: US,
    ar: SA,
    de: DE,
    el: GR,
    es: ES,
    ga: IE,
    zh: CN,
    ja: JP,
    ko: KR,
    sv: SE,
    fi: FI,
    pl: PL,
    ru: RU,
    tr: TR,
    fa: IR,
    pt: PT,
    nl: NL,
    ur: PK,
    th: TH,
    it: IT,
    fr: FR,
    vi: VN,
    hi: IN,
    id: ID,
    ms: MY,
    ro: RO,
    uk: UA,
    no: NO,
    da: DK,
    cs: CZ,
    hu: HU,
    bg: BG
};

const languages = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
    { code: "zh", label: "中文" },
    { code: "fr", label: "Français" },
    { code: "de", label: "Deutsch" },
    { code: "es", label: "Español" },
    { code: "pt", label: "Português" },
    { code: "it", label: "Italiano" },
    { code: "nl", label: "Nederlands" },
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "pl", label: "Polski" },
    { code: "cs", label: "Čeština" },
    { code: "hu", label: "Magyar" },
    { code: "bg", label: "Magyar" },
    { code: "ro", label: "Română" },
    { code: "tr", label: "Türkçe" },
    { code: "vi", label: "Tiếng Việt" },
    { code: "th", label: "ไทย" },
    { code: "id", label: "Bahasa Indonesia" },
    { code: "ms", label: "Bahasa Melayu" },
    { code: "hi", label: "हिन्दी" },
    { code: "ja", label: "日本語" },
    { code: "ko", label: "한국어" },
    { code: "sv", label: "Svenska" },
    { code: "no", label: "Norsk" },
    { code: "da", label: "Dansk" },
    { code: "fi", label: "Suomi" },
    { code: "el", label: "Ελληνικά" },
    { code: "ga", label: "Gaeilge" },
    { code: "fa", label: "فارسی" },
    { code: "ur", label: "اردو" },

    { code: "hv", label: "Ēdys Valyrio", emoji: "🐉" },
    { code: "dt", label: "Lekh Dothraki", emoji: "🐎" },
    { code: "ef", label: "ᚱᚢᚾᚨᛦ ᚠᚢᚦᚨᚱᚲ", emoji: "ᛟ" },
    { code: "sga", label: "𐰢╎リᓝᓵ∷ᔑ⎓ℸ", emoji: "⛏️" },
    { code: "gs", label: "☟︎✌︎💧︎❄︎☜︎☼︎", emoji: "👁️" },
];

function LanguageSwitcher({ panel, hover }) {
    const { i18n, t } = useTranslation();
    const [open, setOpen] = useState(false);

    const current = languages.find((l) => l.code === i18n.language) || languages[0];
    const CurrentFlag = FlagComponents[current.code];

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        if (open) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition ${panel} ${hover}`}
            >
                {CurrentFlag ? (
                    <CurrentFlag className="w-5 h-auto rounded-sm shadow-sm" title={current.label} />
                ) : (
                    <span className="text-base leading-none">{current.emoji}</span>
                )}
                <span className="text-sm font-medium hidden sm:inline text-black dark:text-white">{current.label}</span>
                <ChevronDown className="w-4 h-4" />
            </button>

            {open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />

                    <div
                        className={`relative w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden ${panel}`}
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-semibold text-black dark:text-white">
                                {t("language") || "Select Language"}
                            </h3>
                            <button
                                onClick={() => setOpen(false)}
                                className={`p-1.5 rounded-lg transition ${hover}`}
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {languages.map((lang) => {
                                const Flag = FlagComponents[lang.code];
                                const isActive = lang.code === i18n.language;

                                return (
                                    <React.Fragment key={lang.code}>
                                        <button
                                            onClick={() => {
                                                i18n.changeLanguage(lang.code);
                                                localStorage.setItem("language", lang.code);
                                                setOpen(false);
                                            }}
                                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-left text-sm transition ${hover} ${isActive ? "bg-blue-500/15 text-blue-500 font-medium ring-1 ring-blue-500/30" : ""
                                                } ${lang.code === 'hv' ? 'col-start-1' : ''}`}
                                        >
                                            {Flag ? (
                                                <Flag className="w-6 h-auto rounded-sm shadow-sm shrink-0" title={lang.label} />
                                            ) : (
                                                <span className="text-lg w-6 text-center shrink-0">{lang.emoji}</span>
                                            )}
                                            <span className="truncate text-black dark:text-white">{lang.label}</span>
                                        </button>

                                        {/* Inserts a hidden layout-breaker that pushes subsequent items to a new row */}
                                        {(lang.code === 'ur' || lang.label?.toLowerCase() === 'urdu') && (
                                            <div className="col-span-2 sm:col-span-4 h-20" aria-hidden="true" />
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>


                    </div>
                </div>
            )}
        </>
    );
}

export default LanguageSwitcher;