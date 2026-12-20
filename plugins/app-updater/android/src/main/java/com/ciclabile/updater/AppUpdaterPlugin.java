package com.ciclabile.updater;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Ponte tra la UI web (menu → Aggiornamenti) e l'aggiornamento nativo:
 * versione installata, controllo manuale e interruttore degli avvisi.
 *
 * android/ è generato in CI, quindi qui in load() c'è anche quello che nelle
 * altre app sta nella MainActivity: controllo periodico ogni 12 ore,
 * permesso notifiche, dialogo «Novità» dopo un aggiornamento e tocco sulla
 * notifica di nuova versione.
 */
@CapacitorPlugin(name = "AppUpdater")
public class AppUpdaterPlugin extends Plugin {

    @Override
    public void load() {
        // Controllo aggiornamenti ogni 12 ore (se l'avviso è acceso).
        Updater.schedule(getContext());
        if (Updater.autoCheck(getContext())
                && Build.VERSION.SDK_INT >= 33
                && ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS)
                        != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(
                    getActivity(), new String[]{Manifest.permission.POST_NOTIFICATIONS}, 4403);
        }
        // «Novità» una volta sola dopo un aggiornamento.
        getActivity().runOnUiThread(() -> UpdateDialogs.showNewsAfterUpdate(getActivity()));
        handleUpdateIntent(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        handleUpdateIntent(intent);
    }

    /** Tocco sulla notifica di nuova versione: apre subito il controllo. */
    private void handleUpdateIntent(Intent intent) {
        if (intent != null && intent.getBooleanExtra(Updater.EXTRA_UPDATE, false)) {
            intent.removeExtra(Updater.EXTRA_UPDATE);
            getActivity().runOnUiThread(() -> UpdateDialogs.checkForUpdate(getActivity(), true));
        }
    }

    @PluginMethod
    public void getState(PluginCall call) {
        JSObject result = new JSObject();
        result.put("versionName", Updater.installedName(getContext()));
        result.put("versionCode", Updater.installedCode(getContext()));
        result.put("autoCheck", Updater.autoCheck(getContext()));
        call.resolve(result);
    }

    @PluginMethod
    public void checkNow(PluginCall call) {
        getActivity().runOnUiThread(() -> UpdateDialogs.checkForUpdate(getActivity(), true));
        call.resolve();
    }

    @PluginMethod
    public void setAutoCheck(PluginCall call) {
        Boolean enabled = call.getBoolean("enabled", true);
        Updater.setAutoCheck(getContext(), enabled != null && enabled);
        JSObject result = new JSObject();
        result.put("autoCheck", Updater.autoCheck(getContext()));
        call.resolve(result);
    }
}
