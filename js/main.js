/* ============================================================
   DatStory – main.js
   Tiện ích chung
   ============================================================ */
function getCurrentLabInfo() {
    const match = window.location.pathname.match(/\/Lab(\d{2})\//);
    if (!match) return null;
    const num   = match[1];
    const names = {
        '01':'HTML cơ bản','02':'Table & List','03':'Frame & Form',
        '04':'CSS cơ bản','05':'CSS nâng cao','06':'Layout Responsive',
        '07':'JavaScript cơ bản','08':'JavaScript nâng cao'
    };
    return { number:num, name:names[num] || `Lab${num}`, folder:`Lab${num}` };
}
