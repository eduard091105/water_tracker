package com.example.watertracker

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class WaterWidgetModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "WaterWidgetModule"

  @ReactMethod
  fun syncState(
    goalMl: Int,
    consumedMl: Int,
    lastIncrementMl: Int,
    lastUpdatedDate: String,
  ) {
    val state = WaterWidgetStorage.State(
      goalMl = goalMl,
      consumedMl = consumedMl,
      lastIncrementMl = lastIncrementMl,
      lastUpdatedDate = lastUpdatedDate,
    )
    WaterWidgetStorage.saveState(reactApplicationContext, state)
    WaterWidgetProvider.updateAll(reactApplicationContext)
  }

  @ReactMethod
  fun getState(promise: Promise) {
    try {
      val state = WaterWidgetStorage.readState(reactApplicationContext)
      val map = Arguments.createMap().apply {
        putInt("goalMl", state.goalMl)
        putInt("consumedMl", state.consumedMl)
        putInt("lastIncrementMl", state.lastIncrementMl)
        putString("lastUpdatedDate", state.lastUpdatedDate)
      }
      promise.resolve(map)
    } catch (error: Exception) {
      promise.reject("WIDGET_STATE_ERROR", error)
    }
  }
}
