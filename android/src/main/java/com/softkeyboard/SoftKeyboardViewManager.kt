package com.softkeyboard

import android.graphics.Color
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.ViewManagerDelegate
import com.facebook.react.uimanager.annotations.ReactProp
import com.facebook.react.viewmanagers.SoftKeyboardViewManagerInterface
import com.facebook.react.viewmanagers.SoftKeyboardViewManagerDelegate

@ReactModule(name = SoftKeyboardViewManager.NAME)
class SoftKeyboardViewManager : SimpleViewManager<SoftKeyboardView>(),
  SoftKeyboardViewManagerInterface<SoftKeyboardView> {
  private val mDelegate: ViewManagerDelegate<SoftKeyboardView>

  init {
    mDelegate = SoftKeyboardViewManagerDelegate(this)
  }

  override fun getDelegate(): ViewManagerDelegate<SoftKeyboardView>? {
    return mDelegate
  }

  override fun getName(): String {
    return NAME
  }

  public override fun createViewInstance(context: ThemedReactContext): SoftKeyboardView {
    return SoftKeyboardView(context)
  }

  @ReactProp(name = "color")
  override fun setColor(view: SoftKeyboardView?, color: Int?) {
    view?.setBackgroundColor(color ?: Color.TRANSPARENT)
  }

  companion object {
    const val NAME = "SoftKeyboardView"
  }
}
