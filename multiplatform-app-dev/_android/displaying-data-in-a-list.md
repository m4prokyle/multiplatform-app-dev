---
collection: android
title: Displaying Data in a LazyColumn
---
Use `LazyColumn` and Navigation-Compose for details.

```kotlin
data class Item(val title: String)

@Composable
fun App() {
    val nav = rememberNavController()
    NavHost(nav, startDestination = "list") {
        composable("list") {
            val items = List(20) { i -> Item("Item ${i+1}") }
            LazyColumn {
                items(items) { item ->
                    Card(
                        modifier = Modifier
                            .padding(8.dp)
                            .fillMaxWidth()
                            .clickable { nav.navigate("detail/${item.title}") },
                        elevation = 4.dp
                    ) {
                        Text(item.title, Modifier.padding(16.dp), style = MaterialTheme.typography.h6)
                    }
                }
            }
        }
        composable("detail/{title}") { backStack ->
            val title = backStack.arguments?.getString("title") ?: ""
            Scaffold(topBar = { TopAppBar(title = { Text(title) }) }) {
                Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Text(title, style = MaterialTheme.typography.h4)
                }
            }
        }
    }
}
```
