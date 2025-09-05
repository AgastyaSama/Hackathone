import { Separator } from "./ui/separator";
import { Facebook, Youtube } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  
  const quickLinks = [
    { label: "About", labelMalayalam: "കുറിച്ച്", labelHindi: "के बारे में", href: "#about" },
    { label: "Features", labelMalayalam: "സവിശേഷതകൾ", labelHindi: "विशेषताएं", href: "#features" },
    { label: "Support", labelMalayalam: "സഹായം", labelHindi: "समर्थन", href: "#support" },
    { label: "Contact", labelMalayalam: "ബന്ധപ്പെടുക", labelHindi: "संपर्क", href: "#contact" }
  ];

  const partners = [
    "Kerala Agricultural University",
    "ICAR - Indian Council of Agricultural Research", 
    "Krishi Vigyan Kendras (KVKs)",
    "Department of Agriculture, Kerala"
  ];

  const partnersMalayalam = [
    "കേരള കാർഷിക സർവ്വകലാശാല",
    "ICAR - ഇന്ത്യൻ കാർഷിക ഗവേഷണ കൗൺസിൽ",
    "കൃഷി വിജ്ഞാന കേന്ദ്രങ്ങൾ (കെവികെകൾ)",
    "കേരള കൃഷി വകുപ്പ്"
  ];

  const partnersHindi = [
    "केरल कृषि विश्वविद्यालय",
    "ICAR - भारतीय कृषि अनुसंधान परिषद",
    "कृषि विज्ञान केंद्र (KVKs)",
    "कृषि विभाग, केरल"
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {t('FarmAssist', 'ഫാം അസിസ്റ്റ്', 'फार्म असिस्ट')}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                {t('Empowering farmers with intelligent technology for sustainable and profitable farming practices.', 'സുസ്ഥിരവും ലാഭകരമായ കൃഷി രീതികൾക്കായി ബുദ്ধിമാനായ സാങ്കേതികവിദ्या ഉപയോഗിച്ച് കർഷകരെ ശാക്तീകരിക്കുന്നു.', 'टिकाऊ और लाभदायक कृषि प्रथाओं के लिए बुद्धिमान तकनीक के साथ किसानों को सशक्त बनाना।')}
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              {t('Quick Links', 'വേഗത്തിലുള്ള ലിങ്കുകൾ', 'त्वरित लिंक')}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors block"
                  >
                    {t(link.label, link.labelMalayalam, link.labelHindi)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              {t('Contact', 'ബന്ധപ്പെടുക', 'संपर्क')}
            </h4>
            <div className="space-y-3">
              <p className="text-gray-300">
                📞 +91 9876543210
              </p>
              <p className="text-gray-300">
                📧 support@farmassist.in
              </p>
              <p className="text-gray-300">
                📍 {t('Kochi, Kerala, India', 'കൊച്ചി, കേരളം, ഇന്ത്യ', 'कोच्चि, केरल, भारत')}
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Partners Section */}
        <div className="mb-8">
          <h4 className="font-semibold text-white mb-4 text-center">
            {t('Our Partners', 'ഞങ്ങളുടെ പങ്കാളികൾ', 'हमारे भागीदार')}
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {partners.map((partner, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors">
                <p className="text-sm text-gray-300">
                  {t(partner, partnersMalayalam[index], partnersHindi[index])}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            {t('© 2024 FarmAssist. All rights reserved.', '© 2024 ഫാം അസിസ്റ്റ്. എല്ലാ അവകാശങ്ങളും സംരക്ഷിതം.', '© 2024 फार्म असिस्ट। सभी अधिकार सुरक्षित।')}
          </p>
          <div className="flex space-x-4 text-sm">
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
              {t('Privacy Policy', 'സ്വകാര്യതാ നയം', 'गोपनीयता नीति')}
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
              {t('Terms of Service', 'സേവന നിബന്ധനകൾ', 'सेवा की शर्तें')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}