"use client";

import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

/**
 * Capacitor closes the app on Android's hardware back button unless a listener
 * handles it. Navigate through the WebView history first; only exit when there
 * is nowhere left to go.
 */
export function AndroidBackButton() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listener = App.addListener("backButton", ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
        return;
      }
      void App.exitApp();
    });

    return () => {
      void listener.then((handle) => handle.remove());
    };
  }, []);

  return null;
}
