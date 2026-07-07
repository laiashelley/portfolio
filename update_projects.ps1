$files = Get-ChildItem -Path "c:\Users\Laia Galvez\Desktop\portfolio\projects" -Filter "*.html"
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    $content = $content -replace '<html lang="en">', '<html lang="en" data-theme="light">'
    
    $navRegex = '(?s)<nav class="navbar">.*?</nav>'
    $newNav = '<!-- Mobile Menu Overlay -->
    <div class="mobile-overlay" id="mobileOverlay"></div>
    <nav class="navbar" id="navbar">
        <div class="logo"><a href="../index.html">Laia Galvez Bach.</a></div>
        <ul class="nav-links" id="navLinks">
            <li><a href="../index.html#about" class="nav-link">About</a></li>
            <li><a href="../index.html#competencies" class="nav-link">Expertise</a></li>
            <li><a href="../index.html#projects" class="nav-link">Projects</a></li>
            <li><a href="../index.html#contact" class="nav-link">Contact</a></li>
        </ul>
        <div class="nav-actions">
            <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
                <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:none;width:18px;height:18px;">
                    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
                <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="width:18px;height:18px;">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
            </button>
            <button class="hamburger" id="hamburger" aria-label="Toggle navigation menu">
                <span></span><span></span><span></span>
            </button>
        </div>
    </nav>'
    $content = $content -replace $navRegex, $newNav
    
    $footerRegex = '(?s)<footer>.*?</footer>'
    $newFooter = '<footer>
        <div class="footer-content" style="max-width: 1140px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
            <p>&copy; 2026 Laia Galvez. Built with a focus on human-centric design.</p>
            <button class="back-to-top" onclick="window.scrollTo({top:0,behavior:''smooth''})" aria-label="Back to top" style="background:none;border:none;color:var(--text-secondary);cursor:pointer;display:flex;align-items:center;gap:0.4rem;font-family:var(--font-body);font-size:0.9rem;font-weight:500;">
                Back to top
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
            </button>
        </div>
    </footer>'
    $content = $content -replace $footerRegex, $newFooter
    
    $scriptBlock = '<script>
        (function() {
            const saved = localStorage.getItem(''portfolio-theme'');
            if (saved) document.documentElement.setAttribute(''data-theme'', saved);
            const toggle = document.getElementById(''themeToggle'');
            const sunIcon = toggle ? toggle.querySelector(''.icon-sun'') : null;
            const moonIcon = toggle ? toggle.querySelector(''.icon-moon'') : null;
            function updateIcons() {
                const t = document.documentElement.getAttribute(''data-theme'');
                if (sunIcon) sunIcon.style.display = t === ''dark'' ? ''block'' : ''none'';
                if (moonIcon) moonIcon.style.display = t === ''dark'' ? ''none'' : ''block'';
            }
            updateIcons();
            if (toggle) toggle.addEventListener(''click'', function() {
                const next = document.documentElement.getAttribute(''data-theme'') === ''dark'' ? ''light'' : ''dark'';
                document.documentElement.setAttribute(''data-theme'', next);
                localStorage.setItem(''portfolio-theme'', next);
                updateIcons();
            });
            const nav = document.getElementById(''navbar'');
            if (nav) window.addEventListener(''scroll'', function() {
                nav.classList.toggle(''scrolled'', window.scrollY > 50);
            });
            const hb = document.getElementById(''hamburger'');
            const nl = document.getElementById(''navLinks'');
            if (hb && nl) hb.addEventListener(''click'', function() {
                hb.classList.toggle(''active'');
                nl.classList.toggle(''active'');
            });
        })();
    </script>
</body>'
    $content = $content -replace '</body>', $scriptBlock
    
    Set-Content -Path $file.FullName -Value $content
}
