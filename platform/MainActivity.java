package tr.devir.metronom;
import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.webkit.*;
import android.net.Uri;
import android.media.AudioManager;
import android.view.View;
import android.widget.Toast;
import java.io.*;
public final class MainActivity extends Activity {
 private WebView web;
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  setVolumeControlStream(AudioManager.STREAM_MUSIC);
  getWindow().setStatusBarColor(0xff102724);
  getWindow().setNavigationBarColor(0xff102724);
  web=new WebView(this);
  web.setBackgroundColor(0xff102724);
  setContentView(web);
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowContentAccess(false);
  s.setAllowFileAccess(false);
  s.setBlockNetworkLoads(true);
  s.setMediaPlaybackRequiresUserGesture(false);
  web.setWebChromeClient(new WebChromeClient(){
   @Override public void onReceivedTitle(WebView v,String title){
    v.setKeepScreenOn("Devir | Play".equals(title));
   }
  });
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req){
    Uri u=req.getUrl();
    if(req.hasGesture() && "https".equals(u.getScheme()) && ("freesound.org".equals(u.getHost())||"creativecommons.org".equals(u.getHost()))){
     try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ex){Toast.makeText(MainActivity.this,"Bağlantı açılamadı",Toast.LENGTH_SHORT).show();}
    }
    return true;
   }
  });
  try(InputStream in=getAssets().open("Devir.html");ByteArrayOutputStream buf=new ByteArrayOutputStream()){
   byte[] data=new byte[8192];int n;
   while((n=in.read(data))!=-1)buf.write(data,0,n);
   String page=buf.toString("UTF-8").replace("<body>","<body class=\"android\">").replace("target=\"_blank\"","target=\"_self\"");
   web.loadDataWithBaseURL("https://devir.invalid/",page,"text/html","UTF-8",null);
  }catch(IOException ex){throw new IllegalStateException(ex);}
 }
 @Override public void onBackPressed(){
  web.evaluateJavascript("(()=>{const d=document.querySelector('dialog[open]');if(d){d.close();return true}return false})()",new ValueCallback<String>(){public void onReceiveValue(String result){if(!"true".equals(result))finish();}});
 }
 @Override protected void onPause(){
  web.evaluateJavascript("if(typeof playing!=='undefined'){if(playing)stop(true);else {version++;for(let s of sources)s.stop()}}",null);
  web.onPause();super.onPause();
 }
 @Override protected void onResume(){super.onResume();web.onResume();}
 @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}

