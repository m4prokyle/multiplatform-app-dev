---
collection: android
title: LaunchedEffect & Canvas
---
Use `LaunchedEffect` with a ticking loop and draw with Canvas.

```kotlin
@Composable
fun TimerView() {
  var sec by remember { mutableStateOf(0) }
  LaunchedEffect(Unit) {
    while(true){ kotlinx.coroutines.delay(1000); sec++ }
  }
  Text("Seconds: $sec")
}
```
