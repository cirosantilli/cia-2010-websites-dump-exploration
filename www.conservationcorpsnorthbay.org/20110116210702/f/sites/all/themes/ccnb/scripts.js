// JavaScript Document
function tourWindow(){
	var tourWindow = window.open("http://www.conservationcorpsnorthbay.org/ccnb/quicktour.html","CCNB","width=520,height=350");
}
$(function() {
    var f = document.getElementById('cse-search-box');
    if (!f) {
        f = document.getElementById('searchbox_demo');
    }
    if (f && f.q) {
        var q = f.q;
        var n = navigator;
        var l = location;
        if (n.platform == 'Win32') {
            q.style.cssText = 'border: 1px solid #7e9db9; padding-top: 1px; padding-bottom: 0px;';
        }
        var b = function() {
            if (q.value == '') {
                q.style.background = '#FFFFFF url(http:\x2F\x2Fwww.google.com\x2Fcoop\x2Fintl\x2Fen\x2Fimages\x2Fgoogle_custom_search_watermark.gif) left no-repeat';
            }
        };
        var f = function() {
            q.style.background = '#ffffff';
        };
        q.onfocus = f;
        q.onblur = b;
        if (!/[&?]q=[^&]/.test(l.search)) {
            b();
        }
    }
});