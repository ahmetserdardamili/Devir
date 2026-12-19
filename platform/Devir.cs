using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using System.Reflection;
using System.Diagnostics;
using System.Runtime.InteropServices;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly: AssemblyTitle("Devir")]
[assembly: AssemblyProduct("Devir Ney Metronomu")]
[assembly: AssemblyVersion("1.0.0.0")]
static class Devir {
 [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
 static readonly string folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Devir");
 public static bool check;
 public static byte[] Resource(string name){
  using(var src=Assembly.GetExecutingAssembly().GetManifestResourceStream(name)){
   if(src==null)return null;
   using(var dst=new MemoryStream()){src.CopyTo(dst);return dst.ToArray();}
  }
 }
 [STAThread] static int Main(string[] args){
  check=args.Length==1&&args[0]=="--test";
  try{
   SetProcessDPIAware();
   AppDomain.CurrentDomain.AssemblyResolve+=(s,e)=>{
    string n=new AssemblyName(e.Name).Name;
    if(!n.StartsWith("Microsoft.Web.WebView2."))return null;
    byte[] b=Resource(n+".dll");return b==null?null:Assembly.Load(b);
   };
   Application.EnableVisualStyles();
   Application.SetCompatibleTextRenderingDefault(false);
   Run();
  }catch(Exception ex){Fail(ex);}
  return Environment.ExitCode;
 }
 public static void Fail(Exception ex){
  Environment.ExitCode=1;
  if(check)File.WriteAllText("work/windows-test.txt",ex.ToString());
  else MessageBox.Show("Devir açılamadı. Microsoft Edge WebView2 kurulumunu kontrol edin.\n"+ex.Message,"Devir");
 }
 [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.NoInlining)]
 static void Run(){Application.Run(new MainWindow(check?Path.GetFullPath("work/test-win"):folder));}
}
sealed class MainWindow:Form {
 WebView2 view;
 string dir;
 FormWindowState before;
 public MainWindow(string path){
  dir=path;
  Text="Devir  ·  Ney Metronomu";
  Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  BackColor=Color.FromArgb(16,39,36);
  StartPosition=FormStartPosition.CenterScreen;
  Size area=Screen.PrimaryScreen.WorkingArea.Size;
  Size=new Size(Math.Min(area.Width,1180),Math.Min(area.Height,888));
  MinimumSize=new Size(340,480);
  if(Devir.check){ShowInTaskbar=false;Opacity=0;}
 }
 protected override async void OnShown(EventArgs e){
  base.OnShown(e);
  try{
   string bin=Path.Combine(dir,"1.0.1938.49");
   Directory.CreateDirectory(bin);
   string loader=Path.Combine(bin,"WebView2Loader.dll");
   byte[] bytes=Devir.Resource("WebView2Loader.dll");
   if(!File.Exists(loader)||!System.Linq.Enumerable.SequenceEqual(File.ReadAllBytes(loader),bytes))File.WriteAllBytes(loader,bytes);
   CoreWebView2Environment.SetLoaderDllFolderPath(bin);
   view=new WebView2{Dock=DockStyle.Fill,DefaultBackgroundColor=BackColor};
   Controls.Add(view);
   var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(dir,"profile"),new CoreWebView2EnvironmentOptions(Devir.check?"--autoplay-policy=no-user-gesture-required --mute-audio":null));
   await view.EnsureCoreWebView2Async(env);
   var core=view.CoreWebView2;
   core.Settings.AreDefaultContextMenusEnabled=false;
   core.Settings.AreDevToolsEnabled=false;
   core.Settings.IsStatusBarEnabled=false;
   core.ContainsFullScreenElementChanged+=(o,a)=>{
    if(core.ContainsFullScreenElement){before=WindowState;WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.None;WindowState=FormWindowState.Maximized;}
    else {WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.Sizable;WindowState=before;}
   };
   core.NewWindowRequested+=(o,a)=>{
    a.Handled=true;
    Uri u;
    if(Uri.TryCreate(a.Uri,UriKind.Absolute,out u)&&a.IsUserInitiated&&u.Scheme=="https"&&(u.Host=="freesound.org"||u.Host=="creativecommons.org"))
     Process.Start(new ProcessStartInfo(u.AbsoluteUri){UseShellExecute=true});
   };
   const string home="https://devir.invalid/";
   core.NavigationStarting+=(o,a)=>{if(a.Uri!=home)a.Cancel=true;};
   core.AddWebResourceRequestedFilter(home,CoreWebView2WebResourceContext.Document);
   core.WebResourceRequested+=(o,a)=>{if(a.Request.Uri==home)a.Response=env.CreateWebResourceResponse(new MemoryStream(Devir.Resource("Devir.html")),200,"OK","Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store");};
   if(Devir.check)core.NavigationCompleted+=async(o,a)=>{
    try{
     await core.ExecuteScriptAsync("tempo(200);$('play').click()");
     await System.Threading.Tasks.Task.Delay(1700);
     string result=await core.ExecuteScriptAsync("[playing,ctx.state,buffers.flat().length,cursor,document.querySelectorAll('#kits button').length,document.body.scrollWidth<=innerWidth]");
     File.WriteAllText("work/windows-test.txt",result);
     if(!result.StartsWith("[true,\"running\",17,")||!result.EndsWith(",8,true]"))Environment.ExitCode=2;
    }catch(Exception err){Devir.Fail(err);}
    Close();
   };
   core.Navigate(home);view.Focus();
  }catch(Exception ex){Devir.Fail(ex);Close();}
 }
}
