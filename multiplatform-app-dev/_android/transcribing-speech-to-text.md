---
collection: android
title: SpeechRecognizer Example
---
Use Android `SpeechRecognizer` (with RECORD_AUDIO permission).

```kotlin
// Request RECORD_AUDIO permission, then:
val recognizer = SpeechRecognizer.createSpeechRecognizer(context)
val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
recognizer.setRecognitionListener(object: RecognitionListener {/* callbacks */})
recognizer.startListening(intent)
```
