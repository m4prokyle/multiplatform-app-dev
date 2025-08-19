---
collection: android
title: Updating App State (ViewModel)
---
Update data inside a ViewModel and expose state to UI.

```kotlin
class DataVm: ViewModel() {
  var name by mutableStateOf("")
  fun update(n:String){ name = n }
}
```
