import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            "pNF": "Page not found",
            "rHome": "Return to home page",
            "linkedin_link": "https://www.linkedin.com/in/damien-deryck/?locale=en-US",
            "github_link": "https://github.com/damienderyck",
            "x_link": "https://x.com/Damien_deRyck",
            "CV": "resume.pdf",
            "position": "Computer Science student @ ",
            "BSA": "Committee Member @ ",
            "BSALink": "https://bsaepfl.ch",
            "EPFLLink": "https://www.epfl.ch/en",
            "mEM": "my email",
            "mCV": "my cv",
            "mIN": "my linkedin",
            "mGH": "my github",
            "mX": "my X/Twitter",
            "mPR": "my projects",
        }
    },
    fr: {
        translation: {
            "pNF": "Page non trouvée",
            "rHome": "Retourner à la page d'accueil",
            "linkedin_link": "https://www.linkedin.com/in/damien-deryck/?locale=fr-FR",
            "github_link": "https://www.github.com/damienderyck/",
            "x_link": "https://x.com/Damien_deRyck/",
            "CV": "cv.pdf",
            "position": "Étudiant en informatique à l'",
            "BSA": "Membre du comité à la ",
            "EPFLLink": "https://www.epfl.ch/fr",
            "BSALink": "https://bsaepfl.ch",
            "mEM": "mon email",
            "mCV": "mon cv",
            "mIN": "mon linkedin",
            "mGH": "mon github",
            "mX": "mon X/Twitter",
            "mPR": "mes projets",
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;