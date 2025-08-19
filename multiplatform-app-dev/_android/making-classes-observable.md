---
collection: android
title: ViewModel & StateFlow
---
Use a `ViewModel` with `MutableStateFlow` or `mutableStateOf`.

```kotlin
class CounterViewModel : ViewModel() {
  var count by mutableStateOf(0)
  fun inc() { count++ }
}
```
