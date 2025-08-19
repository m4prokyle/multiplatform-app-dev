---
collection: flutter
title: StatefulWidget Lifecycle
---
Use `StatefulWidget` with `initState`/`dispose` for lifecycle hooks.

```dart
class DemoStateful extends StatefulWidget{ @override State<DemoStateful> createState()=>_DemoStatefulState(); }
class _DemoStatefulState extends State<DemoStateful>{
  @override void initState(){ super.initState(); /* start timer etc */ }
  @override void dispose(){ /* cleanup */ super.dispose(); }
  @override Widget build(BuildContext c)=>Container();
}
```
