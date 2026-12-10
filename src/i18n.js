import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    ar: {
        translation: {
            home: "الرئيسية",
            nominate: "الترشيح",
            feedback: "الفيدباك",
            opinion: "توقع رأيه",
            invitation: "الدعوة الجاهزة",
            startNomination: "ابدأ الترشيح",
            heroTitle: "إنت جربت...",
            heroSubtitle: "مين لازم يجرب بعدك؟",
            description: "اختار شخص بتعرفه، وخليه يكتشف إذا فعلاً..."
        }
    },

    en: {
        translation: {
            home: "Home",
            nominate: "Nominate",
            feedback: "Feedback",
            opinion: "Predict Their Opinion",
            invitation: "Ready Invitation",
            startNomination: "Start Nomination",
            heroTitle: "You've Tried It...",
            heroSubtitle: "Who Should Try It Next?",
            description: "Choose someone you know and let them discover..."
        }
    }
};

i18n.use(initReactI18next).init({
    resources,
    lng: "ar",
    fallbackLng: "ar",
    interpolation: {
        escapeValue: false
    }
});

export default i18n;