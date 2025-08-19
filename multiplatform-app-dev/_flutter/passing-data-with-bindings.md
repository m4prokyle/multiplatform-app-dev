---
collection: flutter
title: ValueNotifier & ValueListenableBuilder
---
Two-way binding alternative: `ValueNotifier` + `ValueListenableBuilder`.

```dart
import 'package:flutter/material.dart';
class BoundField extends StatelessWidget{
  final ValueNotifier<String> text;
  const BoundField({required this.text});
  @override Widget build(BuildContext c)=>ValueListenableBuilder<String>(
    valueListenable: text,
    builder: (_, value, __)=>TextField(
      controller: TextEditingController(text:value)
        ..selection = TextSelection.collapsed(offset: value.length),
      onChanged: (v)=>text.value=v,
      decoration: InputDecoration(labelText: 'Bound Text')));
}
```
