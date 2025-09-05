"use client";

import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { useLanguage } from "./LanguageContext";

const testimonials = [
  {
    quote: "Now I know exactly when to irrigate my crops!",
    quoteMalayalam: "ഇപ്പോൾ എനിക്ക് വിള നനയ്ക്കേണ്ട സമയം കൃത്യമായി അറിയാം!",
    quoteHindi: "अब मुझे पता है कि मेरी फसलों की सिंचाई कब करनी है! यह ऐप वास्तव में बेहतरीन है।",
    name: "രാജേഷ് കുമാർ",
    nameEnglish: "Rajesh Kumar",
    nameHindi: "राजेश कुमार",
    location: "Sonipat, Haryana",
    locationMalayalam: "സോണിപത്, ഹരിയാണ",
    locationHindi: "सोनीपत, हरियाणा",
    crop: "Rice Farmer",
    cropMalayalam: "നെൽകർഷകൻ",
    cropHindi: "धान किसान",
    image: "https://images.unsplash.com/photo-1548597180-23cc88a9a6f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1Njk2NTc0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "The voice feature in local language makes it so easy to record my daily activities!",
    quoteMalayalam: "പ്രാദേശിക ഭാഷയിലുള്ള വോയ്‌സ് ഫീച്ചർ എന്റെ ദൈനംദിന പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തുന്നത് വളരെ എളുപ്പമാക്കുന്നു!",
    quoteHindi: "हिंदी में बोलकर अपने काम रिकॉर्ड करना बहुत आसान है। मैं लिख-पढ़ नहीं सकती पर यह सब समझ जाती हूं।",
    name: "ലക്ഷ്മി ദേവി",
    nameEnglish: "Lakshmi Devi",
    nameHindi: "लक्ष्मी देवी",
    location: "Mathura, Uttar Pradesh",
    locationMalayalam: "മഥുര, ഉത്തർപ്രദേശ്",
    locationHindi: "मथुरा, उत्तर प्रदेश",
    crop: "Vegetable Farmer",
    cropMalayalam: "പച്ചക്കറി കർഷകൻ",
    cropHindi: "सब्जी किसान",
    image: "https://images.unsplash.com/photo-1609252285522-ed0ebdd43551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBydXJhbCUyMGZhcm1lciUyMHdvbWFufGVufDF8fHx8MTc1Njk2NTc0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "Market price alerts helped me get better rates for my produce!",
    quoteMalayalam: "വിപണി വില അലേർട്ടുകൾ എന്റെ ഉൽപ്പന്നങ്ങൾക്ക് മികച്ച നിരക്ക് ലഭിക്കാൻ സഹായിച്ചു!",
    quoteHindi: "मंडी के भाव पहले से पता चल जाते हैं! इससे मुझे अपने गेहूं का बेहतर दाम मिला।",
    name: "സുരേഷ് സിങ്",
    nameEnglish: "Suresh Singh",
    nameHindi: "सुरेश सिंह",
    location: "Ludhiana, Punjab",
    locationMalayalam: "ലുധിയാന, പഞ്ചാബ്",
    locationHindi: "लुधियाना, पंजाब",
    crop: "Wheat Farmer",
    cropMalayalam: "ഗോതമ്പ് കർഷകൻ",
    cropHindi: "गेहूं किसान",
    image: "https://images.unsplash.com/photo-1623211267269-5e53a12cf20d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBhZ3JpY3VsdHVyZSUyMGZpZWxkfGVufDF8fHx8MTc1Njg0NjU0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "Weather predictions saved my entire tomato crop from the unexpected rain!",
    quoteMalayalam: "കാലാവസ്ഥാ പ്രവചനങ്ങൾ അപ്രതീക്ഷിത മഴയിൽ നിന്ന് എന്റെ മുഴുവൻ തക്കാളി വിളയും രക്ഷിച്ചു!",
    quoteHindi: "मौसम की जानकारी मिली तो मैंने टमाटर की फसल को ढक दिया। बारिश से बच गई फसल!",
    name: "അനിൽ പാറ്റീൽ",
    nameEnglish: "Anil Patil",
    nameHindi: "अनिल पाटिल",
    location: "Nashik, Maharashtra",
    locationMalayalam: "നാസിക്, മഹാരാഷ്ട്ര",
    locationHindi: "नासिक, महाराष्ट्र",
    crop: "Tomato Farmer",
    cropMalayalam: "തക്കാളി കർഷകൻ",
    cropHindi: "टमाटर किसान",
    image: "https://images.unsplash.com/photo-1608876537010-ac56d8731614?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NTY5NjU3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "The pest detection feature helped me identify leaf blight early and save my crop!",
    quoteMalayalam: "പെസ്റ്റ് ഡിറ്റക്ഷൻ ഫീച്ചർ ഇല പൂപ്പൽ നേരത്തെ തിരിച്ചറിഞ്ഞ് എന്റെ വിള രക്ഷിക്കാൻ സഹായിച്ചു!",
    quoteHindi: "फसल में कीड़े लगे थे, ऐप से फोटो खींचकर पता चल गया। दवा डालकर फसल बचा ली।",
    name: "പ്രിയങ്ക शർമ",
    nameEnglish: "Priyanka Sharma",
    nameHindi: "प्रियंका शर्मा",
    location: "Jaipur, Rajasthan",
    locationMalayalam: "ജയ്പൂർ, രാജസ്ഥാൻ",
    locationHindi: "जयपुर, राजस्थान",
    crop: "Cotton Farmer",
    cropMalayalam: "പഞ്ഞി കർഷകൻ",
    cropHindi: "कपास किसान",
    image: "https://images.unsplash.com/photo-1708417152629-65db5c36a6d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGZhcm1lciUyMGFncmljdWx0dXJlJTIwd29ya3xlbnwxfHx8fDE3NTY5NjU3NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "The fertilizer recommendations increased my yield by 30% this season!",
    quoteMalayalam: "വളം നിർദ്ദേശങ്ങൾ ഈ സീസണിൽ എന്റെ വിളവ് 30% വർദ്ധിപ്പിച്ചു!",
    quoteHindi: "खाद डालने का सही तरीका बताया तो इस बार मक्का की पैदावार दोगुनी हुई। बहुत फायदा हुआ।",
    name: "രവീന്ദ്ര യാദവ്",
    nameEnglish: "Ravindra Yadav",
    nameHindi: "रवींद्र यादव",
    location: "Indore, Madhya Pradesh",
    locationMalayalam: "ഇന്ദോർ, മധ്യപ്രദേശ്",
    locationHindi: "इंदौर, मध्य प्रदेश",
    crop: "Corn Farmer",
    cropMalayalam: "ചോളം കർഷകൻ",
    cropHindi: "मक्का किसान",
    image: "https://images.unsplash.com/photo-1656070487177-8e19a04cf426?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBlbGRlcmx5JTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU2OTY1NzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    quote: "Activity reminders ensure I never miss important farming tasks anymore!",
    quoteMalayalam: "പ്രവർത്തന ഓർമ്മപ്പെടുത്തലുകൾ ഇനി ഒരിക്കലും പ്രധാനപ്പെട്ട കൃഷി ജോലികൾ നഷ്ടപ്പെടുത്താതിരിക്കാൻ സഹായിക്കുന്നു!",
    quoteHindi: "अब कभी भूलती नहीं कि कब पानी देना है, कब दवा डालनी है। फोन में याद दिला देता है।",
    name: "സുനിത ദേവി",
    nameEnglish: "Sunita Devi",
    nameHindi: "सुनीता देवी",
    location: "Patna, Bihar",
    locationMalayalam: "പട്ന, ബിഹാർ",
    locationHindi: "पटना, बिहार",
    crop: "Rice Farmer",
    cropMalayalam: "നെൽകർഷകൻ",
    cropHindi: "धान किसान",
    image: "https://images.unsplash.com/photo-1609252285522-ed0ebdd43551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGluZGlhbiUyMHdvbWFuJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzU2OTY1NzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function Testimonials() {
  const { t } = useLanguage();

  // Transform testimonials data for InfiniteMovingCards
  const movingTestimonials = testimonials.map(testimonial => ({
    quote: t(testimonial.quote, testimonial.quoteMalayalam, testimonial.quoteHindi),
    name: t(testimonial.nameEnglish, testimonial.name, testimonial.nameHindi),
    title: `${t(testimonial.crop, testimonial.cropMalayalam, testimonial.cropHindi)} • ${t(testimonial.location, testimonial.locationMalayalam, testimonial.locationHindi)}`,
    image: testimonial.image
  }));

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Farmer Stories', 'കർഷക കഥകൾ', 'किसान कहानियां')}
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            {t('Real experiences from farmers who transformed their farming practices with our platform', 'ഞങ്ങളുടെ പ്ലാറ്റ്ഫോം ഉപയോഗിച്ച് കൃഷി രീതികൾ മാറ്റിയ കർഷകരുടെ യഥാർത്ഥ അനുഭവങ്ങൾ', 'हमारे प्लेटफॉर्म के साथ अपनी कृषि प्रथाओं को बदलने वाले किसानों के वास्तविक अनुभव')}
          </p>
        </div>

        <div className="h-[55rem] rounded-2xl flex flex-col antialiased bg-gradient-to-br from-green-50/30 to-blue-50/30 items-center justify-center relative overflow-hidden border border-green-100 shadow-sm">
          <InfiniteMovingCards items={movingTestimonials} direction="right" speed="slow" />
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {t('Join thousands of farmers already using our platform', 'ഞങ്ങളുടെ പ്ലാറ്റ്‌ഫോം ഉപയോഗിക്കുന്ന ആയിരക്കണക്കിന് കർഷകരോടൊപ്പം ചേരുക', 'हमारे प्लेटफॉर्म का उपयोग करने वाले हजारों किसानों से जुड़ें')}
            </h3>
            <div className="flex justify-center items-center space-x-8 mt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">5,000+</p>
                <p className="text-sm text-gray-600">
                  {t('Active Farmers', 'സജീവ കർഷകർ', 'सक्रिय किसान')}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">50,000+</p>
                <p className="text-sm text-gray-600">
                  {t('Activities Logged', 'രേഖപ്പെടുത്തിയ പ്രവർത്തനങ്ങൾ', 'लॉग की गई गतिविधियां')}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">98%</p>
                <p className="text-sm text-gray-600">
                  {t('Satisfaction Rate', 'സംതൃപ്തി നിരക്ക്', 'संतुष्टि दर')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}