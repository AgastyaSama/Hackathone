import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { ArrowLeft, Calendar, Clock, MapPin, Droplets, Scissors, Sprout, Globe, Plus, Edit, Trash2 } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface ActivityTrackingPageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

interface Activity {
  id: number;
  type: string;
  crop: string;
  location: string;
  date: string;
  time: string;
  notes: string;
  weather: string;
}

export function ActivityTrackingPage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: ActivityTrackingPageProps) {
  const { t, language, setLanguage } = useLanguage();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 1,
      type: "planting",
      crop: "Rice",
      location: "Field A",
      date: "2024-01-15",
      time: "08:00",
      notes: "Planted new variety seeds with improved spacing",
      weather: "Sunny"
    },
    {
      id: 2,
      type: "watering",
      crop: "Tomato",
      location: "Greenhouse",
      date: "2024-01-14",
      time: "06:30",
      notes: "Morning irrigation - 2 hours duration",
      weather: "Clear"
    },
    {
      id: 3,
      type: "fertilizing",
      crop: "Wheat",
      location: "Field B",
      date: "2024-01-13",
      time: "09:15",
      notes: "Applied organic compost fertilizer",
      weather: "Cloudy"
    }
  ]);

  const [newActivity, setNewActivity] = useState({
    type: "",
    crop: "",
    location: "",
    date: "",
    time: "",
    notes: "",
    weather: ""
  });

  const activityTypes = [
    { value: "planting", labelEn: "Planting", labelMl: "നടൽ", labelHi: "रोपण" },
    { value: "watering", labelEn: "Watering", labelMl: "വെള്ളം", labelHi: "पानी देना" },
    { value: "fertilizing", labelEn: "Fertilizing", labelMl: "വളം", labelHi: "खाद देना" },
    { value: "harvesting", labelEn: "Harvesting", labelMl: "വിളവെടുപ്പ്", labelHi: "कटाई" },
    { value: "weeding", labelEn: "Weeding", labelMl: "കളനിർമാർജനം", labelHi: "निराई" },
    { value: "pruning", labelEn: "Pruning", labelMl: "മുറിക്കൽ", labelHi: "छंटाई" },
    { value: "spraying", labelEn: "Spraying", labelMl: "തളിക്കൽ", labelHi: "छिड़काव" }
  ];

  const cropOptions = [
    "Rice", "Wheat", "Maize", "Tomato", "Potato", "Onion", "Cotton", "Sugarcane", "Banana", "Coconut"
  ];

  const weatherOptions = [
    { value: "sunny", labelEn: "Sunny", labelMl: "വെയിൽ", labelHi: "धूप" },
    { value: "cloudy", labelEn: "Cloudy", labelMl: "മേഘം", labelHi: "बादल" },
    { value: "rainy", labelEn: "Rainy", labelMl: "മഴ", labelHi: "बारिश" },
    { value: "windy", labelEn: "Windy", labelMl: "കാറ്റ്", labelHi: "हवा" }
  ];

  const handleAddActivity = () => {
    if (newActivity.type && newActivity.crop && newActivity.date) {
      const activity: Activity = {
        id: activities.length + 1,
        ...newActivity
      };
      setActivities([activity, ...activities]);
      setNewActivity({
        type: "",
        crop: "",
        location: "",
        date: "",
        time: "",
        notes: "",
        weather: ""
      });
      setShowAddForm(false);
    }
  };

  const handleEditActivity = (activity: Activity) => {
    setEditingActivity(activity);
    setNewActivity(activity);
    setShowAddForm(true);
  };

  const handleUpdateActivity = () => {
    if (editingActivity) {
      setActivities(activities.map(activity => 
        activity.id === editingActivity.id ? { ...newActivity, id: editingActivity.id } : activity
      ));
      setEditingActivity(null);
      setNewActivity({
        type: "",
        crop: "",
        location: "",
        date: "",
        time: "",
        notes: "",
        weather: ""
      });
      setShowAddForm(false);
    }
  };

  const handleDeleteActivity = (id: number) => {
    setActivities(activities.filter(activity => activity.id !== id));
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "planting": return <Sprout className="h-5 w-5" />;
      case "watering": return <Droplets className="h-5 w-5" />;
      case "fertilizing": return <Sprout className="h-5 w-5" />;
      case "pruning": return <Scissors className="h-5 w-5" />;
      default: return <Calendar className="h-5 w-5" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "planting": return "bg-green-100 text-green-700";
      case "watering": return "bg-blue-100 text-blue-700";
      case "fertilizing": return "bg-yellow-100 text-yellow-700";
      case "harvesting": return "bg-orange-100 text-orange-700";
      case "weeding": return "bg-red-100 text-red-700";
      case "pruning": return "bg-purple-100 text-purple-700";
      case "spraying": return "bg-pink-100 text-pink-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const renderActivityDetail = () => {
    if (!pageData) return null;
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBackToParent}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Activities', 'പ്രവർത്തനങ്ങളിലേക്ക് മടങ്ങുക', 'गतिविधियों पर वापस')}</span>
        </Button>
        
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 ${getActivityColor(pageData.type)} rounded-full mb-6`}>
            {getActivityIcon(pageData.type)}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 capitalize">
            {pageData.type.replace('-', ' ')} - {pageData.crop}
          </h1>
          <p className="text-lg text-gray-600">
            {t('Detailed information about this farming activity', 'ഈ കൃഷി പ്രവർത്തനത്തെക്കുറിച്ചുള്ള വിശദമായ വിവരങ്ങൾ', 'इस कृषि गतिविधि के बारे में विस्तृत जानकारी')}
          </p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('Activity Details', 'പ്രവർത്തന വിശദാംശങ്ങൾ', 'गतिविधि विवरण')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Date & Time', 'തീയതിയും സമയും', 'दिनांक और समय')}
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
                    {t('Location', 'സ്ഥലം', 'स्थान')}
                  </label>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>{pageData.location || t('Not specified', 'വ്യക്തമാക്കിയിട്ടില്ല', 'निर्दिष्ট नहीं')}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Weather Conditions', 'കാലാവസ്ഥാ സാഹചര്യങ്ങൾ', 'मौसम की स्थिति')}
                  </label>
                  <Badge variant="outline" className="text-sm">
                    {pageData.weather || t('Not recorded', 'രേഖപ്പെടുത്തിയിട്ടില്ല', 'रिकॉर्ड नहीं किया गया')}
                  </Badge>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Activity Type', 'പ്രവർത്തന തരം', 'गतिविधि प्रकार')}
                  </label>
                  <Badge className={getActivityColor(pageData.type)}>
                    {pageData.type}
                  </Badge>
                </div>
              </div>
              
              {pageData.notes && (
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Notes', 'കുറിപ്പുകൾ', 'टिप्पणियां')}
                  </label>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {pageData.notes}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('Recommendations', 'ശുപാർശകൾ', 'सिफारिशें')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    {t('Next Steps', 'അടുത്ത ഘട്ടങ്ങൾ', 'अगले चरण')}
                  </h4>
                  <p className="text-blue-700 text-sm">
                    {t('Based on this activity, consider monitoring crop growth and planning the next intervention.', 'ഈ പ്രവർത്തനത്തെ അടിസ്ഥാനമാക്കി, വിള വളർച്ച നിരീക്ഷിക്കാനും അടുത്ത ഇടപെടൽ ആസൂത്രണം ചെയ്യാനും പരിഗണിക്കുക.', 'इस गतिविधि के आधार पर, फसल की वृद्धि की निगरانी करने और अगले हस्तक्षेप की योजना बनाने पर विचार करें।')}
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">
                    {t('Best Practices', 'ഏറ്റവും നല്ല രീതികൾ', 'सर्वोत्तम प्रथाएं')}
                  </h4>
                  <p className="text-green-700 text-sm">
                    {t('Record weather conditions and soil moisture levels for better future planning.', 'മികച്ച ഭാവി ആസൂത്രണത്തിനായി കാലാവസ്ഥാ സാഹചര്യങ്ങളും മണ്ണിന്റെ ഈർപ്പം അളവുകളും രേഖപ്പെടുത്തുക.', 'बेहतर भविष्य की योजना के लिए मौसम की स्थिति और मिट्टी की नमी के स्तर को रिकॉर्ड करें।')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button 
              variant="outline"
              onClick={() => handleEditActivity(pageData)}
              className="flex-1"
            >
              <Edit className="h-4 w-4 mr-2" />
              {t('Edit Activity', 'പ്രവർത്തനം എഡിറ്റ് ചെയ്യുക', 'गतिविधि संपादित करें')}
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleDeleteActivity(pageData.id)}
              className="flex-1 text-red-600 border-red-300 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {t('Delete Activity', 'പ്രവർത്തനം ഇല്ലാതാക്കുക', 'गतिविधि हटाएं')}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  if (currentSubPage === 'activity-detail') {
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
                
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {t('Activity Tracking', 'പ്രവർത്തന ട്രാക്കിംഗ്', 'गतिविधि ट्रैकिंग')}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        {renderActivityDetail()}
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
              
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {t('Activity Tracking', 'പ്രവർത്തന ട്രാക്കിംഗ്', 'गतिविधि ट्रैकिंग')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
            <Calendar className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Activity Tracking', 'പ്രവർത്തന ട്രാക്കിംഗ്', 'गतिविधि ट्रैकिंग')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            {t('Record and monitor all your farming activities to optimize productivity and maintain detailed farm records', 'ഉൽപ്പാദനക്ഷമത ഒപ്റ്റിമൈസ് ചെയ്യാനും വിശദമായ ഫാം റെക്കോർഡുകൾ സൂക്ഷിക്കാനും നിങ്ങളുടെ എല്ലാ കൃഷി പ്രവർത്തനങ്ങളും രേഖപ്പെടുത്തുകയും നിരീക്ഷിക്കുകയും ചെയ്യുക', 'उत्पादकता को अनुकूलित करने और विस्तृत कृषि रिकॉर्ड बनाए रखने के लिए अपनी सभी कृषि गतिविधियों को रिकॉर्ड और मॉनिटर करें')}
          </p>
          
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            {t('Add New Activity', 'പുതിയ പ്രവർത്തനം ചേർക്കുക', 'नई गतिविधि जोड़ें')}
          </Button>
        </div>

        {/* Add/Edit Activity Form */}
        {showAddForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingActivity 
                  ? t('Edit Activity', 'പ്രവർത്തനം എഡിറ്റ് ചെയ്യുക', 'गतिविधि संपादित करें')
                  : t('Add New Activity', 'പുതിയ പ്രവർത്തനം ചേർക്കുക', 'नई गतिविधि जोड़ें')
                }
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>{t('Activity Type', 'പ്രവർത്തന തരം', 'गतिविधि प्रकार')} *</Label>
                  <Select value={newActivity.type} onValueChange={(value) => setNewActivity(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('Select activity', 'പ്രവർത്തനം തിരഞ്ഞെടുക്കുക', 'गतिविधि चुनें')} />
                    </SelectTrigger>
                    <SelectContent>
                      {activityTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {t(type.labelEn, type.labelMl, type.labelHi)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{t('Crop', 'വിള', 'फसल')} *</Label>
                  <Select value={newActivity.crop} onValueChange={(value) => setNewActivity(prev => ({ ...prev, crop: value }))}>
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
                  <Label>{t('Location', 'സ്ഥലം', 'स्थान')}</Label>
                  <Input
                    value={newActivity.location}
                    onChange={(e) => setNewActivity(prev => ({ ...prev, location: e.target.value }))}
                    placeholder={t('Field A, Greenhouse, etc.', 'ഫീൽഡ് A, ഗ്രീൻഹൗസ്, മുതലായവ.', 'फील्ड ए, ग्रीनहाउस, आदि।')}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t('Date', 'തീയതി', 'दिनांक')} *</Label>
                  <Input
                    type="date"
                    value={newActivity.date}
                    onChange={(e) => setNewActivity(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t('Time', 'സമയം', 'समय')}</Label>
                  <Input
                    type="time"
                    value={newActivity.time}
                    onChange={(e) => setNewActivity(prev => ({ ...prev, time: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t('Weather', 'കാലാവസ്ഥ', 'मौसम')}</Label>
                  <Select value={newActivity.weather} onValueChange={(value) => setNewActivity(prev => ({ ...prev, weather: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('Select weather', 'കാലാവസ്ഥ തിരഞ്ഞെടുക്കുക', 'मौसम चुनें')} />
                    </SelectTrigger>
                    <SelectContent>
                      {weatherOptions.map((weather) => (
                        <SelectItem key={weather.value} value={weather.value}>
                          {t(weather.labelEn, weather.labelMl, weather.labelHi)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t('Notes', 'കുറിപ്പുകൾ', 'टिप्पणियां')}</Label>
                <Textarea
                  value={newActivity.notes}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder={t('Additional details about the activity...', 'പ്രവർത്തനത്തെക്കുറിച്ചുള്ള അധിക വിശദാംശങ്ങൾ...', 'गतिविधि के बारे में अतिरिक्त विवरण...')}
                  rows={3}
                />
              </div>

              <div className="flex space-x-4">
                <Button
                  onClick={editingActivity ? handleUpdateActivity : handleAddActivity}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {editingActivity 
                    ? t('Update Activity', 'പ്രവർത്തനം അപ്ഡേറ്റ് ചെയ്യുക', 'गतिविधि अपडेट करें')
                    : t('Add Activity', 'പ്രവർത്തനം ചേർക്കുക', 'गतिविधि जोड़ें')
                  }
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingActivity(null);
                    setNewActivity({
                      type: "",
                      crop: "",
                      location: "",
                      date: "",
                      time: "",
                      notes: "",
                      weather: ""
                    });
                  }}
                >
                  {t('Cancel', 'റദ്ദാക്കുക', 'रद्द करें')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Activities List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {t('Recent Activities', 'സമീപകാല പ്രവർത്തനങ്ങൾ', 'हाल की गतिविधियां')}
          </h2>
          
          {activities.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t('No activities recorded yet', 'ഇതുവരെ പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തിയിട്ടില്ല', 'अभी तक कोई गतिविधि रिकॉर्ड नहीं की गई')}
                </h3>
                <p className="text-gray-600">
                  {t('Start tracking your farming activities to build a comprehensive record', 'ഒരു സമഗ്ര റെക്കോർഡ് നിർമ്മിക്കുന്നതിന് നിങ്ങളുടെ കൃഷി പ്രവർത്തനങ്ങൾ ട്രാക്കുചെയ്യാൻ ആരംഭിക്കുക', 'एक व्यापक रिकॉर्ड बनाने के लिए अपनी कृषि गतिविधियों को ट्रैक करना शुरू करें')}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activities.map((activity) => (
                <Card 
                  key={activity.id} 
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={() => onNavigate('activity-detail', activity)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className={`p-2 rounded-full ${getActivityColor(activity.type)}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900 capitalize">
                              {activity.type.replace('-', ' ')} - {activity.crop}
                            </h3>
                            <Badge variant="secondary" className={getActivityColor(activity.type)}>
                              {activity.type}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{activity.date}</span>
                            </div>
                            {activity.time && (
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{activity.time}</span>
                              </div>
                            )}
                            {activity.location && (
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>{activity.location}</span>
                              </div>
                            )}
                          </div>
                          
                          {activity.notes && (
                            <p className="text-gray-700 mb-2">{activity.notes}</p>
                          )}
                          
                          {activity.weather && (
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-500">
                                {t('Weather:', 'കാലാവസ്ഥ:', 'मौसम:')}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {activity.weather}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditActivity(activity);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteActivity(activity.id);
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
          )}
        </div>
      </div>
    </div>
  );
}