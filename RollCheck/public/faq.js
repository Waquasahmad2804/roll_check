// Only these official destinations can appear in replies. No question is sent with a link.
export const links = {
  search: ['https://electoralsearch.eci.gov.in/', 'Search the ECI roll', 'ECI की सूची में खोजें'],
  portal: ['https://voters.eci.gov.in/', 'ECI voter services', 'ECI मतदाता सेवाएँ'],
  roll: ['https://voters.eci.gov.in/download-eroll', 'Download voter list', 'मतदाता सूची डाउनलोड करें'],
  register: ['https://www.eci.gov.in/faq/en/how-to-register/', 'Registration guide', 'पंजीकरण की जानकारी'],
  sir: ['https://www.eci.gov.in/eci/public/api/document?id=17556', 'ECI clarification (PDF)', 'ECI का स्पष्टीकरण (PDF)'],
  six: ['https://voters.eci.gov.in/formspdf/Form_6_English.pdf', 'Form 6 (PDF)', 'फ़ॉर्म 6 (PDF)'],
  seven: ['https://voters.eci.gov.in/formspdf/Form_7_English.pdf', 'Form 7 (PDF)', 'फ़ॉर्म 7 (PDF)'],
  eight: ['https://voters.eci.gov.in/formspdf/Form_8_English.pdf', 'Form 8 (PDF)', 'फ़ॉर्म 8 (PDF)'],
  vote: ['https://www.eci.gov.in/faq/en/how-to-vote/', 'ECI voting guide', 'मतदान की जानकारी'],
  call: ['tel:1950', 'Call 1950', '1950 पर कॉल करें']
};

export const topics = {
  missing: {
    en: ['My name is missing', 'Search the official ECI roll by personal details as well as EPIC. RollCheck only covers Ichagarh and Jamshedpur West, and scans can contain errors. A missing result here does not confirm deletion.\nIf you were left out during SIR and are not enrolled elsewhere, you can request inclusion with Form 6. Ask your local Booth Level Officer (BLO) or call 1950 for help.'],
    hi: ['मेरा नाम सूची में नहीं है', 'ECI की आधिकारिक सूची में EPIC नंबर और अपने नाम व अन्य विवरण से अलग-अलग खोजें। RollCheck में केवल ईचागढ़ और जमशेदपुर पश्चिम हैं। स्कैन में गलती हो सकती है। यहाँ नाम न मिलने से उसके हटने की पुष्टि नहीं होती।\nअगर SIR में नाम छूट गया और कहीं और दर्ज नहीं है, तो फ़ॉर्म 6 से नाम जुड़वाने का आवेदन कर सकते हैं। अपने बूथ स्तर के अधिकारी (BLO) से मिलें या 1950 पर कॉल करें।'],
    links: ['search','sir'], next: ['register','contact']
  },
  register: {
    en: ['How do I register to vote?', 'For first-time registration, sign in to the ECI portal, choose new voter registration and fill in Form 6 for the address where you normally live. Attach your photo, age proof and address proof. Submit and save the reference number.\nYou can also hand the form to your Booth Level Officer (BLO). If you are already registered and moved, use Form 8 instead.'],
    hi: ['मतदाता कैसे बनें?', 'पहली बार नाम जुड़वाने के लिए ECI पोर्टल पर लॉग इन करें। नए मतदाता का पंजीकरण चुनें और जहाँ आप सामान्य रूप से रहते हैं, उस पते से फ़ॉर्म 6 भरें। फ़ोटो, उम्र और पते के प्रमाण लगाएँ। जमा करने के बाद संदर्भ संख्या सँभालकर रखें।\nआप फ़ॉर्म अपने बूथ स्तर के अधिकारी (BLO) को भी दे सकते हैं। अगर पहले से नाम दर्ज है और घर बदला है तो फ़ॉर्म 8 भरें।'],
    links: ['portal','six'], next: ['documents','eligible','status']
  },
  correct: {
    en: ['Correct a name or other details', 'Choose correction of entries in Form 8. Select the field, such as your name, a relative’s name, date of birth, gender or photo. Enter the correct details and attach supporting proof. For a photo change, include a recent colour passport photo on a white background.'],
    hi: ['नाम या अन्य जानकारी सुधारें', 'फ़ॉर्म 8 में प्रविष्टि में सुधार का विकल्प चुनें। अपना नाम, रिश्तेदार का नाम, जन्मतिथि, लिंग या फ़ोटो जैसे जिस विवरण में गलती है, उसे चुनें। सही जानकारी और उसका प्रमाण दें। फ़ोटो बदलने के लिए सफ़ेद पृष्ठभूमि वाली हाल की रंगीन पासपोर्ट साइज़ फ़ोटो लगाएँ।'],
    links: ['portal','eight'], next: ['move','mobile','status']
  },
  status: {
    en: ['Track my application', 'Open Track Application Status on the ECI portal. Enter the reference number from your receipt there. If you lost the number or the application is delayed, contact your BLO or call 1950. This chat cannot see application records.'],
    hi: ['आवेदन की स्थिति देखें', 'ECI पोर्टल पर “Track Application Status” चुनें। वहाँ रसीद पर दी गई संदर्भ संख्या डालें। संख्या खो गई हो या देरी हो रही हो तो अपने BLO से बात करें या 1950 पर कॉल करें। यह चैट आपका आवेदन नहीं देख सकती।'],
    links: ['portal','call'], next: ['appeal','search']
  },
  download: {
    en: ['Download my voter ID', 'Sign in to the ECI portal and select E-EPIC Download. Use your EPIC or application reference number there and complete the verification shown to download your digital voter card. Never share an OTP in chat.'],
    hi: ['वोटर आईडी डाउनलोड करें', 'ECI पोर्टल पर लॉग इन करके “E-EPIC Download” चुनें। वहाँ EPIC नंबर या आवेदन की संदर्भ संख्या दें और सत्यापन पूरा करें। फिर अपना डिजिटल मतदाता पहचान पत्र डाउनलोड करें। चैट में कभी OTP न दें।'],
    links: ['portal'], next: ['mobile','epic','lost']
  },
  search: {
    en: ['Check my name on the voter list', 'Open the ECI search and choose search by details if you do not know your EPIC. Enter your name, state and other requested details there. Check the constituency and polling station in the result. RollCheck only searches two constituencies by EPIC.'],
    hi: ['सूची में अपना नाम खोजें', 'ECI की खोज खोलें। EPIC नंबर न मालूम हो तो विवरण से खोजने का विकल्प चुनें। वहाँ अपना नाम, राज्य और माँगी गई जानकारी भरें। परिणाम में विधानसभा क्षेत्र और मतदान केंद्र जाँचें। RollCheck केवल दो क्षेत्रों में EPIC से खोज करता है।'],
    links: ['search'], next: ['missing','booth','roll']
  },
  deleted: {
    en: ['My entry is marked deleted', 'Check the latest ECI roll for an active entry, including at your new address if you moved. Ask the Electoral Registration Officer (ERO) for the reason and how to challenge a mistake promptly.\nIf SIR left you out and you are not enrolled anywhere else, ask about inclusion with Form 6.'],
    hi: ['मेरा नाम हटा दिया गया है', 'ECI की ताज़ा सूची में नाम जाँचें। घर बदला है तो नए पते पर भी देखें। निर्वाचक रजिस्ट्रीकरण अधिकारी (ERO) से नाम हटने का कारण पूछें। गलती होने पर तुरंत अपील की प्रक्रिया जानें।\nअगर SIR में नाम छूट गया और कहीं और दर्ज नहीं है, तो फ़ॉर्म 6 से नाम जुड़वाने के बारे में पूछें।'],
    links: ['search','sir'], next: ['contact','appeal','register']
  },
  eligible: {
    en: ['Who can register?', 'For general registration you must be an Indian citizen, ordinarily resident in the area, at least 18 on a qualifying date and otherwise eligible. The dates are 1 January, 1 April, 1 July and 1 October. If you are turning 18, check advance application options with your BLO.'],
    hi: ['कौन मतदाता बन सकता है?', 'सामान्य पंजीकरण के लिए भारतीय नागरिक होना, उस क्षेत्र में सामान्य रूप से रहना और पात्रता की तारीख पर कम से कम 18 वर्ष का होना ज़रूरी है। अन्य पात्रता शर्तें भी लागू हैं। तारीखें 1 जनवरी, 1 अप्रैल, 1 जुलाई और 1 अक्टूबर हैं। जल्द ही 18 वर्ष के होने पर अग्रिम आवेदन के लिए BLO से पूछें।'],
    links: ['register'], next: ['register','overseas']
  },
  documents: {
    en: ['Documents for registration', 'For Form 6, prepare a recent colour passport photo with a white background and self-attested copies of age and address proof. Examples include a birth certificate for age and a registered rent agreement for residence. Check the form for alternatives. If you lack a listed proof, ask your BLO about verification.'],
    hi: ['पंजीकरण के लिए दस्तावेज़', 'फ़ॉर्म 6 के लिए सफ़ेद पृष्ठभूमि वाली हाल की रंगीन पासपोर्ट साइज़ फ़ोटो और उम्र व पते के प्रमाण की स्वप्रमाणित प्रतियाँ रखें। उदाहरण के लिए उम्र का जन्म प्रमाणपत्र और पते का पंजीकृत किरायानामा दे सकते हैं। अन्य विकल्प फ़ॉर्म में देखें। प्रमाण न हो तो BLO से सत्यापन के बारे में पूछें।'],
    links: ['six','portal'], next: ['register','aadhaar']
  },
  move: {
    en: ['Change address after moving', 'If already enrolled, choose shifting of residence in Form 8, even when moving to another constituency. Submit it for your new area with proof of the new address, such as a registered lease. To fix only a typo in the same address, choose correction instead.'],
    hi: ['पता कैसे बदलें?', 'पहले से पंजीकृत हैं तो फ़ॉर्म 8 में निवास स्थान बदलने का विकल्प चुनें। दूसरे विधानसभा क्षेत्र में जाने पर भी यही फ़ॉर्म भरें। नए क्षेत्र के लिए आवेदन करें और नए पते का प्रमाण, जैसे पंजीकृत किरायानामा, लगाएँ। केवल पता लिखने में गलती है तो सुधार का विकल्प चुनें।'],
    links: ['portal','eight'], next: ['correct','status']
  },
  lost: {
    en: ['Lost or damaged voter card', 'If you are already enrolled, request a replacement EPIC through Form 8. For a lost card, attach a copy of the FIR or police report. Return a damaged card to the election office. You can also check whether your e-EPIC is available.'],
    hi: ['कार्ड खो गया या खराब हो गया', 'अगर नाम सूची में है तो फ़ॉर्म 8 से दूसरा मतदाता पहचान पत्र माँगें। कार्ड खो गया है तो FIR या पुलिस रिपोर्ट की प्रति लगाएँ। खराब कार्ड चुनाव कार्यालय में वापस करें। आप डिजिटल ई-EPIC की उपलब्धता भी जाँच सकते हैं।'],
    links: ['portal','eight'], next: ['download','vote']
  },
  mobile: {
    en: ['Update mobile number or fix OTP issues', 'To change the mobile number in your voter record, choose correction in Form 8 and select Mobile Number. For portal sign-in or an OTP that never arrives, check the number on screen and contact 1950 if you cannot access it. Keep your OTP private.'],
    hi: ['मोबाइल नंबर बदलें या OTP की समस्या', 'मतदाता रिकॉर्ड में मोबाइल नंबर बदलने के लिए फ़ॉर्म 8 में सुधार चुनकर मोबाइल नंबर का विकल्प चुनें। लॉग इन करने में दिक्कत हो या OTP न मिले तो स्क्रीन पर नंबर जाँचें। उस नंबर तक पहुँच न हो तो 1950 पर संपर्क करें। OTP किसी को न बताएं।'],
    links: ['portal','eight'], next: ['download','contact']
  },
  epic: {
    en: ['What is my EPIC number?', 'EPIC is your voter card number. Look near the top of the card. RollCheck accepts three English letters followed by seven digits. For a different format or a forgotten number, use ECI’s search by details. Keep your number out of this chat.'],
    hi: ['EPIC नंबर कहाँ मिलेगा?', 'EPIC आपके मतदाता पहचान पत्र का नंबर है। कार्ड के ऊपरी हिस्से में देखें। RollCheck में अंग्रेज़ी के तीन अक्षर और फिर सात अंक वाला नंबर डाल सकते हैं। अलग प्रारूप हो या नंबर याद न हो तो ECI पर विवरण से खोजें। नंबर चैट में न लिखें।'],
    links: ['search'], next: ['search','lost']
  },
  booth: {
    en: ['Find my polling booth', 'Search the official ECI roll for your record. Check your assigned polling station, part number and serial number before polling day. If the location is unclear, call 1950.'],
    hi: ['मेरा मतदान केंद्र कहाँ है?', 'ECI की आधिकारिक सूची में अपना नाम खोजें। मतदान से पहले अपने निर्धारित मतदान केंद्र, भाग संख्या और क्रमांक की जाँच करें। जगह समझ न आए तो 1950 पर कॉल करें।'],
    links: ['search','call'], next: ['vote','contact']
  },
  vote: {
    en: ['Can I vote without my card?', 'Your name must be on the current electoral roll to vote. A voter card alone cannot replace a missing entry. If listed but without your card, check the photo IDs accepted for that election, such as a passport or driving licence. A voter slip alone is insufficient.'],
    hi: ['क्या कार्ड के बिना वोट दे सकते हैं?', 'वोट देने के लिए मौजूदा मतदाता सूची में नाम होना ज़रूरी है। सिर्फ़ कार्ड होने से नाम की कमी पूरी नहीं होती। नाम दर्ज है लेकिन कार्ड नहीं है तो इस चुनाव में मान्य फ़ोटो पहचान पत्रों की सूची देखें, जैसे पासपोर्ट या ड्राइविंग लाइसेंस। सिर्फ़ मतदाता पर्ची पर्याप्त नहीं है।'],
    links: ['vote','search'], next: ['missing','booth','lost']
  },
  aadhaar: {
    en: ['Is Aadhaar required?', 'Aadhaar is optional for voter registration. If you do not have Aadhaar, Form 6 includes that option. Use the accepted alternatives for proof of age and residence. Never enter your Aadhaar number here.'],
    hi: ['क्या आधार ज़रूरी है?', 'मतदाता पंजीकरण के लिए आधार देना वैकल्पिक है। आधार नंबर नहीं है तो फ़ॉर्म 6 में इसका विकल्प है। उम्र और पते के लिए दूसरे मान्य प्रमाण दें। यहाँ आधार नंबर न लिखें।'],
    links: ['six','portal'], next: ['documents','register']
  },
  remove: {
    en: ['Report a duplicate or deceased voter', 'First verify the entries on the official roll. A voter in the constituency can use Form 7 to request removal of a duplicate or deceased voter’s entry with supporting evidence. If you moved and want to transfer your own registration, use Form 8.'],
    hi: ['दोहरी प्रविष्टि या मृत मतदाता की सूचना', 'पहले आधिकारिक सूची में विवरण जाँचें। क्षेत्र का मतदाता दोहरी प्रविष्टि या दिवंगत मतदाता का नाम हटाने के लिए प्रमाण के साथ फ़ॉर्म 7 दे सकता है। अपना घर बदलने पर पंजीकरण का पता बदलने के लिए फ़ॉर्म 8 भरें।'],
    links: ['portal','seven'], next: ['search','move']
  },
  roll: {
    en: ['Download the voter list PDF', 'Open ECI’s electoral roll download page. Choose the state, district, assembly constituency and roll you need. Find your part number and download that part’s PDF. For a digital voter card, choose e-EPIC instead.'],
    hi: ['मतदाता सूची की PDF डाउनलोड करें', 'ECI की मतदाता सूची डाउनलोड करने का पेज खोलें। राज्य, ज़िला, विधानसभा क्षेत्र और ज़रूरी सूची चुनें। अपना भाग नंबर खोजकर उसकी PDF डाउनलोड करें। डिजिटल वोटर कार्ड के लिए ई-EPIC चुनें।'],
    links: ['roll','search'], next: ['booth','download']
  },
  sir: {
    en: ['What is SIR?', 'SIR means Special Intensive Revision. Election officials verify and update the electoral roll. Check your entry in the latest official list. For a notice, required declaration or deadline specific to your area, contact your BLO promptly.'],
    hi: ['SIR क्या है?', 'SIR का मतलब विशेष गहन पुनरीक्षण है। इसमें चुनाव अधिकारी मतदाता सूची की जाँच करते हैं और उसे अपडेट करते हैं। ताज़ा आधिकारिक सूची में अपना नाम देखें। नोटिस, घोषणा पत्र या अपने क्षेत्र की अंतिम तारीख के लिए तुरंत BLO से संपर्क करें।'],
    links: ['search','portal'], next: ['missing','contact']
  },
  overseas: {
    en: ['Register from abroad', 'Eligible Indian citizens living abroad who have not taken another citizenship can apply as overseas voters with Form 6A. Use the Indian address in your passport and check the portal for passport and visa documentation.'],
    hi: ['विदेश से पंजीकरण', 'विदेश में रहने वाले ऐसे पात्र भारतीय नागरिक जिन्होंने किसी और देश की नागरिकता नहीं ली है, फ़ॉर्म 6A से प्रवासी मतदाता बनने का आवेदन कर सकते हैं। पासपोर्ट वाला भारतीय पता दें और पोर्टल पर पासपोर्ट व वीज़ा से जुड़ी ज़रूरतें जाँचें।'],
    links: ['portal'], next: ['eligible','contact']
  },
  access: {
    en: ['Assistance for voters with disabilities', 'If you are registered, you can request disability marking through Form 8. First-time voters can indicate disability on Form 6. For accessible polling arrangements, contact your BLO or call 1950 before polling day.'],
    hi: ['दिव्यांग मतदाताओं के लिए सहायता', 'नाम दर्ज है तो फ़ॉर्म 8 से दिव्यांगता दर्ज कराने का अनुरोध करें। नए मतदाता फ़ॉर्म 6 में दिव्यांगता बता सकते हैं। मतदान केंद्र पर सुविधाओं के लिए मतदान से पहले BLO से बात करें या 1950 पर कॉल करें।'],
    links: ['portal','call'], next: ['booth','contact']
  },
  appeal: {
    en: ['Application rejected or a complaint', 'Read the decision and contact the Electoral Registration Officer promptly about the reason, supporting documents and appeal deadline. For a service issue, use the complaint option on ECI’s portal or call 1950. A complaint does not replace a formal appeal.'],
    hi: ['आवेदन खारिज हुआ या शिकायत करनी है', 'निर्णय पढ़ें और कारण, ज़रूरी दस्तावेज़ व अपील की समय सीमा तुरंत निर्वाचक रजिस्ट्रीकरण अधिकारी (ERO) से पूछें। सेवा की समस्या के लिए ECI पोर्टल पर शिकायत दर्ज करें या 1950 पर कॉल करें। शिकायत दर्ज करना औपचारिक अपील से अलग है।'],
    links: ['portal','call'], next: ['status','contact']
  },
  contact: {
    en: ['Contact my BLO or helpline', 'Call the voter helpline on 1950 and ask for your local Booth Level Officer (BLO) or Electoral Registration Officer (ERO). Give your area to the official so they can direct you to the right office.'],
    hi: ['BLO या हेल्पलाइन से संपर्क करें', 'मतदाता हेल्पलाइन 1950 पर कॉल करके अपने बूथ स्तर के अधिकारी (BLO) या निर्वाचक रजिस्ट्रीकरण अधिकारी (ERO) की जानकारी माँगें। सही कार्यालय की जानकारी पाने के लिए अधिकारी को अपना इलाका बताएँ।'],
    links: ['call','portal'], next: ['appeal','status']
  },
  deadline: {
    en: ['When is the registration deadline?', 'Apply early so officials have time to verify your details. Dates for a revision or election depend on your area. Check the current official notice or call 1950 for the deadline that applies to you. After applying, confirm your name appears on the roll.'],
    hi: ['पंजीकरण की अंतिम तारीख क्या है?', 'जल्दी आवेदन करें ताकि सत्यापन का समय मिले। पुनरीक्षण या चुनाव की तारीखें क्षेत्र के अनुसार बदलती हैं। अपने क्षेत्र की अंतिम तारीख के लिए ताज़ा आधिकारिक सूचना देखें या 1950 पर कॉल करें। आवेदन के बाद सूची में नाम ज़रूर जाँचें।'],
    links: ['register','call'], next: ['register','status']
  },
  cost: {
    en: ['How much does registration cost?', 'You can get Form 6 free from your Booth Level Officer or Electoral Registration Officer and apply directly. For replacement cards or other services, confirm any current charges with the election office before paying.'],
    hi: ['पंजीकरण का शुल्क कितना है?', 'फ़ॉर्म 6 अपने बूथ स्तर के अधिकारी या निर्वाचक रजिस्ट्रीकरण अधिकारी से मुफ़्त लेकर सीधे आवेदन कर सकते हैं। दूसरा कार्ड बनवाने या दूसरी सेवाओं के लिए भुगतान करने से पहले चुनाव कार्यालय से मौजूदा शुल्क की पुष्टि करें।'],
    links: ['register','call'], next: ['register','lost']
  },
  forms: {
    en: ['Which form do I need?', 'Form 6 is for new enrolment, 6A for overseas electors and 7 for objections or deletion requests. Use Form 8 to move your registration, correct details, replace an EPIC or record a disability. Choose the service that fits your situation on the ECI portal.'],
    hi: ['कौन सा फ़ॉर्म भरें?', 'नए पंजीकरण के लिए फ़ॉर्म 6, प्रवासी मतदाता के लिए 6A और आपत्ति या नाम हटवाने के लिए 7 है। पता बदलने, विवरण सुधारने, दूसरा कार्ड बनवाने या दिव्यांगता दर्ज करने के लिए फ़ॉर्म 8 है। ECI पोर्टल पर अपनी ज़रूरत के अनुसार सेवा चुनें।'],
    links: ['portal'], next: ['register','move','correct']
  }
};

// Match specific problems before general words like "register", "name" or "form".
export function answerFor(text, previous) {
  const q = text.normalize('NFC').toLowerCase()
    .replace(/[०-९]/g, d => d.charCodeAt(0)-2406)
    .replace(/[^\p{L}\p{M}\d]+/gu,' ').trim();
  if (/^(hi|hello|hey|help|namaste|namaskar|नमस्ते|नमस्कार|हेलो|हैलो|मदद)$/.test(q)) return 'hello';
  if (/^(thank you|thanks|धन्यवाद|शुक्रिया|shukriya)$/.test(q)) return 'thanks';
  if (/reject|appeal|complain|grievance|शिकायत|अपील|खारिज|अस्वीक|shikayat/.test(q)) return 'appeal';
  if (/deadline|last date|cut off|when can i (apply|register)|अंतिम (तिथि|तारीख)|आखिरी तारीख|कब तक|kab tak/.test(q)) return 'deadline';
  if (/\b(fees?|cost|charges?|free|price)\b|शुल्क|पैसे|फ़ीस|फीस|खर्च|मुफ्त|मुफ़्त|paisa|paise/.test(q)) return 'cost';
  if (/\b(otp|login|log in|sign in)\b|ओटीपी|लॉग इन/.test(q)) return 'mobile';
  if (/helpline|help line|\b(blo|ero|1950)\b|contact|बीएलओ|बी एल ओ|हेल्पलाइन|संपर्क|सम्पर्क|कॉल/.test(q)) return 'contact';
  if (/\b(nri|overseas|abroad|6 ?a)\b|विदेश|प्रवासी|6 ?ए/.test(q)) return 'overseas';
  if (/disabil|wheelchair|\bpwd\b|दिव्यांग|विकलांग|व्हीलचेयर/.test(q)) return 'access';
  if (/track|pending|card (has )?not (come|arrived)|कार्ड नहीं (आया|मिला)|आवेदन कहाँ|application status|reference|acknowledg|not received|not delivered|delivery|how (long|many days)|kitn[ae] (din|samay)|स्थिति|संदर्भ|लंबित|कितने दिन|कितना समय|डिलीवरी|ट्रैक|स्टेटस/.test(q)) return 'status';
  if (/polling|booth|where (do|can|should) i vote|part (no|number)|serial (no|number)|मतदान (केंद्र|केन्द्र)|बूथ|क्रमांक|भाग संख्या|मतदान कहाँ|वोट कहाँ|vote kaha/.test(q)) return 'booth';
  if (/\bcan i vote\b|vote without|id (at|for) (the )?poll|voter slip|vote (de|daal|dal)|वोट (दे|डाल)|मतदान कर|मतदाता पर्ची/.test(q)) return 'vote';
  if (/deceased|passed away|death|\b(died|dead|twice)\b|duplicate (entry|name|record)|two (entries|voter)|multiple entries|form ?7|फ़?ॉर्म ?7|मृत|निधन|देहांत|दो बार|दोहरी|दो जगह|दो वोटर|दोहरा|डुप्लीकेट नाम|do baar|do jagah|naam hata(na|ye)|नाम (हटाना|हटव|हटाएँ)|\b(delete|remove) (my |a |the )?(name|entry)/.test(q)) return 'remove';
  if (/deleted|removed|struck off|restore|कट गया|कटा|काट दिया|हट गया|हटा दिया|हटाया|विलोपित|kat gaya|kat gya|kata gaya|hat gaya|hata diya|delete ho/.test(q)) return 'deleted';
  if (/lost|stolen|card is missing|voter id is missing|damaged|destroyed|misplaced|replacement|duplicate (card|voter|epic)|kho (g|j)|gum (ho|g)|खो ग|गुम|चोरी|क्षतिग्रस्त|खराब|फट गया|दूसरा कार्ड/.test(q)) return 'lost';
  const list = /list|\brolls?\b|सूची|लिस्ट|मतदाता नामावली|suchi/.test(q);
  if (list && /download|pdf|डाउनलोड|पीडीएफ/.test(q)) return 'roll';
  if (/\b(mobile|phone)\b|मोबाइल|फोन नंबर/.test(q) && !/download|search|डाउनलोड|खोज/.test(q)) return 'mobile';
  if (/download|digital|\be ?epic|pdf|डाउनलोड|डिजिटल|ई एपिक|पीडीएफ/.test(q)) return 'download';
  if (/not (correct|right)|incorrect|सही नहीं|सही नही|sahi nahi/.test(q)) return 'correct';
  if (/missing|not (getting my name|there|found|on|in|listed|appearing|showing|visible|included|available|present)|no (exact )?(match|result)|can ?(no)?t find|can t find|(doesn t|does not|isn t) (show|appear|there|on|in)|no name|name.{0,18}isn t|absent|नहीं मिल|नही मिल|नहीं दिख|नहीं आ|गायब|छूट|नदारद/.test(q)
    || (list || /नाम|naa?m\b|name/.test(q)) && /nahi|nhi|nahin|nai hai|nhi h|नहीं|नही|नहि|ग़ायब/.test(q)) return 'missing';
  if (/aadhaa?r|adhaa?r|आधार/.test(q)) return 'aadhaar';

  if (/shift|mov(ed|ing|e )|transfer|relocat|new address|change.{0,14}address|update.{0,14}address|address.{0,12}(change|update|badal)|पता.{0,10}बदल|पते में बदलाव|एड्रेस चेंज|नया पता|घर बदल|स्थानांतरण|pata badal/.test(q)) return 'move';
  if (/correct|\bedit\b|mistake|wrong|spelling|typo|change|update|badal|galat|sudhar|करेक्शन|चेंज|सुधार|बदल|गलत|त्रुटि|संशोधन|ठीक|अपडेट/.test(q)) return 'correct';
  if (/documents?|\bdocs\b|proof|dastavej|kagaz|kagaj|दस्तावेज|कागज|काग़ज़|प्रमाण/.test(q)) {
    if (/form ?8|फ़?ॉर्म ?8/.test(q)) return 'forms';
    if (['move','lost','correct','overseas'].includes(previous) && !/form ?6|फ़?ॉर्म ?6/.test(q)) return previous;
    return 'documents';
  }
  if (/eligib|\bage\b|\b1[78]\b|who can|उम्र|आयु|पात्र|कितने साल|कौन मतदाता/.test(q)) return 'eligible';
  if (/special intensive|^sir$|\bsir (revision|kya|meaning|full form|2026)\b|what is sir|एसआईआर|गहन पुनरीक्षण|sir क्या/.test(q)) return 'sir';
  if (/registered (or not|already)|am i registered|registration status|check.{0,16}regist|enrolled already|am i enrolled/.test(q)) return 'search';
  if (/regist|enrol|apply|application|get (a |my )?voter id|create (a |my )?voter|how to make (a |my )?voter|new (voter|card|epic)|first time|add (my )?name|form ?6|make (a |my )?voter|sign up|पंजी|रजिस्|आवेदन|फ़?ॉर्म ?6|अप्लाई|बनवा|बनाए|बनाएँ|बनाऊ|बनाना|बनता|बनव|बनें|बने|नाम दर्ज|नाम ऐड|नया|पहली बार|जोड़|जुड़|जोड|जुड|banwa|banau|banay|banae|banv|voter.{0,12}banana|kaise ban|banega|naam add|naam dal|judwa|jod|judv|naya/.test(q)) return 'register';
  if (/status/.test(q)) return 'status';
  if (/\bform(s| ?[678])?\b|फ़?ॉर्म|फार्म/.test(q)) return 'forms';
  if (list || /search|check my|look up|find my name|verify|खोज|जांच|जाँच|चेक|नाम कैसे देख|naam kaise (check|dekhe)/.test(q)) return 'search';
  if (/epic|what is (a )?voter id|एपिक|पहचान पत्र क्या/.test(q)) return 'epic';
  return 'unknown';
}
