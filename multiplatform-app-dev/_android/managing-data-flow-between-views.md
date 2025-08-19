---
collection: android
title: State Hoisting Between Composables
---
State hoisting: keep state in a parent and pass values + events down.

```kotlin
@Composable
fun CounterHost() {
  var count by remember { mutableStateOf(0) }
  CounterView(count, onInc = { count++ })
}
@Composable
fun CounterView(count: Int, onInc: ()->Unit) {
  Column(horizontalAlignment = Alignment.CenterHorizontally) {
    Text("Count: $count")
    Button(onClick = onInc) { Text("Increment") }
  }
}
```
