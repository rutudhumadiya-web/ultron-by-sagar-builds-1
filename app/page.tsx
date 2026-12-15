'use client';

import React, { useState } from 'react';
import JarvisOrb from '@/components/JarvisOrb';

export default function Home() {
  const [response, setResponse] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Speech recognition not supported.');
      return;
    }

    setIsListening(true);
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      setResponse(transcript);
      console.log('User said:', transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <JarvisOrb />
      <button
        onClick={handleVoiceInput}
        className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-500"
      >
        {isListening ? 'Listening...' : 'Talk to Ultron'}
      </button>
      {response && <p className="mt-4 text-gray-300">You said: {response}</p>}
    </main>
  );
}
