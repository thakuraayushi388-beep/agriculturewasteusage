/* JavaScript Logic for Agriculture Waste Usage (AWU) Portal */

// --- Translation Dictionary for Dynamic content (Waste Details & Scanner) ---
const dynamicTranslations = {
    en: {
        scanActive: "Scanning waste image...",
        scanFinished: "Scan completed successfully!",
        invalidMobile: "Please enter a valid 10-digit mobile number.",
        formSuccess: "Form submitted successfully! Thank you.",
        feedbackSuccess: "Thank you for your feedback!",
        fillRating: "Please select a star rating.",
        selectDistrict: "Please select a district.",
        viewScheme: "View Scheme",
        viewMarket: "View Market",
        viewKnowledge: "View Knowledge",
        usesTitle: "Possible Uses",
        benefitsTitle: "Benefits",
        precautionsTitle: "Precautions",
        detectedWaste: "Detected Waste",
        uses: "Uses",
        scheme: "Related Scheme",
        market: "Market Demand",
        confidence: "Confidence Score",
        scanInstructions: "Click or Drag agricultural waste image here to test",
        scanningProgress: "Scanning in progress... Please wait."
    },
    hi: {
        scanActive: "कचरे की छवि को स्कैन किया जा रहा है...",
        scanFinished: "स्कैन सफलतापूर्वक पूरा हुआ!",
        invalidMobile: "कृपया एक वैध 10-अंकीय मोबाइल नंबर दर्ज करें।",
        formSuccess: "फॉर्म सफलतापूर्वक जमा हो गया! धन्यवाद।",
        feedbackSuccess: "आपकी प्रतिक्रिया के लिए धन्यवाद!",
        fillRating: "कृपया स्टार रेटिंग का चयन करें।",
        selectDistrict: "कृपया एक जिले का चयन करें।",
        viewScheme: "योजना देखें",
        viewMarket: "बाजार देखें",
        viewKnowledge: "ज्ञान केंद्र देखें",
        usesTitle: "संभावित उपयोग",
        benefitsTitle: "लाभ",
        precautionsTitle: "सावधानियां",
        detectedWaste: "पहचाना गया कचरा",
        uses: "उपयोग",
        scheme: "संबंधित योजना",
        market: "बाजार की मांग",
        confidence: "सटीकता स्कोर",
        scanInstructions: "परीक्षण के लिए कृषि कचरे की छवि यहां क्लिक करें या खींचें",
        scanningProgress: "स्कैनिंग प्रगति पर है... कृपया प्रतीक्षा करें।"
    }
};

// Database of Waste Items (referenced by clicking cards)
const wasteData = {
    // Crop Waste
    wheat_straw: {
        id: "wheat_straw",
        category: "crop",
        name: { en: "Wheat Straw", hi: "गेंहू का भूसा" },
        wasteProduced: { 
            en: "Straw left after harvesting wheat grains. Rich in cellulose and lignin.", 
            hi: "गेहूं के दानों की कटाई के बाद बचा हुआ भूसा। सेल्यूलोज और लिग्निन से भरपूर।" 
        },
        uses: {
            en: ["Compost & Vermicompost", "Mushroom Cultivation", "Animal Feed Formulation", "Mulching in fields", "Paper & Cardboard Industry", "Biomass briquettes for fuel"],
            hi: ["खाद और केंचुआ खाद", "मशरूम की खेती", "पशु आहार तैयार करना", "खेतों में मल्चिंग", "कागज और कार्डबोर्ड उद्योग", "ईंधन के लिए बायोमास ब्रिकेट"]
        },
        benefits: {
            en: ["Reduces soil evaporation as mulch", "High fiber source for livestock feed", "Eco-friendly alternative to plastic packaging"],
            hi: ["मल्चिंग के रूप में मिट्टी के वाष्पीकरण को कम करता है", "पशुओं के चारे के लिए उच्च फाइबर स्रोत", "प्लास्टिक पैकेजिंग का पर्यावरण के अनुकूल विकल्प"]
        },
        precautions: {
            en: ["Avoid burning in open fields (causes heavy air pollution)", "Store in dry places to avoid fungal mold", "Chop finely before using for feed or compost"],
            hi: ["खुले खेतों में जलाने से बचें (भारी वायु प्रदूषण का कारण बनता है)", "फंगल मोल्ड से बचने के लिए सूखे स्थानों पर स्टोर करें", "चारे या खाद के लिए उपयोग करने से पहले बारीक काट लें"]
        },
        schemeId: "crm_scheme",
        marketId: "biomass_buyer"
    },
    rice_straw: {
        id: "rice_straw",
        category: "crop",
        name: { en: "Rice Straw (Parali)", hi: "धान की पुआल (पराली)" },
        wasteProduced: { 
            en: "Stubble and straw remaining after paddy harvest. Represents a major burning hazard in North India.", 
            hi: "धान की कटाई के बाद बचे ठूंठ और पुआल। उत्तर भारत में एक बड़ी आगजनी की समस्या।" 
        },
        uses: {
            en: ["Biogas & Bio-ethanol generation", "Power generation in Biomass Plants", "Eco-friendly packaging material", "Paper production", "Straw bale construction boards"],
            hi: ["बायोगास और बायो-इथेनॉल उत्पादन", "बायोमास संयंत्रों में बिजली उत्पादन", "पर्यावरण के अनुकूल पैकेजिंग सामग्री", "कागज उत्पादन", "पुआल के गट्ठर निर्माण बोर्ड"]
        },
        benefits: {
            en: ["High energy potential for clean biofuels", "Reduces carbon footprint compared to coal", "Creates local rural employment in collection centers"],
            hi: ["स्वच्छ जैव ईंधन के लिए उच्च ऊर्जा क्षमता", "कोयले की तुलना में कार्बन फुटप्रिंट कम करता है", "संग्रह केंद्रों में स्थानीय ग्रामीण रोजगार पैदा करता है"]
        },
        precautions: {
            en: ["Open burning is legally banned and fined", "High silica content limits direct livestock feeding", "Requires baler machines for efficient transport"],
            hi: ["खुले में जलाना कानूनी रूप से प्रतिबंधित और दंडनीय है", "उच्च सिलिका सामग्री सीधे पशुओं को खिलाने को सीमित करती है", "कुशल परिवहन के लिए बेलर मशीनों की आवश्यकता होती है"]
        },
        schemeId: "crm_scheme",
        marketId: "biogas_buyer"
    },
    soybean_residue: {
        id: "soybean_residue",
        category: "crop",
        name: { en: "Soybean Residue", hi: "सोयाबीन का अवशेष" },
        wasteProduced: { 
            en: "Stalks, pods, and leaves left after soybean threshing.", 
            hi: "सोयाबीन की गहाई के बाद बची डंडियां, फलियां और पत्तियां।" 
        },
        uses: {
            en: ["Organic compost enrichment", "Nutrient-rich animal feed additive", "Soil incorporation for nitrogen fixation", "Biomass pellets"],
            hi: ["जैविक खाद संवर्धन", "पोषक तत्वों से भरपूर पशु चारा योजक", "नाइट्रोजन स्थिरीकरण के लिए मिट्टी में मिलाना", "बायोमास छर्रे (पेलेट्स)"]
        },
        benefits: {
            en: ["High nitrogen content fertilizes soil naturally", "Provides essential protein content for cattle feed", "Decomposes quickly in compost pits"],
            hi: ["उच्च नाइट्रोजन सामग्री मिट्टी को प्राकृतिक रूप से उपजाऊ बनाती है", "मवेशियों के चारे के लिए आवश्यक प्रोटीन सामग्री प्रदान करती है", "खाद के गड्ढों में जल्दी सड़ जाती है"]
        },
        precautions: {
            en: ["Keep moisture levels low during storage to prevent decay", "Should be crushed before mixing into animal feed feed"],
            hi: ["सड़ने से बचाने के लिए भंडारण के दौरान नमी का स्तर कम रखें", "पशु आहार में मिलाने से पहले इसे कुचलना चाहिए"]
        },
        schemeId: "organic_scheme",
        marketId: "feed_buyer"
    },
    cotton_stalk: {
        id: "cotton_stalk",
        category: "crop",
        name: { en: "Cotton Stalk", hi: "कपास की डंठल" },
        wasteProduced: { 
            en: "Woody stalks left in the field after cotton lint harvesting.", 
            hi: "कपास की कटाई के बाद खेत में बची लकड़ी जैसी डंठल।" 
        },
        uses: {
            en: ["Particle boards & Hardboards", "Biomass pellet fuels", "Mushroom growing medium", "Eco-friendly paper bags", "Biochar production"],
            hi: ["पार्टिकल बोर्ड और हार्डबोर्ड", "बायोमास पेलेट ईंधन", "मशरूम उगाने का माध्यम", "पर्यावरण के अनुकूल पेपर बैग", "बायोचार उत्पादन"]
        },
        benefits: {
            en: ["Woody nature makes excellent boards (substitutes forest wood)", "High calorific value for industrial boilers", "Long durability during dry storage"],
            hi: ["लकड़ी जैसी प्रकृति उत्कृष्ट बोर्ड बनाती है (वन लकड़ी का विकल्प)", "औद्योगिक बॉयलरों के लिए उच्च कैलोरी मान", "सूखे भंडारण के दौरान लंबी अवधि तक सुरक्षित"]
        },
        precautions: {
            en: ["Uprooting stalks is crucial to prevent cotton pest (pink bollworm) carryover", "Requires heavy wood chippers for processing"],
            hi: ["कपास के कीट (गुलाबी सुंडी) के प्रकोप को रोकने के लिए डंठल उखाड़ना महत्वपूर्ण है", "प्रसंस्करण के लिए भारी लकड़ी चिपर मशीनों की आवश्यकता होती है"]
        },
        schemeId: "crm_scheme",
        marketId: "paper_buyer"
    },
    sugarcane_bagasse: {
        id: "sugarcane_bagasse",
        category: "crop",
        name: { en: "Sugarcane Bagasse", hi: "गन्ने की खोई" },
        wasteProduced: { 
            en: "Dry pulpy fibrous residue remaining after crushing sugarcane for juice extraction.", 
            hi: "गन्ने का रस निकालने के लिए उसे पेरने के बाद बचा हुआ सूखा गूदेदार रेशेदार अवशेष।" 
        },
        uses: {
            en: ["Eco-friendly disposable tableware", "Paper & pulp industry production", "Cogeneration power plants", "Biofuel (ethanol) processing", "Animal feed enrichment"],
            hi: ["पर्यावरण के अनुकूल डिस्पोजेबल बर्तन", "कागज और गूदा उद्योग उत्पादन", "सह-उत्पादन बिजली संयंत्र", "जैव ईंधन (इथेनॉल) प्रसंस्करण", "पशु चारा संवर्धन"]
        },
        benefits: {
            en: ["Excellent plastic tableware substitute", "High fiber strength yields premium quality paper", "Self-sufficient energy source for sugar mills"],
            hi: ["उत्कृष्ट प्लास्टिक के बर्तनों का विकल्प", "उच्च फाइबर शक्ति प्रीमियम गुणवत्ता वाला कागज देती है", "चीनी मिलों के लिए आत्मनिर्भर ऊर्जा स्रोत"]
        },
        precautions: {
            en: ["Highly flammable, store away from heat sources", "High moisture contents when fresh require drying before burning"],
            hi: ["अत्यधिक ज्वलनशील, गर्मी के स्रोतों से दूर रखें", "ताजा होने पर उच्च नमी सामग्री होने के कारण जलाने से पहले सुखाने की आवश्यकता होती है"]
        },
        schemeId: "biofuel_scheme",
        marketId: "packaging_buyer"
    },
    maize_stalk: {
        id: "maize_stalk",
        category: "crop",
        name: { en: "Maize Stalk", hi: "मक्के की डंठल" },
        wasteProduced: { 
            en: "Stems and leaves remaining after harvesting maize cobs.", 
            hi: "मक्के के भुट्टे की कटाई के बाद बचे तने और पत्तियां।" 
        },
        uses: {
            en: ["Silage for cattle feed", "Vermicompost bedding", "Mulching", "Biomass gasification fuel"],
            hi: ["मवेशियों के चारे के लिए साइलेज", "केंचुआ खाद का बेड", "मल्चिंग", "बायोमास गैसीकरण ईंधन"]
        },
        benefits: {
            en: ["Silage improves milk yield in dairy cows", "Prevents weed growth when used as heavy mulch", "Decomposes into humus rich soil organic carbon"],
            hi: ["साइलेज डेयरी गायों में दूध की पैदावार में सुधार करता है", "भारी मल्चिंग के रूप में खरपतवार के विकास को रोकता है", "ह्यूमस से भरपूर मिट्टी के जैविक कार्बन में विघटित हो जाता है"]
        },
        precautions: {
            en: ["Harvest early for silage to preserve nutrients", "Dry properly if storing to prevent toxic aflatoxins"],
            hi: ["पोषक तत्वों को संरक्षित करने के लिए साइलेज की कटाई जल्दी करें", "विषाक्त एफ्लाटॉक्सिन को रोकने के लिए भंडारण करते समय ठीक से सुखाएं"]
        },
        schemeId: "machinery_scheme",
        marketId: "feed_buyer"
    },
    mustard_stalk: {
        id: "mustard_stalk",
        category: "crop",
        name: { en: "Mustard Stalk", hi: "सरसों की डंठल" },
        wasteProduced: { 
            en: "Thick woody stalks harvested with mustard seeds.", 
            hi: "सरसों के बीजों के साथ काटी जाने वाली मोटी लकड़ी की डंठल।" 
        },
        uses: {
            en: ["Biomass briquettes & pellets", "Brick kiln fuel replacement", "Organic soil amendments", "Cardboard industry"],
            hi: ["बायोमास ब्रिकेट और पेलेट्स", "ईंट भट्ठा ईंधन प्रतिस्थापन", "जैविक मिट्टी संशोधन", "कार्डबोर्ड उद्योग"]
        },
        benefits: {
            en: ["Very high heat generation (calorific values)", "Inexpensive fuel substitute for MSMEs", "Reduces industrial coal reliance"],
            hi: ["बहुत अधिक ऊष्मा उत्पादन (कैलोरी मान)", "MSMEs के लिए सस्ता ईंधन विकल्प", "औद्योगिक कोयले पर निर्भरता कम करता है"]
        },
        precautions: {
            en: ["Stalks are very hard, requires mechanical grinding", "Dust during shredding can cause respiratory irritation"],
            hi: ["डंठल बहुत सख्त होते हैं, यांत्रिक पीसने की आवश्यकता होती है", "टुकड़े करने के दौरान धूल से श्वसन संबंधी जलन हो सकती है"]
        },
        schemeId: "biofuel_scheme",
        marketId: "biomass_buyer"
    },

    // Vegetable Waste
    potato: {
        id: "potato",
        category: "vegetable",
        name: { en: "Potato Waste", hi: "आलू का कचरा" },
        wasteProduced: { 
            en: "Peels, rejected raw potatoes from processing units and starch residues.", 
            hi: "छिलके, प्रसंस्करण इकाइयों से खारिज किए गए कच्चे आलू और स्टार्च अवशेष।" 
        },
        uses: {
            en: ["Biogas generation", "Starch extraction for paper sizing", "Biodegradable plastic films", "Animal feed wet component", "Bio-ethanol fermentation"],
            hi: ["बायोगास उत्पादन", "कागज के आकार के लिए स्टार्च निकालना", "बायोडिग्रेडेबल प्लास्टिक फिल्में", "पशु चारा गीला घटक", "बायो-इथेनॉल किण्वन"]
        },
        benefits: {
            en: ["High starch contents boost biofuel yields", "Diverts toxic organic loads from municipal landfills", "Useful moisture source for dry feed mixtures"],
            hi: ["उच्च स्टार्च सामग्री जैव ईंधन की पैदावार को बढ़ाती है", "नगर निगम के लैंडफिल से जहरीले जैविक लोड को हटाती है", "सूखे चारे के मिश्रण के लिए उपयोगी नमी का स्रोत"]
        },
        precautions: {
            en: ["Ferments very rapidly, storage needs immediate ventilation", "High water content increases transport costs"],
            hi: ["बहुत तेजी से किण्वित होता है, भंडारण के लिए तत्काल वेंटिलेशन की आवश्यकता होती है", "उच्च पानी की मात्रा परिवहन लागत को बढ़ाती है"]
        },
        schemeId: "biofuel_scheme",
        marketId: "organic_buyer"
    },
    onion: {
        id: "onion",
        category: "vegetable",
        name: { en: "Onion Waste", hi: "प्याज का कचरा" },
        wasteProduced: { 
            en: "Onion skins, rejected rotting onions, and outer papery skins from mandis.", 
            hi: "प्याज के छिलके, खारिज किए गए सड़ने वाले प्याज और मंडियों से बाहरी कागजी छिलके।" 
        },
        uses: {
            en: ["Natural dyes and food colorant extraction", "Antioxidant polyphenol extraction", "Biogas anaerobic digestion", "Natural crop pest-repellent sprays"],
            hi: ["प्राकृतिक रंग और खाद्य रंग निष्कर्षण", "एंटीऑक्सीडेंट पॉलीफेनोल निष्कर्षण", "बायोगास अवायवीय पाचन", "प्राकृतिक फसल कीट-विकर्षक स्प्रे"]
        },
        benefits: {
            en: ["Rich in bio-active compounds (quercetin)", "Acts as a organic pesticide when composted or sprayed", "Reduces chemical pesticide expenses for small farmers"],
            hi: ["जैव-सक्रिय यौगिकों (क्वेरसेटिन) से भरपूर", "खाद बनाने या छिड़काव करने पर जैविक कीटनाशक के रूप में कार्य करता है", "छोटे किसानों के लिए रासायनिक कीटनाशकों के खर्च को कम करता है"]
        },
        precautions: {
            en: ["Strong odor requires composting far from residential zones", "High sulfur can acidity soil if applied in excessive raw quantities"],
            hi: ["तेज गंध के कारण आवासीय क्षेत्रों से दूर खाद बनाने की आवश्यकता होती है", "यदि अत्यधिक कच्चे परिमाण में डाला जाए तो उच्च सल्फर मिट्टी को अम्लीय बना सकता है"]
        },
        schemeId: "organic_scheme",
        marketId: "organic_buyer"
    },
    tomato: {
        id: "tomato",
        category: "vegetable",
        name: { en: "Tomato Pomace & Waste", hi: "टमाटर का कचरा" },
        wasteProduced: { 
            en: "Tomato seeds, skins, and rejected pulps from ketchup and paste processing plants.", 
            hi: "सॉस और पेस्ट बनाने वाले कारखानों से निकले टमाटर के बीज, छिलके और खारिज किए गए गूदे।" 
        },
        uses: {
            en: ["Lycopene extraction (medicinal antioxidant)", "Tomato seed oil extraction for cosmetics", "Nutrient cattle/poultry feed additive", "Biogas production"],
            hi: ["लाइकोपीन निष्कर्षण (औषधीय एंटीऑक्सीडेंट)", "सौंदर्य प्रसाधनों के लिए टमाटर के बीज के तेल का निष्कर्षण", "पोषक पशु/पोल्ट्री चारा योजक", "बायोगास उत्पादन"]
        },
        benefits: {
            en: ["High value lycopene fetches premium prices", "Seed oil contains essential unsaturated fatty acids", "Boosts protein content in poultry diets"],
            hi: ["उच्च मूल्य वाला लाइकोपीन प्रीमियम कीमतें लाता है", "बीज के तेल में आवश्यक असंतृप्त वसीय अम्ल होते हैं", "पोल्ट्री आहार में प्रोटीन की मात्रा को बढ़ाता है"]
        },
        precautions: {
            en: ["Spoils within 24 hours if wet, must be dried or ensiled immediately", "Aromatic smells can attract insect pests"],
            hi: ["गीला होने पर 24 घंटे के भीतर खराब हो जाता है, इसे तुरंत सुखाया या साइलेज बनाया जाना चाहिए", "सुगंधित गंध कीड़ों को आकर्षित कर सकती है"]
        },
        schemeId: "state_scheme",
        marketId: "organic_buyer"
    },
    cabbage: {
        id: "cabbage",
        category: "vegetable",
        name: { en: "Cabbage Waste", hi: "पत्तागोभी का कचरा" },
        wasteProduced: { 
            en: "Outer rejected green leaves, core stalk, and unsold heads from markets.", 
            hi: "बाहरी खारिज की गई हरी पत्तियां, मुख्य डंठल और बाजारों से बिना बिके पत्तागोभी।" 
        },
        uses: {
            en: ["High-moisture Vermicomposting", "Rabbit and cattle feed supplement", "Bio-gas digester booster", "Bio-char preparation"],
            hi: ["उच्च नमी केंचुआ खाद", "खरगोश और मवेशी चारा पूरक", "बायो-गैस डाइजेस्टर बूस्टर", "बायो-चार तैयार करना"]
        },
        benefits: {
            en: ["Rich in nitrogen, speeds up vermicompost cycles", "Inexpensive green feed for small dairy operations", "Reduces waste accumulation in urban vegetable markets"],
            hi: ["नाइट्रोजन से भरपूर, केंचुआ खाद चक्र को तेज करता है", "छोटे डेयरी व्यवसायों के लिए सस्ता हरा चारा", "शहरी सब्जी मंडियों में कचरे के संचय को कम करता है"]
        },
        precautions: {
            en: ["Do not feed moldy leaves to animals", "Decomposes into watery mush, mix with dry straw in compost"],
            hi: ["पशुओं को फफूंद लगी पत्तियां न खिलाएं", "सड़कर पानीदार गूदे में बदल जाता है, खाद में सूखे भूसे के साथ मिलाएं"]
        },
        schemeId: "organic_scheme",
        marketId: "feed_buyer"
    },
    cauliflower: {
        id: "cauliflower",
        category: "vegetable",
        name: { en: "Cauliflower Waste", hi: "फूलगोभी का कचरा" },
        wasteProduced: { 
            en: "Leaves, stems, and cut parts from sorting facilities.", 
            hi: "छंटाई सुविधाओं से निकलने वाली पत्तियां, तने और कटे हुए हिस्से।" 
        },
        uses: {
            en: ["Animal fodder", "Enriched organic compost", "Dietary fiber extraction for food industries", "Eco-friendly bio-pesticides"],
            hi: ["पशु चारा", "समृद्ध जैविक खाद", "खाद्य उद्योगों के लिए आहार फाइबर निष्कर्षण", "पर्यावरण के अनुकूल जैव कीटनाशक"]
        },
        benefits: {
            en: ["High calcium and vitamin content for cattle nutrition", "Increases composting temperatures, accelerating sterilization of pathogens", "High pulp content yields fiber powder additives"],
            hi: ["मवेशियों के पोषण के लिए उच्च कैल्शियम और विटामिन सामग्री", "खाद के तापमान को बढ़ाता है, जिससे रोगजनकों के नसबंदी में तेजी आती है", "उच्च गूदा सामग्री फाइबर पाउडर योजक देती है"]
        },
        precautions: {
            en: ["Ensure no pesticide residue residues remain on leaves before feeding livestock", "Chop long stems for animals to digest easily"],
            hi: ["पशुओं को खिलाने से पहले सुनिश्चित करें कि पत्तियों पर कोई कीटनाशक अवशेष न रहे", "पशुओं को आसानी से पचाने के लिए लंबे तनों को काट लें"]
        },
        schemeId: "organic_scheme",
        marketId: "feed_buyer"
    },
    brinjal: {
        id: "brinjal",
        category: "vegetable",
        name: { en: "Brinjal (Eggplant) Waste", hi: "बैंगन का कचरा" },
        wasteProduced: { 
            en: "Rejected insect-damaged brinjals and stems from vegetable mandis.", 
            hi: "सब्जी मंडियों से खारिज किए गए कीड़ों से क्षतिग्रस्त बैंगन और डंठल।" 
        },
        uses: {
            en: ["Anaerobic composting", "Soil microbial booster culture", "Bio-gas fuel supplement", "Natural color dye extraction from purple skins"],
            hi: ["अवायवीय खाद", "मिट्टी सूक्ष्मजीव बूस्टर संस्कृति", "बायो-गैस ईंधन पूरक", "बैंगनी छिलके से प्राकृतिक रंग डाई निष्कर्षण"]
        },
        benefits: {
            en: ["Contains natural soil-conditioning elements", "High water concentration aids slurry fluidity in biogas plants", "Non-toxic organic fertilizer component"],
            hi: ["प्राकृतिक मिट्टी-कंडीशनिंग तत्व शामिल हैं", "उच्च पानी की सांद्रता बायोगैस संयंत्रों में स्लरी की तरलता में मदद करती है", "गैर-विषाक्त जैविक उर्वरक घटक"]
        },
        precautions: {
            en: ["Discard heavily chemical-sprayed fruits from compost", "Avoid feeding rotten fruits directly to cattle to prevent digestive colic"],
            hi: ["खाद से अत्यधिक रासायनिक छिड़काव वाले फलों को हटा दें", "पाचन दर्द को रोकने के लिए सड़े हुए फलों को सीधे मवेशियों को खिलाने से बचें"]
        },
        schemeId: "state_scheme",
        marketId: "organic_buyer"
    },
    chilli: {
        id: "chilli",
        category: "vegetable",
        name: { en: "Chilli Stems & Waste", hi: "मिर्च का कचरा" },
        wasteProduced: { 
            en: "Chilli stems, damaged dry chillies, and waste powder from processing factories.", 
            hi: "मिर्च की डंठल, क्षतिग्रस्त सूखी मिर्च और प्रसंस्करण कारखानों से निकलने वाला कचरा पाउडर।" 
        },
        uses: {
            en: ["Capsaicin extraction for self-defense sprays and pain relief gels", "Natural pest-repellent agricultural sprays", "Anti-rodent wiring coating additives", "Organic composting (controlled mixtures)"],
            hi: ["आत्मरक्षा स्प्रे और दर्द निवारक जैल के लिए कैप्सैसिन निष्कर्षण", "प्राकृतिक कीट-विकर्षक कृषि स्प्रे", "कृंतक-विरोधी (चूहों से बचाव) वायरिंग कोटिंग योजक", "जैविक खाद (नियंत्रित मिश्रण)"]
        },
        benefits: {
            en: ["Capsaicin is a highly valued pharmaceutical extract", "Effective organic deterrent against crop pests without toxic chemicals", "Rodents avoid chewing wires coated with capsaicin derivatives"],
            hi: ["कैप्सैसिन एक अत्यधिक मूल्यवान औषधीय अर्क है", "बिना जहरीले रसायनों के फसल के कीड़ों के खिलाफ प्रभावी जैविक निवारक", "कैप्सैसिन डेरिवेटिव के साथ लेपित तारों को चबाने से चूहे बचते हैं"]
        },
        precautions: {
            en: ["Extremely irritating to eyes and skin; wear protective masks and gloves", "Do not feed chilli waste to dairy animals", "Do not compost in pure bulk; mix in very small percentages"],
            hi: ["आंखों और त्वचा के लिए बेहद परेशान करने वाला; सुरक्षात्मक मास्क और दस्ताने पहनें", "डेयरी पशुओं को मिर्च का कचरा न खिलाएं", "शुद्ध मात्रा में खाद न बनाएं; बहुत कम प्रतिशत में मिलाएं"]
        },
        schemeId: "state_scheme",
        marketId: "organic_buyer"
    },

    // Fruit Waste
    banana_plant: {
        id: "banana_plant",
        category: "fruit",
        name: { en: "Banana Pseudo-Stem & Leaves", hi: "केले के पौधे का तना और पत्तियां" },
        wasteProduced: { 
            en: "Pseudo-stems and leaves left after harvesting banana bunches. Contains highly strong natural fibers.", 
            hi: "केले के गुच्छों की कटाई के बाद बचे तने (स्यूडो-स्टेम) और पत्तियां। अत्यधिक मजबूत प्राकृतिक फाइबर शामिल हैं।" 
        },
        uses: {
            en: ["Banana Fiber extraction for textiles and handicrafts", "Eco-friendly hand-made paper & tea bags", "Liquid sap organic liquid fertilizer", "Animal feed pseudo-stem silage", "Traditional leaf dining plates"],
            hi: ["कपड़ा और हस्तशिल्प के लिए केला फाइबर निष्कर्षण", "पर्यावरण के अनुकूल हस्तनिर्मित कागज और चाय बैग", "तरल रस जैविक तरल उर्वरक", "पशु चारा स्यूडो-स्टेम साइलेज", "पारंपरिक पत्तल (पत्ते की थाली)"]
        },
        benefits: {
            en: ["Banana fiber is highly durable, biodegradable, and substitutes synthetic materials", "Liquid sap acts as a growth promoter for crops", "Pseudo-stem silage is rich in water and minerals for cattle during dry summers"],
            hi: ["केले का फाइबर अत्यधिक टिकाऊ, बायोडिग्रेडेबल होता है और सिंथेटिक सामग्री का विकल्प है", "तरल रस फसलों के लिए विकास प्रवर्तक के रूप में कार्य करता है", "स्यूडो-स्टेम साइलेज सूखे गर्मियों में मवेशियों के लिए पानी और खनिजों से भरपूर होता है"]
        },
        precautions: {
            en: ["PSEUDO-STEMS contain 90% water; high transport costs make on-field extraction machines necessary", "Extract fiber quickly after harvesting to prevent discoloration"],
            hi: ["स्यूडो-स्टेम में 90% पानी होता है; उच्च परिवहन लागत के कारण खेत पर निष्कर्षण मशीनें आवश्यक हो जाती हैं", "रंग बदलने से रोकने के लिए कटाई के तुरंत बाद फाइबर निकालें"]
        },
        schemeId: "training_scheme",
        marketId: "paper_buyer"
    },
    mango_tree: {
        id: "mango_tree",
        category: "fruit",
        name: { en: "Mango Prunings & Seed Kernels", hi: "आम के बाग का कचरा (छंटाई और गुठली)" },
        wasteProduced: { 
            en: "Woody branches from annual orchard pruning and discarded seeds/kernels from juice processing factories.", 
            hi: "वार्षिक छंटाई से लकड़ी की शाखाएं और जूस बनाने वाली फैक्ट्रियों से खारिज किए गए बीज/गुठली।" 
        },
        uses: {
            en: ["Mango kernel fat/butter extraction for chocolates and cosmetics", "Seed flour feed supplement", "Firewood and charcoal briquettes", "Bio-active tannin extraction for leather tanning"],
            hi: ["चॉकलेट और सौंदर्य प्रसाधनों के लिए आम की गुठली की वसा/मक्खन का निष्कर्षण", "बीज का आटा चारा पूरक", "जलावन लकड़ी और लकड़ी का कोयला ब्रिकेट", "चमड़ा कमाने के लिए जैव-सक्रिय टैनिन निष्कर्षण"]
        },
        benefits: {
            en: ["Kernel butter is a premium substitute for cocoa butter", "Reduces factory waste disposal charges", "Wood prunings yield green heating energy"],
            hi: ["गुठली का मक्खन कोको बटर का एक प्रीमियम विकल्प है", "फैक्ट्री कचरा निपटान शुल्क को कम करता है", "लकड़ी की छंटाई से हरित तापन ऊर्जा प्राप्त होती है"]
        },
        precautions: {
            en: ["Seed kernels must be dried immediately to prevent mold contamination", "Orchard branches should be chipped on-site to enrich orchard soil directly"],
            hi: ["मोल्ड संदूषण को रोकने के लिए बीज की गुठली को तुरंत सुखाया जाना चाहिए", "बाग की मिट्टी को सीधे समृद्ध करने के लिए शाखाओं को साइट पर ही चिप किया जाना चाहिए"]
        },
        schemeId: "state_scheme",
        marketId: "feed_buyer"
    },
    orange_tree: {
        id: "orange_tree",
        category: "fruit",
        name: { en: "Orange Peels & Orchard Waste", hi: "संतरे के छिलके और बगीचे का कचरा" },
        wasteProduced: { 
            en: "Peels and pulps rejected from juice processors and orange tree pruning twigs.", 
            hi: "जूस प्रसंस्करण इकाइयों से खारिज किए गए छिलके और गूदे और संतरे के पेड़ की छंटाई की टहनियां।" 
        },
        uses: {
            en: ["Limonene essential oil extraction", "Pectin extraction for food stabilizers and jellies", "Dehydrated peel feed enrichment", "Natural household cleaning liquids"],
            hi: ["लिमोनीन आवश्यक तेल निष्कर्षण", "खाद्य स्टेबलाइजर्स और जेली के लिए पेक्टिन निष्कर्षण", "निर्जलित छिलका चारा संवर्धन", "प्राकृतिक घरेलू सफाई तरल पदार्थ"]
        },
        benefits: {
            en: ["Orange oil is a highly valuable flavor and fragrance ingredient", "Pectin has massive demand in confectionery sectors", "Orchard twigs compost into citrus aromatic nutrient soil"],
            hi: ["संतरे का तेल एक अत्यधिक मूल्यवान स्वाद और सुगंध घटक है", "मिठाई क्षेत्रों में पेक्टिन की भारी मांग है", "बगीचे की टहनियाँ खट्टे सुगंधित पोषक तत्व मिट्टी में खाद बनती हैं"]
        },
        precautions: {
            en: ["Citrus peels are highly acidic, limit their quantity in vermicompost beds to protect worms", "Store peels under shade to prevent evaporation of volatile essential oils before extraction"],
            hi: ["खट्टे छिलके अत्यधिक अम्लीय होते हैं, केंचुओं की रक्षा के लिए केंचुआ खाद के बेड में उनकी मात्रा सीमित करें", "निष्कर्षण से पहले वाष्पशील आवश्यक तेलों के वाष्पीकरण को रोकने के लिए छिलकों को छाया में रखें"]
        },
        schemeId: "training_scheme",
        marketId: "organic_buyer"
    },
    papaya_plant: {
        id: "papaya_plant",
        category: "fruit",
        name: { en: "Papaya Stems & Leaf Waste", hi: "पपीते के पौधे का तना और पत्तियां" },
        wasteProduced: { 
            en: "Hollow trunks, uprooted plants after harvest, and green leaves.", 
            hi: "कटाई के बाद खोखले तने, उखाड़े गए पौधे और हरी पत्तियां।" 
        },
        uses: {
            en: ["Papain enzyme extraction (meat tenderizer/digestive supplement)", "Poultry feed supplement to improve digestion", "Vermicompost substrate", "Handmade paper fibers"],
            hi: ["पपेन एंजाइम निष्कर्षण (मांस टेंडराइज़र/पाचन पूरक)", "पाचन में सुधार के लिए पोल्ट्री चारा पूरक", "केंचुआ खाद सब्सट्रेट", "हस्तनिर्मित कागज फाइबर"]
        },
        benefits: {
            en: ["Papain is widely exported and used in pharmaceutical industries", "Increases feed absorption in chicken, boosting farming profits", "Decomposes very fast in compost piles"],
            hi: ["पपेन व्यापक रूप से निर्यात किया जाता है और दवा उद्योगों में उपयोग किया जाता है", "मुर्गियों में चारा अवशोषण बढ़ाता है, जिससे खेती के मुनाफे में वृद्धि होती है", "खाद के ढेरों में बहुत तेजी से सड़ता है"]
        },
        precautions: {
            en: ["Latex from stem can cause skin allergy; wear gloves during handling", "Uproot infected plants carefully to avoid spreading mosaic viral diseases in fields"],
            hi: ["तने से निकलने वाला लेटेक्स त्वचा में एलर्जी पैदा कर सकता है; हैंडलिंग के दौरान दस्ताने पहनें", "खेतों में मोज़ेक वायरल बीमारियों को फैलने से बचाने के लिए संक्रमित पौधों को सावधानी से उखाड़ें"]
        },
        schemeId: "organic_scheme",
        marketId: "paper_buyer"
    },
    pomegranate_plant: {
        id: "pomegranate_plant",
        category: "fruit",
        name: { en: "Pomegranate Peel & Orchard Prunings", hi: "अनार के छिलके और छंटाई का कचरा" },
        wasteProduced: { 
            en: "Thick peels left after juice processing and woody orchard twigs.", 
            hi: "रस निकालने के बाद बचे मोटे छिलके और बगीचे की लकड़ी जैसी टहनियां।" 
        },
        uses: {
            en: ["Antioxidant punicalagin medicine extraction", "Natural leather tanning agent", "Astringent herbal cosmetics formulations", "Organic wood ash rich in potash"],
            hi: ["एंटीऑक्सीडेंट पुनिकलागिन दवा निष्कर्षण", "प्राकृतिक चमड़ा कमाने का एजेंट", "कसैले हर्बल सौंदर्य प्रसाधन सूत्र", "पोटाश से भरपूर जैविक लकड़ी की राख"]
        },
        benefits: {
            en: ["Peels have exceptional antioxidant properties", "Eco-friendly substitute for toxic chemical tanning chromium salts", "Potash ash serves as excellent potassium fertilizer for farms"],
            hi: ["छिलकों में असाधारण एंटीऑक्सीडेंट गुण होते हैं", "जहरीले रासायनिक टैनिंग क्रोमियम लवणों का पर्यावरण के अनुकूल विकल्प", "पोटाश राख खेतों के लिए उत्कृष्ट पोटेशियम उर्वरक के रूप में कार्य करती है"]
        },
        precautions: {
            en: ["Very high tannin concentration slows composting if not mixed with green leaves", "Dry peels thoroughly under sun to store without rot"],
            hi: ["बहुत अधिक टैनिन सांद्रता खाद बनाने की प्रक्रिया को धीमा कर देती है यदि इसे हरी पत्तियों के साथ न मिलाया जाए", "बिना सड़े भंडारण के लिए छिलकों को धूप में अच्छी तरह सुखाएं"]
        },
        schemeId: "state_scheme",
        marketId: "organic_buyer"
    },
    coconut_tree: {
        id: "coconut_tree",
        category: "fruit",
        name: { en: "Coconut Husk, Leaves & Shells", hi: "नारियल की जटा, पत्तियां और छिलके" },
        wasteProduced: { 
            en: "Thick fibrous husks, hard shells, and large frond leaves harvested.", 
            hi: "मोटी रेशेदार जटा, सख्त छिलके और काटी गई बड़ी पत्तियां।" 
        },
        uses: {
            en: ["Cocopeat for soil-less farming & nursery seedling trays", "Coir fibers for ropes, mats, and mattresses", "Activated charcoal from hard shells (air/water filters)", "Brooms from leaf midribs", "Biomass gasifier fuels"],
            hi: ["मिट्टी रहित खेती और नर्सरी सीडलिंग ट्रे के लिए कोकोपीट", "रस्सियों, मैट और गद्दे के लिए नारियल के रेशे", "कठोर छिलके से सक्रिय चारकोल (हवा/पानी फिल्टर)", "पत्तियों के मध्य शिराओं से झाड़ू", "बायोमास गैसीफायर ईंधन"]
        },
        benefits: {
            en: ["Cocopeat retains high water, boosting seeds germination", "Coir fiber products have massive export markets", "Activated carbon is a premium material for green industrial filters"],
            hi: ["कोकोपीट उच्च पानी को बरकरार रखता है, जिससे बीजों के अंकुरण को बढ़ावा मिलता है", "नारियल फाइबर उत्पादों के लिए बड़े निर्यात बाजार हैं", "सक्रिय कार्बन हरित औद्योगिक फिल्टर के लिए एक प्रीमियम सामग्री है"]
        },
        precautions: {
            en: ["Raw husks contain high salts; cocopeat must be washed thoroughly with fresh water before farm use", "Requires heavy decorticator machinery to separate fibers"],
            hi: ["कच्ची जटा में उच्च लवण होते हैं; खेत में उपयोग करने से पहले कोकोपीट को ताजे पानी से अच्छी तरह धोया जाना चाहिए", "फाइबर को अलग करने के लिए भारी डिकोर्टिकेटर मशीनरी की आवश्यकता होती है"]
        },
        schemeId: "machinery_scheme",
        marketId: "packaging_buyer"
    }
};

// --- Page & Section Handling (SPA Router) ---
let currentLanguage = 'en';

document.addEventListener("DOMContentLoaded", () => {
    // Shutter Trigger Scroll or Click
    const shutter = document.getElementById("shutter-gate");
    const shutterHint = document.getElementById("shutter-hint");
    
    function openShutter() {
        if (!shutter.classList.contains("shutter-open")) {
            shutter.classList.add("shutter-open");
            // Remove shutter from DOM layout after transition (1.2s)
            setTimeout(() => {
                shutter.classList.add("removed");
                document.body.style.overflow = "auto";
            }, 1200);
            
            // Reveal header nav logo text in normal state
            document.querySelector(".header").classList.add("portal-entered");
        }
    }
    
    if (shutter) {
        // Prevent scroll on initial load
        document.body.style.overflow = "hidden";
        
        // Listen to first scroll
        window.addEventListener("wheel", openShutter, { once: true });
        window.addEventListener("touchmove", openShutter, { once: true });
        window.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
                openShutter();
            }
        }, { once: true });
        
        // Click button
        shutterHint.addEventListener("click", openShutter);
    }
    
    // Sticky Header Scroll state
    window.addEventListener("scroll", () => {
        const header = document.getElementById("main-header");
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
    
    // Hamburger Menu Toggling
    const hamburger = document.getElementById("mobile-hamburger");
    const navMenu = document.getElementById("nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
    
    // SPA Section Switcher links
    const navLinks = document.querySelectorAll(".nav-link, .footer-nav-link, .route-btn");
    
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("data-target") || link.getAttribute("href").substring(1);
            switchSection(targetId);
            
            // Collapse mobile menu if open
            if (hamburger && navMenu) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    const more1Button = document.querySelector(".more1 button.more1");
    if (more1Button) {
        const more1Urls = [
            "https://cht.gov.in/pm-ji-van-yojana?utm_source=chatgpt.com",
            "https://www.pmindia.gov.in/en/news_updates/launch-of-national-mission-on-natural-farming/?utm_source=chatgpt.com",
            "https://biourja.mnre.gov.in/about-the-portal?utm_source=chatgpt.com",
            "https://apeda.gov.in?utm_source=chatgpt.com"
        ];
        more1Button.addEventListener("click", () => {
            more1Urls.forEach(url => window.open(url, "_blank"));
        });
    }
    
    // Set default section active
    switchSection("home");
    
    // --- Waste Guide Item Selection Tabs ---
    const tabBtns = document.querySelectorAll(".guide-tab-btn");
    const categoryContainers = document.querySelectorAll(".guide-items-container");
    
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-category");
            categoryContainers.forEach(container => {
                if (container.id === `${category}-waste-container`) {
                    container.classList.add("active");
                } else {
                    container.classList.remove("active");
                }
            });
        });
    });
    
    // --- Dynamic Modal Population & Modal Triggers ---
    const guideCards = document.querySelectorAll(".guide-card");
    const modal = document.getElementById("waste-details-modal");
    const modalClose = document.getElementById("modal-close");
    
    guideCards.forEach(card => {
        card.addEventListener("click", () => {
            const itemId = card.getAttribute("data-item-id");
            populateAndOpenModal(itemId);
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener("click", () => {
            closeModal();
        });
    }
    
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // --- Future Scope AI Scanner Logic ---
    const dropzone = document.getElementById("scan-dropzone");
    const fileInput = document.getElementById("scan-file-input");
    const resultsPanel = document.getElementById("scan-results-panel");
    
    if (dropzone && fileInput) {
        dropzone.addEventListener("click", () => fileInput.click());
        
        dropzone.addEventListener("dragover", (e) => {
            e.preventDefault();
            dropzone.style.borderColor = "var(--primary-dark)";
            dropzone.style.backgroundColor = "rgba(64, 145, 108, 0.05)";
        });
        
        dropzone.addEventListener("dragleave", () => {
            dropzone.style.borderColor = "var(--primary-light)";
            dropzone.style.backgroundColor = "transparent";
        });
        
        dropzone.addEventListener("drop", (e) => {
            e.preventDefault();
            dropzone.style.borderColor = "var(--primary-light)";
            dropzone.style.backgroundColor = "transparent";
            
            if (e.dataTransfer.files.length > 0) {
                handleScanFile(e.dataTransfer.files[0]);
            }
        });
        
        fileInput.addEventListener("change", (e) => {
            if (e.target.files.length > 0) {
                handleScanFile(e.target.files[0]);
            }
        });
    }
    
    // --- Market Buyer Directory Search & Filter ---
    const searchInput = document.getElementById("company-search");
    const typeFilter = document.getElementById("waste-type-filter");
    const demandFilter = document.getElementById("demand-filter");
    
    if (searchInput) searchInput.addEventListener("input", filterCompanies);
    if (typeFilter) typeFilter.addEventListener("change", filterCompanies);
    if (demandFilter) demandFilter.addEventListener("change", filterCompanies);
    
    // --- Knowledge Hub Tabs ---
    const knowledgeTabBtns = document.querySelectorAll(".knowledge-tab-btn");
    const knowledgePanels = document.querySelectorAll(".knowledge-panel");
    
    knowledgeTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            knowledgeTabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetPanel = btn.getAttribute("data-panel");
            knowledgePanels.forEach(panel => {
                if (panel.id === `${targetPanel}-panel`) {
                    panel.classList.add("active");
                } else {
                    panel.classList.remove("active");
                }
            });
        });
    });
    
    // --- FAQ Accordions ---
    const faqHeaders = document.querySelectorAll(".faq-header");
    faqHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            item.classList.toggle("active");
        });
    });
    
    // --- Form Validations & Toast submission alerts ---
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (validateForm(contactForm)) {
                showToast(dynamicTranslations[currentLanguage].formSuccess);
                contactForm.reset();
                clearValidationClasses(contactForm);
            }
        });
        
        // Remove error outline on input
        contactForm.querySelectorAll(".form-control").forEach(input => {
            input.addEventListener("input", () => {
                input.classList.remove("is-invalid");
            });
            input.addEventListener("change", () => {
                input.classList.remove("is-invalid");
            });
        });
    }
    
    const feedbackForm = document.getElementById("feedback-form");
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Validate Name
            const nameInput = feedbackForm.querySelector("#feedback-name");
            let isValid = true;
            if (!nameInput.value.trim()) {
                nameInput.classList.add("is-invalid");
                isValid = false;
            } else {
                nameInput.classList.remove("is-invalid");
            }
            
            // Validate Rating Radio checked
            const ratings = feedbackForm.querySelectorAll("input[name='rating']");
            let isRated = false;
            ratings.forEach(r => {
                if (r.checked) isRated = true;
            });
            
            if (!isRated) {
                showToast(dynamicTranslations[currentLanguage].fillRating);
                isValid = false;
            }
            
            if (isValid) {
                showToast(dynamicTranslations[currentLanguage].feedbackSuccess);
                feedbackForm.reset();
                nameInput.classList.remove("is-invalid");
            }
        });
        
        feedbackForm.querySelector("#feedback-name").addEventListener("input", function() {
            this.classList.remove("is-invalid");
        });
    }
    
    // Language Toggle Click Trigger
    const langToggleBtn = document.getElementById("lang-switcher");
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            const newLang = currentLanguage === 'en' ? 'hi' : 'en';
            setLanguage(newLang);
        });
    }
});

// --- Core Helper Functions ---

// Switch Section (SPA Tab router)
function switchSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll(".section");
    sections.forEach(s => {
        s.classList.remove("active");
        s.classList.remove("section-fade");
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add("active");
        // Force redraw to fire animations
        void targetSection.offsetWidth;
        targetSection.classList.add("section-fade");
        targetSection.classList.add("active");
    }
    
    // Highlight Navbar link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        const targetAttr = link.getAttribute("data-target") || link.getAttribute("href").substring(1);
        if (targetAttr === sectionId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// Language Translation updates
function setLanguage(lang) {
    currentLanguage = lang;
    
    // Update data-en/data-hi static nodes
    const translatables = document.querySelectorAll("[data-en]");
    translatables.forEach(el => {
        const txt = el.getAttribute(`data-${lang}`);
        if (txt) {
            el.textContent = txt;
        }
    });
    
    // Update placeholders
    const placeholders = document.querySelectorAll("[data-en-placeholder]");
    placeholders.forEach(el => {
        const val = el.getAttribute(`data-${lang}-placeholder`);
        if (val) {
            el.setAttribute("placeholder", val);
        }
    });
    
    // Update switcher display
    const labelSpan = document.querySelector("#lang-switcher span");
    if (labelSpan) {
        labelSpan.textContent = lang === 'en' ? "Hindi" : "English";
    }
    
    // Redraw scanning drops text if unoccupied
    const scanPreview = document.getElementById("scan-preview-img");
    if (scanPreview && scanPreview.style.display !== "block") {
        document.querySelector(".scan-text").textContent = dynamicTranslations[lang].scanInstructions;
    }
    
    // Update direction labels of language state globally
    document.documentElement.lang = lang;
}

// Modal populator for Waste Guide Card clicks
function populateAndOpenModal(itemId) {
    const data = wasteData[itemId];
    if (!data) return;
    
    const modal = document.getElementById("waste-details-modal");
    
    // Set Image path
    const modalImg = document.getElementById("modal-img");
    modalImg.src = document.querySelector(`.guide-card[data-item-id="${itemId}"] .guide-card-img`).src;
    modalImg.alt = data.name[currentLanguage];
    
    // Set Title and Category badge
    document.getElementById("modal-title").textContent = data.name[currentLanguage];
    
    const catBadge = document.getElementById("modal-category-badge");
    catBadge.textContent = data.category.charAt(0).toUpperCase() + data.category.slice(1) + " Waste";
    catBadge.setAttribute("data-en", data.category.charAt(0).toUpperCase() + data.category.slice(1) + " Waste");
    // Handheld translation helper for category badge
    const catHi = data.category === 'crop' ? 'फ़सल अवशेष कचरा' : (data.category === 'vegetable' ? 'सब्जी कचरा' : 'फल कचरा');
    catBadge.setAttribute("data-hi", catHi);
    catBadge.textContent = currentLanguage === 'en' ? catBadge.getAttribute("data-en") : catBadge.getAttribute("data-hi");
    
    // Set Description
    document.getElementById("modal-produced").textContent = data.wasteProduced[currentLanguage];
    
    // Set Uses (Tags)
    const usesContainer = document.getElementById("modal-uses");
    usesContainer.innerHTML = "";
    data.uses[currentLanguage].forEach(use => {
        const tag = document.createElement("span");
        tag.className = "use-tag";
        tag.textContent = use;
        usesContainer.appendChild(tag);
    });
    
    // Set Benefits (List)
    const benefitsContainer = document.getElementById("modal-benefits");
    benefitsContainer.innerHTML = "";
    data.benefits[currentLanguage].forEach(ben => {
        const li = document.createElement("li");
        li.textContent = ben;
        benefitsContainer.appendChild(li);
    });
    
    // Set Precautions (List)
    const precautionsContainer = document.getElementById("modal-precautions");
    precautionsContainer.innerHTML = "";
    data.precautions[currentLanguage].forEach(prec => {
        const li = document.createElement("li");
        li.textContent = prec;
        precautionsContainer.appendChild(li);
    });
    
    // Hook actions buttons routing targets
    const schemeBtn = document.getElementById("modal-action-scheme");
    const marketBtn = document.getElementById("modal-action-market");
    
    schemeBtn.onclick = () => {
        closeModal();
        switchSection("schemes");
        // Scroll to matching scheme card id
        setTimeout(() => {
            const card = document.getElementById(data.schemeId);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 300);
    };
    
    marketBtn.onclick = () => {
        closeModal();
        switchSection("market");
        // Preset filter in directory list or scroll to it
        setTimeout(() => {
            const input = document.getElementById("company-search");
            if (input) {
                input.value = data.name.en;
                filterCompanies();
                input.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }, 300);
    };
    
    // Open Modal display
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("waste-details-modal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

// Scanner processing engine (Mock AI scanner)
function handleScanFile(file) {
    const preview = document.getElementById("scan-preview-img");
    const scanIcon = document.querySelector(".scan-icon");
    const scanText = document.querySelector(".scan-text");
    const scanHint = document.querySelector(".scan-hint");
    const dropzone = document.getElementById("scan-dropzone");
    const resultsPanel = document.getElementById("scan-results-panel");
    
    // Show preview thumbnail
    const reader = new FileReader();
    reader.onload = (e) => {
        preview.src = e.target.result;
        preview.style.display = "block";
        scanIcon.style.display = "none";
        scanText.style.display = "none";
        scanHint.style.display = "none";
        
        // Add scanning laser lines
        const laser = document.createElement("div");
        laser.className = "scanning-line";
        dropzone.appendChild(laser);
        
        // Prepare Results loading
        resultsPanel.innerHTML = `
            <div class="scan-results-empty">
                <div class="scan-empty-icon float-animation" style="color: var(--primary-light)">🔍</div>
                <p style="font-weight: bold; color: var(--primary-dark)">${dynamicTranslations[currentLanguage].scanActive}</p>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 5px;">${dynamicTranslations[currentLanguage].scanningProgress}</p>
            </div>
        `;
        
        // Run simulated 3 seconds scan
        setTimeout(() => {
            // Remove scanning lines
            const lines = dropzone.querySelectorAll(".scanning-line");
            lines.forEach(l => l.remove());
            
            // Randomly pick Rice Straw or Coconut Tree or Cotton Stalk for results mockup
            const mockItems = ["rice_straw", "cotton_stalk", "coconut_tree", "banana_plant"];
            const selectedItemKey = mockItems[Math.floor(Math.random() * mockItems.length)];
            const matchedItem = wasteData[selectedItemKey];
            
            // Show Success Notification toast
            showToast(dynamicTranslations[currentLanguage].scanFinished);
            
            // Show scan results content layout
            resultsPanel.innerHTML = `
                <div class="scan-results-content animate-fade-in" style="display: block;">
                    <div class="scan-results-title">
                        <span>${matchedItem.name[currentLanguage]}</span>
                        <span class="scan-results-badge">96.8% Confidence</span>
                    </div>
                    
                    <div class="scan-result-row">
                        <div class="scan-result-label">${dynamicTranslations[currentLanguage].detectedWaste}</div>
                        <div class="scan-result-value" style="font-weight: bold; color: var(--primary-dark);">${matchedItem.name[currentLanguage]}</div>
                    </div>
                    
                    <div class="scan-result-row">
                        <div class="scan-result-label">${dynamicTranslations[currentLanguage].uses}</div>
                        <div class="scan-result-value">${matchedItem.uses[currentLanguage].slice(0, 3).join(", ")}</div>
                    </div>
                    
                    <div class="scan-result-row">
                        <div class="scan-result-label">${dynamicTranslations[currentLanguage].scheme}</div>
                        <div class="scan-result-value">
                            <a href="#" style="color: var(--primary-light); font-weight: bold;" id="scan-link-scheme">${currentLanguage === 'en' ? 'CRM Subsidy Policy' : 'सीआरएम कृषि उपकरण योजना'}</a>
                        </div>
                    </div>
                    
                    <div class="scan-result-row">
                        <div class="scan-result-label">${dynamicTranslations[currentLanguage].market}</div>
                        <div class="scan-result-value"><span class="demand-badge high">${currentLanguage === 'en' ? 'HIGH DEMAND' : 'उच्च मांग'}</span></div>
                    </div>
                    
                    <div class="scan-actions">
                        <button class="btn btn-primary" id="scan-view-guide-btn">${currentLanguage === 'en' ? 'Open Guide Details' : 'निर्देश विवरण खोलें'}</button>
                        <button class="btn btn-secondary" id="scan-reset-btn">${currentLanguage === 'en' ? 'Scan New Image' : 'नई छवि स्कैन करें'}</button>
                    </div>
                </div>
            `;
            
            // Attach actions inside scanner results
            document.getElementById("scan-view-guide-btn").onclick = () => {
                populateAndOpenModal(selectedItemKey);
            };
            
            document.getElementById("scan-link-scheme").onclick = (e) => {
                e.preventDefault();
                switchSection("schemes");
                setTimeout(() => {
                    const el = document.getElementById(matchedItem.schemeId);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 300);
            };
            
            document.getElementById("scan-reset-btn").onclick = () => {
                resetScanner();
            };
            
        }, 3000);
    };
    reader.readAsDataURL(file);
}

function resetScanner() {
    const preview = document.getElementById("scan-preview-img");
    const scanIcon = document.querySelector(".scan-icon");
    const scanText = document.querySelector(".scan-text");
    const scanHint = document.querySelector(".scan-hint");
    const resultsPanel = document.getElementById("scan-results-panel");
    const fileInput = document.getElementById("scan-file-input");
    
    fileInput.value = "";
    preview.style.display = "none";
    preview.src = "";
    scanIcon.style.display = "block";
    scanText.style.display = "block";
    scanHint.style.display = "block";
    
    // Redraw text instructions
    scanText.textContent = dynamicTranslations[currentLanguage].scanInstructions;
    
    resultsPanel.innerHTML = `
        <div class="scan-results-empty">
            <div class="scan-empty-icon">📂</div>
            <p data-en="Awaiting Waste Scan Input..." data-hi="कचरा स्कैन इनपुट की प्रतीक्षा है...">Awaiting Waste Scan Input...</p>
            <p style="font-size: 0.85rem; margin-top: 5px;" data-en="Upload an image on the left to simulate artificial intelligence processing." data-hi="कृत्रिम बुद्धिमत्ता प्रसंस्करण का अनुकरण करने के लिए बाईं ओर एक छवि अपलोड करें।">Upload an image on the left to simulate artificial intelligence processing.</p>
        </div>
    `;
    
    // Apply static translation check instantly
    setLanguage(currentLanguage);
}

// Market Buyers list filtration
function filterCompanies() {
    const query = document.getElementById("company-search").value.toLowerCase();
    const typeValue = document.getElementById("waste-type-filter").value;
    const demandValue = document.getElementById("demand-filter").value;
    const items = document.querySelectorAll(".directory-item");
    
    items.forEach(item => {
        const compName = item.querySelector(".company-name").textContent.toLowerCase();
        const acceptList = item.querySelector(".waste-accepted-badge").textContent.toLowerCase();
        const demandBadge = item.querySelector(".demand-badge");
        const demandType = demandBadge.classList.contains("high") ? "high" : (demandBadge.classList.contains("medium") ? "medium" : "low");
        
        const matchesQuery = compName.includes(query) || acceptList.includes(query);
        const matchesType = (typeValue === "all") || acceptList.includes(typeValue.toLowerCase());
        const matchesDemand = (demandValue === "all") || (demandType === demandValue);
        
        if (matchesQuery && matchesType && matchesDemand) {
            item.style.display = "grid";
        } else {
            item.style.display = "none";
        }
    });
}

// Client Side Form Validation helper
function validateForm(form) {
    let isValid = true;
    
    const inputs = form.querySelectorAll(".form-control[required]");
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add("is-invalid");
            isValid = false;
        } else {
            input.classList.remove("is-invalid");
        }
    });
    
    // Validate Indian Mobile number format
    const mobileInput = form.querySelector("#contact-mobile");
    if (mobileInput && mobileInput.value.trim()) {
        const mobileReg = /^[6-9]\d{9}$/;
        if (!mobileReg.test(mobileInput.value.trim())) {
            mobileInput.classList.add("is-invalid");
            const feedback = mobileInput.nextElementSibling;
            if (feedback && feedback.classList.contains("invalid-feedback")) {
                feedback.textContent = dynamicTranslations[currentLanguage].invalidMobile;
            }
            isValid = false;
        }
    }
    
    // Validate select dropdown
    const districtSelect = form.querySelector("#contact-district");
    if (districtSelect && districtSelect.value === "") {
        districtSelect.classList.add("is-invalid");
        const feedback = districtSelect.nextElementSibling;
        if (feedback && feedback.classList.contains("invalid-feedback")) {
            feedback.textContent = dynamicTranslations[currentLanguage].selectDistrict;
        }
        isValid = false;
    }
    
    return isValid;
}

function clearValidationClasses(form) {
    const controls = form.querySelectorAll(".form-control");
    controls.forEach(c => {
        c.classList.remove("is-invalid");
    });
}

// Global Alert notification Toast popup
function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <span style="font-size: 1.2rem;">✔</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Fade out and remove after 3.5 seconds
    setTimeout(() => {
        toast.classList.add("hide");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3500);
}
