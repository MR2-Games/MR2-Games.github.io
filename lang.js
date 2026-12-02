/* Sprachauswahl für alle Seiten (Englisch / Deutsch).
   Die Wahl wird im Browser gemerkt und gilt auf jeder Seite.
   Ohne Wahl entscheidet die Browsersprache. Ein Link mit ?lang=de oder ?lang=en
   setzt die Sprache direkt.
   Texte stehen in beiden Sprachen im HTML (lang="en" / lang="de"),
   style.css blendet die jeweils andere Sprache aus. */
(function () {
    var LANGS = ['en', 'de'];
    var KEY = 'mr2_lang';
    var root = document.documentElement;

    function valid(l) {
        return LANGS.indexOf(l) > -1;
    }

    function save(l) {
        try { localStorage.setItem(KEY, l); } catch (e) {}
    }

    function pick() {
        var m = /[?&]lang=([a-z]{2})/.exec(location.search);
        if (m && valid(m[1])) {
            save(m[1]);
            return m[1];
        }
        try {
            var s = localStorage.getItem(KEY);
            if (valid(s)) return s;
        } catch (e) {}
        var b = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
        return b.indexOf('de') === 0 ? 'de' : 'en';
    }

    function apply(l) {
        root.lang = l;
        var t = root.getAttribute('data-title-' + l);
        if (t) document.title = t;
        var sel = document.querySelectorAll('.lang-select');
        for (var i = 0; i < sel.length; i++) sel[i].value = l;
    }

    root.className += ' js';
    apply(pick());

    document.addEventListener('DOMContentLoaded', function () {
        apply(root.lang);
        var sel = document.querySelectorAll('.lang-select');
        for (var i = 0; i < sel.length; i++) {
            sel[i].addEventListener('change', function (e) {
                save(e.target.value);
                apply(e.target.value);
            });
        }
    });
})();
