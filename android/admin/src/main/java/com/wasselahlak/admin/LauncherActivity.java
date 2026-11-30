package com.wasselahlak.admin;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.Toast;

/** Opens the Wassel dashboard on GitHub Pages in a Chrome tab; Chrome keeps the owner signed in with Google. */
public class LauncherActivity extends Activity {
    static final String DASHBOARD = "https://qutaibaob01.github.io/wasselahlak/admin/";

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(DASHBOARD));
        Bundle extras = new Bundle();
        extras.putBinder("android.support.customtabs.extra.SESSION", null);   // ask for a Custom Tab
        i.putExtras(extras);
        i.putExtra("android.support.customtabs.extra.TOOLBAR_COLOR", 0xFF2B1E1A);
        i.putExtra("android.support.customtabs.extra.TITLE_VISIBILITY", 1);
        try {
            startActivity(i);
        } catch (Exception e) {
            Toast.makeText(this, "ما في متصفح على هالموبايل يفتح اللوحة.", Toast.LENGTH_LONG).show();
        }
        finish();
    }
}
