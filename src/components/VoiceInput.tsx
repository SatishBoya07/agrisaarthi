import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface VoiceInputProps {
  onResult: (text: string) => void;
  onClose: () => void;
}

const VoiceInput: React.FC<VoiceInputProps> = ({ onResult, onClose }) => {
  const { t } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    setIsSupported(!!SpeechRecognition);

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'hi-IN'; // Default to Hindi, can be made dynamic

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript + interimTranscript);
      };

      recognition.onend = () => {
        setIsListening(false);
        if (transcript) {
          onResult(transcript);
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      // Start recognition automatically
      recognition.start();

      return () => {
        recognition.stop();
      };
    }
  }, [transcript, onResult]);

  if (!isSupported) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 m-4 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
          <div className="text-center">
            <MicOff className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t('voiceNotSupported')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {t('voiceNotSupportedDescription')}
            </p>
            <button
              onClick={onClose}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
            >
              {t('okay')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 m-4 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
        <div className="text-center">
          {/* Listening Animation */}
          <div className="relative mb-6">
            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
              isListening ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-700'
            }`}>
              <Mic className={`w-10 h-10 ${
                isListening ? 'text-green-600 dark:text-green-400' : 'text-gray-400'
              }`} />
            </div>
            
            {isListening && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-4 border-green-500 animate-ping opacity-30"></div>
              </div>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {isListening ? t('listening') : t('voiceInputReady')}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {isListening ? t('speakNow') : t('tapToStart')}
          </p>

          {/* Transcript Preview */}
          {transcript && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3 mb-4">
              <p className="text-sm text-gray-900 dark:text-white">
                {transcript}
              </p>
            </div>
          )}

          {/* Controls */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {t('cancel')}
            </button>
            
            {transcript && (
              <button
                onClick={() => onResult(transcript)}
                className="flex-1 bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
              >
                {t('send')}
              </button>
            )}
          </div>

          {/* Language Selection */}
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {t('voiceLanguage')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['hi-IN', 'en-IN', 'ta-IN', 'te-IN', 'mr-IN', 'bn-IN'].map((lang) => (
                <button
                  key={lang}
                  className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {lang.split('-')[0].toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceInput;