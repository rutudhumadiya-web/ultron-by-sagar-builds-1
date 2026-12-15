'use client';

import React, { useState } from 'react';
import JarvisOrb from '@/components/JarvisOrb';

export default function Home() {
  const [response, setResponse] = useState('');

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) {
      alert('Speech recognition not supported.');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();

    recognition.onresult
    
