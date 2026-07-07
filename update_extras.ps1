$files = Get-ChildItem -Path "c:\Users\Laia Galvez\Desktop\portfolio\projects" -Filter "*.html"
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    
    if ($content -notmatch 'cursor-dot') {
        $inject = '<body>
    <!-- Scroll Progress Bar -->
    <div class="scroll-progress" id="scrollProgress"></div>

    <!-- Custom Cursor -->
    <div class="cursor-dot" id="cursorDot"></div>
    <div class="cursor-outline" id="cursorOutline"></div>

    <!-- Page Loader -->
    <div class="page-loader" id="pageLoader">
        <div class="loader-content">
            <div class="loader-spinner"></div>
        </div>
    </div>'
        $content = $content -replace '<body>', $inject
        Set-Content -Path $file.FullName -Value $content
    }
}
