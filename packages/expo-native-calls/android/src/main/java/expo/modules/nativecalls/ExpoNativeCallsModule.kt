package expo.modules.nativecalls

import android.content.Context
import android.os.BatteryManager
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoNativeCallsModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoNativeCalls")

    AsyncFunction("getBatteryLevelAsync") {
      val bm = appContext.reactContext?.getSystemService(Context.BATTERY_SERVICE) as? BatteryManager
      if (bm != null) {
        bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
      } else {
        -1
      }
    }

    AsyncFunction("getDeviceInfoAsync") {
      mapOf(
        "brand" to Build.BRAND,
        "model" to Build.MODEL,
        "os" to "Android",
        "version" to Build.VERSION.RELEASE
      )
    }
  }
}
