---
collection: android
title: State Hoisting with remember & mutableStateOf
---
State hoisting with `mutableStateOf` to simulate two-way binding.

```kotlin
@Composable
fun BoundField(value: String, onChange: (String)->Unit) {
  TextField(value = value, onValueChange = onChange, label = { Text("Bound Text") })
}
```
