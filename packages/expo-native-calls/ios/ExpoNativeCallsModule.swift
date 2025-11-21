import ExpoModulesCore

public class ExpoNativeCallsModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoNativeCalls")

    AsyncFunction("getBatteryLevelAsync") { () -> Int in
      UIDevice.current.isBatteryMonitoringEnabled = true
      let level = UIDevice.current.batteryLevel
      return Int(level * 100) 
    }

    AsyncFunction("getDeviceInfoAsync") { () -> [String: String] in
      let device = UIDevice.current
      return [
        "brand": "Apple",
        "model": device.model,
        "os": device.systemName,
        "version": device.systemVersion
      ]
    }
  }
}
