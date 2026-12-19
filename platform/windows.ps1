param([string]$Sdk="$env:WEBVIEW2_SDK")
Set-Location "$PSScriptRoot\.."
if(!$Sdk){throw "WebView2 SDK klasörünü -Sdk ile belirtin."}
New-Item -ItemType Directory -Force work | Out-Null
$core="Microsoft.Web.WebView2.Core.dll"
$forms="Microsoft.Web.WebView2.WinForms.dll"
$native="$Sdk\runtimes\win-x64\native\WebView2Loader.dll"
& "$env:windir\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /codepage:65001 /optimize+ /platform:x64 /out:Devir.exe /win32icon:platform\devir.ico "/r:$Sdk\$core" "/r:$Sdk\$forms" "/resource:$Sdk\$core,$core" "/resource:$Sdk\$forms,$forms" "/resource:$native,WebView2Loader.dll" /resource:Devir.html,Devir.html platform\Devir.cs
if($LASTEXITCODE){throw 'Windows build failed'}

