---
collection: flutter
title: Lifting State Up & Passing Callbacks
---
Lift state up: keep state in a parent and pass values & callbacks to children.

```dart
import 'package:flutter/material.dart';
class Counter extends StatefulWidget{ @override State<Counter> createState()=>_CounterState(); }
class _CounterState extends State<Counter>{
  int count=0;
  void increment()=>setState(()=>count++);
  @override Widget build(BuildContext c)=>Scaffold(
    body: Center(child: CounterView(count: count, onInc: increment)));
}
class CounterView extends StatelessWidget{
  final int count; final VoidCallback onInc;
  const CounterView({required this.count, required this.onInc});
  @override Widget build(BuildContext c)=>Column(
    mainAxisAlignment: MainAxisAlignment.center,
    children:[Text('Count: $count'), ElevatedButton(onPressed:onInc, child: Text('Increment'))]);
}
```
