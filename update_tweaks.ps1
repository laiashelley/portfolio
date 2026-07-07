# Update index.html logo link
$idx = "c:\Users\Laia Galvez\Desktop\portfolio\index.html"
$idxContent = Get-Content -Path $idx -Raw
$idxContent = $idxContent -replace '<div class="logo">Laia Galvez Bach.</div>', '<div class="logo"><a href="#">Laia Galvez Bach.</a></div>'
Set-Content -Path $idx -Value $idxContent

# Update subpages logo link and tag hover effect
$files = Get-ChildItem -Path "c:\Users\Laia Galvez\Desktop\portfolio\projects" -Filter "*.html"
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    
    # Update logo
    $content = $content -replace '<div class="logo">Laia Galvez Bach.</div>', '<div class="logo"><a href="../index.html">Laia Galvez Bach.</a></div>'
    
    # Inject tag hover effect if it has a style block and we haven't already injected it
    if ($content -match '</style>' -and $content -notmatch 'details.accordion-item:hover .tag') {
        $injectCss = "
        .tag { transition: all var(--transition-base); }
        details.accordion-item:hover .tag, .tag:hover {
            background: var(--glow-color);
            border-color: var(--accent-primary);
            color: var(--accent-primary);
        }`n    </style>"
        $content = $content -replace '</style>', $injectCss
    }
    
    Set-Content -Path $file.FullName -Value $content
}
