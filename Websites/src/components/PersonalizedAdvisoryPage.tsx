import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Brain, TrendingUp, Droplets, Sun, Wind, Bug, Leaf, Globe, CheckCircle, AlertTriangle, Info, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface PersonalizedAdvisoryPageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

export function PersonalizedAdvisoryPage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: PersonalizedAdvisoryPageProps) {
  const { t, language, setLanguage } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState("rice");
  const [selectedSeason, setSelectedSeason] = useState("monsoon");

  const recommendations = [
    {
      id: 1,
      type: "urgent",
      icon: AlertTriangle,
      title: "Immediate Pest Control Required",
      titleMalayalam: "ഉടനടി കീട നിയന്ত്രണം ആവശ്യം",
      titleHindi: "तत्काल कीट नियंत्रण आवश्यक",
      description: "Brown plant hopper detected in your rice field. Apply recommended pesticide within 24 hours.",
      descriptionMalayalam: "നിങ്ങളുടെ നെൽവയലിൽ ബ്രൗൺ പ്ലാന്റ് ഹോപ്പർ കണ്ടെത്തി. 24 മണിക്കൂറിനുള്ളിൽ ശുപാർശ ചെയ്യുന്ന കീടനാശിനി പ്രയോഗിക്കുക.",
      descriptionHindi: "आपके धान के खेत में ब्राउन प्लांट हॉपर का पता चला है। 24 घंटे के भीतर अनुशंसित कीटनाशक का छिड़काव करें।",
      actionText: "View Treatment Plan",
      actionTextMalayalam: "ചികിത്സാ പദ्ധति കാണുക",
      actionTextHindi: "उपचार योजना देखें",
      priority: "high",
      category: "pest-control"
    },
    {
      id: 2,
      type: "weather",
      icon: Droplets,
      title: "Heavy Rainfall Expected",
      titleMalayalam: "കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു",
      titleHindi: "भारी बारिश की संभावना",
      description: "Heavy rainfall predicted for next 3 days. Ensure proper drainage in your fields.",
      descriptionMalayalam: "അടുത്ത 3 ദിവസത്തേക്ക് കനത്ത മഴ പ്രവചിക്കുന്നു. നിങ്ങളുടെ വയലുകളിൽ ശരിയായ ഡ്രെയിനേജ് ഉറപ്പാക്കുക.",
      descriptionHindi: "अगले 3 दिनों के लिए भारी बारिश का पूर्वानुमान है। अपने खेतों में उचित जल निकासी सुनिश्चित करें।",
      actionText: "Prepare for Rain",
      actionTextMalayalam: "മഴയ്ക്ക് തയ്യാറാകുക",
      actionTextHindi: "बारिश के लिए तैयार करें",
      priority: "medium",
      category: "weather"
    },
    {
      id: 3,
      type: "fertilizer",
      icon: Leaf,
      title: "Optimal Fertilizer Application Time",
      titleMalayalam: "ഒപ്റ്റിമൽ വള പ്രയോഗ സമയം",
      titleHindi: "इष्टतम उर्वरक उपयोग का समय",
      description: "Based on your soil analysis, apply nitrogen fertilizer now for maximum yield.",
      descriptionMalayalam: "നിങ്ങളുടെ മണ്ണ് വിശകലനത്തിന്റെ അടിസ്ഥാനത്തിൽ, പരമാവധി വിളവിനായി ഇപ്പോൾ നൈട്രജൻ വളം പ്രയോഗിക്കുക.",
      descriptionHindi: "आपके मिट्टी विश्लेषण के आधार पर, अधिकतम उपज के लिए अब नाइट्रोजन उर्वरक का उपयोग करें।",
      actionText: "View Application Guide",
      actionTextMalayalam: "അപ്ലിക്കേഷൻ ഗൈഡ് കാണുക",
      actionTextHindi: "आवेदन गाइड देखें",
      priority: "medium",
      category: "fertilizer"
    },
    {
      id: 4,
      type: "growth",
      icon: TrendingUp,
      title: "Crop Development on Track",
      titleMalayalam: "വിള വികസനം ട്രാക്കിൽ",
      titleHindi: "फसल विकास सही दिशा में",
      description: "Your rice crop is developing well. Continue current irrigation and nutrition schedule.",
      descriptionMalayalam: "നിങ്ങളുടെ നെൽവിള നന്നായി വികസിക്കുന്നു. നിലവിലുള്ള ജലസേചനവും പോഷക ഷെഡ്യൂളും തുടരുക.",
      descriptionHindi: "आपकी धान की फसल अच्छी तरह से विकसित हो रही है। वर्तमान सिंचाई और पोषण कार्यक्रम जारी रखें।",
      actionText: "View Progress",
      actionTextMalayalam: "പുരോഗതി കാണുക",
      actionTextHindi: "प्रगति देखें",
      priority: "low",
      category: "growth"
    }
  ];

  const cropOptions = [
    { value: "rice", labelEn: "Rice", labelMl: "നെൽ", labelHi: "धान" },
    { value: "wheat", labelEn: "Wheat", labelMl: "ഗോതമ്പ്", labelHi: "गेहूं" },
    { value: "maize", labelEn: "Maize", labelMl: "ചോളം", labelHi: "मक्का" },
    { value: "tomato", labelEn: "Tomato", labelMl: "തക്കാളി", labelHi: "टमाटर" },
    { value: "potato", labelEn: "Potato", labelMl: "ഉരുളക്കിഴങ്ങ്", labelHi: "आलू" }
  ];

  const seasonOptions = [
    { value: "monsoon", labelEn: "Monsoon", labelMl: "മൺസൂൺ", labelHi: "मानसून" },
    { value: "winter", labelEn: "Winter", labelMl: "ശീതകാലം", labelHi: "सर्दी" },
    { value: "summer", labelEn: "Summer", labelMl: "വേനൽ", labelHi: "गर्मी" }
  ];

  const marketInsights = [
    {
      crop: "Rice",
      currentPrice: "₹2,850/quintal",
      trend: "up",
      change: "+5.2%",
      forecast: "Prices expected to rise due to reduced supply"
    },
    {
      crop: "Wheat",
      currentPrice: "₹2,125/quintal",
      trend: "stable",
      change: "+0.8%",
      forecast: "Stable demand, normal market conditions"
    },
    {
      crop: "Maize",
      currentPrice: "₹1,950/quintal",
      trend: "down",
      change: "-2.1%",
      forecast: "Seasonal price correction expected"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertTriangle className="h-4 w-4" />;
      case "medium": return <Info className="h-4 w-4" />;
      case "low": return <CheckCircle className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const renderRecommendationDetail = () => {
    if (!pageData) return null;
    const IconComponent = pageData.icon;
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBackToParent}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Recommendations', 'ശുപാർശകളിലേക്ക് മടങ്ങുക', 'सिफारिशों पर वापस')}</span>
        </Button>
        
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 ${getPriorityColor(pageData.priority)} rounded-full mb-6`}>
            <IconComponent className="h-10 w-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(pageData.title, pageData.titleMalayalam, pageData.titleHindi)}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t(pageData.description, pageData.descriptionMalayalam, pageData.descriptionHindi)}
          </p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('Detailed Guidance', 'വിശദമായ മാർഗ്ഗനിർദ്ദേശം', 'विस्तृत मार्गदर्शन')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    {t('What You Need to Do', 'നിങ്ങൾ എന്തുചെയ്യണം', 'आपको क्या करना है')}
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">1</div>
                      <p className="text-gray-700">
                        {t('Assess the current situation and identify the affected area', 'നിലവിലെ സാഹചര്യം വിലയിരുത്തുകയും ബാധിത പ്രദേശം തിരിച്ചറിയുകയും ചെയ്യുക', 'वर्तमान स्थिति का आकलन करें और प्रभावित क्षेत्र की पहचान करें')}
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">2</div>
                      <p className="text-gray-700">
                        {t('Gather necessary materials and tools for the recommended action', 'ശുപാർശ ചെയ്യുന്ന പ്രവർത്തനത്തിന് ആവശ്യമായ സാമഗ്രികളും ഉപകരണങ്ങളും ശേഖരിക്കുക', 'अनुशंसित कार्रवाई के लिए आवश्यक सामग्री और उपकरण एकत्र करें')}
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">3</div>
                      <p className="text-gray-700">
                        {t('Implement the solution following best practices and safety guidelines', 'മികച്ച പ്രായോഗിക രീതികളും സുരക്ഷാ മാർഗ്ഗനിർദ്ദേശങ്ങളും പിന്തുടർന്ന് പരിഹാരം നടപ്പിലാക്കുക', 'सर्वोत्तम प्रथाओं और सुरक्षा दिशानिर्देशों का पालन करते हुए समाधान को लागू करें')}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    {t('Expected Results', 'പ്രതീക്ഷിക്കുന്ന ഫലങ്ങൾ', 'अपेक्षित परिणाम')}
                  </h4>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-700">
                      {t('Following this recommendation should help resolve the issue within 3-7 days and prevent future occurrences.', 'ഈ ശുപാർശ പിന്തുടരുന്നത് 3-7 ദിവസത്തിനുള്ളിൽ പ്രശ്നം പരിഹരിക്കാനും ഭാവിയിൽ സംഭവിക്കുന്നത് തടയാനും സഹായിക്കും.', 'इस सिफारिश का पालन करने से 3-7 दिनों के भीतर समस्या का समाधान होना चाहिए और भविष्य की घटनाओं को रोकना चाहिए।')}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('Materials Needed', 'ആവശ്യമായ സാമഗ്രികൾ', 'आवश्यक सामग्री')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Recommended pesticide or treatment', 'ശുപാർശ ചെയ്യുന്ന കീടനാശിനി അല്ലെങ്കിൽ ചികിത്സ', 'अनुशंसित कीटनाशक या उपचार')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Spraying equipment', 'തളിക്കൽ ഉപകരണങ്ങൾ', 'छिड़काव उपकरण')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Protective gear', 'സംരക്ഷക ഗിയർ', 'सुरक्षा उपकरण')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Measuring tools', 'അളക്കൽ ഉപകരണങ്ങൾ', 'मापने के उपकरण')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-orange-700">{t('Precautions', 'മുൻകരുതലുകൾ', 'सावधानियां')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                    <span>{t('Always wear protective equipment', 'എല്ലായ്പ്പോഴും സംരക്ഷക ഉപകരണങ്ങൾ ധരിക്കുക', 'हमेशा सुरक्षा उपकरण पहनें')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                    <span>{t('Check weather conditions before application', 'പ്രയോഗത്തിന് മുമ്പ് കാലാവസ്ഥാ സാഹചര്യങ്ങൾ പരിശോധിക്കുക', 'उपयोग से पहले मौसम की स्थिति की जांच करें')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                    <span>{t('Keep children and animals away', 'കുട്ടികളെയും മൃഗങ്ങളെയും അകറ്റി വയ്ക്കുക', 'बच्चों और जानवरों को दूर रखें')}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-700">{t('Expert Contact', 'വിദഗ്ധ ബന്ധപ്പെടൽ', 'विशेषज्ञ संपर्क')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-sm">DR</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Dr. Agricultural Expert</p>
                      <p className="text-xs text-gray-600">Available for consultation</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    {t('Contact Expert', 'വിദഗ്ധനെ ബന്ധപ്പെടുക', 'विशेषज्ञ से संपर्क करें')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button className="bg-purple-600 hover:bg-purple-700 px-8 py-3">
              {t('Mark as Implemented', 'നടപ്പിലാക്കിയതായി അടയാളപ്പെടുത്തുക', 'कार्यान्वित के रूप में चिह्नित करें')}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  if (currentSubPage === 'recommendation-detail') {
    return (
      <div className="min-h-screen bg-white bg-dot-thick-neutral-300">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t('Back to Home', 'ഹോമിലേക്ക് മടങ്ങുക', 'होम पर वापस')}</span>
              </Button>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-gray-600" />
                  <Select value={language} onValueChange={(value: 'en' | 'ml' | 'hi') => setLanguage(value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ml">മലയാളം</SelectItem>
                      <SelectItem value="hi">हिंदी</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  {t('Personalized Advisory', 'വ്യക്തിഗതമാക്കിയ ഉപദേശം', 'व्यक्तिगत सलाह')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderRecommendationDetail()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white bg-dot-thick-neutral-300">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('Back to Home', 'ഹോമിലേക്ക് മടങ്ങുക', 'होम पर वापस')}</span>
            </Button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-gray-600" />
                <Select value={language} onValueChange={(value: 'en' | 'ml' | 'hi') => setLanguage(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ml">മലയാളം</SelectItem>
                    <SelectItem value="hi">हिंदी</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                {t('Personalized Advisory', 'വ്യക്തിഗതമാക്കിയ ഉപദേശം', 'व्यक्तिगत सलाह')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
            <Brain className="h-8 w-8 text-purple-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Personalized Advisory', 'വ്യക്തിഗതമാക്കിയ ഉപദേശം', 'व्यक्तिगत सलाह')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('Get AI-powered, data-driven recommendations tailored specifically for your farm, crops, and local conditions', 'നിങ്ങളുടെ ഫാം, വിളകൾ, പ്രാദേശിക സാഹചര്യങ്ങൾ എന്നിവയ്ക്കായി പ്രത്യേകമായി തയ്യാറാക്കിയ AI-പവേർഡ്, ഡാറ്റാ-ഡ്രിവൻ ശുപാർശകൾ നേടുക', 'अपनी खेती, फसलों और स्थानीय परिस्थितियों के लिए विशेष रूप से तैयार की गई AI-संचालित, डेटा-चालित सिफारिशें प्राप्त करें')}
          </p>
        </div>

        {/* Filter Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Select Crop', 'വിള തിരഞ്ഞെടുക്കുക', 'फसल चुनें')}
                </label>
                <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cropOptions.map((crop) => (
                      <SelectItem key={crop.value} value={crop.value}>
                        {t(crop.labelEn, crop.labelMl, crop.labelHi)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Season', 'സീസൺ', 'मौसम')}
                </label>
                <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {seasonOptions.map((season) => (
                      <SelectItem key={season.value} value={season.value}>
                        {t(season.labelEn, season.labelMl, season.labelHi)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <div className="grid gap-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            {t('Current Recommendations', 'നിലവിലുള്ള ശുപാർശകൾ', 'वर्तमान सिफारिशें')}
          </h2>
          
          {recommendations.map((rec) => {
            const IconComponent = rec.icon;
            return (
              <Card 
                key={rec.id} 
                className={`border-l-4 ${getPriorityColor(rec.priority)} hover:shadow-lg transition-all duration-300 cursor-pointer`}
                onClick={() => onNavigate('recommendation-detail', rec)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-full ${getPriorityColor(rec.priority)}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {t(rec.title, rec.titleMalayalam, rec.titleHindi)}
                          </h3>
                          <Badge className={`${getPriorityColor(rec.priority)} text-xs`}>
                            <div className="flex items-center space-x-1">
                              {getPriorityIcon(rec.priority)}
                              <span>{rec.priority}</span>
                            </div>
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-4">
                          {t(rec.description, rec.descriptionMalayalam, rec.descriptionHindi)}
                        </p>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="hover:bg-green-50 hover:border-green-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t(rec.actionText, rec.actionTextMalayalam, rec.actionTextHindi)}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Market Insights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>{t('Market Insights', 'വിപണി ഉൾക്കാഴ്ചകൾ', 'बाजार की जानकारी')}</span>
            </CardTitle>
            <CardDescription>
              {t('Real-time price updates and market forecasts', 'തത്സമയ വില അപ്ഡേറ്റുകളും വിപണി പ്രവചനങ്ങളും', 'वास्तविक समय मूल्य अपडेट और बाजार पूर्वानुमान')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {marketInsights.map((insight, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{insight.crop}</h4>
                    <Badge 
                      variant={insight.trend === 'up' ? 'default' : insight.trend === 'down' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {insight.change}
                    </Badge>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mb-1">{insight.currentPrice}</p>
                  <p className="text-sm text-gray-600">{insight.forecast}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weather Integration */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sun className="h-5 w-5 text-yellow-600" />
                <span>{t('Weather Forecast', 'കാലാവസ്ഥാ പ്രവചനം', 'मौसम पूर्वानुमान')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Droplets className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {t('Today', 'ഇന്ന്', 'आज')}
                      </p>
                      <p className="text-sm text-gray-600">26°C, 85% humidity</p>
                    </div>
                  </div>
                  <span className="text-blue-600 font-semibold">Rainy</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Sun className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {t('Tomorrow', 'നാളെ', 'कल')}
                      </p>
                      <p className="text-sm text-gray-600">29°C, 70% humidity</p>
                    </div>
                  </div>
                  <span className="text-yellow-600 font-semibold">Sunny</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Wind className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {t('Day After', 'മറ്റന്നാൾ', 'परसों')}
                      </p>
                      <p className="text-sm text-gray-600">24°C, 90% humidity</p>
                    </div>
                  </div>
                  <span className="text-gray-600 font-semibold">Cloudy</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bug className="h-5 w-5 text-red-600" />
                <span>{t('Pest & Disease Alert', 'കീടവും രോഗവും അലേർട്ട്', 'कीट और रोग चेतावनी')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-red-900 mb-1">
                        {t('High Risk', 'ഉയർന്ന അപകടം', 'उच्च जोखिम')}
                      </p>
                      <p className="text-sm text-red-700">
                        {t('Brown plant hopper outbreak possible due to humid conditions', 'ഈർപ്പം കൂടിയ അവസ്ഥ കാരണം ബ്രൗൺ പ്ലാന്റ് ഹോപ്പർ പൊട്ടിപ്പുറപ്പെടാൻ സാധ്യത', 'नम स्थितियों के कारण ब्राउन प्लांट हॉपर का प्रकोप संभव')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Info className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-900 mb-1">
                        {t('Medium Risk', 'ഇടത്തരം അപകടം', 'मध्यम जोखिम')}
                      </p>
                      <p className="text-sm text-yellow-700">
                        {t('Monitor for leaf blight symptoms', 'ലീഫ് ബ്ലൈറ്റ് ലക്ഷണങ്ങൾക്കായി നിരീക്ഷിക്കുക', 'पत्ती धब्बा रोग के लक्षणों की निगरानी करें')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900 mb-1">
                        {t('Low Risk', 'കുറഞ്ഞ അപകടം', 'कम जोखिम')}
                      </p>
                      <p className="text-sm text-green-700">
                        {t('No immediate threats detected', 'ഉടനടിയുള്ള ഭീഷണികൾ കണ്ടെത്തിയില്ല', 'कोई तत्काल खतरा नहीं मिला')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}