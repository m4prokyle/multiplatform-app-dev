---
collection: flutter
title: speech_to_text Plugin Example
---
Use `speech_to_text` plugin (permissions required).

```dart
// dependencies: speech_to_text
import 'package:speech_to_text/speech_to_text.dart' as stt;
class SpeechDemo {
  final stt.SpeechToText speech = stt.SpeechToText();
  Future<void> start() async {
    await speech.initialize();
    await speech.listen(onResult: (r){ print(r.recognizedWords); });
  }
}
```
