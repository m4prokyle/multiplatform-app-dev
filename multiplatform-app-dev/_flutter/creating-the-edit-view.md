---
collection: flutter
title: Building an Edit Form (TextField)
---
Build an edit form with `TextField` and validation.

```dart
import 'package:flutter/material.dart';
class EditForm extends StatefulWidget{ @override State<EditForm> createState()=>_EditFormState(); }
class _EditFormState extends State<EditForm>{
  final c1=TextEditingController(); final c2=TextEditingController();
  @override Widget build(BuildContext c)=>Scaffold(
    appBar: AppBar(title: Text('Edit')),
    body: Padding(
      padding: EdgeInsets.all(16),
      child: Column(children:[
        TextField(controller:c1, decoration: InputDecoration(labelText:'Title')),
        TextField(controller:c2, decoration: InputDecoration(labelText:'Notes')),
        SizedBox(height:12),
        ElevatedButton(onPressed:(){ /* save */ }, child: Text('Save'))
      ])));
}
```
