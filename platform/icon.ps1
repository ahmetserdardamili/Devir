Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(256,256)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode='AntiAlias'
$g.Clear([Drawing.ColorTranslator]::FromHtml('#102E2B'))
$pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#F1BD7B'),7)
$g.TranslateTransform(128,128)
for($i=0;$i -lt 8;$i++){
 $g.DrawEllipse($pen,-27,-97,54,104)
 $g.RotateTransform(45)
}
$g.FillEllipse([Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#102E2B')),-25,-25,50,50)
$g.FillEllipse($pen.Brush,-14,-14,28,28)
$g.Dispose()
$png="$PSScriptRoot\res\drawable-nodpi\devir.png"
$bmp.Save($png,[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$data=[IO.File]::ReadAllBytes($png)
[IO.File]::WriteAllBytes("$PSScriptRoot\devir.ico",([byte[]](0,0,1,0,1,0,0,0,0,0,1,0,32,0)+[BitConverter]::GetBytes($data.Length)+[BitConverter]::GetBytes(22)+$data))
