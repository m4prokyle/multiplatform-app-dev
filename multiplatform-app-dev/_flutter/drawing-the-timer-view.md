---
collection: flutter
title: Timer.periodic & CustomPaint
---
Use `Timer.periodic` to tick and `CustomPaint` for drawing (simple example).

```dart
import 'dart:async';
import 'package:flutter/material.dart';
class TickerDemo extends StatefulWidget{ @override State<TickerDemo> createState()=>_TickerDemoState(); }
class _TickerDemoState extends State<TickerDemo>{
  int sec=0; Timer? t;
  @override void initState(){ super.initState(); t=Timer.periodic(Duration(seconds:1),(_){ setState(()=>sec++); }); }
  @override void dispose(){ t?.cancel(); super.dispose(); }
  @override Widget build(BuildContext c)=>Center(child: Text('Seconds: $sec'));
}
```
