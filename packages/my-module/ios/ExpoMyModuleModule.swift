import ExpoModulesCore

public class ExpoMyModuleModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoMyModule")

    Function("hello") {
      return "Hello world! 🌎🍎"
    }
  }
}

