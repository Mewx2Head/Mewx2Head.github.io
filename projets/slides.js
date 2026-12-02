// Initialisation commune des présentations de projets
(function () {
    const root = document.documentElement;
    const inFrame = window.self !== window.top;

    // Dans la fenêtre d'aperçu du portfolio, la langue suit le portfolio : boutons inutiles
    if (inFrame) {
        document.querySelectorAll('.back-link, .lang-toggle').forEach(el => { el.hidden = true; el.style.display = 'none'; });
    }

    Reveal.initialize({
        hash: true,
        slideNumber: 'c/t',
        transition: 'fade',
        width: 1280,
        height: 720,
        margin: 0.05,
        center: true
    });

    // Bouton FR / EN
    const toggle = document.querySelector('.lang-toggle');
    function setLang(l) {
        root.lang = l;
        root.dataset.lang = l;
        try { localStorage.setItem('lang', l); } catch (e) {}
        toggle.querySelector('.lang-sr').textContent = l === 'fr' ? 'Switch to English: ' : 'Passer en français : ';
        Reveal.layout();
    }
    if (toggle) {
        toggle.querySelector('.lang-sr').textContent = root.dataset.lang === 'fr' ? 'Switch to English: ' : 'Passer en français : ';
        toggle.addEventListener('click', () => setLang(root.dataset.lang === 'fr' ? 'en' : 'fr'));
    }

    // Clic sur une capture : affichage en grand
    const zoom = document.createElement('div');
    zoom.className = 'zoom';
    zoom.innerHTML = '<img alt="">';
    document.body.appendChild(zoom);
    const big = zoom.querySelector('img');
    document.querySelectorAll('img.shot').forEach(img => img.addEventListener('click', () => {
        big.src = img.src;
        big.alt = img.alt;
        zoom.classList.add('open');
    }));
    zoom.addEventListener('click', () => zoom.classList.toggle('open', false));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && zoom.classList.contains('open')) {
            e.stopPropagation();
            zoom.classList.toggle('open', false);
        }
    }, true);
})();
