import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { FlipWords } from "./ui/flip-words";

import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  // Define flip words for each language
  const flipWordsEnglish = ["smarter", "efficient", "productive", "profitable"];
  const flipWordsMalayalam = ["മികച്ച", "കാര്യക്ഷമമായ", "ഉൽപ്പാദനക്ഷമമായ", "ലാഭകരമായ"];
  const flipWordsHindi = ["बेहतर", "कुशल", "उत्पादक", "लाभदायक"];

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: [20, -5, 0],
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.4, 0.0, 0.2, 1],
                  }}
                  className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
                >
                  {t('Make farming', 'കൃഷിയെ ആക്കുക', 'कृषि को बनाएं')}{' '}
                  <FlipWords 
                    words={t(flipWordsEnglish, flipWordsMalayalam, flipWordsHindi)} 
                    className="text-green-600"
                  />
                  <br />
                  {t('with', 'ഉപയോഗിച്ച്', 'के साथ')}{' '}
                  {t('smart technology', 'സ്മാർട്ട് സാങ്കേതികവിദ്യ', 'स्मार्ट तकनीक')}
                </motion.h1>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4"
              >
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t('Personalized guidance, reminders, and market alerts — right on your phone.', 'വ്യക്തിഗതമാക്കിയ മാർഗ്ഗനിർദ്ദേശങ്ങൾ, അനുസ്മരണങ്ങൾ, വിപണി അലേർട്ടുകൾ - നിങ്ങളുടെ ഫോണിൽ തന്നെ.', 'व्यक्तिगत मार्गदर्शन, रिमाइंडर, और बाजार अलर्ट — आपके फोन पर।')}
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-4"
              >
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {t('Get Started', 'ആരംഭിക്കുക', 'शुरू करें')}
                </Button>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:pl-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 rounded-3xl blur opacity-20"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1589292144899-2f43a71a1b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB1c2luZyUyMHNtYXJ0cGhvbmUlMjBtb2JpbGUlMjBhcHAlMjBmaWVsZCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU2ODc0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Farmer using smartphone in field"
                  className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
      </div>
    </section>
  );
}