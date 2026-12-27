package com.memoo.kelimekart;
import android.app.Activity;
import android.content.Intent;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name="ElatBackup")
public class BackupPlugin extends Plugin {
    @PluginMethod public void save(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/json")
            .putExtra(Intent.EXTRA_TITLE,"ELAT-"+System.currentTimeMillis()+".json");
        startActivityForResult(call,intent,"selected");
    }
    @ActivityCallback private void selected(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent intent=result.getData();
        if(result.getResultCode()!=Activity.RESULT_OK || intent==null || intent.getData()==null){
            call.reject("İptal edildi");
            return;
        }
        try(OutputStream out=getContext().getContentResolver().openOutputStream(intent.getData(),"wt")){
            out.write(call.getString("json").getBytes(StandardCharsets.UTF_8));
        }catch(Exception e){
            call.reject("Kaydedilemedi",e);
            return;
        }
        call.resolve();
    }
}
