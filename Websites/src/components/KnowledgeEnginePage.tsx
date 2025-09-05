import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ArrowLeft, BookOpen, Search, Play, FileText, Video, Users, Globe, Star, Eye, Clock, CheckCircle, MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface KnowledgeEnginePageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

export function KnowledgeEnginePage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: KnowledgeEnginePageProps) {
  const { t, language, setLanguage } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedContentType, setSelectedContentType] = useState("all");

  const categories = [
    { value: "all", labelEn: "All Categories", labelMl: "എല്ലാ വിഭാഗങ്ങളും", labelHi: "सभी श्रेणियां" },
    { value: "crop-cultivation", labelEn: "Crop Cultivation", labelMl: "വിള കൃഷി", labelHi: "फसल की खेती" },
    { value: "pest-disease", labelEn: "Pest & Disease", labelMl: "കീടവും രോഗവും", labelHi: "कीट और रोग" },
    { value: "soil-health", labelEn: "Soil Health", labelMl: "മണ്ണിന്റെ ആരോഗ്യം", labelHi: "मिट्टी का स्वास्थ्य" },
    { value: "irrigation", labelEn: "Irrigation", labelMl: "ജലസേചനം", labelHi: "सिंचाई" },
    { value: "fertilizers", labelEn: "Fertilizers", labelMl: "വളങ്ങൾ", labelHi: "उर्वरक" },
    { value: "market-prices", labelEn: "Market & Prices", labelMl: "വിപണിയും വിലയും", labelHi: "बाजार और कीमतें" }
  ];

  const contentTypes = [
    { value: "all", labelEn: "All Types", labelMl: "എല്ലാ തരങ്ങളും", labelHi: "सभी प्रकार" },
    { value: "articles", labelEn: "Articles", labelMl: "ലേഖനങ്ങൾ", labelHi: "लेख" },
    { value: "videos", labelEn: "Videos", labelMl: "വീഡിയോകൾ", labelHi: "वीडियो" },
    { value: "guides", labelEn: "Guides", labelMl: "ഗൈഡുകൾ", labelHi: "गाइड" },
    { value: "community", labelEn: "Community Posts", labelMl: "കമ്മ്യൂണിറ്റി പോസ്റ്റുകൾ", labelHi: "समुदायिक पोस्ट" }
  ];

  const featuredContent = [
    {
      id: 1,
      type: "video",
      title: "Modern Rice Farming Techniques",
      titleMalayalam: "ആധുനിക നെൽകൃഷി സാങ്കേതികവിദ്യകൾ",
      titleHindi: "आधुनिक धान की खेती की तकनीकें",
      description: "Learn the latest methods for increasing rice yield and reducing water consumption",
      descriptionMalayalam: "നെല്ലിന്റെ വിളവ് വർദ്ധിപ്പിക്കുന്നതിനും ജല ഉപഭോഗം കുറയ്ക്കുന്നതിനുമുള്ള ഏറ്റവും പുതിയ രീതികൾ പഠിക്കുക",
      descriptionHindi: "चावल की उपज बढ़ाने और पानी की खपत कम करने के नवीनतम तरीके सीखें",
      duration: "12 mins",
      views: "15.2K",
      rating: 4.8,
      category: "crop-cultivation",
      expert: "Dr. Rajesh Kumar",
      thumbnail: "🌾"
    },
    {
      id: 2,
      type: "article",
      title: "Organic Pest Control Methods",
      titleMalayalam: "ജൈവ കീട നിയന്ത്രണ രീതികൾ",
      titleHindi: "जैविक कीट नियंत्रण विधियां",
      description: "Natural and safe methods to control pests without harmful chemicals",
      descriptionMalayalam: "ദോഷകരമായ രാസവസ്തുക്കൾ ഇല്ലാതെ കീടങ്ങളെ നിയന്ത്രിക്കാനുള്ള പ്രകൃതിദത്തവും സുരക്ഷിതവുമായ രീതികൾ",
      descriptionHindi: "हानिकारक रसायनों के बिना कीटों को नियंत्रित करने के प्राकृतिक और सुरक्षित तरीके",
      readTime: "8 min read",
      views: "8.7K",
      rating: 4.6,
      category: "pest-disease",
      expert: "Dr. Priya Sharma",
      thumbnail: "🐛"
    },
    {
      id: 3,
      type: "guide",
      title: "Soil Testing and Analysis Guide",
      titleMalayalam: "മണ്ണ് പരിശോധനയും വിശകലനവും ഗൈഡ്",
      titleHindi: "मिट्टी परीक्षण और विश्लेषण गाइड",
      description: "Complete guide on how to test your soil and understand the results",
      descriptionMalayalam: "നിങ്ങളുടെ മണ്ണ് എങ്ങനെ പരിശോധിക്കാമെന്നും ഫലങ്ങൾ മനസ്സിലാക്കാമെന്നുമുള്ള സമ്പൂർണ്ണ ഗൈഡ്",
      descriptionHindi: "अपनी मिट्टी का परीक्षण कैसे करें और परिणामों को कैसे समझें इसकी पूरी गाइड",
      readTime: "15 min read",
      views: "12.3K",
      rating: 4.9,
      category: "soil-health",
      expert: "Soil Science Team",
      thumbnail: "🧪"
    }
  ];

  const recentArticles = [
    {
      id: 4,
      type: "article",
      title: "Water Conservation in Agriculture",
      titleMalayalam: "കൃഷിയിൽ ജല സംരക്ഷണം",
      titleHindi: "कृषि में जल संरक्षण",
      summary: "Practical tips for reducing water usage while maintaining crop productivity",
      summaryMalayalam: "വിള ഉൽപ്പാദനക്ഷമത നിലനിർത്തിക്കൊണ്ട് ജല ഉപഭോഗം കുറയ്ക്കുന്നതിനുള്ള പ്രായോഗിക നുറുങ്ങുകൾ",
      summaryHindi: "फसल उत्पादकता बनाए रखते हुए पानी के उपयोग को कम करने के व्यावहारिक सुझाव",
      author: "Water Management Expert",
      publishDate: "2 days ago",
      readTime: "6 min",
      category: "irrigation"
    },
    {
      id: 5,
      type: "article",
      title: "Best Fertilizers for Vegetable Crops",
      titleMalayalam: "പച്ചക്കറി വിളകൾക്കുള്ള ഏറ്റവും നല്ല വളങ്ങൾ",
      titleHindi: "सब्जी की फसलों के लिए सर्वोत्तम उर्वरक",
      summary: "Guide to choosing the right fertilizers for different vegetable crops",
      summaryMalayalam: "വിവിധ പച്ചക്കറി വിളകൾക്ക് ശരിയായ വളങ്ങൾ തിരഞ്ഞെടുക്കുന്നതിനുള്ള ഗൈഡ്",
      summaryHindi: "विभिन्न सब्जी फसलों के लिए सही उर्वरक चुनने की गाइड",
      author: "Fertilizer Specialist",
      publishDate: "4 days ago",
      readTime: "10 min",
      category: "fertilizers"
    },
    {
      id: 6,
      type: "community",
      title: "Farmer Success Story: Doubling Income with Smart Farming",
      titleMalayalam: "കർഷക വിജയകഥ: സ്മാർട്ട് ഫാമിംഗ് ഉപയോഗിച്ച് വരുമാനം ഇരട്ടിയാക്കൽ",
      titleHindi: "किसान सफलता की कहानी: स्मार्ट फार्मिंग से आय दोगुनी",
      summary: "Real farmer shares how technology helped increase productivity and profits",
      summaryMalayalam: "സാങ്കേതികവിദ്യ ഉൽപ്പാദനക്ഷമതയും ലാഭവും വർദ്ധിപ്പിക്കാൻ എങ്ങനെ സഹായിച്ചുവെന്ന് യഥാർത്ഥ കർഷകൻ പങ്കിടുന്നു",
      summaryHindi: "वास्तविक किसान साझा करता है कि तकनीक ने उत्पादकता और मुनाफे को कैसे बढ़ाने में मदद की",
      author: "Ramesh Patil, Farmer",
      publishDate: "1 week ago",
      readTime: "5 min",
      category: "community"
    }
  ];

  const popularSearches = [
    { term: "Rice pest control", termMl: "നെല്ലിന്റെ കീട നിയന്ത്രണം", termHi: "चावल कीट नियंत्रण" },
    { term: "Organic fertilizers", termMl: "ജൈവ വളങ്ങൾ", termHi: "जैविक उर्वरक" },
    { term: "Drip irrigation", termMl: "ഡ്രിപ് ഇറിഗേഷൻ", termHi: "ड्रिप सिंचाई" },
    { term: "Crop rotation", termMl: "വിള ഭ്രമണം", termHi: "फसल चक्र" },
    { term: "Market prices", termMl: "വിപണി വിലകൾ", termHi: "बाजार की कीमतें" }
  ];

  const filteredContent = featuredContent.filter(content => {
    const matchesSearch = searchQuery === "" || 
      content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory;
    const matchesType = selectedContentType === "all" || content.type === selectedContentType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const renderContentDetail = () => {
    if (!pageData) return null;
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBackToParent}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Knowledge Base', 'നോളജ് ബേസിലേക്ക് മടങ്ങുക', 'ज्ञान आधार पर वापस')}</span>
        </Button>
        
        <div className="mb-8">
          <div className="aspect-video bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center text-8xl rounded-lg mb-6">
            {pageData.thumbnail || '📖'}
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            <Badge variant="secondary">{pageData.type}</Badge>
            <Badge variant="outline">{pageData.category}</Badge>
            {pageData.rating && (
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">{pageData.rating}</span>
              </div>
            )}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(pageData.title, pageData.titleMalayalam, pageData.titleHindi)}
          </h1>
          
          <div className="flex items-center space-x-6 text-sm text-gray-600 mb-6">
            <span>By {pageData.expert || pageData.author}</span>
            {pageData.views && (
              <div className="flex items-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>{pageData.views}</span>
              </div>
            )}
            {pageData.duration && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{pageData.duration}</span>
              </div>
            )}
            {pageData.readTime && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{pageData.readTime}</span>
              </div>
            )}
            {pageData.publishDate && (
              <span>{pageData.publishDate}</span>
            )}
          </div>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            {t(pageData.description || pageData.summary, pageData.descriptionMalayalam || pageData.summaryMalayalam, pageData.descriptionHindi || pageData.summaryHindi)}
          </p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('Content Overview', 'ഉള്ളടക്ക അവലോകനം', 'सामग्री अवलोकन')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    {t('What You\'ll Learn', 'നിങ്ങൾ എന്ത് പഠിക്കും', 'आप क्या सीखेंगे')}
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span className="text-gray-700">
                        {t('Modern techniques and best practices', 'ആധുനിക സാങ്കേതികവിദ്യകളും മികച്ച രീതികളും', 'आधुनिक तकनीकें और सर्वोत्तम प्रथाएं')}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span className="text-gray-700">
                        {t('Practical implementation steps', 'പ്രായോഗിക നടപ്പാക്കൽ ഘട്ടങ്ങൾ', 'व्यावहारिक कार्यान्वयन चरण')}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span className="text-gray-700">
                        {t('Common challenges and solutions', 'സാധാരണ വെല്ലുവിളികളും പരിഹാരങ്ങളും', 'सामान्य चुनौतियां और समाधान')}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span className="text-gray-700">
                        {t('Expected results and timelines', 'പ്രതീക്ഷിക്കുന്ന ഫലങ്ങളും സമയപരിധിയും', 'अपेक्षित परिणाम और समयसीमा')}
                      </span>
                    </li>
                  </ul>
                </div>

                {pageData.type === 'video' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Video className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold text-blue-900">
                        {t('Video Content', 'വീഡിയോ ഉള്ളടക്കം', 'वीडियो सामग्री')}
                      </h4>
                    </div>
                    <p className="text-blue-700 text-sm mb-4">
                      {t('This video demonstrates practical techniques with real farm examples and step-by-step guidance.', 'ഈ വീഡിയോ യഥാർത്ഥ ഫാം ഉദാഹരണങ്ങളും പടിപടിയുള്ള മാർഗ്ഗനിർദ്ദേശവും ഉപയോഗിച്ച് പ്രായോഗിക സാങ്കേതികവിദ്യകൾ പ്രദർശിപ്പിക്കുന്നു.', 'यह वीडियो वास्तविक खेत के उदाहरणों और चरण-दर-चरण मार्गदर्शन के साथ व्यावहारिक तकनीकों को प्रदर्शित करता है।')}
                    </p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Play className="h-4 w-4 mr-2" />
                      {t('Watch Video', 'വീഡിയോ കാണുക', 'वीडियो देखें')}
                    </Button>
                  </div>
                )}

                {pageData.type === 'article' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <FileText className="h-5 w-5 text-green-600" />
                      <h4 className="font-semibold text-green-900">
                        {t('Article Content', 'ലേഖന ഉള്ളടക്കം', 'लेख सामग्री')}
                      </h4>
                    </div>
                    <p className="text-green-700 text-sm mb-4">
                      {t('Detailed written guide with images, charts, and practical examples from successful farmers.', 'വിജയകരമായ കർഷകരിൽ നിന്നുള്ള ചിത്രങ്ങൾ, ചാർട്ടുകൾ, പ്രായോഗിക ഉദാഹരണങ്ങൾ എന്നിവയുള്ള വിശദമായ രേഖാമൂലമുള്ള ഗൈഡ്.', 'सफल किसानों के चित्रों, चार्ट और व्यावहारिक उदाहरणों के साथ विस्तृत लिखित गाइड।')}
                    </p>
                    <Button className="bg-green-600 hover:bg-green-700">
                      <BookOpen className="h-4 w-4 mr-2" />
                      {t('Read Article', 'ലേഖനം വായിക്കുക', 'लेख पढ़ें')}
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('Related Topics', 'ബന്ധപ്പെട്ട വിഷയങ്ങൾ', 'संबंधित विषय')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-900">
                      {t('Advanced Crop Management', 'അഡ്വാൻസ്ഡ് ക്രോപ്പ് മാനേജ്മെന്റ്', 'उन्नत फसल प्रबंधन')}
                    </p>
                    <p className="text-sm text-gray-600">5 min read</p>
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-900">
                      {t('Sustainable Farming Practices', 'സുസ്ഥിര കൃഷി രീതികൾ', 'टिकाऊ कृषि प्रथाएं')}
                    </p>
                    <p className="text-sm text-gray-600">8 min read</p>
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-medium text-gray-900">
                      {t('Yield Optimization Techniques', 'യീൽഡ് ഒപ്റ്റിമൈസേഷൻ ടെക്നിക്കുകൾ', 'उत्पादन अनुकूलन तकनीकें')}
                    </p>
                    <p className="text-sm text-gray-600">12 min read</p>
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('Ask Expert', 'വിദഗ്ധനോട് ചോദിക്കുക', 'विशेषज्ञ से पूछें')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {t('Need Help?', 'സഹായം വേണോ?', 'मदद चाहिए?')}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">
                    {t('Connect with our agricultural experts for personalized guidance', 'വ്യക്തിഗതമാക്കിയ മാർഗ്ഗനിർദ്ദേശത്തിനായി ഞങ്ങളുടെ കാർഷിക വിദഗ്ധരുമായി ബന്ধപ്പെടുക', 'व्यक्तिगत मार्गदर्शन के लिए हमारे कृषि विशेषज्ञों से जुड़ें')}
                  </p>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {t('Ask Question', 'ചോദ്യം ചോദിക്കുക', 'प्रश्न पूछें')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  if (currentSubPage === 'content-detail') {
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
                
                <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                  {t('Knowledge Engine', 'വിജ്ഞാന എഞ്ചിൻ', 'ज्ञान इंजन')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderContentDetail()}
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
              
              <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                {t('Knowledge Engine', 'വിജ്ഞാന എഞ്ചിൻ', 'ज्ञान इंजन')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
            <BookOpen className="h-8 w-8 text-indigo-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Knowledge Engine', 'വിജ്ഞാന എഞ്ചിൻ', 'ज्ञान इंजन')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('Access comprehensive farming knowledge, expert guidance, and community insights to improve your agricultural practices', 'നിങ്ങളുടെ കാർഷിക രീതികൾ മെച്ചപ്പെടുത്തുന്നതിന് സമഗ്രമായ കൃഷി അറിവ്, വിദഗ്ധ മാർഗ്ഗനിർദ്ദേശം, കമ്മ്യൂണിറ്റി ഉൾക്കാഴ്ചകൾ എന്നിവ ആക്സസ് ചെയ്യുക', 'अपनी कृषि प्रथाओं में सुधार के लिए व्यापक कृषि ज्ञान, विशेषज्ञ मार्गदर्शन और समुदायिक अंतर्दृष्टि तक पहुंचें')}
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('Search for farming topics, techniques, or questions...', 'കൃഷി വിഷയങ്ങൾ, സാങ്കേതികവിദ്യകൾ അല്ലെങ്കിൽ ചോദ്യങ്ങൾ തിരയുക...', 'कृषि विषयों, तकनीकों या प्रश्नों की खोज करें...')}
                  className="pl-10"
                />
              </div>
              
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {t(category.labelEn, category.labelMl, category.labelHi)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex-1">
                  <Select value={selectedContentType} onValueChange={setSelectedContentType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {contentTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {t(type.labelEn, type.labelMl, type.labelHi)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular Searches */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('Popular Searches', 'ജനപ്രിയ തിരയലുകൾ', 'लोकप्रिय खोजें')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((search, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setSearchQuery(t(search.term, search.termMl, search.termHi))}
                className="text-sm"
              >
                {t(search.term, search.termMl, search.termHi)}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Content */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            {t('Featured Content', 'ഫീച്ചർ ചെയ്ത ഉള്ളടക്കം', 'फीचर्ड सामग्री')}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content) => (
              <Card 
                key={content.id} 
                className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate('content-detail', content)}
              >
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center text-6xl border-b">
                    {content.thumbnail}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary" className="text-xs mb-2">
                        {content.type}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-gray-600">{content.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {t(content.title, content.titleMalayalam, content.titleHindi)}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {t(content.description, content.descriptionMalayalam, content.descriptionHindi)}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{content.expert}</span>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{content.views}</span>
                        </div>
                        {content.duration && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{content.duration}</span>
                          </div>
                        )}
                        {content.readTime && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{content.readTime}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {t('Recent Articles', 'സമീപകാല ലേഖനങ്ങൾ', 'हालिया लेख')}
            </h2>
            
            <div className="space-y-6">
              {recentArticles.map((article) => (
                <Card 
                  key={article.id} 
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={() => onNavigate('content-detail', article)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <span className="text-xs text-gray-500">{article.publishDate}</span>
                        </div>
                        
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {t(article.title, article.titleMalayalam, article.titleHindi)}
                        </h3>
                        
                        <p className="text-sm text-gray-600 mb-3">
                          {t(article.summary, article.summaryMalayalam, article.summaryHindi)}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{article.author}</span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-green-600" />
                  <span>{t('Expert Network', 'വിദഗ്ധ ശൃംഖല', 'विशेषज्ञ नेटवर्क')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold text-sm">DR</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Dr. Rajesh Kumar</p>
                      <p className="text-xs text-gray-600">Rice Cultivation Expert</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-sm">PS</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Dr. Priya Sharma</p>
                      <p className="text-xs text-gray-600">Organic Farming Specialist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-semibold text-sm">MG</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Prof. Maya Gupta</p>
                      <p className="text-xs text-gray-600">Soil Science Expert</p>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 text-sm">
                  {t('View All Experts', 'എല്ലാ വിദഗ്ധരെയും കാണുക', 'सभी विशेषज्ञ देखें')}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('Categories', 'വിഭാഗങ്ങൾ', 'श्रेणियां')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`w-full text-left p-2 rounded-md text-sm transition-colors ${
                        selectedCategory === category.value 
                          ? 'bg-green-100 text-green-700' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {t(category.labelEn, category.labelMl, category.labelHi)}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}