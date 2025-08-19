---
collection: flutter
title: Navigation with Navigator & Routes
---
Use `Navigator.push`/`pop` or named routes for hierarchical navigation.

```dart
import 'package:flutter/material.dart';
void main()=>runApp(MaterialApp(initialRoute:'/', routes:{
  '/':(_)=>Home(), '/details':(_)=>Details()
}));
class Home extends StatelessWidget{
  @override Widget build(BuildContext c)=>Scaffold(
    appBar: AppBar(title: Text('Home')),
    body: Center(child: ElevatedButton(
      onPressed: ()=>Navigator.pushNamed(c, '/details'),
      child: Text('Go to Details'))));
}
class Details extends StatelessWidget{
  @override Widget build(BuildContext c)=>Scaffold(
    appBar: AppBar(title: Text('Details')),
    body: Center(child: Text('Details Screen')));
}
```
