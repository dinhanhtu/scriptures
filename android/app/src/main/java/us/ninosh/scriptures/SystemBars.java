package us.ninosh.scriptures;

import android.os.Build;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;

/** Edge-to-edge bars whose icons follow the page colour, and immersive mode for the projector. */
final class SystemBars {
    private SystemBars() {}

    /**
     * Draws behind the bars on every API level (API 35+ forces it anyway), so the root's
     * inset padding, painted in the page colour, is what shows behind them.
     */
    static void apply(Window window, boolean darkPage, boolean immersive) {
        if (Build.VERSION.SDK_INT >= 30) {
            window.setDecorFitsSystemWindows(false);
            WindowInsetsController bars = window.getInsetsController();
            if (bars == null) return;
            int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            bars.setSystemBarsAppearance(darkPage ? 0 : light, light);
            if (immersive) {
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            } else {
                bars.show(WindowInsets.Type.systemBars());
            }
        } else {
            applyLegacy(window.getDecorView(), darkPage, immersive);
        }
    }

    @SuppressWarnings("deprecation") // the only API for this before 30
    private static void applyLegacy(View decor, boolean darkPage, boolean immersive) {
        int flags = View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
        if (!darkPage) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        // LAYOUT_STABLE would keep reporting bar insets while they are hidden.
        if (immersive) {
            flags |= View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION;
        } else {
            flags |= View.SYSTEM_UI_FLAG_LAYOUT_STABLE;
        }
        decor.setSystemUiVisibility(flags);
    }
}
