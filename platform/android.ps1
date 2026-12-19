$ErrorActionPreference="Stop"
Set-Location "$PSScriptRoot\.."
$a=(Join-Path $env:USERPROFILE "android-dev")
$env:JAVA_HOME="$a\jdk17"
$b="$a\sdk\build-tools\34.0.0"
$j="$a\jdk17\bin"
$p="$a\sdk\platforms\android-34\android.jar"
function Assert-Build { if($LASTEXITCODE){throw "Derleme hatası $LASTEXITCODE"} }
New-Item -ItemType Directory -Force -Path work\assets,work\classes,work\dex,.private | Out-Null
Copy-Item Devir.html work\assets\Devir.html -Force
& "$b\aapt2.exe" compile --dir platform\res -o work\res.zip
Assert-Build
& "$b\aapt2.exe" link -I $p -o work\base.apk --manifest platform\AndroidManifest.xml -A work\assets work\res.zip
Assert-Build
& "$j\javac.exe" -encoding UTF-8 -source 8 -target 8 -bootclasspath $p -d work\classes platform\MainActivity.java
Assert-Build
& "$j\jar.exe" cf work\code.jar -C work\classes .
Assert-Build
& "$j\java.exe" -cp "$b\lib\d8.jar" com.android.tools.r8.D8 --release --min-api 26 --lib $p --output work\dex work\code.jar
Assert-Build
Push-Location work\dex
try { & "$b\aapt.exe" add ..\base.apk classes.dex; Assert-Build } finally { Pop-Location }
& "$b\zipalign.exe" -f 4 work\base.apk work\aligned.apk
Assert-Build
if(!(Test-Path .private\secret)){
 if(Test-Path .private\devir.p12){throw "Eksik parola"}
 $bytes=New-Object byte[] 36
 [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
 [Convert]::ToBase64String($bytes) | ConvertTo-SecureString -AsPlainText -Force | ConvertFrom-SecureString | Set-Content .private\secret
}
$env:DEVIR_PASS=[Net.NetworkCredential]::new('',(Get-Content .private\secret | ConvertTo-SecureString)).Password
try{
 if(!(Test-Path .private\devir.p12)){
  & "$j\keytool.exe" -genkeypair -alias devir -keystore .private\devir.p12 -storetype PKCS12 -storepass:env DEVIR_PASS -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=Devir Metronom"
  Assert-Build
 }
 & "$j\java.exe" -jar "$b\lib\apksigner.jar" sign --ks .private\devir.p12 --ks-pass env:DEVIR_PASS --v4-signing-enabled false --out Devir.apk work\aligned.apk
 Assert-Build
} finally {Remove-Item Env:DEVIR_PASS}
& "$j\java.exe" -jar "$b\lib\apksigner.jar" verify --verbose Devir.apk
Assert-Build
& "$b\aapt.exe" dump badging Devir.apk | Select-Object -First 9

