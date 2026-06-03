// tetris — HTML5 Build
// Reference: 1080x1920

(function () {
    var REF_W = 1080;
    var REF_H = 1920;

    function resize() {
        var w = document.documentElement.clientWidth;
        var h = document.documentElement.clientHeight;
        var scale = Math.min(w / REF_W, h / REF_H);
        document.documentElement.style.setProperty('--rs', scale);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('load',   resize);
    resize();
})();

// ─── Button handlers ─────────────────────────────────────────────────────
// function play_Game_onClick() { /* TODO */ }
// document.getElementById('play_Game')?.addEventListener('click', play_Game_onClick);
// function battle_game_onClick() { /* TODO */ }
// document.getElementById('battle_game')?.addEventListener('click', battle_game_onClick);
