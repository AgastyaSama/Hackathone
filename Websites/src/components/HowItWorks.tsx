import { Card, CardContent } from "./ui/card";
import { UserPlus, Mic, Lightbulb } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Onboard with farm details",
    titleMalayalam: "ഫാം വിശദാംശങ്ങളുമായി ഓൺബോർഡ് ചെയ്യുക",
    titleHindi: "फार्म विवरण के साथ ऑनबोर्ड करें",
    description: "Set up your profile with crop types, land size, and farming practices",
    descriptionMalayalam: "വിള തരങ്ങൾ, ഭൂമിയുടെ വലുപ്പം, കൃഷി രീതികൾ എന്നിവ ഉപയോഗിച്ച് നിങ്ങളുടെ പ്രൊഫൈൽ സജ്ജീകരിക്കുക",
    descriptionHindi: "फसल के प्रकार, भूमि का आकार और कृषि प्रथाओं के साथ अपनी प्रोफ़ाइल सेट करें",
    bgGradient: "from-green-400 to-green-600"
  },
  {
    number: "02",
    icon: Mic,
    title: "Log activities or speak in local language",
    titleMalayalam: "പ്രവർത്തനങ്ങൾ ലോഗ് ചെയ്യുക അല്ലെങ്കിൽ മലയാളത്തിൽ സംസാരിക്കുക",
    titleHindi: "गतिविधियों को लॉग करें या स्थानीय भाषा में बोलें",
    description: "Record your farming activities through voice commands or manual entry",
    descriptionMalayalam: "വോയ്‌സ് കമാൻഡുകൾ അല്ലെങ്കിൽ മാനുവൽ എൻട്രി വഴി നിങ്ങളുടെ കൃഷി പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തുക",
    descriptionHindi: "आवाज़ कमांड या मैन्युअल एंट्री के माध्यम से अपनी कृषि गतिविधियों को रिकॉर्ड करें",
    bgGradient: "from-blue-400 to-blue-600"
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Receive personalized insights & alerts",
    titleMalayalam: "വ്യക്തിഗതമാക്കിയ സൂത്രങ്ങളും അലേർട്ടുകളും സ്വീകരിക്കുക",
    titleHindi: "व्यक्तिगत सुझाव और अलर्ट प्राप्त करें",
    description: "Get AI-powered recommendations and timely notifications for optimal farming",
    descriptionMalayalam: "ഒപ്റ്റിമൽ കൃഷിക്കായി AI-പവർഡ് ശുപാർശകളും സമയബന്ധിതമായ അറിയിപ്പുകളും നേടുക",
    descriptionHindi: "इष्टतम कृषि के लिए AI-संचालित सिफारिशें और समय पर सूचनाएं प्राप्त करें",
    bgGradient: "from-yellow-400 to-orange-500"
  }
];

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('How It Works', 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു', 'यह कैसे काम करता है')}
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            {t('Get started in three simple steps and transform your farming experience', 'മൂന്ന് ലളിതമായ ഘട്ടങ്ങളിൽ ആരംഭിക്കുകയും നിങ്ങളുടെ കൃഷി അനുഭവം പരിവർത്തനം ചെയ്യുകയും ചെയ്യുക', 'तीन सरल चरणों में शुरू करें और अपने कृषि अनुभव को बदलें')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gray-200 transform translate-x-4 z-0"></div>
                )}
                
                <Card className="relative z-10 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.bgGradient} text-white mb-6 shadow-lg`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                    
                    <div className="mb-4">
                      <span className={`inline-block text-sm font-bold px-3 py-1 rounded-full bg-gradient-to-r ${step.bgGradient} text-white mb-3`}>
                        {t(`Step ${step.number}`, `ഘട്ടം ${step.number}`, `चरण ${step.number}`)}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {t(step.title, step.titleMalayalam, step.titleHindi)}
                      </h3>
                    </div>
                    
                    <div>
                      <p className="text-gray-700 leading-relaxed">
                        {t(step.description, step.descriptionMalayalam, step.descriptionHindi)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}