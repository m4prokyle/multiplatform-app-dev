---
collection: android
title: DataStore (Preferences)
---
Use DataStore (Preferences) for simple key-value storage.

```kotlin
// dependencies: datastore-preferences
val Context.dataStore by preferencesDataStore("settings")
suspend fun saveName(context: Context, value: String){
  val KEY = stringPreferencesKey("name")
  context.dataStore.edit { it[KEY] = value }
}
```
