---
collection: flutter
title: try/catch & SnackBar
---
Use try/catch and show a `SnackBar` on failure.

```dart
try { /* risky */ } catch (e) {
  ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Error: $e')));
}
```
