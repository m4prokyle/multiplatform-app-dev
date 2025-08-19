---
collection: flutter
title: ChangeNotifier & Provider
---
Use `ChangeNotifier` for observable models (optionally via Provider).

```dart
import 'package:flutter/material.dart';
class CounterModel extends ChangeNotifier{
  int count=0; void inc(){ count++; notifyListeners(); }
}
```
