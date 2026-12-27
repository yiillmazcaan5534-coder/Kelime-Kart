package com.memoo.kelimekart;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override public void onCreate(android.os.Bundle state) {
        registerPlugin(BackupPlugin.class);
        super.onCreate(state);
    }
}
