---
collection: flutter
title: Displaying Data in a ListView
---
Display items with `ListView.builder` and navigate to details.

```dart
import 'package:flutter/material.dart';

class Item { final String title; Item(this.title); }

void main() => runApp(MaterialApp(home: ListScreen()));

class ListScreen extends StatelessWidget {
  final items = List.generate(20, (i) => Item('Item ${i+1}'));
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Items')),
      body: ListView.builder(
        itemCount: items.length,
        itemBuilder: (context, i) {
          final item = items[i];
          return ListTile(
            title: Text(item.title),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => DetailScreen(item: item)),
            ),
          );
        },
      ),
    );
  }
}

class DetailScreen extends StatelessWidget {
  final Item item;
  const DetailScreen({required this.item});
  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: Text(item.title)),
    body: Center(child: Text(item.title, style: const TextStyle(fontSize: 24))),
  );
}
```
