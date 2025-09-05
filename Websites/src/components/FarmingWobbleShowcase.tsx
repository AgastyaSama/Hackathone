"use client";

import React from "react";
import { WobbleCard } from "./ui/wobble-card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";

export function FarmingWobbleShowcase() {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Experience Modern Farming', 'ആധുനിക കൃഷി അനുഭവിക്കുക', 'आधुनिक कृषि का अनुभव करें')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('Discover how our digital platform transforms traditional farming with intelligent insights and personalized guidance', 'ബുദ്ധിമാനായ ഉൾക്കാഴ്ചകളും വ്യക്തിഗതമാക്കിയ മാർഗ്ഗനിർദ്ദേശവും ഉപയോഗിച്ച് ഞങ്ങളുടെ ഡിജിറ്റൽ പ്ലാറ്റ്ഫോം പരമ്പരാഗത കൃഷിയെ എങ്ങനെ പരിവർത്തനം ചെയ്യുന്നുവെന്ന് കണ്ടെത്തുക', 'जानिए कि कैसे हमारा डिजिटल मंच बुद्धिमान अंतर्दृष्टि और व्यक्तिगत मार्गदर्शन के साथ पारंपरिक कृषि को बदल देता है')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
          <WobbleCard
            containerClassName="col-span-1 lg:col-span-2 h-full bg-farm-green min-h-[500px] lg:min-h-[300px]"
            className=""
          >
            <div className="max-w-xs">
              <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
                {t('AI-Powered Crop Management', 'AI-പവേർഡ് ക്രോപ് മാനേജ്മെന്റ്', 'AI-संचालित फसल प्रबंधन')}
              </h2>
              <p className="mt-4 text-left text-base/6 text-neutral-200">
                {t('Smart recommendations for planting, watering, and harvesting based on weather patterns and soil conditions', 'കാലാവസ്ഥാ പാറ്റേണുകളും മണ്ണിന്റെ അവസ്ഥയും അടിസ്ഥാനമാക്കി നടൽ, നനയ്ക്കൽ, വിളവെടുപ്പ് എന്നിവയ്ക്കുള്ള സ്മാർട്ട് ശുപാർശകൾ', 'मौसम पैटर्न और मिट्टी की स्थिति के आधार पर रोपण, पानी देने और कटाई के लिए स्मार्ट सिफारिशें')}
              </p>
            </div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1744230673231-865d54a0aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGZhcm1pbmclMjB0ZWNobm9sb2d5JTIwbW9iaWxlJTIwYXBwJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1NzA1NjkyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Smart farming dashboard"
              className="absolute -right-4 lg:-right-[40%] grayscale filter -bottom-10 object-contain rounded-2xl w-[300px] h-[200px]"
            />
          </WobbleCard>
          
          <WobbleCard containerClassName="col-span-1 min-h-[300px] bg-farm-blue">
            <h2 className="max-w-80 text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              {t('Weather & Market Intelligence', 'കാലാവസ്ഥയും വിപണി ബുദ്ധിയും', 'मौसम और बाजार बुद्धिमत्ता')}
            </h2>
            <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
              {t('Real-time weather alerts and market price updates to optimize your farming decisions', 'നിങ്ങളുടെ കൃഷി തീരുമാനങ്ങൾ ഒപ്റ്റിമൈസ് ചെയ്യുന്നതിനുള്ള തത്സമയ കാലാവസ്ഥാ അലേർട്ടുകളും വിപണി വില അപ്ഡേറ്റുകളും', 'अपने कृषि निर्णयों को अनुकूलित करने के लिए वास्तविक समय मौसम चेतावनी और बाजार मूल्य अपडेट')}
            </p>
          </WobbleCard>
          
          <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-farm-brown min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
            <div className="max-w-sm">
              <h2 className="max-w-sm md:max-w-lg text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
                {t('Join the Future of Agriculture Today!', 'ഇന്ന് തന്നെ കൃഷിയുടെ ഭാവിയിൽ പങ്കുചേരൂ!', 'आज ही कृषि के भविष्य में शामिल हों!')}
              </h2>
              <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
                {t('Connect with thousands of progressive farmers using our trilingual platform for better yields and sustainable farming practices', 'മികച്ച വിളവിനും സുസ്ഥിര കൃഷിരീതികൾക്കുമായി ഞങ്ങളുടെ ത്രിഭാഷാ പ്ലാറ്റ്ഫോം ഉപയോഗിക്കുന്ന ആയിരക്കണക്കിന് പുരോഗമന കർഷകരുമായി കണക്റ്റുചെയ്യുക', 'बेहतर उपज और टिकाऊ कृषि प्रथाओं के लिए हमारे त्रिभाषी मंच का उपयोग करने वाले हजारों प्रगतिशील किसानों के साथ जुड़ें')}
              </p>
            </div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1669493352940-14c69fdc02fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjBmaWVsZCUyMGFlcmlhbHxlbnwxfHx8fDE3NTcwNTY5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern agriculture aerial view"
              className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 object-contain rounded-2xl"
            />
          </WobbleCard>
        </div>
      </div>
    </section>
  );
}