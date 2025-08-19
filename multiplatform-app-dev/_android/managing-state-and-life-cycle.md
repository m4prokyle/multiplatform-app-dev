---
collection: android
title: Compose Lifecycle & DisposableEffect
---
Use `DisposableEffect` for lifecycle-aware cleanup.

```kotlin
@Composable
fun LifecycleDemo() {
  DisposableEffect(Unit) {
    // on start
    onDispose { /* cleanup */ }
  }
}
```
