---
collection: flutter
title: SharedPreferences (package)
---
Quick persistence with `shared_preferences`.

```dart
// dependencies: shared_preferences
import 'package:shared_preferences/shared_preferences.dart';
Future<void> saveName(String name) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setString('name', name);
}
```
