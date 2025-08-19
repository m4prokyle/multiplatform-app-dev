---
collection: android
title: Building an Edit Screen (TextField)
---
Create an edit screen with `TextField`s and a Save action.

```kotlin
@Composable
fun EditScreen() {
  var title by remember { mutableStateOf("") }
  var notes by remember { mutableStateOf("") }
  Scaffold(topBar={ TopAppBar(title={ Text("Edit") }) }) {
    Column(Modifier.padding(16.dp)) {
      TextField(value=title, onValueChange={ title = it }, label={ Text("Title") })
      Spacer(Modifier.height(8.dp))
      TextField(value=notes, onValueChange={ notes = it }, label={ Text("Notes") })
      Spacer(Modifier.height(12.dp))
      Button(onClick = { /* save */ }) { Text("Save") }
    }
  }
}
```
