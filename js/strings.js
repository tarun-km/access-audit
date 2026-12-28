// ALL user-facing text lives here. To add a language, copy the `en` block of UI and add a key to each CHECK_TEXT row.
//
// DRAFT: the Hindi text has not been checked by a Hindi speaker who knows building work.
// DRAFT: the repair advice and the request letter have not been checked by an access auditor or a lawyer.
//
// {words in braces} are filled in by the app and must stay the same in every language.

export const LANGUAGES = { en: 'English', hi: 'हिन्दी' };
export const DRAFT_LANGUAGES = ['hi'];

export const UI = {
  en: {
    app: 'Access Audit Lite',
    skip: 'Skip to main content',
    back: 'Back', save: 'Save', cancel: 'Cancel', remove: 'Delete', yes: 'Yes', no: 'No', settings: 'Settings',
    draftLang: '',
    // home
    heroTitle: 'Can everyone get in?',
    heroText: 'Walk through your building with a tape measure and this phone. You get a list of what to fix, most important first.',
    newAudit: 'Start a new check', yourAudits: 'Your buildings', demo: 'Example, not a real place',
    noAudits: 'No buildings yet. Start a new check above.',
    offline: 'Works without internet. Nothing leaves this phone unless you share it.',
    // new audit
    nameLabel: 'Name of the building', nameHint: 'For example: Asha Tailors, Main Road', nameNeeded: 'Type a name first.',
    byLabel: 'Checked by (you can leave this empty)', typeLabel: 'What kind of place is it?', create: 'Start',
    type_shop: 'Shop or clinic', type_school: 'School or college', type_workplace: 'Workplace', type_other: 'Something else',
    // audit
    places: 'Places to check', placesHint: 'Start outside and walk in. Skip anything your building does not have.',
    addPlace: 'Add a place', addHint: 'Add one for every ramp, door or room you want to check.',
    seeRepairs: 'See the repair list', report: 'Report', letter: 'Request letter', deleteAudit: 'Delete this building',
    deleteAuditAsk: 'Delete “{name}” and all its photos? You cannot undo this.',
    n_fix: '{n} to fix', n_done: '{n} marked done', n_ok: '{n} OK', n_recheck: '{n} to measure again', n_todo: '{n} not checked yet',
    // checking a place
    placeName: 'Name for this place (you can leave this empty)', placeNameHint: 'For example: back door',
    nextPlace: 'Next: {name}', finish: 'Finish and see the repair list', deletePlace: 'Delete this place',
    deletePlaceAsk: 'Delete “{name}” with its answers and photos? You cannot undo this.',
    howTo: 'How to measure', notHere: 'We do not have this',
    s_pass: 'OK', s_done: 'Marked done', s_fail: 'Needs fixing', s_recheck: 'Too close to say', s_todo: 'Not checked', s_invalid: 'Please check the numbers', s_na: 'Not here', s_notneeded: 'Not needed',
    needMin: 'At least {min}', needMax: 'No more than {max}', needRange: 'Between {min} and {max}', needYes: 'Yes', needSlope: '1:{ratio} or gentler',
    youHave: 'You measured: {value}', youSaid: 'Your answer: {value}', needed: 'Needed: {need}',
    notNumber: 'Type a number, for example 85.', unitSlip: 'That looks very small or very large. You are measuring in {unit}. Is that right?',
    invalidRamp: 'The ramp cannot be shorter than its height. Measure both again.',
    recheckRamp: 'The phone reading is too close to the limit to be sure. Measure the height and length with a tape.',
    slopeFrom_tape: 'worked out from your tape measurements', slopeFrom_tilt: 'from the phone reading',
    slopeWait: 'Fill in the height and length above, or use the phone below.',
    photos: 'Photos', addPhoto: 'Add a photo', photoAlt: 'Photo {n} of {name}', removePhoto: 'Delete photo {n}', photoBad: 'That file could not be opened as a picture.', photoMax: 'You can keep 6 photos for each place.',
    photoHint: 'Avoid people’s faces. Photos stay on this phone.',
    note: 'Notes',
    // ramp drawing
    rampDrawing: 'Side view, drawn to scale', rampNow: 'Your ramp', rampNeeded: 'What it needs',
    rampPlan: 'For a height of {rise}, the sloping part must be at least {length} long and {width} wide.',
    rampRests: 'Add {n} flat rests of 1.5 m on the way. Total length {total}.',
    rampEnds: 'Also leave 1.5 m of flat ground at the top and at the bottom.',
    rampIndoor: 'Indoors, a 2025 government report asks for 1:15 or gentler.',
    // tilt tool
    tiltTitle: 'Measure the slope with this phone',
    tiltStep1: 'Put the phone face up on a flat floor. Press “Set to zero”.',
    tiltStep2: 'Put it on the ramp, pointing the same way. Press “Measure”.',
    tiltZero: 'Set to zero', tiltRead: 'Measure', tiltHold: 'Keep the phone still…',
    tiltZeroDone: 'Zero is set. Now put the phone on the ramp.', tiltMoved: 'The phone moved. Try again.',
    tiltDone: 'The slope is about {deg}°, which is 1:{ratio}.', tiltFlat: 'The ramp looks flat.',
    tiltNone: 'This device has no tilt sensor, or it is blocked. Use a tape measure.',
    tiltLimit: 'A phone can be wrong by about half a degree. A tape is better.',
    tiltClear: 'Delete the phone reading',
    // repairs
    repairs: 'Repair list', repairsNone: 'Nothing to fix in what you have checked.', repairsLeft: 'Not checked yet: {n}. The list may grow.',
    whyOrder: 'What shuts people out comes first, then what can hurt someone, then what makes things hard.',
    harm_blocks: 'Shuts people out', harm_danger: 'Can hurt someone', harm_hard: 'Makes things hard',
    effort_low: 'Small job', effort_medium: 'Medium job', effort_high: 'Building work',
    effortNote: 'Job sizes are our guess. Ask a local builder for a price.',
    markDone: 'Done', doneHint: 'Measure again after the repair to be sure.', again: 'Measure again',
    ref: 'Harmonised Guidelines 2016, section {ref}', refNbc: 'National Building Code 2016 covers this in {nbc}',
    recheckTitle: 'Measure these again',
    // chair
    chair: 'Will a wheelchair fit?', chairHint: 'Type the size of one wheelchair to see if it fits through each gap you measured. Measure the widest part, often the wheel rims.',
    chairWidth: 'Wheelchair width', chairLength: 'Wheelchair length',
    chairRows: 'This wheelchair in {name}', fit_fits: 'Fits', fit_tight: 'Very tight for hands', fit_no: 'Does not fit',
    fitSpare: '{spare} to spare', fitShort: '{spare} too narrow',
    chairNote: 'This is about one wheelchair only. A door can fit this chair and still be too narrow for others.', chairSet: 'Set the wheelchair size',
    chairNone: 'Measure a door or a passage first, then come back.',
    // report
    reportTitle: 'Access self-check report', reportPrint: 'Print or save as PDF', reportShare: 'Share as text', copied: 'Copied. You can paste it into a message.', copyFail: 'Could not copy. Select the text and copy it yourself.',
    reportDate: 'Checked on {date}', reportBy: 'Checked by {name}', reportAll: 'Everything checked', reportSummary: 'Summary',
    col_what: 'What', col_measured: 'Measured', col_needed: 'Needed', col_result: 'Result', col_ref: 'Section',
    disclaimerTitle: 'What this report is, and is not',
    disclaimer: 'This is a self-check to find problems. It is not a certified access audit, and it does not prove that a building follows the law. The numbers are from the Harmonised Guidelines of February 2016. A newer 2021 edition exists and has not been compared yet. A qualified access auditor must confirm the results before you use them for building work, permits or legal action.',
    // letter
    letterTitle: 'Ask for changes at work', letterIntro: 'This makes a letter from the problems you measured. Read it and change it before you send it.',
    letterDraft: 'DRAFT wording. Not checked by a lawyer.',
    letterFrom: 'Your name', letterTo: 'Who is it for?', letterCopy: 'Copy the letter', letterLabel: 'Your letter',
    letterEmpty: 'Check a few places first. The letter lists the problems you find.',
    letterBody: 'To: {to}\nDate: {date}\nSubject: Request for access changes at {place}\n\nDear {to},\n\nI am writing to ask for changes that would let me do my work safely and on equal terms. I measured the following problems at {place}:\n\n{list}\n\nPlease tell me which changes can be made, by what date, and what we can do until then. I am happy to walk through the building with you and show you each point.\n\nThe measurements are from a self-check and can be confirmed by a qualified access auditor.\n\nThank you,\n{from}',
    letterItem: '{n}. {place}: {what} Measured: {value}. Needed: {need}.', letterNobody: 'Sir or Madam', letterMe: '[your name]',
    // settings
    language: 'Language', textSize: 'Text size', size_1: 'Normal', size_2: 'Large', size_3: 'Very large',
    unit: 'I measure in', unit_mm: 'Millimetres', unit_cm: 'Centimetres', unit_in: 'Inches',
    backup: 'Backup', backupHint: 'Your work is only on this phone. If you clear the browser, it is gone. Save a copy.',
    backupSave: 'Save a backup file', backupLoad: 'Open a backup file', backupBad: 'That is not a backup file from this app.', backupDone: '{n} buildings added.',
    demoAgain: 'Bring back the examples', demoDone: 'The examples are back.',
    about: 'About the numbers', saveFail: 'Could not save. The phone may be full. Delete some photos and try again.',
  },
  hi: {
    app: 'एक्सेस ऑडिट लाइट',
    skip: 'सीधे मुख्य भाग पर जाएँ',
    back: 'वापस', save: 'सहेजें', cancel: 'रद्द करें', remove: 'हटाएँ', yes: 'हाँ', no: 'नहीं', settings: 'सेटिंग',
    draftLang: 'यह हिन्दी अनुवाद कच्चा है। इसकी जाँच अभी बाकी है।',
    heroTitle: 'क्या हर कोई अंदर आ सकता है?',
    heroText: 'नापने का फ़ीता और यह फ़ोन लेकर अपनी इमारत में घूमें। आपको सूची मिलेगी कि क्या ठीक करना है, सबसे ज़रूरी पहले।',
    newAudit: 'नई जाँच शुरू करें', yourAudits: 'आपकी इमारतें', demo: 'उदाहरण, असली जगह नहीं',
    noAudits: 'अभी कोई इमारत नहीं है। ऊपर से नई जाँच शुरू करें।',
    offline: 'बिना इंटरनेट चलता है। जब तक आप साझा न करें, कुछ भी फ़ोन से बाहर नहीं जाता।',
    nameLabel: 'इमारत का नाम', nameHint: 'जैसे: आशा टेलर्स, मेन रोड', nameNeeded: 'पहले नाम लिखें।',
    byLabel: 'जाँच किसने की (खाली छोड़ सकते हैं)', typeLabel: 'यह कैसी जगह है?', create: 'शुरू करें',
    type_shop: 'दुकान या क्लिनिक', type_school: 'स्कूल या कॉलेज', type_workplace: 'काम की जगह', type_other: 'कुछ और',
    places: 'जाँचने की जगहें', placesHint: 'बाहर से शुरू करके अंदर जाएँ। जो आपके यहाँ नहीं है, उसे छोड़ दें।',
    addPlace: 'जगह जोड़ें', addHint: 'हर रैम्प, दरवाज़े या कमरे के लिए एक जगह जोड़ें।',
    seeRepairs: 'मरम्मत की सूची देखें', report: 'रिपोर्ट', letter: 'अनुरोध पत्र', deleteAudit: 'यह इमारत हटाएँ',
    deleteAuditAsk: '“{name}” और उसकी सारी फ़ोटो हटाएँ? यह वापस नहीं आएगा।',
    n_fix: '{n} ठीक करने हैं', n_done: '{n} हो गए', n_ok: '{n} सही', n_recheck: '{n} दोबारा नापें', n_todo: '{n} अभी नहीं जाँचे',
    placeName: 'इस जगह का नाम (खाली छोड़ सकते हैं)', placeNameHint: 'जैसे: पीछे का दरवाज़ा',
    nextPlace: 'आगे: {name}', finish: 'पूरा करें और मरम्मत की सूची देखें', deletePlace: 'यह जगह हटाएँ',
    deletePlaceAsk: '“{name}” को उसके जवाबों और फ़ोटो के साथ हटाएँ? यह वापस नहीं आएगा।',
    howTo: 'कैसे नापें', notHere: 'हमारे यहाँ यह नहीं है',
    s_pass: 'सही', s_done: 'हो गया', s_fail: 'ठीक करना है', s_recheck: 'पक्का नहीं कह सकते', s_todo: 'नहीं जाँचा', s_invalid: 'नाप फिर देखें', s_na: 'यहाँ नहीं है', s_notneeded: 'ज़रूरी नहीं',
    needMin: 'कम से कम {min}', needMax: '{max} से ज़्यादा नहीं', needRange: '{min} से {max} के बीच', needYes: 'हाँ', needSlope: '1:{ratio} या उससे कम ढलान',
    youHave: 'आपका नाप: {value}', youSaid: 'आपका जवाब: {value}', needed: 'चाहिए: {need}',
    notNumber: 'एक संख्या लिखें, जैसे 85।', unitSlip: 'यह नाप बहुत छोटा या बहुत बड़ा लगता है। आप {unit} में नाप रहे हैं। क्या यह सही है?',
    invalidRamp: 'रैम्प अपनी ऊँचाई से छोटा नहीं हो सकता। दोनों फिर से नापें।',
    recheckRamp: 'फ़ोन का नाप सीमा के बहुत पास है, इसलिए पक्का नहीं कह सकते। ऊँचाई और लंबाई फ़ीते से नापें।',
    slopeFrom_tape: 'आपके फ़ीते के नाप से निकाला', slopeFrom_tilt: 'फ़ोन के नाप से',
    slopeWait: 'ऊपर ऊँचाई और लंबाई भरें, या नीचे फ़ोन से नापें।',
    photos: 'फ़ोटो', addPhoto: 'फ़ोटो जोड़ें', photoAlt: '{name} की फ़ोटो {n}', removePhoto: 'फ़ोटो {n} हटाएँ', photoBad: 'यह फ़ाइल फ़ोटो की तरह नहीं खुली।', photoMax: 'हर जगह के लिए 6 फ़ोटो रख सकते हैं।',
    photoHint: 'लोगों के चेहरे न लें। फ़ोटो इसी फ़ोन में रहती हैं।',
    note: 'टिप्पणी',
    rampDrawing: 'बगल से दृश्य, सही अनुपात में', rampNow: 'आपका रैम्प', rampNeeded: 'जैसा होना चाहिए',
    rampPlan: '{rise} ऊँचाई के लिए ढलान वाला भाग कम से कम {length} लंबा और {width} चौड़ा होना चाहिए।',
    rampRests: 'बीच में 1.5 m की {n} समतल जगह बनाएँ। कुल लंबाई {total}।',
    rampEnds: 'ऊपर और नीचे भी 1.5 m समतल जगह छोड़ें।',
    rampIndoor: 'इमारत के अंदर के लिए 2025 की एक सरकारी रिपोर्ट 1:15 या कम ढलान माँगती है।',
    tiltTitle: 'इस फ़ोन से ढलान नापें',
    tiltStep1: 'फ़ोन को सीधा, स्क्रीन ऊपर करके, समतल फ़र्श पर रखें। “शून्य करें” दबाएँ।',
    tiltStep2: 'अब उसी दिशा में रैम्प पर रखें। “नापें” दबाएँ।',
    tiltZero: 'शून्य करें', tiltRead: 'नापें', tiltHold: 'फ़ोन को स्थिर रखें…',
    tiltZeroDone: 'शून्य हो गया। अब फ़ोन रैम्प पर रखें।', tiltMoved: 'फ़ोन हिल गया। फिर से करें।',
    tiltDone: 'ढलान लगभग {deg}° है, यानी 1:{ratio}।', tiltFlat: 'रैम्प समतल लगता है।',
    tiltNone: 'इस फ़ोन में ढलान नापने का सेंसर नहीं है, या बंद है। फ़ीते से नापें।',
    tiltLimit: 'फ़ोन लगभग आधा डिग्री गलत हो सकता है। फ़ीता बेहतर है।',
    tiltClear: 'फ़ोन का नाप हटाएँ',
    repairs: 'मरम्मत की सूची', repairsNone: 'जो जाँचा, उसमें कुछ ठीक नहीं करना है।', repairsLeft: 'अभी नहीं जाँचे: {n}। सूची बढ़ सकती है।',
    whyOrder: 'पहले वह जो लोगों को बाहर रोकता है, फिर वह जिससे चोट लग सकती है, फिर वह जिससे मुश्किल होती है।',
    harm_blocks: 'लोगों को रोकता है', harm_danger: 'चोट लग सकती है', harm_hard: 'मुश्किल बढ़ाता है',
    effort_low: 'छोटा काम', effort_medium: 'मध्यम काम', effort_high: 'निर्माण का काम',
    effortNote: 'काम का आकार हमारा अंदाज़ा है। दाम के लिए स्थानीय मिस्त्री से पूछें।',
    markDone: 'हो गया', doneHint: 'मरम्मत के बाद फिर से नापें।', again: 'फिर से नापें',
    ref: 'Harmonised Guidelines 2016, भाग {ref}', refNbc: 'National Building Code 2016 में यह {nbc} में है',
    recheckTitle: 'इन्हें फिर से नापें',
    chair: 'क्या व्हीलचेयर निकल पाएगी?', chairHint: 'एक व्हीलचेयर का नाप लिखें और देखें कि वह हर नापी हुई जगह से निकलेगी या नहीं। सबसे चौड़ा भाग नापें, अक्सर पहियों के रिम।',
    chairWidth: 'व्हीलचेयर की चौड़ाई', chairLength: 'व्हीलचेयर की लंबाई',
    chairRows: '{name} में यह व्हीलचेयर', fit_fits: 'निकल जाएगी', fit_tight: 'हाथों के लिए बहुत तंग', fit_no: 'नहीं निकलेगी',
    fitSpare: '{spare} जगह बचेगी', fitShort: '{spare} कम है',
    chairNote: 'यह केवल एक व्हीलचेयर के बारे में है। दरवाज़ा इसके लिए ठीक होकर भी दूसरों के लिए तंग हो सकता है।', chairSet: 'व्हीलचेयर का नाप भरें',
    chairNone: 'पहले कोई दरवाज़ा या रास्ता नापें, फिर यहाँ आएँ।',
    reportTitle: 'सुगमता स्व-जाँच रिपोर्ट', reportPrint: 'प्रिंट करें या PDF सहेजें', reportShare: 'संदेश के रूप में भेजें', copied: 'कॉपी हो गया। अब संदेश में चिपकाएँ।', copyFail: 'कॉपी नहीं हुआ। लिखा हुआ चुनकर ख़ुद कॉपी करें।',
    reportDate: 'जाँच की तारीख {date}', reportBy: 'जाँच करने वाले: {name}', reportAll: 'जो कुछ जाँचा गया', reportSummary: 'सारांश',
    col_what: 'क्या', col_measured: 'नाप', col_needed: 'चाहिए', col_result: 'नतीजा', col_ref: 'भाग',
    disclaimerTitle: 'यह रिपोर्ट क्या है और क्या नहीं',
    disclaimer: 'यह कमियाँ खोजने के लिए स्व-जाँच है। यह प्रमाणित ऑडिट नहीं है और यह साबित नहीं करती कि इमारत कानून के अनुसार है। नाप फ़रवरी 2016 की Harmonised Guidelines से हैं। 2021 का नया संस्करण आ चुका है और उससे मिलान अभी नहीं हुआ है। निर्माण, अनुमति या कानूनी काम में इस्तेमाल से पहले योग्य एक्सेस ऑडिटर से पुष्टि कराएँ।',
    letterTitle: 'काम की जगह पर बदलाव माँगें', letterIntro: 'यह आपकी नापी हुई कमियों से पत्र बनाता है। भेजने से पहले पढ़ें और बदलें।',
    letterDraft: 'कच्चा मसौदा। वकील ने जाँच नहीं की है।',
    letterFrom: 'आपका नाम', letterTo: 'पत्र किसके लिए है?', letterCopy: 'पत्र कॉपी करें', letterLabel: 'आपका पत्र',
    letterEmpty: 'पहले कुछ जगहें जाँचें। पत्र में मिली हुई कमियाँ आएँगी।',
    letterBody: 'सेवा में: {to}\nतारीख: {date}\nविषय: {place} में सुगमता के लिए बदलाव का अनुरोध\n\nआदरणीय {to},\n\nमैं ऐसे बदलावों का अनुरोध करने के लिए लिख रहा/रही हूँ जिनसे मैं सुरक्षित और बराबरी से काम कर सकूँ। मैंने {place} में ये कमियाँ नापी हैं:\n\n{list}\n\nकृपया बताएँ कि कौन से बदलाव हो सकते हैं, किस तारीख तक, और तब तक क्या किया जा सकता है। मैं आपके साथ चलकर हर बात दिखा सकता/सकती हूँ।\n\nये नाप स्व-जाँच के हैं और योग्य एक्सेस ऑडिटर से इनकी पुष्टि कराई जा सकती है।\n\nधन्यवाद,\n{from}',
    letterItem: '{n}. {place}: {what} नाप: {value}। चाहिए: {need}।', letterNobody: 'महोदय/महोदया', letterMe: '[आपका नाम]',
    language: 'भाषा', textSize: 'अक्षरों का आकार', size_1: 'सामान्य', size_2: 'बड़ा', size_3: 'बहुत बड़ा',
    unit: 'मैं इसमें नापता/नापती हूँ', unit_mm: 'मिलीमीटर', unit_cm: 'सेंटीमीटर', unit_in: 'इंच',
    backup: 'बैकअप', backupHint: 'आपका काम केवल इसी फ़ोन में है। ब्राउज़र साफ़ करने पर मिट जाएगा। एक कॉपी रखें।',
    backupSave: 'बैकअप फ़ाइल सहेजें', backupLoad: 'बैकअप फ़ाइल खोलें', backupBad: 'यह इस ऐप की बैकअप फ़ाइल नहीं है।', backupDone: '{n} इमारतें जोड़ी गईं।',
    demoAgain: 'उदाहरण वापस लाएँ', demoDone: 'उदाहरण वापस आ गए।',
    about: 'नापों के बारे में', saveFail: 'सहेजा नहीं गया। फ़ोन भरा हो सकता है। कुछ फ़ोटो हटाकर फिर करें।',
  },
};

export const KIND_TEXT = {
  parking: { en: 'Parking', hi: 'पार्किंग' },
  entrance: { en: 'Entrance', hi: 'प्रवेश द्वार' },
  ramp: { en: 'Ramp', hi: 'रैम्प' },
  door: { en: 'Inside door', hi: 'अंदर का दरवाज़ा' },
  corridor: { en: 'Passage or aisle', hi: 'गलियारा या रास्ता' },
  counter: { en: 'Counter', hi: 'काउंटर' },
  desk: { en: 'Work desk', hi: 'काम की मेज़' },
  lift: { en: 'Lift', hi: 'लिफ्ट' },
  toilet: { en: 'Toilet', hi: 'शौचालय' },
};

export const DEMO_TEXT = {
  en: { shop: 'Demo Corner Grocery', office: 'Demo Small Office', front: 'Front door', frontramp: 'Front ramp', aisle: 'Main aisle', till: 'Billing counter', park: 'Parking', main: 'Main door', sideramp: 'Side ramp', hall: 'Hallway', desk1: 'Desk by the window', wc: 'Ground floor toilet', rampNote: 'Concrete ramp added last year. Drops straight onto the road.' },
  hi: { shop: 'उदाहरण किराना दुकान', office: 'उदाहरण छोटा दफ़्तर', front: 'सामने का दरवाज़ा', frontramp: 'सामने का रैम्प', aisle: 'मुख्य रास्ता', till: 'बिल काउंटर', park: 'पार्किंग', main: 'मुख्य दरवाज़ा', sideramp: 'बगल का रैम्प', hall: 'गलियारा', desk1: 'खिड़की के पास की मेज़', wc: 'नीचे का शौचालय', rampNote: 'पिछले साल बना सीमेंट का रैम्प। सीधे सड़क पर उतरता है।' },
};

// q: the question. how: how to measure. fix: what to do. short: name used in lists and the report.
export const CHECK_TEXT = {
  parking_width: {
    en: { short: 'Width of the reserved parking space', q: 'How wide is the parking space for disabled drivers?', how: 'Measure across, and include the striped area beside it.', fix: 'Repaint one space to be {min} wide, with a striped area for the wheelchair.' },
    hi: { short: 'आरक्षित पार्किंग की चौड़ाई', q: 'विकलांग चालकों की पार्किंग कितनी चौड़ी है?', how: 'आर-पार नापें। बगल का धारीदार भाग भी जोड़ें।', fix: 'एक जगह को {min} चौड़ा रंगें, साथ में व्हीलचेयर के लिए धारीदार भाग रखें।' } },
  parking_distance: {
    en: { short: 'Distance from parking to the entrance', q: 'How many metres is it from that space to the entrance?', how: 'Count big steps. One big step is about one metre.', fix: 'Move the reserved space to within {max} of the entrance.' },
    hi: { short: 'पार्किंग से प्रवेश की दूरी', q: 'उस जगह से प्रवेश कितने मीटर दूर है?', how: 'बड़े कदम गिनें। एक बड़ा कदम लगभग एक मीटर होता है।', fix: 'आरक्षित जगह को प्रवेश से {max} के अंदर लाएँ।' } },
  parking_firm: {
    en: { short: 'Parking ground is firm and level', q: 'Is the ground there firm and level?', how: 'Loose sand, gravel or holes mean “No”.', fix: 'Pave or level the reserved space.' },
    hi: { short: 'पार्किंग की ज़मीन पक्की और समतल', q: 'क्या वहाँ की ज़मीन पक्की और समतल है?', how: 'रेत, बजरी या गड्ढे हों तो “नहीं”।', fix: 'आरक्षित जगह को पक्का या समतल करें।' } },
  entrance_step: {
    en: { short: 'Step at the entrance', q: 'How high is the step at the entrance?', how: 'Measure from the ground to the top of the last step. Type 0 if it is level, or if a ramp takes you over it.', fix: 'Build a ramp over the step, or open a level entrance beside it.' },
    hi: { short: 'प्रवेश पर सीढ़ी', q: 'प्रवेश पर सीढ़ी कितनी ऊँची है?', how: 'ज़मीन से आख़िरी सीढ़ी के ऊपर तक नापें। समतल हो या रैम्प हो तो 0 लिखें।', fix: 'सीढ़ी पर रैम्प बनाएँ, या बगल में समतल प्रवेश खोलें।' } },
  entrance_door: {
    en: { short: 'Entrance door opening', q: 'How wide is the entrance when the door is open?', how: 'Open the door fully. Measure the empty gap a person goes through, not the door itself.', fix: 'Widen the entrance to {min} clear. First try opening the second door leaf or changing the hinges.' },
    hi: { short: 'प्रवेश द्वार की खुली चौड़ाई', q: 'दरवाज़ा खुलने पर प्रवेश कितना चौड़ा है?', how: 'दरवाज़ा पूरा खोलें। जिस खाली जगह से लोग जाते हैं उसे नापें, दरवाज़े को नहीं।', fix: 'प्रवेश को {min} खुला करें। पहले दूसरा पल्ला खोलकर या कब्ज़े बदलकर देखें।' } },
  entrance_space: {
    en: { short: 'Flat space at the entrance', q: 'How much flat space is there in front of the door?', how: 'Measure across and outward. Type the smaller number.', fix: 'Make a flat area of {min} by {min} at the door. Move anything stored there.' },
    hi: { short: 'प्रवेश पर समतल जगह', q: 'दरवाज़े के सामने कितनी समतल जगह है?', how: 'चौड़ाई और लंबाई दोनों नापें। छोटी संख्या लिखें।', fix: 'दरवाज़े पर {min} गुणा {min} की समतल जगह बनाएँ। वहाँ रखा सामान हटाएँ।' } },
  ramp_rise: {
    en: { short: 'Height of the ramp', q: 'How high does the ramp go?', how: 'Measure straight up, from the ground at the bottom to the floor at the top.', fix: '' },
    hi: { short: 'रैम्प की ऊँचाई', q: 'रैम्प कितना ऊपर जाता है?', how: 'नीचे की ज़मीन से ऊपर के फ़र्श तक सीधा ऊपर नापें।', fix: '' } },
  ramp_length: {
    en: { short: 'Length of the ramp', q: 'How long is the sloping part?', how: 'Lay the tape on the ramp, from the bottom to the top. Leave out the flat parts.', fix: '' },
    hi: { short: 'रैम्प की लंबाई', q: 'ढलान वाला भाग कितना लंबा है?', how: 'फ़ीता रैम्प पर रखें, नीचे से ऊपर तक। समतल भाग न जोड़ें।', fix: '' } },
  ramp_slope: {
    en: { short: 'Slope of the ramp', q: 'Is the ramp gentle enough?', how: 'The app works this out from the height and the length.', fix: 'Rebuild the ramp longer so it is 1:{ratio} or gentler. Until then, put up a warning and offer help.' },
    hi: { short: 'रैम्प की ढलान', q: 'क्या रैम्प की ढलान काफ़ी कम है?', how: 'ऐप इसे ऊँचाई और लंबाई से निकालता है।', fix: 'रैम्प को लंबा करके 1:{ratio} या कम ढलान का बनाएँ। तब तक चेतावनी लगाएँ और मदद दें।' } },
  ramp_width: {
    en: { short: 'Width of the ramp', q: 'How wide is the ramp?', how: 'Measure between the rails or edges, at the narrowest point.', fix: 'Widen the ramp to {min}.' },
    hi: { short: 'रैम्प की चौड़ाई', q: 'रैम्प कितना चौड़ा है?', how: 'रेलिंग या किनारों के बीच, सबसे तंग जगह पर नापें।', fix: 'रैम्प को {min} चौड़ा करें।' } },
  ramp_run: {
    en: { short: 'Longest slope without a rest', q: 'What is the longest slope without a flat place to rest?', how: 'If there is no flat part in the middle, this is the full length.', fix: 'Add a flat rest so that no slope is longer than {max}.' },
    hi: { short: 'बिना आराम की सबसे लंबी ढलान', q: 'बिना समतल जगह के सबसे लंबी ढलान कितनी है?', how: 'बीच में समतल भाग न हो तो पूरी लंबाई लिखें।', fix: 'बीच में समतल जगह बनाएँ ताकि कोई ढलान {max} से लंबी न हो।' } },
  ramp_landing: {
    en: { short: 'Flat space at the ends of the ramp', q: 'How much flat space is there at the top and bottom?', how: 'Measure both. Type the smaller number.', fix: 'Make {min} of flat ground at the top and the bottom, away from traffic.' },
    hi: { short: 'रैम्प के सिरों पर समतल जगह', q: 'रैम्प के ऊपर और नीचे कितनी समतल जगह है?', how: 'दोनों नापें। छोटी संख्या लिखें।', fix: 'ऊपर और नीचे {min} समतल जगह बनाएँ, गाड़ियों से दूर।' } },
  ramp_rails: {
    en: { short: 'Handrails on both sides', q: 'Are there handrails on both sides?', how: 'They should not stop part of the way.', fix: 'Fix handrails on both sides, 76 to 90 cm high, going 30 cm past each end.' },
    hi: { short: 'दोनों ओर रेलिंग', q: 'क्या दोनों ओर पकड़ने की रेलिंग है?', how: 'रेलिंग बीच में टूटनी नहीं चाहिए।', fix: 'दोनों ओर 76 से 90 cm ऊँची रेलिंग लगाएँ, जो हर सिरे से 30 cm आगे तक जाए।' } },
  ramp_grip: {
    en: { short: 'Ramp is not slippery', q: 'Does the ramp grip your shoes when it is wet?', how: 'Pour a little water and rub it with your shoe. Smooth tiles or polished stone mean “No”.', fix: 'Add anti-slip strips or a rough finish. Make sure water runs off.' },
    hi: { short: 'रैम्प फिसलन वाला नहीं', q: 'क्या गीला होने पर भी रैम्प पर जूता टिकता है?', how: 'थोड़ा पानी डालकर जूता रगड़ें। चिकनी टाइल या पॉलिश पत्थर हो तो “नहीं”।', fix: 'फिसलन रोकने वाली पट्टी या खुरदरी सतह लगाएँ। पानी जमा न होने दें।' } },
  door_width: {
    en: { short: 'Door opening', q: 'How wide is the gap when the door is open?', how: 'Open the door fully. Measure the empty gap, from the door face to the frame.', fix: 'Widen the opening to {min}. First try different hinges or a sliding door.' },
    hi: { short: 'दरवाज़े की खुली चौड़ाई', q: 'दरवाज़ा खुलने पर कितनी जगह खुलती है?', how: 'दरवाज़ा पूरा खोलें। दरवाज़े से चौखट तक खाली जगह नापें।', fix: 'जगह को {min} खुला करें। पहले दूसरे कब्ज़े या सरकने वाला दरवाज़ा देखें।' } },
  door_sill: {
    en: { short: 'Bump at the door', q: 'How high is the bump or sill on the floor?', how: 'Type 0 if the floor is level.', fix: 'Remove the bump, or cut it down to {max} with sloped edges.' },
    hi: { short: 'दरवाज़े की चौखट', q: 'फ़र्श पर चौखट कितनी ऊँची है?', how: 'फ़र्श समतल हो तो 0 लिखें।', fix: 'चौखट हटाएँ, या {max} तक घिसकर किनारे ढलवाँ करें।' } },
  door_handle: {
    en: { short: 'Height of the door handle', q: 'How high is the door handle?', how: 'Measure from the floor to the middle of the handle.', fix: 'Move the handle to between {min} and {max} from the floor.' },
    hi: { short: 'दरवाज़े के हैंडल की ऊँचाई', q: 'दरवाज़े का हैंडल कितना ऊँचा है?', how: 'फ़र्श से हैंडल के बीच तक नापें।', fix: 'हैंडल को फ़र्श से {min} और {max} के बीच लगाएँ।' } },
  door_onehand: {
    en: { short: 'Door opens with a closed fist', q: 'Can you open the door with one closed fist?', how: 'Try it. A round knob usually means “No”.', fix: 'Change the round knob for a lever or a pull handle.' },
    hi: { short: 'दरवाज़ा बंद मुट्ठी से खुलता है', q: 'क्या एक बंद मुट्ठी से दरवाज़ा खुल जाता है?', how: 'करके देखें। गोल नॉब हो तो अक्सर “नहीं”।', fix: 'गोल नॉब की जगह लीवर या खींचने वाला हैंडल लगाएँ।' } },
  corridor_width: {
    en: { short: 'Narrowest part of the passage', q: 'How wide is the narrowest part?', how: 'Measure the space people really have, between shelves, boxes or furniture.', fix: 'Move shelves and boxes so the way is {min} wide.' },
    hi: { short: 'रास्ते का सबसे तंग भाग', q: 'सबसे तंग जगह कितनी चौड़ी है?', how: 'अलमारी, डिब्बों या फ़र्नीचर के बीच असली खाली जगह नापें।', fix: 'अलमारी और डिब्बे हटाकर रास्ता {min} चौड़ा करें।' } },
  corridor_turn: {
    en: { short: 'Space to turn around', q: 'How wide is the biggest clear space to turn around?', how: 'Look for a clear square on the floor. Measure one side.', fix: 'Keep one clear square of {min} by {min}, so a wheelchair can turn.' },
    hi: { short: 'मुड़ने की जगह', q: 'घूमने के लिए सबसे बड़ी खाली जगह कितनी चौड़ी है?', how: 'फ़र्श पर खाली चौकोर जगह देखें। एक तरफ़ नापें।', fix: '{min} गुणा {min} की एक जगह खाली रखें ताकि व्हीलचेयर मुड़ सके।' } },
  corridor_clear: {
    en: { short: 'Nothing sticks out', q: 'Is the way free of things that stick out or lie on the floor?', how: 'Look for signs, open cupboards, wires and boxes.', fix: 'Clear the way every day. Move signs and fittings that stick out.' },
    hi: { short: 'रास्ते में कुछ निकला हुआ नहीं', q: 'क्या रास्ते में कोई चीज़ बाहर निकली या पड़ी नहीं है?', how: 'बोर्ड, खुली अलमारी, तार और डिब्बे देखें।', fix: 'रास्ता रोज़ साफ़ रखें। बाहर निकले बोर्ड और सामान हटाएँ।' } },
  counter_height: {
    en: { short: 'Height of the counter', q: 'How high is the lowest part of the counter?', how: 'Measure from the floor to the top.', fix: 'Make one part of the counter {max} high or lower. A small table beside it can help today.' },
    hi: { short: 'काउंटर की ऊँचाई', q: 'काउंटर का सबसे नीचा भाग कितना ऊँचा है?', how: 'फ़र्श से ऊपर की सतह तक नापें।', fix: 'काउंटर का एक भाग {max} या उससे नीचा करें। अभी के लिए बगल में छोटी मेज़ रख सकते हैं।' } },
  counter_knee: {
    en: { short: 'Knee space under the counter', q: 'How high is the open space under it for knees?', how: 'Measure from the floor to the underside. Type 0 if it is closed.', fix: 'Leave {min} of open height under the low part.' },
    hi: { short: 'काउंटर के नीचे घुटनों की जगह', q: 'घुटनों के लिए नीचे खुली जगह कितनी ऊँची है?', how: 'फ़र्श से निचली सतह तक नापें। बंद हो तो 0 लिखें।', fix: 'नीचे भाग के नीचे {min} खुली जगह छोड़ें।' } },
  counter_floor: {
    en: { short: 'Clear floor at the counter', q: 'Is there clear floor of 90 by 120 cm in front of it?', how: 'That is about the size of one wheelchair.', fix: 'Keep 90 by 120 cm of floor clear in front of the counter.' },
    hi: { short: 'काउंटर के सामने खाली फ़र्श', q: 'क्या सामने 90 गुणा 120 cm फ़र्श खाली है?', how: 'यह लगभग एक व्हीलचेयर जितनी जगह है।', fix: 'काउंटर के सामने 90 गुणा 120 cm फ़र्श खाली रखें।' } },
  desk_height: {
    en: { short: 'Height of the desk', q: 'How high is the desk?', how: 'Measure from the floor to the top.', fix: 'Lower the desk to {max}, or use one that moves up and down.' },
    hi: { short: 'मेज़ की ऊँचाई', q: 'मेज़ कितनी ऊँची है?', how: 'फ़र्श से ऊपर की सतह तक नापें।', fix: 'मेज़ को {max} तक नीचा करें, या ऊपर-नीचे होने वाली मेज़ लें।' } },
  desk_knee_height: {
    en: { short: 'Knee space height under the desk', q: 'How high is the open space under the desk?', how: 'Measure from the floor to the lowest bar or drawer.', fix: 'Remove the drawer or bar so there is {min} of open height.' },
    hi: { short: 'मेज़ के नीचे की ऊँचाई', q: 'मेज़ के नीचे खुली जगह कितनी ऊँची है?', how: 'फ़र्श से सबसे नीची पट्टी या दराज़ तक नापें।', fix: 'दराज़ या पट्टी हटाएँ ताकि {min} खुली ऊँचाई मिले।' } },
  desk_knee_width: {
    en: { short: 'Knee space width under the desk', q: 'How wide is the open space under the desk?', how: 'Measure between the legs or cupboards.', fix: 'Move cupboards so there is {min} of open width.' },
    hi: { short: 'मेज़ के नीचे की चौड़ाई', q: 'मेज़ के नीचे खुली जगह कितनी चौड़ी है?', how: 'पायों या अलमारी के बीच नापें।', fix: 'अलमारी हटाएँ ताकि {min} खुली चौड़ाई मिले।' } },
  desk_floor: {
    en: { short: 'Clear floor at the desk', q: 'Is there clear floor of 90 by 120 cm at the desk?', how: 'That is about the size of one wheelchair.', fix: 'Move furniture to keep 90 by 120 cm of floor clear.' },
    hi: { short: 'मेज़ पर खाली फ़र्श', q: 'क्या मेज़ पर 90 गुणा 120 cm फ़र्श खाली है?', how: 'यह लगभग एक व्हीलचेयर जितनी जगह है।', fix: 'फ़र्नीचर हटाकर 90 गुणा 120 cm फ़र्श खाली रखें।' } },
  desk_switch: {
    en: { short: 'Height of switches and sockets', q: 'How high are the switches and sockets this person uses?', how: 'Measure from the floor. Type the one furthest from the right height.', fix: 'Move them to between {min} and {max} from the floor, or add an extension board.' },
    hi: { short: 'स्विच और सॉकेट की ऊँचाई', q: 'इस व्यक्ति के काम के स्विच और सॉकेट कितने ऊँचे हैं?', how: 'फ़र्श से नापें। जो सबसे गलत ऊँचाई पर हो, वह लिखें।', fix: 'इन्हें फ़र्श से {min} और {max} के बीच लगाएँ, या एक्सटेंशन बोर्ड दें।' } },
  lift_door: {
    en: { short: 'Lift door opening', q: 'How wide does the lift door open?', how: 'Measure the empty gap when it is fully open.', fix: 'Ask the lift company about a {min} door.' },
    hi: { short: 'लिफ्ट के दरवाज़े की चौड़ाई', q: 'लिफ्ट का दरवाज़ा कितना खुलता है?', how: 'पूरा खुलने पर खाली जगह नापें।', fix: 'लिफ्ट कंपनी से {min} के दरवाज़े के बारे में पूछें।' } },
  lift_width: {
    en: { short: 'Width inside the lift', q: 'How wide is the lift inside?', how: 'Measure from side wall to side wall.', fix: 'A new lift should be {min} wide inside. Until then, offer the service on the ground floor.' },
    hi: { short: 'लिफ्ट की अंदर की चौड़ाई', q: 'लिफ्ट अंदर से कितनी चौड़ी है?', how: 'एक दीवार से दूसरी दीवार तक नापें।', fix: 'नई लिफ्ट अंदर से {min} चौड़ी हो। तब तक नीचे की मंज़िल पर सेवा दें।' } },
  lift_depth: {
    en: { short: 'Depth inside the lift', q: 'How deep is the lift inside?', how: 'Measure from the door to the back wall.', fix: 'A new lift should be {min} deep inside. Until then, offer the service on the ground floor.' },
    hi: { short: 'लिफ्ट की अंदर की गहराई', q: 'लिफ्ट अंदर से कितनी गहरी है?', how: 'दरवाज़े से पिछली दीवार तक नापें।', fix: 'नई लिफ्ट अंदर से {min} गहरी हो। तब तक नीचे की मंज़िल पर सेवा दें।' } },
  lift_buttons: {
    en: { short: 'Height of the lift buttons', q: 'How high are the lift buttons?', how: 'Measure from the floor. Type the one furthest from the right height.', fix: 'Move the buttons to between {min} and {max} from the floor.' },
    hi: { short: 'लिफ्ट के बटन की ऊँचाई', q: 'लिफ्ट के बटन कितने ऊँचे हैं?', how: 'फ़र्श से नापें। जो सबसे गलत ऊँचाई पर हो, वह लिखें।', fix: 'बटन फ़र्श से {min} और {max} के बीच लगाएँ।' } },
  lift_gap: {
    en: { short: 'Gap at the lift door', q: 'How wide is the gap between the lift and the floor?', how: 'Measure the gap where wheels cross.', fix: 'Ask the lift company to bring the gap down to {max}.' },
    hi: { short: 'लिफ्ट के दरवाज़े पर दरार', q: 'लिफ्ट और फ़र्श के बीच दरार कितनी चौड़ी है?', how: 'जहाँ से पहिए गुज़रते हैं वहाँ नापें।', fix: 'लिफ्ट कंपनी से दरार {max} तक कराएँ।' } },
  toilet_door: {
    en: { short: 'Toilet door opening', q: 'How wide is the gap when the toilet door is open?', how: 'Open the door fully and measure the empty gap.', fix: 'Widen the opening to {min}. A sliding door can save space.' },
    hi: { short: 'शौचालय के दरवाज़े की चौड़ाई', q: 'शौचालय का दरवाज़ा खुलने पर कितनी जगह खुलती है?', how: 'दरवाज़ा पूरा खोलकर खाली जगह नापें।', fix: 'जगह को {min} खुला करें। सरकने वाला दरवाज़ा जगह बचाता है।' } },
  toilet_outward: {
    en: { short: 'Toilet door opens outward', q: 'Does the toilet door open outward, or slide?', how: 'If someone falls inside, a door that opens inward can be blocked.', fix: 'Turn the door so it opens outward.' },
    hi: { short: 'शौचालय का दरवाज़ा बाहर खुलता है', q: 'क्या शौचालय का दरवाज़ा बाहर खुलता या सरकता है?', how: 'कोई अंदर गिर जाए तो अंदर खुलने वाला दरवाज़ा अटक सकता है।', fix: 'दरवाज़े को बाहर की ओर खुलने वाला करें।' } },
  toilet_short: {
    en: { short: 'Short side of the toilet room', q: 'How long is the short side of the toilet room?', how: 'Measure from wall to wall.', fix: 'Make the room at least {min} on its short side. Joining two small toilets can work.' },
    hi: { short: 'शौचालय की छोटी भुजा', q: 'शौचालय के कमरे की छोटी भुजा कितनी है?', how: 'दीवार से दीवार तक नापें।', fix: 'छोटी भुजा कम से कम {min} करें। दो छोटे शौचालय जोड़ सकते हैं।' } },
  toilet_long: {
    en: { short: 'Long side of the toilet room', q: 'How long is the long side of the toilet room?', how: 'Measure from wall to wall.', fix: 'Make the room at least {min} on its long side.' },
    hi: { short: 'शौचालय की लंबी भुजा', q: 'शौचालय के कमरे की लंबी भुजा कितनी है?', how: 'दीवार से दीवार तक नापें।', fix: 'लंबी भुजा कम से कम {min} करें।' } },
  toilet_side: {
    en: { short: 'Space beside the toilet seat', q: 'How much clear space is there beside the seat?', how: 'Measure on the more open side. A wheelchair parks here.', fix: 'Clear {min} beside the seat. Move bins, buckets and pipes.' },
    hi: { short: 'सीट के बगल की जगह', q: 'सीट के बगल में कितनी खाली जगह है?', how: 'जिस ओर ज़्यादा जगह हो वहाँ नापें। व्हीलचेयर यहीं रुकती है।', fix: 'सीट के बगल {min} खाली करें। बाल्टी, डिब्बे और पाइप हटाएँ।' } },
  toilet_seat: {
    en: { short: 'Height of the toilet seat', q: 'How high is the toilet seat?', how: 'Measure from the floor to the top of the seat. If there is only a squat toilet, type 0.', fix: 'The seat should be {min} to {max} high. A raised base or seat can help.' },
    hi: { short: 'टॉयलेट सीट की ऊँचाई', q: 'टॉयलेट सीट कितनी ऊँची है?', how: 'फ़र्श से सीट के ऊपर तक नापें। केवल देसी सीट हो तो 0 लिखें।', fix: 'सीट {min} से {max} ऊँची हो। नीचे चबूतरा या ऊँची सीट लगा सकते हैं।' } },
  toilet_bars: {
    en: { short: 'Grab bars at the seat', q: 'Are there strong grab bars beside the seat?', how: 'Pull hard. A towel rail is not a grab bar.', fix: 'Fix an L-shaped bar on the near wall and a folding bar on the other side. Use strong wall anchors.' },
    hi: { short: 'सीट पर पकड़ने की छड़', q: 'क्या सीट के पास पकड़ने की मज़बूत छड़ें हैं?', how: 'ज़ोर से खींचकर देखें। तौलिया टाँगने की छड़ नहीं चलेगी।', fix: 'पास की दीवार पर L आकार की छड़ और दूसरी ओर मुड़ने वाली छड़ लगाएँ। मज़बूत बोल्ट लगाएँ।' } },
  toilet_alarm: {
    en: { short: 'Way to call for help', q: 'Can someone on the floor call for help?', how: 'Look for a bell or cord that can be reached from the floor.', fix: 'Fix two call buttons near the seat, at 30 cm and 90 cm from the floor.' },
    hi: { short: 'मदद बुलाने का साधन', q: 'क्या फ़र्श पर गिरा व्यक्ति मदद बुला सकता है?', how: 'ऐसी घंटी या डोरी देखें जो फ़र्श से पकड़ी जा सके।', fix: 'सीट के पास फ़र्श से 30 cm और 90 cm पर दो बटन लगाएँ।' } },
};

export function fill(text, vars = {}) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
