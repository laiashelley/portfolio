$files = Get-ChildItem -Path "c:\Users\Laia Galvez\Desktop\portfolio\projects" -Filter "*.html"
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    
    # Regex to match the injected script block
    $regex = '(?s)<script>\s*\(function\(\)\s*\{\s*const saved = localStorage\.getItem\(''portfolio-theme''\);.*?\)\(\);\s*</script>'
    
    $content = $content -replace $regex, ''
    
    Set-Content -Path $file.FullName -Value $content
}
