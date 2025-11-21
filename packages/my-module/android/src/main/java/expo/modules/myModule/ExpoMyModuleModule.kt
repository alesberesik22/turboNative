package expo.modules.myModule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoMyModuleModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoMyModule")

    Function("hello") {
      "Hello world! 🌎🤖"
    }
  }
}

