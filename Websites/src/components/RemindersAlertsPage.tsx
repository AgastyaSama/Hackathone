import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { ArrowLeft, Bell, Clock, AlertTriangle, Calendar, Globe, Plus, Edit, Trash2, CheckCircle } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface RemindersAlertsPageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

interface Reminder {
  id: number;
  title: string;
  description: string;
  type: string;
  crop: string;
  date: string;
  time: string;
  isActive: boolean;
  priority: 'high' | 'medium' | 'low';
  frequency: string;
}

export function RemindersAlertsPage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: RemindersAlertsPageProps) {
  const { t, language, setLanguage } = useLanguage();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: 1,
      title: "Apply Fertilizer",
      description: "Time to apply nitrogen fertilizer to rice field A",
      type: "fertilizer",
      crop: "Rice",
      date: "2024-01-20",
      time: "08:00",
      isActive: true,
      priority: "high",
      frequency: "once"
    },
    {
      id: 2,
      title: "Irrigation Reminder",
      description: "Water the tomato plants in greenhouse",
      type: "irrigation",
      crop: "Tomato",
      date: "2024-01-18",
      time: "06:00",
      isActive: true,
      priority: "medium",
      frequency: "daily"
    },
    {
      id: 3,
      title: "Pest Inspection",
      description: "Check wheat field for pest signs",
      type: "inspection",
      crop: "Wheat",
      date: "2024-01-25",
      time: "09:00",
      isActive: false,
      priority: "low",
      frequency: "weekly"
    }
  ]);

  const [newReminder, setNewReminder] = useState({
    title: "",
    description: "",
    type: "",
    crop: "",
    date: "",
    time: "",
    isActive: true,
    priority: "medium" as 'high' | 'medium' | 'low',
    frequency: "once"
  });

  const reminderTypes = [
    { value: "irrigation", labelEn: "Irrigation", labelMl: "ജലസേചനം", labelHi: "सिंचाई" },
    { value: "fertilizer", labelEn: "Fertilizer", labelMl: "വളം", labelHi: "उर्वरक" },
    { value: "pesticide", labelEn: "Pesticide", labelMl: "കീടനാശിനി", labelHi: "कीटनाशक" },
    { value: "harvesting", labelEn: "Harvesting", labelMl: "വിളവെടുപ്പ്", labelHi: "कटाई" },
    { value: "inspection", labelEn: "Inspection", labelMl: "പരിശോധന", labelHi: "निरीक्षण" },
    { value: "maintenance", labelEn: "Maintenance", labelMl: "അറ്റകുറ്റപ്പണി", labelHi: "रखरखाव" }
  ];

  const cropOptions = [
    "Rice", "Wheat", "Maize", "Tomato", "Potato", "Onion", "Cotton", "Sugarcane"
  ];

  const frequencyOptions = [
    { value: "once", labelEn: "Once", labelMl: "ഒരു തവണ", labelHi: "एक बार" },
    { value: "daily", labelEn: "Daily", labelMl: "ദിവസേന", labelHi: "रोज़ाना" },
    { value: "weekly", labelEn: "Weekly", labelMl: "ആഴ്ചതോറും", labelHi: "साप्ताहिक" },
    { value: "monthly", labelEn: "Monthly", labelMl: "മാസികം", labelHi: "मासिक" }
  ];

  const alerts = [
    {
      id: 1,
      type: "weather",
      title: "Heavy Rain Alert",
      titleMalayalam: "കനത്ത മഴ അലേർട്ട്",
      titleHindi: "भारी बारिश की चेतावनी",
      message: "Heavy rainfall expected in next 24 hours. Protect crops and ensure drainage.",
      messageMalayalam: "അടുത്ത 24 മണിക്കൂറിനുള്ളിൽ കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. വിളകൾ സംരക്ഷിക്കുകയും ഡ്രെയിനേജ് ഉറപ്പാക്കുകയും ചെയ്യുക.",
      messageHindi: "अगले 24 घंटों में भारी बारिश की संभावना है। फसलों की सुरक्षा करें और जल निकासी सुनिश्चित करें।",
      timestamp: "2 hours ago",
      priority: "high",
      isRead: false
    },
    {
      id: 2,
      type: "pest",
      title: "Pest Outbreak Warning",
      titleMalayalam: "കീട പൊട്ടിപ്പുറപ്പാടിന്റെ മുന്നറിയിപ്പ്",
      titleHindi: "कीट प्रकोप की चेतावनी",
      message: "Brown plant hopper detected in nearby farms. Monitor your rice fields closely.",
      messageMalayalam: "അടുത്തുള്ള ഫാമുകളിൽ ബ്രൗൺ പ്ലാന്റ് ഹോപ്പർ കണ്ടെത്തി. നിങ്ങളുടെ നെൽവയലുകൾ സൂക്ഷ്മമായി നിരീക്ഷിക്കുക.",
      messageHindi: "आस-पास के खेतों में ब्राउन प्लांट हॉपर का पता चला है। अपने धान के खेतों की बारीकी से निगरानी करें।",
      timestamp: "5 hours ago",
      priority: "high",
      isRead: false
    },
    {
      id: 3,
      type: "market",
      title: "Price Surge Alert",
      titleMalayalam: "വില വർദ്ധനവ് അലേർട്ട്",
      titleHindi: "कीमत वृद्धि चेतावनी",
      message: "Rice prices increased by 8% in local market. Good time to sell stored produce.",
      messageMalayalam: "പ്രാദേശിക വിപണിയിൽ നെല്ലിന്റെ വില 8% വർദ്ധിച്ചു. സംഭരിച്ച ഉൽപ്പന്നങ്ങൾ വിൽക്കാനുള്ള നല്ല സമയം.",
      messageHindi: "स्थानीय बाजार में चावल की कीमत 8% बढ़ गई है। संग्रहीत उत्पाद बेचने का अच्छा समय है।",
      timestamp: "1 day ago",
      priority: "medium",
      isRead: true
    }
  ];

  const handleAddReminder = () => {
    if (newReminder.title && newReminder.type && newReminder.date) {
      const reminder: Reminder = {
        id: reminders.length + 1,
        ...newReminder
      };
      setReminders([reminder, ...reminders]);
      setNewReminder({
        title: "",
        description: "",
        type: "",
        crop: "",
        date: "",
        time: "",
        isActive: true,
        priority: "medium",
        frequency: "once"
      });
      setShowAddForm(false);
    }
  };

  const handleToggleReminder = (id: number) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, isActive: !reminder.isActive } : reminder
    ));
  };

  const handleDeleteReminder = (id: number) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "weather": return <AlertTriangle className="h-5 w-5" />;
      case "pest": return <AlertTriangle className="h-5 w-5" />;
      case "market": return <Bell className="h-5 w-5" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const renderAlertDetail = () => {
    if (!pageData) return null;
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBackToParent}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Alerts', 'അലേർട്ടുകളിലേക്ക് മടങ്ങുക', 'अलर्ट पर वापस')}</span>
        </Button>
        
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 ${getPriorityColor(pageData.priority)} rounded-full mb-6`}>
            {getAlertIcon(pageData.type)}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(pageData.title, pageData.titleMalayalam, pageData.titleHindi)}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t(pageData.message, pageData.messageMalayalam, pageData.messageHindi)}
          </p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('Alert Details', 'അലേർട്ട് വിശദാംശങ്ങൾ', 'अलर्ट विवरण')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('Alert Type', 'അലേർട്ട് തരം', 'अलर्ट प्रकार')}
                  </label>
                  <Badge variant="outline">{pageData.type}</Badge>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('Priority Level', 'മുൻഗണനാ തലം', 'प्राथमिकता स्तर')}
                  </label>
                  <Badge className={getPriorityColor(pageData.priority)}>
                    {pageData.priority}
                  </Badge>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('Received', 'ലഭിച്ചത്', 'प्राप्त')}
                  </label>
                  <span className="text-gray-600">{pageData.timestamp}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('Recommended Actions', 'ശുപാർശ ചെയ്യുന്ന പ്രവർത്തനങ്ങൾ', 'अनुशंसित कार्रवाई')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pageData.type === 'weather' && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-blue-600" />
                      <span>{t('Secure loose items and equipment', 'അയഞ്ഞ വസ്തുക്കളും ഉപകരണങ്ങളും സുരക്ഷിതമാക്കുക', 'ढीली वस्तुओं और उपकरणों को सुरक्षित करें')}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-blue-600" />
                      <span>{t('Check and clear drainage systems', 'ഡ്രെയിനേജ് സിസ്റ്റങ്ങൾ പരിശോധിച്ച് വൃത്തിയാക്കുക', 'जल निकासी प्रणाली की जांच और सफाई करें')}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-blue-600" />
                      <span>{t('Protect sensitive crops with covers', 'കവറുകൾ ഉപയോഗിച്ച് സെൻസിറ്റീവ് വിളകൾ സംരക്ഷിക്കുക', 'कवर के साथ संवेदनशील फसलों की सुरक्षा करें')}</span>
                    </div>
                  </div>
                )}

                {pageData.type === 'pest' && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600" />
                      <span>{t('Inspect crops immediately', 'വിളകൾ ഉടനടി പരിശോധിക്കുക', 'तुरंत फसलों का निरीक्षण करें')}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600" />
                      <span>{t('Apply appropriate treatment', 'ഉചിതമായ ചികിത്സ പ്രയോഗിക്കുക', 'उचित उपचार लागू करें')}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-red-600" />
                      <span>{t('Monitor neighboring fields', 'അയൽ വയലുകൾ നിരീക്ഷിക്കുക', 'पड़ोसी खेतों की निगरانी करें')}</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 mr-4">
              {t('Mark as Read', 'വായിച്ചതായി അടയാളപ്പെടുത്തുക', 'पढ़े गए के रूप में चिह्नित करें')}
            </Button>
            <Button variant="outline" className="px-8 py-3">
              {t('Create Reminder', 'ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കുക', 'रिमाइंडर बनाएं')}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const renderReminderDetail = () => {
    if (!pageData) return null;
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBackToParent}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Reminders', 'ഓർമ്മപ്പെടുത്തലുകളിലേക്ക് മടങ്ങുക', 'रिमाइंडर पर वापस')}</span>
        </Button>
        
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 ${getPriorityColor(pageData.priority)} rounded-full mb-6`}>
            <Bell className="h-10 w-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {pageData.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {pageData.description || t('Scheduled farming activity reminder', 'ഷെഡ്യൂൾ ചെയ്ത കൃഷി പ്രവർത്തന ഓർമ്മപ്പെടുത്തൽ', 'निर्धारित कृषि गतिविधि अनुस्मारक')}
          </p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('Reminder Details', 'ഓർമ്മപ്പെടുത്തൽ വിശദാംശങ്ങൾ', 'रिमाइंडर विवरण')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Scheduled Date & Time', 'ഷെഡ്യൂൾ ചെയ്ത തീയതിയും സമയും', 'निर्धारित दिनांक और समय')}
                  </label>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>{pageData.date}</span>
                    {pageData.time && (
                      <>
                        <Clock className="h-4 w-4 text-gray-500 ml-4" />
                        <span>{pageData.time}</span>
                      </>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Crop', 'വിള', 'फसल')}
                  </label>
                  <span className="text-green-600 font-medium">
                    {pageData.crop || t('General', 'ജനറൽ', 'सामान्य')}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Frequency', 'ആവൃത്തി', 'आवृत्ति')}
                  </label>
                  <Badge variant="outline">{pageData.frequency}</Badge>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Priority', 'മുൻഗണന', 'प्राथमिकता')}
                  </label>
                  <Badge className={getPriorityColor(pageData.priority)}>
                    {pageData.priority}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button className="bg-orange-600 hover:bg-orange-700 flex-1">
              {t('Mark as Complete', 'പൂർത്തിയായതായി അടയാളപ്പെടുത്തുക', 'पूर्ण के रूप में चिह्नित करें')}
            </Button>
            <Button variant="outline" className="flex-1">
              {t('Snooze Reminder', 'ഓർമ്മപ്പെടുത്തൽ സ്നൂസ് ചെയ്യുക', 'रिमाइंडर स्नूज़ करें')}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  if (currentSubPage === 'alert-detail') {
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
                
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  {t('Reminders & Alerts', 'ഓർമ്മപ്പെടുത്തലുകളും അലേർട്ടുകളും', 'अनुस्मारक और अलर्ट')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderAlertDetail()}
      </div>
    );
  }

  if (currentSubPage === 'reminder-detail') {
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
                
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  {t('Reminders & Alerts', 'ഓർമ്മപ്പെടുത്തലുകളും അലേർട്ടുകളും', 'अनुस्मारक और अलर्ट')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderReminderDetail()}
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
              
              <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                {t('Reminders & Alerts', 'ഓർമ്മപ്പെടുത്തലുകളും അലേർട്ടുകളും', 'अनुस्मारक और अलर्ट')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
            <Bell className="h-8 w-8 text-orange-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Reminders & Alerts', 'ഓർമ്മപ്പെടുത്തലുകളും അലേർട്ടുകളും', 'अनुस्मारक और अलर्ट')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('Never miss important farming activities with smart reminders and real-time alerts for weather, pests, and market conditions', 'കാലാവസ്ഥ, കീടങ്ങൾ, വിപണി സാഹചര്യങ്ങൾ എന്നിവയ്ക്കുള്ള സ്മാർട്ട് ഓർമ്മപ്പെടുത്തലുകളും തത്സമയ അലേർട്ടുകളും ഉപയോഗിച്ച് പ്രധാനപ്പെട്ട കൃഷി പ്രവർത്തനങ്ങൾ ഒരിക്കലും നഷ്ടപ്പെടുത്തരുത്', 'मौसम, कीटों और बाजार की स्थितियों के लिए स्मार्ट रिमाइंडर और रियल-टाइम अलर्ट के साथ महत्वपूर्ण कृषि गतिविधियों को कभी न चूकें')}
          </p>
        </div>

        {/* Alerts Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span>{t('Active Alerts', 'സജീവ അലേർട്ടുകൾ', 'सक्रिय अलर्ट')}</span>
            </CardTitle>
            <CardDescription>
              {t('Important notifications requiring immediate attention', 'ഉടനടി ശ്രദ്ധ ആവശ്യമായ പ്രധാന അറിയിപ്പുകൾ', 'तत्काल ध्यान देने की आवश्यकता वाली महत्वपूर्ण सूचनाएं')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition-all duration-300 ${
                    alert.isRead ? 'bg-gray-50' : 'bg-white'
                  } ${getPriorityColor(alert.priority)}`}
                  onClick={() => onNavigate('alert-detail', alert)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${getPriorityColor(alert.priority)}`}>
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {t(alert.title, alert.titleMalayalam, alert.titleHindi)}
                          </h4>
                          <p className="text-gray-600 text-sm mb-2">
                            {t(alert.message, alert.messageMalayalam, alert.messageHindi)}
                          </p>
                          <span className="text-xs text-gray-500">{alert.timestamp}</span>
                        </div>
                        <Badge className={`${getPriorityColor(alert.priority)} text-xs`}>
                          {alert.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reminders Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            {t('Your Reminders', 'നിങ്ങളുടെ ഓർമ്മപ്പെടുത്തലുകൾ', 'आपके अनुस्मारक')}
          </h2>
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-orange-600 hover:bg-orange-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            {t('Add Reminder', 'ഓർമ്മപ്പെടുത്തൽ ചേർക്കുക', 'रिमाइंडर जोड़ें')}
          </Button>
        </div>

        {/* Add Reminder Form */}
        {showAddForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {t('Create New Reminder', 'പുതിയ ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കുക', 'नया रिमाइंडर बनाएं')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>{t('Title', 'ശീർഷകം', 'शीर्षक')} *</Label>
                  <Input
                    value={newReminder.title}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, title: e.target.value }))}
                    placeholder={t('Enter reminder title', 'ഓർമ്മപ്പെടുത്തൽ ശീർഷകം നൽകുക', 'रिमाइंडर शीर्षक दर्ज करें')}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t('Type', 'തരം', 'प्रकार')} *</Label>
                  <Select value={newReminder.type} onValueChange={(value) => setNewReminder(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('Select type', 'തരം തിരഞ്ഞെടുക്കുക', 'प्रकार चुनें')} />
                    </SelectTrigger>
                    <SelectContent>
                      {reminderTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {t(type.labelEn, type.labelMl, type.labelHi)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{t('Crop', 'വിള', 'फसल')}</Label>
                  <Select value={newReminder.crop} onValueChange={(value) => setNewReminder(prev => ({ ...prev, crop: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('Select crop', 'വിള തിരഞ്ഞെടുക്കുക', 'फसल चुनें')} />
                    </SelectTrigger>
                    <SelectContent>
                      {cropOptions.map((crop) => (
                        <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{t('Priority', 'മുൻഗണന', 'प्राथमिकता')}</Label>
                  <Select value={newReminder.priority} onValueChange={(value: 'high' | 'medium' | 'low') => setNewReminder(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">{t('High', 'ഉയർന്നത്', 'उच्च')}</SelectItem>
                      <SelectItem value="medium">{t('Medium', 'ഇടത്തരം', 'मध्यम')}</SelectItem>
                      <SelectItem value="low">{t('Low', 'താഴ്ന്നത്', 'कम')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{t('Date', 'തീയതി', 'दिनांक')} *</Label>
                  <Input
                    type="date"
                    value={newReminder.date}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t('Time', 'സമയം', 'समय')}</Label>
                  <Input
                    type="time"
                    value={newReminder.time}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, time: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t('Frequency', 'ആവൃത്തി', 'आवृत्ति')}</Label>
                <Select value={newReminder.frequency} onValueChange={(value) => setNewReminder(prev => ({ ...prev, frequency: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {frequencyOptions.map((freq) => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {t(freq.labelEn, freq.labelMl, freq.labelHi)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t('Description', 'വിവരണം', 'विवरण')}</Label>
                <Textarea
                  value={newReminder.description}
                  onChange={(e) => setNewReminder(prev => ({ ...prev, description: e.target.value }))}
                  placeholder={t('Additional details...', 'അധിക വിശദാംശങ്ങൾ...', 'अतिरिक्त विवरण...')}
                  rows={3}
                />
              </div>

              <div className="flex space-x-4">
                <Button
                  onClick={handleAddReminder}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  {t('Create Reminder', 'ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കുക', 'रिमाइंडर बनाएं')}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewReminder({
                      title: "",
                      description: "",
                      type: "",
                      crop: "",
                      date: "",
                      time: "",
                      isActive: true,
                      priority: "medium",
                      frequency: "once"
                    });
                  }}
                >
                  {t('Cancel', 'റദ്ദാക്കുക', 'रद्द करें')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Reminders List */}
        <div className="grid gap-4">
          {reminders.map((reminder) => (
            <Card 
              key={reminder.id} 
              className="hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => onNavigate('reminder-detail', reminder)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={reminder.isActive}
                        onCheckedChange={(e) => {
                          e.stopPropagation();
                          handleToggleReminder(reminder.id);
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {reminder.title}
                        </h3>
                        <Badge className={`${getPriorityColor(reminder.priority)} text-xs`}>
                          {reminder.priority}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {reminder.frequency}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{reminder.date}</span>
                        </div>
                        {reminder.time && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{reminder.time}</span>
                          </div>
                        )}
                        {reminder.crop && (
                          <span className="text-green-600 font-medium">{reminder.crop}</span>
                        )}
                      </div>
                      
                      {reminder.description && (
                        <p className="text-gray-700">{reminder.description}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteReminder(reminder.id);
                      }}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reminders.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {t('No reminders set', 'ഓർമ്മപ്പെടുത്തലുകൾ സെറ്റ് ചെയ്തിട്ടില്ല', 'कोई रिमाइंडर सेट नहीं')}
              </h3>
              <p className="text-gray-600">
                {t('Create your first reminder to stay on top of farming activities', 'കൃഷി പ്രവർത്തനങ്ങളിൽ മുൻകൈയെടുക്കാൻ നിങ്ങളുടെ ആദ്യ ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കുക', 'कृषि गतिविधियों में आगे रहने के लिए अपना पहला रिमाइंडर बनाएं')}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}