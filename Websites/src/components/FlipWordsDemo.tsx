import React from "react";
import { FlipWords } from "./ui/flip-words";
import { useLanguage } from "./LanguageContext";

export function FlipWordsDemo() {
  const { t } = useLanguage();

  const wordsEnglish = ["productive", "efficient", "profitable", "sustainable"];
  const wordsMalayalam = ["ഉൽപ്പാദനക്ഷമമായ", "കാര്യക്ഷമമായ", "ലാഭകരമായ", "സുസ്ഥിരമായ"];
  const wordsHindi = ["उत्पादक", "कुशल", "लाभदायक", "टिकाऊ"];

  return (
    <div className="h-[40rem] flex justify-center items-center px-4">
      <div className="text-4xl mx-auto font-normal text-neutral-600 dark:text-neutral-400">
        {t('Make your farming', 'നിങ്ങളുടെ കൃഷിയെ ആക്കുക', 'अपनी कृषि को बनाएं')}
        <FlipWords words={t(wordsEnglish, wordsMalayalam, wordsHindi)} className="text-green-600" /> <br />
        {t('with smart technology', 'സ്മാർട്ട് സാങ്കേതികവിദ്യ ഉപയോഗിച്ച്', 'स्मार्ट तकनीक के साथ')}
      </div>
    </div>
  );
}