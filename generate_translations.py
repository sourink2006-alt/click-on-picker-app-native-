import json
import os

translations = {
    "English": {
        "dashboard": "Dashboard",
        "orders": "Orders",
        "earnings": "Earnings",
        "alerts": "Alerts",
        "profile": "Profile",
        "hi": "Hi",
        "youAreOnline": "You're Online",
        "youAreOffline": "You're Offline",
        "waitingForOrders": "Waiting for new orders...",
        "goOnlineToReceive": "Go online to receive orders",
        "youAreOfflineDesc": "Go online to start receiving picking orders and earn money today.",
        "waitingAdmin": "You are online. Wait for the admin to assign an order to you.",
        "scanAdminQR": "Scan Admin QR",
        "scanAdminQRDesc": "Scan the QR on the admin dashboard to load order details.",
        "personalDetails": "Personal Details",
        "bankAndKyc": "Bank & KYC",
        "supportAndSettings": "Support & Settings",
        "edit": "Edit",
        "appSettings": "App Settings",
        "legal": "Legal",
        "logout": "Log Out",
        "language": "Language",
        "pushNotifications": "Push Notifications",
        "termsOfService": "Terms of Service",
        "privacyPolicy": "Privacy Policy"
    },
    "Hindi": {
        "dashboard": "डैशबोर्ड",
        "orders": "ऑर्डर",
        "earnings": "कमाई",
        "alerts": "अलर्ट",
        "profile": "प्रोफ़ाइल",
        "hi": "नमस्ते",
        "youAreOnline": "आप ऑनलाइन हैं",
        "youAreOffline": "आप ऑफ़लाइन हैं",
        "waitingForOrders": "नए ऑर्डर की प्रतीक्षा में...",
        "goOnlineToReceive": "ऑर्डर प्राप्त करने के लिए ऑनलाइन जाएं",
        "youAreOfflineDesc": "पिकिंग ऑर्डर प्राप्त करना शुरू करने और आज पैसे कमाने के लिए ऑनलाइन जाएं।",
        "waitingAdmin": "आप ऑनलाइन हैं। एडमिन द्वारा आपको ऑर्डर असाइन करने की प्रतीक्षा करें।",
        "scanAdminQR": "एडमिन QR स्कैन करें",
        "scanAdminQRDesc": "ऑर्डर विवरण लोड करने के लिए एडमिन डैशबोर्ड पर QR स्कैन करें।",
        "personalDetails": "व्यक्तिगत विवरण",
        "bankAndKyc": "बैंक और KYC",
        "supportAndSettings": "सहायता और सेटिंग्स",
        "edit": "संपादित करें",
        "appSettings": "ऐप सेटिंग्स",
        "legal": "कानूनी",
        "logout": "लॉग आउट",
        "language": "भाषा",
        "pushNotifications": "पुश सूचनाएं",
        "termsOfService": "सेवा की शर्तें",
        "privacyPolicy": "गोपनीयता नीति"
    },
    "Bengali": {
        "dashboard": "ড্যাশবোর্ড",
        "orders": "অর্ডার",
        "earnings": "উপার্জন",
        "alerts": "সতর্কতা",
        "profile": "প্রোফাইল",
        "hi": "হ্যালো",
        "youAreOnline": "আপনি অনলাইনে আছেন",
        "youAreOffline": "আপনি অফলাইনে আছেন",
        "waitingForOrders": "নতুন অর্ডারের জন্য অপেক্ষা করছি...",
        "goOnlineToReceive": "অর্ডার পেতে অনলাইনে যান",
        "youAreOfflineDesc": "পিকিং অর্ডার পেতে এবং আজ অর্থ উপার্জন শুরু করতে অনলাইনে যান।",
        "waitingAdmin": "আপনি অনলাইনে আছেন। অ্যাডমিন আপনাকে একটি অর্ডার বরাদ্দ করার জন্য অপেক্ষা করুন।",
        "scanAdminQR": "অ্যাডমিন QR স্ক্যান করুন",
        "scanAdminQRDesc": "অর্ডার বিবরণ লোড করতে অ্যাডমিন ড্যাশবোর্ডে QR স্ক্যান করুন।",
        "personalDetails": "ব্যক্তিগত বিবরণ",
        "bankAndKyc": "ব্যাংক এবং কেওয়াইসি",
        "supportAndSettings": "সমর্থন এবং সেটিংস",
        "edit": "সম্পাদনা",
        "appSettings": "অ্যাপ সেটিংস",
        "legal": "আইনি",
        "logout": "লগ আউট",
        "language": "ভাষা",
        "pushNotifications": "পুশ বিজ্ঞপ্তি",
        "termsOfService": "সেবার শর্তাবলী",
        "privacyPolicy": "গোপনীয়তা নীতি"
    },
    "Kannada": {
        "dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        "orders": "ಆದೇಶಗಳು",
        "earnings": "ಗಳಿಕೆ",
        "alerts": "ಎಚ್ಚರಿಕೆಗಳು",
        "profile": "ಪ್ರೊಫೈಲ್",
        "hi": "ನಮಸ್ಕಾರ",
        "youAreOnline": "ನೀವು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ",
        "youAreOffline": "ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ",
        "waitingForOrders": "ಹೊಸ ಆದೇಶಗಳಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
        "goOnlineToReceive": "ಆದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ",
        "youAreOfflineDesc": "ಆದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಮತ್ತು ಇಂದು ಹಣ ಗಳಿಸಲು ಪ್ರಾರಂಭಿಸಲು ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ.",
        "waitingAdmin": "ನೀವು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ. ನಿರ್ವಾಹಕರು ನಿಮಗೆ ಆದೇಶವನ್ನು ನಿಯೋಜಿಸಲು ಕಾಯಿರಿ.",
        "scanAdminQR": "ಅಡ್ಮಿನ್ ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        "scanAdminQRDesc": "ಆದೇಶದ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
        "personalDetails": "ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
        "bankAndKyc": "ಬ್ಯಾಂಕ್ ಮತ್ತು KYC",
        "supportAndSettings": "ಬೆಂಬಲ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
        "edit": "ತಿದ್ದುಪಡಿ",
        "appSettings": "ಅಪ್ಲಿಕೇಶನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
        "legal": "ಕಾನೂನು",
        "logout": "ಲಾಗ್ ಔಟ್",
        "language": "ಭಾಷೆ",
        "pushNotifications": "ಪುಶ್ ಅಧಿಸೂಚನೆಗಳು",
        "termsOfService": "ಸೇವಾ ನಿಯಮಗಳು",
        "privacyPolicy": "ಗೌಪ್ಯತೆ ನೀತಿ"
    },
    "Tamil": {
        "dashboard": "டாஷ்போர்டு",
        "orders": "ஆர்டர்கள்",
        "earnings": "வருவாய்",
        "alerts": "எச்சரிக்கைகள்",
        "profile": "சுயவிவரம்",
        "hi": "வணக்கம்",
        "youAreOnline": "நீங்கள் ஆன்லைனில் உள்ளீர்கள்",
        "youAreOffline": "நீங்கள் ஆஃப்லைனில் உள்ளீர்கள்",
        "waitingForOrders": "புதிய ஆர்டர்களுக்காக காத்திருக்கிறது...",
        "goOnlineToReceive": "ஆர்டர்களைப் பெற ஆன்லைனுக்குச் செல்லவும்",
        "youAreOfflineDesc": "ஆர்டர்களைப் பெறவும் இன்று பணம் சம்பாதிக்கத் தொடங்கவும் ஆன்லைனுக்குச் செல்லவும்.",
        "waitingAdmin": "நீங்கள் ஆன்லைனில் உள்ளீர்கள். அட்மின் உங்களுக்கு ஒரு ஆர்டரை ஒதுக்கும் வரை காத்திருக்கவும்.",
        "scanAdminQR": "அட்மின் QR ஐ ஸ்கேன் செய்யவும்",
        "scanAdminQRDesc": "ஆர்டர் விவரங்களை ஏற்ற அட்மின் டாஷ்போர்டில் QR ஐ ஸ்கேன் செய்யவும்.",
        "personalDetails": "தனிப்பட்ட விவரங்கள்",
        "bankAndKyc": "வங்கி மற்றும் KYC",
        "supportAndSettings": "ஆதரவு மற்றும் அமைப்புகள்",
        "edit": "திருத்து",
        "appSettings": "பயன்பாட்டு அமைப்புகள்",
        "legal": "சட்டபூர்வமான",
        "logout": "வெளியேறு",
        "language": "மொழி",
        "pushNotifications": "புஷ் அறிவிப்புகள்",
        "termsOfService": "சேவை விதிமுறைகள்",
        "privacyPolicy": "தனியுரிமை கொள்கை"
    },
    "Telugu": {
        "dashboard": "డాష్‌బోర్డ్",
        "orders": "ఆర్డర్‌లు",
        "earnings": "సంపాదన",
        "alerts": "హెచ్చరికలు",
        "profile": "ప్రొఫైల్",
        "hi": "నమస్తే",
        "youAreOnline": "మీరు ఆన్‌లైన్‌లో ఉన్నారు",
        "youAreOffline": "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు",
        "waitingForOrders": "కొత్త ఆర్డర్‌ల కోసం వేచి ఉంది...",
        "goOnlineToReceive": "ఆర్డర్‌లను స్వీకరించడానికి ఆన్‌లైన్‌కి వెళ్లండి",
        "youAreOfflineDesc": "ఆర్డర్‌లను స్వీకరించడం మరియు ఈ రోజు డబ్బు సంపాదించడం ప్రారంభించడానికి ఆన్‌లైన్‌కి వెళ్లండి.",
        "waitingAdmin": "మీరు ఆన్‌లైన్‌లో ఉన్నారు. అడ్మిన్ మీకు ఒక ఆర్డర్‌ను కేటాయించే వరకు వేచి ఉండండి.",
        "scanAdminQR": "అడ్మిన్ QRని స్కాన్ చేయండి",
        "scanAdminQRDesc": "ఆర్డర్ వివరాలను లోడ్ చేయడానికి అడ్మిన్ డాష్‌బోర్డ్‌లో QRని స్కాన్ చేయండి.",
        "personalDetails": "వ్యక్తిగత వివరాలు",
        "bankAndKyc": "బ్యాంక్ మరియు KYC",
        "supportAndSettings": "మద్దతు మరియు సెట్టింగ్‌లు",
        "edit": "సవరించు",
        "appSettings": "యాప్ సెట్టింగ్‌లు",
        "legal": "చట్టపరమైన",
        "logout": "లాగ్ అవుట్",
        "language": "భాష",
        "pushNotifications": "పుష్ నోటిఫికేషన్‌లు",
        "termsOfService": "సేవా నిబంధనలు",
        "privacyPolicy": "గోప్యతా విధానం"
    },
    "Malayalam": {
        "dashboard": "ഡാഷ്‌ബോർഡ്",
        "orders": "ഓർഡറുകൾ",
        "earnings": "വരുമാനം",
        "alerts": "അലേർട്ടുകൾ",
        "profile": "പ്രൊഫൈൽ",
        "hi": "നമസ്കാരം",
        "youAreOnline": "നിങ്ങൾ ഓൺലൈനിലാണ്",
        "youAreOffline": "നിങ്ങൾ ഓഫ്‌ലൈനിലാണ്",
        "waitingForOrders": "പുതിയ ഓർഡറുകൾക്കായി കാത്തിരിക്കുന്നു...",
        "goOnlineToReceive": "ഓർഡറുകൾ സ്വീകരിക്കാൻ ഓൺലൈനിൽ പോവുക",
        "youAreOfflineDesc": "ഓർഡറുകൾ സ്വീകരിക്കുന്നതിനും ഇന്ന് പണം സമ്പാദിക്കുന്നതിനും ഓൺലൈനിൽ പോവുക.",
        "waitingAdmin": "നിങ്ങൾ ഓൺലൈനിലാണ്. അഡ്മിൻ നിങ്ങൾക്ക് ഒരു ഓർഡർ നൽകുന്നതുവരെ കാത്തിരിക്കുക.",
        "scanAdminQR": "അഡ്മിൻ QR സ്കാൻ ചെയ്യുക",
        "scanAdminQRDesc": "ഓർഡർ വിശദാംശങ്ങൾ ലോഡ് ചെയ്യുന്നതിന് അഡ്മിൻ ഡാഷ്‌ബോർഡിൽ QR സ്കാൻ ചെയ്യുക.",
        "personalDetails": "വ്യക്തിഗത വിവരങ്ങൾ",
        "bankAndKyc": "ബാങ്കും KYC",
        "supportAndSettings": "പിന്തുണയും ക്രമീകരണങ്ങളും",
        "edit": "എഡിറ്റ്",
        "appSettings": "ആപ്പ് ക്രമീകരണങ്ങൾ",
        "legal": "നിയമപരമായ",
        "logout": "ലോഗ് ഔട്ട്",
        "language": "ഭാഷ",
        "pushNotifications": "പുഷ് അറിയിപ്പുകൾ",
        "termsOfService": "സേവന നിബന്ധനകൾ",
        "privacyPolicy": "സ്വകാര്യതാ നയം"
    }
}

i18n_dir = "c:/click on picker app react native/app/src/i18n"
os.makedirs(i18n_dir, exist_ok=True)

with open(f"{i18n_dir}/translations.ts", "w", encoding="utf-8") as f:
    f.write("export const translations = ")
    json.dump(translations, f, ensure_ascii=False, indent=2)
    f.write(";")

hooks_dir = "c:/click on picker app react native/app/src/hooks"
os.makedirs(hooks_dir, exist_ok=True)

hook_code = """import { useAuthStore } from '../store/authStore';
import { translations } from '../i18n/translations';

export type TranslationKey = keyof typeof translations.English;

export const useTranslation = () => {
  const language = useAuthStore((state) => state.language) as keyof typeof translations;
  
  const t = (key: TranslationKey): string => {
    const langDict = translations[language] || translations.English;
    return langDict[key] || translations.English[key] || key;
  };
  
  return { t, language };
};
"""

with open(f"{hooks_dir}/useTranslation.ts", "w", encoding="utf-8") as f:
    f.write(hook_code)
