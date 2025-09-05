import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { ArrowLeft, User, MapPin, Tractor, Target, Leaf, Phone, Mail } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface FarmerProfilePageProps {
  onBack: () => void;
  onNavigate: (subPage: string, data?: any) => void;
  currentSubPage: string | null;
  pageData: any;
  onBackToParent: () => void;
}

export function FarmerProfilePage({ onBack, onNavigate, currentSubPage, pageData, onBackToParent }: FarmerProfilePageProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  // Form state
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    age: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    state: "",
    
    // Farm Details
    farmName: "",
    landSize: "",
    landUnit: "",
    farmType: "",
    soilType: "",
    waterSource: "",
    
    // Crop Information
    primaryCrops: [] as string[],
    seasonalPattern: "",
    experience: "",
    
    // Goals and Preferences
    farmingGoals: [] as string[],
    challenges: "",
    preferredLanguage: "",
    techComfort: ""
  });

  const cropOptions = [
    { value: "rice", labelEn: "Rice", labelMl: "നെൽ", labelHi: "धान" },
    { value: "wheat", labelEn: "Wheat", labelMl: "ഗോതമ്പ്", labelHi: "गेहूं" },
    { value: "maize", labelEn: "Maize", labelMl: "ചോളം", labelHi: "मक्का" },
    { value: "sugarcane", labelEn: "Sugarcane", labelMl: "കരിമ്പ്", labelHi: "गन्ना" },
    { value: "cotton", labelEn: "Cotton", labelMl: "പഞ്ഞി", labelHi: "कपास" },
    { value: "potato", labelEn: "Potato", labelMl: "ഉരുളക്കിഴങ്ങ്", labelHi: "आलू" },
    { value: "tomato", labelEn: "Tomato", labelMl: "തക്കാളി", labelHi: "टमाटर" },
    { value: "onion", labelEn: "Onion", labelMl: "ഉള്ളി", labelHi: "प्याज" },
    { value: "banana", labelEn: "Banana", labelMl: "ഏത്തപ്പഴം", labelHi: "केला" },
    { value: "coconut", labelEn: "Coconut", labelMl: "നാളികേരം", labelHi: "नारियल" }
  ];

  const goalOptions = [
    { value: "increase-yield", labelEn: "Increase Yield", labelMl: "വിളവ് വർദ്ധിപ്പിക്കുക", labelHi: "उत्पादन बढ़ाना" },
    { value: "reduce-cost", labelEn: "Reduce Costs", labelMl: "ചെലവ് കുറയ്ക്കുക", labelHi: "लागत कम करना" },
    { value: "organic-farming", labelEn: "Organic Farming", labelMl: "ജൈവകൃഷി", labelHi: "जैविक खेती" },
    { value: "water-conservation", labelEn: "Water Conservation", labelMl: "ജല സംരക്ഷണം", labelHi: "जल संरक्षण" },
    { value: "market-access", labelEn: "Better Market Access", labelMl: "മികച്ച വിപണി പ്രവേശനം", labelHi: "बेहतर बाजार पहुंच" },
    { value: "sustainable-practices", labelEn: "Sustainable Practices", labelMl: "സുസ്ഥിര രീതികൾ", labelHi: "टिकाऊ प्रथाएं" }
  ];

  const handleCropToggle = (cropValue: string) => {
    setFormData(prev => ({
      ...prev,
      primaryCrops: prev.primaryCrops.includes(cropValue)
        ? prev.primaryCrops.filter(c => c !== cropValue)
        : [...prev.primaryCrops, cropValue]
    }));
  };

  const handleGoalToggle = (goalValue: string) => {
    setFormData(prev => ({
      ...prev,
      farmingGoals: prev.farmingGoals.includes(goalValue)
        ? prev.farmingGoals.filter(g => g !== goalValue)
        : [...prev.farmingGoals, goalValue]
    }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log("Form submitted:", formData);
    // Show success message or navigate to next page
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <User className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {t('Personal Information', 'വ്യക്തിഗത വിവരങ്ങൾ', 'व्यक्तिगत जानकारी')}
          </h3>
          <p className="text-gray-600">
            {t('Tell us about yourself', 'നിങ്ങളെക്കുറിച്ച് പറയൂ', 'अपने बारे में बताएं')}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">
            {t('Full Name', 'പൂർണ്ണ നാമം', 'पूरा नाम')} *
          </Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
            placeholder={t('Enter your full name', 'നിങ്ങളുടെ പൂർണ്ണ നാമം നൽകുക', 'अपना पूरा नाम दर्ज करें')}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">
            {t('Age', 'പ്രായം', 'आयु')}
          </Label>
          <Input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
            placeholder={t('Your age', 'നിങ്ങളുടെ പ്രായം', 'आपकी आयु')}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            {t('Phone Number', 'ഫോൺ നമ്പർ', 'फोन नंबर')} *
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="+91 9876543210"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            {t('Email (Optional)', 'ഇമെയിൽ (ഓപ്ഷണൽ)', 'ईमेल (वैकल्पिक)')}
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="farmer@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">
          {t('Address', 'വിലാസം', 'पता')} *
        </Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
          placeholder={t('Village, Block, Pin Code', 'ഗ്രാമം, ബ്ലോക്ക്, പിൻ കോഡ്', 'गांव, ब्लॉक, पिन कोड')}
          rows={3}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="district">
            {t('District', 'ജില്ല', 'जिला')} *
          </Label>
          <Input
            id="district"
            value={formData.district}
            onChange={(e) => setFormData(prev => ({ ...prev, district: e.target.value }))}
            placeholder={t('Enter district', 'ജില്ല നൽകുക', 'जिला दर्ज करें')}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">
            {t('State', 'സംസ്ഥാനം', 'राज्य')} *
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, state: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select state', 'സംസ്ഥാനം തിരഞ്ഞെടുക്കുക', 'राज्य चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kerala">Kerala</SelectItem>
              <SelectItem value="karnataka">Karnataka</SelectItem>
              <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
              <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
              <SelectItem value="telangana">Telangana</SelectItem>
              <SelectItem value="maharashtra">Maharashtra</SelectItem>
              <SelectItem value="gujarat">Gujarat</SelectItem>
              <SelectItem value="rajasthan">Rajasthan</SelectItem>
              <SelectItem value="punjab">Punjab</SelectItem>
              <SelectItem value="haryana">Haryana</SelectItem>
              <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
              <SelectItem value="bihar">Bihar</SelectItem>
              <SelectItem value="west-bengal">West Bengal</SelectItem>
              <SelectItem value="odisha">Odisha</SelectItem>
              <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderFarmDetails = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <MapPin className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {t('Farm Details', 'ഫാം വിശദാംശങ്ങൾ', 'खेत का विवरण')}
          </h3>
          <p className="text-gray-600">
            {t('Information about your farm', 'നിങ്ങളുടെ ഫാമിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ', 'आपके खेत की जानकारी')}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="farmName">
            {t('Farm Name (Optional)', 'ഫാമിന്റെ പേര് (ഓപ്ഷണൽ)', 'खेत का नाम (वैकल्पिक)')}
          </Label>
          <Input
            id="farmName"
            value={formData.farmName}
            onChange={(e) => setFormData(prev => ({ ...prev, farmName: e.target.value }))}
            placeholder={t('Give your farm a name', 'നിങ്ങളുടെ ഫാമിന് ഒരു പേര് നൽകുക', 'अपने खेत को एक नाम दें')}
          />
        </div>

        <div className="space-y-2">
          <Label>
            {t('Total Land Size', 'മൊത്തം ഭൂമിയുടെ വലുപ്പം', 'कुल भूमि का आकार')} *
          </Label>
          <div className="flex space-x-2">
            <Input
              value={formData.landSize}
              onChange={(e) => setFormData(prev => ({ ...prev, landSize: e.target.value }))}
              placeholder="5"
              type="number"
              className="flex-1"
            />
            <Select onValueChange={(value) => setFormData(prev => ({ ...prev, landUnit: value }))}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder={t('Unit', 'യൂണിറ്റ്', 'इकाई')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="acres">{t('Acres', 'ഏക്കർ', 'एकड़')}</SelectItem>
                <SelectItem value="hectares">{t('Hectares', 'ഹെക്ടർ', 'हेक्टेयर')}</SelectItem>
                <SelectItem value="cents">{t('Cents', 'സെന്റ്', 'सेंट')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>
            {t('Farm Type', 'ഫാം തരം', 'खेत का प्रकार')} *
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, farmType: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select farm type', 'ഫാം തരം തിരഞ്ഞെടുക്കുക', 'खेत का प्रकार चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="crop-only">{t('Crop Farming Only', 'വിള കൃഷി മാത്രം', 'केवल फसल की खेती')}</SelectItem>
              <SelectItem value="livestock-only">{t('Livestock Only', 'കന്നുകാലി മാത്രം', 'केवल पशुपालन')}</SelectItem>
              <SelectItem value="mixed">{t('Mixed Farming', 'മിക്സഡ് ഫാമിംഗ്', 'मिश्रित खेती')}</SelectItem>
              <SelectItem value="dairy">{t('Dairy Farming', 'ഡയറി ഫാമിംഗ്', 'डेयरी फार्मिंग')}</SelectItem>
              <SelectItem value="poultry">{t('Poultry Farming', 'കോഴി വളർത്തൽ', 'मुर्गी पालन')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>
            {t('Soil Type', 'മണ്ണിന്റെ തരം', 'मिट्टी का प्रकार')}
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, soilType: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select soil type', 'മണ്ണിന്റെ തരം തിരഞ്ഞെടുക്കുക', 'मिट्टी का प्रकार चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="clay">{t('Clay', 'കളിമണ്ണ്', 'मिट्टी')}</SelectItem>
              <SelectItem value="sandy">{t('Sandy', 'മണൽ മണ്ണ്', 'बलुई')}</SelectItem>
              <SelectItem value="loamy">{t('Loamy', 'കളിമണ്ണ്-മണൽ', 'दोमट')}</SelectItem>
              <SelectItem value="black">{t('Black Soil', 'കറുത്ത മണ്ണ്', 'काली मिट्टी')}</SelectItem>
              <SelectItem value="red">{t('Red Soil', 'ചുവന്ന മണ്ണ്', 'लाल मिट्टी')}</SelectItem>
              <SelectItem value="alluvial">{t('Alluvial', 'എക്കൽ മണ്ണ്', 'जलोढ़')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label>
            {t('Water Source', 'ജല സ്രോതസ്സ്', 'पानी का स्रोत')} *
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, waterSource: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select water source', 'ജല സ്രോതസ്സ് തിരഞ്ഞെടുക്കുക', 'पानी का स्रोत चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rainfed">{t('Rainfed', 'മഴയെ ആശ്രയിച്ച്', 'बारिश पर निर्भर')}</SelectItem>
              <SelectItem value="tube-well">{t('Tube Well', 'ട്യൂബ് വെൽ', 'ट्यूबवेल')}</SelectItem>
              <SelectItem value="canal">{t('Canal', 'കനാൽ', 'नहर')}</SelectItem>
              <SelectItem value="river">{t('River', 'നദി', 'नदी')}</SelectItem>
              <SelectItem value="pond">{t('Pond', 'കുളം', 'तालाब')}</SelectItem>
              <SelectItem value="drip-irrigation">{t('Drip Irrigation', 'ഡ്രിപ് ഇറിഗേഷൻ', 'ड्रिप सिंचाई')}</SelectItem>
              <SelectItem value="sprinkler">{t('Sprinkler', 'സ്പ്രിങ്ക്ലർ', 'स्प्रिंकलर')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderCropInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <Leaf className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {t('Crop Information', 'വിള വിവരങ്ങൾ', 'फसल की जानकारी')}
          </h3>
          <p className="text-gray-600">
            {t('What do you grow?', 'നിങ്ങൾ എന്താണ് വളർത്തുന്നത്?', 'आप क्या उगाते हैं?')}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Label>
          {t('Primary Crops', 'പ്രധാന വിളകൾ', 'मुख्य फसलें')} *
        </Label>
        <p className="text-sm text-gray-600">
          {t('Select all crops you currently grow', 'നിങ്ങൾ ഇപ്പോൾ വളർത്തുന്ന എല്ലാ വിളകളും തിരഞ്ഞെടുക്കുക', 'आप जो फसलें उगाते हैं उन सभी को चुनें')}
        </p>
        <div className="grid md:grid-cols-3 gap-3">
          {cropOptions.map((crop) => (
            <div
              key={crop.value}
              className={`p-3 border rounded-lg cursor-pointer transition-all ${
                formData.primaryCrops.includes(crop.value)
                  ? 'bg-green-50 border-green-300 ring-1 ring-green-300'
                  : 'bg-white border-gray-200 hover:border-green-300'
              }`}
              onClick={() => handleCropToggle(crop.value)}
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formData.primaryCrops.includes(crop.value)}
                  readOnly
                />
                <span className="text-sm font-medium">
                  {t(crop.labelEn, crop.labelMl, crop.labelHi)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>
            {t('Seasonal Pattern', 'സീസണൽ പാറ്റേൺ', 'मौसमी पैटर्न')}
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, seasonalPattern: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select pattern', 'പാറ്റേൺ തിരഞ്ഞെടുക്കുക', 'पैटर्न चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kharif">{t('Kharif (Monsoon)', 'ഖരീഫ് (മൺസൂൺ)', 'खरीफ (मानसून)')}</SelectItem>
              <SelectItem value="rabi">{t('Rabi (Winter)', 'റാബി (ശീതകാലം)', 'रबी (सर्दी)')}</SelectItem>
              <SelectItem value="zaid">{t('Zaid (Summer)', 'സായിദ് (വേനൽ)', 'जायद (गर्मी)')}</SelectItem>
              <SelectItem value="year-round">{t('Year Round', 'വർഷം മുഴുവൻ', 'साल भर')}</SelectItem>
              <SelectItem value="mixed">{t('Mixed Seasons', 'മിക്സഡ് സീസൺസ്', 'मिश्रित मौसम')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>
            {t('Farming Experience', 'കൃഷി അനുഭവം', 'कृषि अनुभव')}
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select experience', 'അനുഭവം തിരഞ്ഞെടുക്കുക', 'अनुभव चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">{t('Beginner (0-2 years)', 'തുടക്കക്കാരൻ (0-2 വർഷം)', 'शुरुआती (0-2 साल)')}</SelectItem>
              <SelectItem value="intermediate">{t('Intermediate (3-10 years)', 'ഇന്റർമീഡിയറ്റ് (3-10 വർഷം)', 'मध्यम (3-10 साल)')}</SelectItem>
              <SelectItem value="experienced">{t('Experienced (10+ years)', 'അനുഭവസമ്പന്നൻ (10+ വർഷം)', 'अनुभवी (10+ साल)')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderGoalsAndPreferences = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <Target className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {t('Goals & Preferences', 'ലക്ഷ്യങ്ങളും മുൻഗണനകളും', 'लक्ष्य और प्राथमिकताएं')}
          </h3>
          <p className="text-gray-600">
            {t('Help us personalize your experience', 'നിങ്ങളുടെ അനുഭവം വ്യക്തിഗതമാക്കാൻ ഞങ്ങളെ സഹായിക്കുക', 'आपके अनुभव को व्यक्तिगत बनाने में हमारी मदद करें')}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Label>
          {t('Farming Goals', 'കൃഷി ലക്ഷ്യങ്ങൾ', 'कृषि लक्ष्य')}
        </Label>
        <p className="text-sm text-gray-600">
          {t('What are your main objectives?', 'നിങ്ങളുടെ പ്രധാന ലക്ഷ്യങ്ങൾ എന്തൊക്കെയാണ്?', 'आपके मुख्य उद्देश्य क्या हैं?')}
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {goalOptions.map((goal) => (
            <div
              key={goal.value}
              className={`p-3 border rounded-lg cursor-pointer transition-all ${
                formData.farmingGoals.includes(goal.value)
                  ? 'bg-green-50 border-green-300 ring-1 ring-green-300'
                  : 'bg-white border-gray-200 hover:border-green-300'
              }`}
              onClick={() => handleGoalToggle(goal.value)}
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formData.farmingGoals.includes(goal.value)}
                  readOnly
                />
                <span className="text-sm font-medium">
                  {t(goal.labelEn, goal.labelMl, goal.labelHi)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="challenges">
          {t('Main Challenges', 'പ്രധാന വെല്ലുവിളികൾ', 'मुख्य चुनौतियां')}
        </Label>
        <Textarea
          id="challenges"
          value={formData.challenges}
          onChange={(e) => setFormData(prev => ({ ...prev, challenges: e.target.value }))}
          placeholder={t('What challenges do you face in farming?', 'കൃഷിയിൽ നിങ്ങൾ നേരിടുന്ന വെല്ലുവിളികൾ എന്തൊക്കെയാണ്?', 'आप खेती में किन चुनौतियों का सामना करते हैं?')}
          rows={3}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>
            {t('Preferred Language', 'മുൻഗണനയുള്ള ഭാഷ', 'पसंदीदा भाषा')}
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, preferredLanguage: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select language', 'ഭാഷ തിരഞ്ഞെടുക്കുക', 'भाषा चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="malayalam">മലയാളം</SelectItem>
              <SelectItem value="hindi">हिंदी</SelectItem>
              <SelectItem value="tamil">தமிழ்</SelectItem>
              <SelectItem value="telugu">తెలుగు</SelectItem>
              <SelectItem value="kannada">ಕನ್ನಡ</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>
            {t('Technology Comfort', 'സാങ്കേതികവിദ്യയിലുള്ള സുഖം', 'तकनीक में सहजता')}
          </Label>
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, techComfort: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('Select level', 'ലെവൽ തിരഞ്ഞെടുക്കുക', 'स्तर चुनें')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">{t('Beginner', 'തുടക്കക്കാരൻ', 'शुरुआती')}</SelectItem>
              <SelectItem value="basic">{t('Basic', 'അടിസ്ഥാനം', 'बुनियादी')}</SelectItem>
              <SelectItem value="intermediate">{t('Intermediate', 'ഇന്റർമീഡിയറ്റ്', 'मध्यम')}</SelectItem>
              <SelectItem value="advanced">{t('Advanced', 'അഡ്വാൻസ്ഡ്', 'उन्नत')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const progressPercentage = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-white bg-dot-thick-neutral-300">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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
              <div className="text-sm text-gray-600">
                {t(`Step ${step} of ${totalSteps}`, `ഘട്ടം ${step} / ${totalSteps}`, `चरण ${step} का ${totalSteps}`)}
              </div>
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-600 transition-all duration-300 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-2xl text-green-700">
              {t('Farmer & Farm Profiling', 'കർഷക & ഫാം പ്രൊഫൈലിംഗ്', 'किसान और खेत प्रोफाइलिंग')}
            </CardTitle>
            <CardDescription className="text-base">
              {t(
                'Create your comprehensive farming profile to receive personalized recommendations',
                'വ്യക്തിഗതമാക്കിയ ശുപാർശകൾ ലഭിക്കുന്നതിന് നിങ്ങളുടെ സമഗ്രമായ കൃഷി പ്രൊഫൈൽ സൃഷ്ടിക്കുക',
                'व्यक्तिगत सिफारिशें प्राप्त करने के लिए अपनी व्यापक कृषि प्रोफ़ाइल बनाएं'
              )}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {step === 1 && renderPersonalInfo()}
            {step === 2 && renderFarmDetails()}
            {step === 3 && renderCropInfo()}
            {step === 4 && renderGoalsAndPreferences()}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={step === 1}
                className="px-6"
              >
                {t('Previous', 'മുമ്പത്തെ', 'पिछला')}
              </Button>

              {step < totalSteps ? (
                <Button
                  onClick={nextStep}
                  className="bg-green-600 hover:bg-green-700 px-6"
                >
                  {t('Next', 'അടുത്തത്', 'अगला')}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="bg-green-600 hover:bg-green-700 px-6"
                >
                  {t('Complete Profile', 'പ്രൊഫൈൽ പൂർത്തിയാക്കുക', 'प्रोफाइल पूरा करें')}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}