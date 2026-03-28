package com.example.watertracker

import android.content.Context
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object WaterWidgetStorage {
  private const val PREFS_NAME = "water_widget_prefs"
  private const val KEY_GOAL_ML = "goal_ml"
  private const val KEY_CONSUMED_ML = "consumed_ml"
  private const val KEY_LAST_INCREMENT_ML = "last_increment_ml"
  private const val KEY_LAST_UPDATED_DATE = "last_updated_date"

  data class State(
    val goalMl: Int,
    val consumedMl: Int,
    val lastIncrementMl: Int,
    val lastUpdatedDate: String,
  )

  private fun todayKey(): String {
    val formatter = SimpleDateFormat("yyyy-MM-dd", Locale.US)
    return formatter.format(Date())
  }

  private fun prefs(context: Context) =
    context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

  private fun normalizeDateSensitiveState(context: Context): State {
    val preferences = prefs(context)
    val goalMl = preferences.getInt(KEY_GOAL_ML, 2000)
    val consumedMl = preferences.getInt(KEY_CONSUMED_ML, 0)
    val lastIncrementMl = preferences.getInt(KEY_LAST_INCREMENT_ML, 200)
    val lastUpdatedDate = preferences.getString(KEY_LAST_UPDATED_DATE, todayKey()) ?: todayKey()
    val today = todayKey()

    if (lastUpdatedDate != today) {
      val resetState = State(goalMl, 0, lastIncrementMl, today)
      saveState(context, resetState)
      return resetState
    }

    return State(goalMl, consumedMl, lastIncrementMl, lastUpdatedDate)
  }

  fun readState(context: Context): State {
    return normalizeDateSensitiveState(context)
  }

  fun saveState(context: Context, state: State) {
    prefs(context).edit()
      .putInt(KEY_GOAL_ML, state.goalMl)
      .putInt(KEY_CONSUMED_ML, state.consumedMl)
      .putInt(KEY_LAST_INCREMENT_ML, state.lastIncrementMl)
      .putString(KEY_LAST_UPDATED_DATE, state.lastUpdatedDate)
      .apply()
  }

  fun incrementFromWidget(context: Context): State {
    val current = normalizeDateSensitiveState(context)
    val next = current.copy(
      consumedMl = current.consumedMl + current.lastIncrementMl,
      lastUpdatedDate = todayKey(),
    )
    saveState(context, next)
    return next
  }
}
