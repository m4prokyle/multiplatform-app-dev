---
collection: flutter
title: Using Rows & Columns to Arrange Widgets
---
In Flutter, arrange widgets with **Row**, **Column**, and **Stack**.

```dart
import 'package:flutter/material.dart';

class LayoutDemo extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: const [Icon(Icons.star), Icon(Icons.star), Icon(Icons.star)],
            ),
            const SizedBox(height: 16),
            Stack(
              alignment: Alignment.center,
              children: [
                Container(width: 120, height: 120, color: Colors.blue),
                const Text('On top', style: TextStyle(color: Colors.white)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

void main() => runApp(MaterialApp(home: LayoutDemo()));
```
