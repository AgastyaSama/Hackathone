import { HoverEffect } from "./ui/card-hover-effect";
import { User, MessageCircle, BookOpen, Brain, Bell, Database } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const features = [
  {
    icon: User,
    title: "Farmer & Farm Profiling",
    titleMalayalam: "കർഷക പ്രൊഫൈൽ",
    titleHindi: "किसान प्रोफाइल",
    description: "Complete profile setup for personalized farming insights and recommendations tailored to your specific crops and conditions",
    descriptionMalayalam: "വ്യക്തിഗതമാക്കിയ കൃഷി സൂത്രങ്ങൾക്കും നിങ്ങളുടെ നിർദ്ദിഷ്ട വിളകൾക്കും അവസ്ഥകൾക്കും അനുയോജ്യമായ ശുപാർശകൾക്കുമായി പൂർണ്ണ പ്രൊഫൈൽ സജ്ജീകരണം",
    descriptionHindi: "आपकी विशिष्ट फसलों और स्थितियों के अनुकूल व्यक्तिगत कृषि अंतर्दृष्टि और सिफारिशों के लिए पूर्ण प्रोफाइल सेटअप",
    iconColor: "text-green-600"
  },
  {
    icon: MessageCircle,
    title: "Conversational Interface",
    titleMalayalam: "സംഭാഷണ ഇന്റർഫേസ്",
    titleHindi: "बातचीत इंटरफेस",
    description: "Voice + WhatsApp support in local languages makes it easy to interact with the platform using natural conversation",
    descriptionMalayalam: "പ്രാദേശിക ഭാഷകളിൽ വോയ്‌സ് + വാട്‌സ്ആപ്പ് പിന്തുണ സ്വാഭാവിക സംഭാഷണം ഉപയോഗിച്ച് പ്ലാറ്റ്ഫോമുമായി ഇടപഴകുന്നത് എളുപ്പമാക്കുന്നു",
    descriptionHindi: "स्थानीय भाषाओं में आवाज़ + व्हाट्सऐप समर्थन प्राकृतिक बातचीत का उपयोग करके प्लेटफॉर्म के साथ बातचीत करना आसान बनाता है",
    iconColor: "text-blue-600"
  },
  {
    icon: BookOpen,
    title: "Activity Tracking",
    titleMalayalam: "പ്രവർത്തന ട്രാക്കിംഗ്",
    titleHindi: "गतिविधि ट्रैकिंग",
    description: "Digital Farm Diary to record all your farming activities, expenses, and observations for better decision making",
    descriptionMalayalam: "മികച്ച തീരുമാനമെടുക്കലിനായി നിങ്ങളുടെ എല്ലാ കൃഷി പ്രവർത്തനങ്ങളും ചെലവുകളും നിരീക്ഷണങ്ങളും രേഖപ്പെടുത്താൻ ഡിജിറ്റൽ ഫാം ഡയറി",
    descriptionHindi: "बेहतर निर्णय लेने के लिए आपकी सभी कृषि गतिविधियों, खर्चों और अवलोकनों को रिकॉर्ड करने के लिए डिजिटल फार्म डायरी",
    iconColor: "text-yellow-600"
  },
  {
    icon: Brain,
    title: "Personalized Advisory",
    titleMalayalam: "വ്യക്തിഗത ഉപദേശം",
    titleHindi: "व्यक्तिगत सलाह",
    description: "AI-powered insights combining weather forecasts, soil data, and expert knowledge to optimize your farming decisions",
    descriptionMalayalam: "നിങ്ങളുടെ കൃഷി തീരുമാനങ്ങൾ ഒപ്റ്റിമൈസ് ചെയ്യുന്നതിനായി കാലാവസ്ഥാ പ്രവചനങ്ങൾ, മണ്ണിന്റെ ഡാറ്റ, വിദഗ്ധ അറിവ് എന്നിവ സംയോജിപ്പിക്കുന്ന AI-പവർഡ് സൂത്രങ്ങൾ",
    descriptionHindi: "आपके कृषि निर्णयों को अनुकूलित करने के लिए मौसम पूर्वानुमान, मिट्टी डेटा और विशेषज्ञ ज्ञान को जोड़ने वाली AI-संचालित अंतर्दृष्टि",
    iconColor: "text-purple-600"
  },
  {
    icon: Bell,
    title: "Reminders & Alerts",
    titleMalayalam: "അനുസ്മരണങ്ങളും അലേർട്ടുകളും",
    titleHindi: "रिमाइंडर और अलर्ट",
    description: "Timely notifications for sowing, harvesting, market prices, and weather alerts to never miss important farming tasks",
    descriptionMalayalam: "പ്രധാനപ്പെട്ട കൃഷി ജോലികൾ നഷ്ടപ്പെടുത്താതിരിക്കാൻ വിതയൽ, വിളവെടുപ്പ്, വിപണി വിലകൾ, കാലാവസ്ഥാ അലേർട്ടുകൾ എന്നിവയ്ക്കുള്ള സമയബന്ധിത അറിയിപ്പുകൾ",
    descriptionHindi: "महत्वपूर्ण कृषि कार्यों को कभी न चूकने के लिए बुवाई, कटाई, बाजार मूल्य और मौसम अलर्ट के लिए समय पर सूचनाएं",
    iconColor: "text-red-600"
  },
  {
    icon: Database,
    title: "Knowledge Engine",
    titleMalayalam: "വിജ്ഞാന എഞ്ചിൻ",
    titleHindi: "ज्ञान इंजन",
    description: "Access to research data, KVK recommendations, and agricultural best practices curated for your region and crops",
    descriptionMalayalam: "നിങ്ങളുടെ പ്രദേശത്തിനും വിളകൾക്കുമായി ക്യൂറേറ്റ് ചെയ്ത ഗവേഷണ ഡാറ്റ, കെവികെ ശുപാർശകൾ, കാർഷിക മികച്ച രീതികൾ എന്നിവയിലേക്കുള്ള പ്രവേശനം",
    descriptionHindi: "आपके क्षेत्र और फसलों के लिए तैयार किए गए अनुसंधान डेटा, KVK सिफारिशों और कृषि सर्वोत्तम प्रथाओं तक पहुंच",
    iconColor: "text-indigo-600"
  }
];

interface CoreFeaturesProps {
  onFeatureClick?: (featureKey: string) => void;
}

export function CoreFeatures({ onFeatureClick }: CoreFeaturesProps) {
  const { t } = useLanguage();

  // Map feature index to feature key for navigation
  const getFeatureKey = (index: number): string => {
    const featureKeys = [
      'farmer-profiling',
      'conversational-interface', 
      'activity-tracking',
      'personalized-advisory',
      'reminders-alerts',
      'knowledge-engine'
    ];
    return featureKeys[index] || 'home';
  };

  // Transform features data for HoverEffect component
  const hoverEffectItems = features.map((feature, index) => {
    const IconComponent = feature.icon;
    return {
      title: t(feature.title, feature.titleMalayalam, feature.titleHindi),
      description: t(feature.description, feature.descriptionMalayalam, feature.descriptionHindi),
      icon: <IconComponent className={`h-6 w-6 ${feature.iconColor}`} />,
      onClick: () => {
        if (onFeatureClick) {
          onFeatureClick(getFeatureKey(index));
        }
      }
    };
  });

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Core Features', 'മുഖ്യ സവിശേഷതകൾ', 'मुख्य विशेषताएं')}
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            {t('Everything you need to modernize your farming practices and increase productivity', 'നിങ്ങളുടെ കൃഷി രീതികൾ നവീ���രിക്കാനും ഉൽപ്പാദനക്ഷമത വർദ്ധിപ്പിക്കാനും ആവശ്യമായതെല്ലാം', 'अपनी कृषि प्रथाओं को आधुनिक बनाने और उत्पादकता बढ़ाने के लिए आवश्यक सब कुछ')}
          </p>
        </div>

        <HoverEffect items={hoverEffectItems} />
      </div>
    </section>
  );
}