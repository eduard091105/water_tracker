package com.example.watertracker

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.util.TypedValue
import android.view.View
import android.widget.RemoteViews
import kotlin.math.max
import kotlin.math.min

class WaterWidgetProvider : AppWidgetProvider() {
  override fun onUpdate(
    context: Context,
    appWidgetManager: AppWidgetManager,
    appWidgetIds: IntArray,
  ) {
    updateWidgetViews(context, appWidgetManager, appWidgetIds)
  }

  override fun onReceive(context: Context, intent: Intent) {
    super.onReceive(context, intent)

    if (ACTION_ADD_WATER == intent.action) {
      WaterWidgetStorage.incrementFromWidget(context)
      updateAll(context)
    }
  }

  override fun onAppWidgetOptionsChanged(
    context: Context,
    appWidgetManager: AppWidgetManager,
    appWidgetId: Int,
    newOptions: Bundle,
  ) {
    super.onAppWidgetOptionsChanged(context, appWidgetManager, appWidgetId, newOptions)
    updateWidgetViews(context, appWidgetManager, intArrayOf(appWidgetId))
  }

  companion object {
    const val ACTION_ADD_WATER = "com.example.watertracker.ACTION_ADD_WATER"

    fun updateAll(context: Context) {
      val manager = AppWidgetManager.getInstance(context)
      val component = ComponentName(context, WaterWidgetProvider::class.java)
      val ids = manager.getAppWidgetIds(component)

      if (ids.isNotEmpty()) {
        updateWidgetViews(context, manager, ids)
      }
    }

    private fun updateWidgetViews(
      context: Context,
      appWidgetManager: AppWidgetManager,
      appWidgetIds: IntArray,
    ) {
      val state = WaterWidgetStorage.readState(context)
      val progressMax = max(state.goalMl, 1)
      val safeProgress = min(state.consumedMl, progressMax)
      val progressText = "${state.consumedMl} ml / ${state.goalMl} ml"

      for (widgetId in appWidgetIds) {
        val views = RemoteViews(context.packageName, R.layout.water_widget)
        val options = appWidgetManager.getAppWidgetOptions(widgetId)
        val minWidthDp = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0)
        val minHeightDp = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0)
        val isCompact = minWidthDp < 170 || minHeightDp < 90
        val isVeryCompact = minWidthDp < 130 || minHeightDp < 75

        views.setTextViewText(R.id.widget_progress_text, progressText)
        views.setProgressBar(R.id.widget_progress_bar, progressMax, safeProgress, false)
        views.setTextViewText(R.id.widget_button_label, "+ Add Water (${state.lastIncrementMl}ml)")
        views.setViewVisibility(
          R.id.widget_title,
          if (isVeryCompact) View.GONE else View.VISIBLE,
        )
        views.setViewVisibility(
          R.id.widget_button_label,
          if (isCompact) View.GONE else View.VISIBLE,
        )
        views.setTextViewTextSize(
          R.id.widget_progress_text,
          TypedValue.COMPLEX_UNIT_SP,
          if (isCompact) 12f else 14f,
        )

        val actionIntent = Intent(context, WaterWidgetProvider::class.java).apply {
          action = ACTION_ADD_WATER
        }
        val pendingIntent = PendingIntent.getBroadcast(
          context,
          widgetId,
          actionIntent,
          PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        views.setOnClickPendingIntent(R.id.widget_add_button, pendingIntent)

        appWidgetManager.updateAppWidget(widgetId, views)
      }
    }
  }
}
