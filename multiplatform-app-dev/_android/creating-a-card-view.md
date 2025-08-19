---
collection: android
title: Creating a Card in Compose
---
Use Compose `Card` with elevation and rounded corners.

```kotlin
@Composable
fun CardExample() {
    Card(
        elevation = 6.dp,
        shape = RoundedCornerShape(12.dp),
        modifier = Modifier.padding(16.dp)
    ) {
        Column(Modifier.padding(16.dp)) {
            Text("Title", style = MaterialTheme.typography.h6)
            Spacer(Modifier.height(6.dp))
            Text("Subtitle or description")
        }
    }
}
```
