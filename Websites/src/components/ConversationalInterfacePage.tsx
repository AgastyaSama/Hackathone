import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, MessageCircle, Mic, Phone, MessageSquare, Volume2, Languages, Bot, Send, Globe, CheckCircle } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface ConversationalInterfacePageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

export function ConversationalInterfacePage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: ConversationalInterfacePageProps) {
  const { t, language, setLanguage } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot' as const,
      content: t('Hello! I\'m your farming assistant. How can I help you today?', 'ഹലോ! ഞാൻ നിങ്ങളുടെ കൃഷി സഹായിയാണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?', 'नमस्ते! मैं आपका कृषि सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?'),
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const communicationMethods = [
    {
      icon: MessageSquare,
      title: "WhatsApp Integration",
      titleMalayalam: "വാട്‌സ്ആപ്പ് ഇന്റഗ്രേഷൻ",
      titleHindi: "व्हाट्सऐप एकीकरण",
      description: "Get farming advice directly on WhatsApp in your preferred language",
      descriptionMalayalam: "നിങ്ങളുടെ ഇഷ്ട ഭാഷയിൽ വാട്‌സ്ആപ്പിൽ തന്നെ കൃഷി ഉപദേശം നേടുക",
      descriptionHindi: "अपनी पसंदीदा भाषा में व्हाट्सऐप पर सीधे कृषि सलाह प्राप्त करें",
      color: "bg-green-100 text-green-700"
    },
    {
      icon: Mic,
      title: "Voice Commands",
      titleMalayalam: "വോയ്‌സ് കമാൻഡുകൾ",
      titleHindi: "आवाज़ कमांड",
      description: "Speak naturally in Malayalam, Hindi, or English to record activities",
      descriptionMalayalam: "പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്താൻ മലയാളം, ഹിന്ദി അല്ലെങ്കിൽ ഇംഗ്ലീഷിൽ സ്വാഭാവികമായി സംസാരിക്കുക",
      descriptionHindi: "गतिविधियों को रिकॉर्ड करने के लिए मलयालम, हिंदी या अंग्रेजी में स्वाभाविक रूप से बोलें",
      color: "bg-blue-100 text-blue-700"
    },
    {
      icon: Phone,
      title: "Phone Support",
      titleMalayalam: "ഫോൺ സഹായം",
      titleHindi: "फोन समर्थन",
      description: "Call our agriculture experts for personalized guidance",
      descriptionMalayalam: "വ്യക്തിഗതമാക്കിയ മാർഗ്ഗനിർദ്ദേശത്തിനായി ഞങ്ങളുടെ കാർഷിക വിദഗ്ധരെ വിളിക്കുക",
      descriptionHindi: "व्यक्तिगत मार्गदर्शन के लिए हमारे कृषि विशेषज्ञों को कॉल करें",
      color: "bg-purple-100 text-purple-700"
    },
    {
      icon: Bot,
      title: "AI Chat Assistant",
      titleMalayalam: "AI ചാറ്റ് അസിസ്റ്റന്റ്",
      titleHindi: "AI चैट असिस्टेंट",
      description: "24/7 intelligent chatbot for instant farming solutions",
      descriptionMalayalam: "തൽക്ഷണ കൃഷി പരിഹാരങ്ങൾക്കായി 24/7 ബുദ്ധിമാനായ ചാറ്റ്ബോട്ട്",
      descriptionHindi: "तत्काल कृषि समाधान के लिए 24/7 बुद्धिमान चैटबॉट",
      color: "bg-yellow-100 text-yellow-700"
    }
  ];

  const supportedLanguages = [
    { name: "English", code: "en", flag: "🇺🇸" },
    { name: "മലയാളം", code: "ml", flag: "🇮🇳" },
    { name: "हिंदी", code: "hi", flag: "🇮🇳" },
    { name: "தமிழ்", code: "ta", flag: "🇮🇳" },
    { name: "తెలుగు", code: "te", flag: "🇮🇳" },
    { name: "ಕನ್ನಡ", code: "kn", flag: "🇮🇳" }
  ];

  const sampleQuestions = [
    {
      en: "When should I plant tomatoes?",
      ml: "എപ്പോൾ തക്കാളി നടണം?",
      hi: "टमाटर कब लगाना चाहिए?"
    },
    {
      en: "What fertilizer is best for rice?",
      ml: "നെല്ലിന് ഏറ്റവും നല്ല വളം ഏതാണ്?",
      hi: "चावल के लिए सबसे अच्छा उर्वरक कौन सा है?"
    },
    {
      en: "How to control pest in cotton?",
      ml: "പഞ്ഞിയിലെ കീടങ്ങളെ എങ്ങനെ നിയന്ത്രിക്കാം?",
      hi: "कपास में कीट नियंत्रण कैसे करें?"
    }
  ];

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user' as const,
        content: inputMessage,
        timestamp: new Date()
      };
      setMessages([...messages, newMessage]);
      setInputMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: 'bot' as const,
          content: t('Thank you for your question! Let me help you with that farming advice.', 'നിങ്ങളുടെ ചോദ്യത്തിന് നന്ദി! ആ കൃഷി ഉപദേശത്തിൽ ഞാൻ നിങ്ങളെ സഹായിക്കാം.', 'आपके प्रश्न के लिए धन्यवाद! मैं उस कृषि सलाह में आपकी मदद करता हूं।'),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Simulate voice recording
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        const voiceMessage = {
          id: messages.length + 1,
          type: 'user' as const,
          content: t('Voice message: When should I water my crops?', 'വോയ്‌സ് സന്ദേശം: എപ്പോൾ വിളകൾക്ക് വെള്ളം നൽകണം?', 'आवाज़ संदेश: मुझे अपनी फसलों को कब पानी देना चाहिए?'),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, voiceMessage]);
      }, 3000);
    }
  };

  const renderCommunicationDetail = () => {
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
          <span>{t('Back to Communication Methods', 'ആശയവിനിമയ രീതികളിലേക്ക് മടങ്ങുക', 'संचार विधियों पर वापस')}</span>
        </Button>
        
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 ${pageData.color} rounded-full mb-6`}>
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
              <CardTitle>{t('How It Works', 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു', 'यह कैसे काम करता है')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-semibold">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('Setup', 'സജ്ജീകരണം', 'सेटअप')}</h4>
                    <p className="text-gray-600">{t('Connect your preferred communication channel', 'നിങ്ങളുടെ ഇഷ്ട ആശയവിനിമയ ചാനൽ ബന്ധിപ്പിക്കുക', 'अपना पसंदीदा संचार चैनल कनेक्ट करें')}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-semibold">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('Communicate', 'ആശയവിനിമയം', 'संवाद')}</h4>
                    <p className="text-gray-600">{t('Send messages or speak naturally in your language', 'നിങ്ങളുടെ ഭാഷയിൽ സന്ദേശങ്ങൾ അയയ്ക്കുകയോ സ്വാഭാവികമായി സംസാരിക്കുകയോ ചെയ്യുക', 'अपनी भाषा में संदेश भेजें या स्वाभाविक रूप से बोलें')}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-semibold">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t('Get Results', 'ഫലങ്ങൾ നേടുക', 'परिणाम प्राप्त करें')}</h4>
                    <p className="text-gray-600">{t('Receive instant responses and guidance', 'തൽക്ഷണ പ്രതികരണങ്ങളും മാർഗ്ഗനിർദ്ദേശവും സ്വീകരിക്കുക', 'तत्काल प्रतिक्रिया और मार्गदर्शन प्राप्त करें')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('Features', 'സവിശേഷതകൾ', 'सुविधाएं')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Multi-language support', 'മൾട്ടി-ലാംഗ്വേജ് സപ്പോർട്ട്', 'बहुभाषा समर्थन')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('24/7 availability', '24/7 ലഭ്യത', '24/7 उपलब्धता')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Instant responses', 'തൽക്ഷണ പ്രതികരണങ്ങൾ', 'तत्काल प्रतिक्रिया')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>{t('Expert guidance', 'വിദഗ്ധ മാർഗ്ഗനിർദ്ദേശം', 'विशेषज्ञ मार्गदर्शन')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button className="bg-green-600 hover:bg-green-700 px-8 py-3">
              <IconComponent className="h-5 w-5 mr-2" />
              {t('Start Using', 'ഉപയോഗിക്കാൻ ആരംഭിക്കുക', 'उपयोग शुरू करें')} {t(pageData.title, pageData.titleMalayalam, pageData.titleHindi)}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  if (currentSubPage === 'communication-detail') {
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
                
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  {t('Communication Platform', 'ആശയവിനിമയ പ്ലാറ്റ്ഫോം', 'संचार मंच')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderCommunicationDetail()}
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
              
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {t('Communication Platform', 'ആശയവിനിമയ പ്ലാറ്റ്ഫോം', 'संचार मंच')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <MessageCircle className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Conversational Interface', 'സംഭാഷണ ഇന്റർഫേസ്', 'बातचीत इंटरफेस')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('Interact with our farming platform using natural conversation in your preferred language through multiple communication channels', 'ഒന്നിലധിക ആശയവിനിമയ ചാനലുകളിലൂടെ നിങ്ങളുടെ ഇഷ്ട ഭാഷയിൽ സ്വാഭാവിക സംഭാഷണം ഉപയോഗിച്ച് ഞങ്ങളുടെ കൃഷി പ്ലാറ്റ്ഫോമുമായി സംവദിക്കുക', 'कई संचार चैनलों के माध्यम से अपनी पसंदीदा भाषा में प्राकृतिक बातचीत का उपयोग करके हमारे कृषि मंच के साथ बातचीत करें')}
          </p>
        </div>

        {/* Communication Methods */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {communicationMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate('communication-detail', method)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${method.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">
                      {t(method.title, method.titleMalayalam, method.titleHindi)}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t(method.description, method.descriptionMalayalam, method.descriptionHindi)}
                  </p>
                  <div className="mt-4">
                    <Button variant="outline" size="sm">
                      {t('Learn More', 'കൂടുതൽ അറിയുക', 'और जानें')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Live Chat Demo */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="h-96">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-blue-600" />
                <span>{t('Live Chat Demo', 'ലൈവ് ചാറ്റ് ഡെമോ', 'लाइव चैट डेमो')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-full">
              <div className="flex-1 overflow-y-auto mb-4 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={t('Type your message...', 'നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...', 'अपना संदेश टाइप करें...')}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mic className="h-5 w-5 text-green-600" />
                <span>{t('Voice Interface', 'വോയ്‌സ് ഇന്റർഫേസ്', 'आवाज़ इंटरफेस')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <Button
                  onClick={toggleRecording}
                  size="lg"
                  className={`w-24 h-24 rounded-full ${
                    isRecording 
                      ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  <Mic className="h-8 w-8" />
                </Button>
                <p className="mt-4 text-sm text-gray-600">
                  {isRecording 
                    ? t('Recording... Speak now', 'റെക്കോർഡിംഗ്... ഇപ്പോൾ സംസാരിക്കുക', 'रिकॉर्डिंग... अब बोलें')
                    : t('Tap to speak', 'സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക', 'बोलने के लिए टैप करें')
                  }
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">
                  {t('Try asking:', 'ചോദിച്ചു നോക്കൂ:', 'पूछने की कोशिश करें:')}
                </h4>
                {sampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(t(question.en, question.ml, question.hi))}
                    className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <p className="text-sm text-gray-700">
                      {t(question.en, question.ml, question.hi)}
                    </p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Language Support */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Languages className="h-5 w-5 text-purple-600" />
              <span>{t('Supported Languages', 'പിന്തുണയുള്ള ഭാഷകൾ', 'समर्थित भाषाएं')}</span>
            </CardTitle>
            <CardDescription>
              {t('Communicate in your preferred language for better understanding', 'മികച്ച മനസ്സിലാക്കലിനായി നിങ്ങളുടെ ഇഷ്ട ഭാഷയിൽ ആശയവിനിമയം നടത്തുക', 'बेहतर समझ के लिए अपनी पसंदीदा भाषा में संवाद करें')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {supportedLanguages.map((language, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-medium text-gray-900">{language.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('Start Communicating Today', 'ഇന്ന് തന്നെ ആശയവിനിമയം ആരംഭിക്കുക', 'आज ही संवाد शुरू करें')}
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                {t('Experience the power of natural conversation for all your farming needs. No technical knowledge required.', 'നിങ്ങളുടെ എല്ലാ കൃഷി ആവശ്യങ്ങൾക്കുമായി സ്വാഭാവിക സംഭാഷണത്തിന്റെ ശക്തി അനുഭവിക്കുക. സാങ്കേതിക അറിവ് ആവശ്യമില്ല.', 'अपनी सभी कृषि आवश्यकताओं के लिए प्राकृतिक बातचीत की शक्ति का अनुभव करें। तकनीकी ज्ञान की आवश्यकता नहीं।')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-green-600 hover:bg-green-700 px-8">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  {t('Start WhatsApp Chat', 'വാട്‌സ്ആപ്പ് ചാറ്റ് ആരംഭിക്കുക', 'व्हाट्सऐप चैट शुरू करें')}
                </Button>
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50 px-8">
                  <Phone className="h-4 w-4 mr-2" />
                  {t('Call Expert', 'വിദഗ്ധനെ വിളിക്കുക', 'विशेषज्ञ को कॉल करें')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}