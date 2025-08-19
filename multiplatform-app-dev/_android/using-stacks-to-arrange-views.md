---
collection: android
title: Using Column & Row in Jetpack Compose
---
In Jetpack Compose, use **Row**, **Column**, and **Box** for layout.

```kotlin
@Composable
fun LayoutDemo() {
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceEvenly
        ) {
            Icon(Icons.Default.Star, contentDescription = null)
            Icon(Icons.Default.Star, contentDescription = null)
            Icon(Icons.Default.Star, contentDescription = null)
        }
        Spacer(Modifier.height(16.dp))
        Box(Modifier.size(120.dp), contentAlignment = Alignment.Center) {
            Box(Modifier.matchParentSize().background(Color.Blue))
            Text("On top", color = Color.White)
        }
    }
}
```
