---
collection: android
title: Navigation with Navigation-Compose
---
Use Navigation-Compose with a NavHost and composable destinations.

```kotlin
@Composable
fun AppNav() {
  val nav = rememberNavController()
  NavHost(nav, startDestination = "home") {
    composable("home") {
      Scaffold(topBar={ TopAppBar(title={ Text("Home") }) }) {
        Button(onClick = { nav.navigate("details") }, modifier = Modifier.padding(16.dp)) {
          Text("Go to Details")
        }
      }
    }
    composable("details") { Scaffold(topBar={ TopAppBar(title={ Text("Details") }) }) { Text("Details") } }
  }
}
```
