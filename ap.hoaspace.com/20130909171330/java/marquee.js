var marquee_Box;
var marquee_Text;
var marquee_XPos;
var marquee_Timeout;
var marquee_Wait;

function InitMarquee() {
    marquee_Box = document.getElementById('marquee_scrollbox');
    marquee_Text = document.getElementById('marquee_scrolltext');
    marquee_Outer = document.getElementById('marquee_outerdiv');

    if (marquee_Outer) {
        marquee_Outer.style.width = marquee_Width + 'px';
        marquee_Outer.style.height = marquee_Height + 'px';
    }

    if (marquee_Box) {
        marquee_Box.onmouseover = new Function("clearTimeout(marquee_Timeout)");
        marquee_Box.onmouseout = new Function("marquee_Timeout = setTimeout(DoMarquee, marquee_Wait);");

        marquee_Box.style.width = marquee_Width + 'px';
        marquee_Box.style.height = marquee_Height + 'px';
        marquee_Box.style.position = 'relative';
        marquee_Box.style.overflow = 'hidden';
        marquee_Box.style.verticalAlign = 'middle';
    }

    marquee_XPos = marquee_Width;

    if (marquee_Text) {
        var calctop;

        marquee_Text.style.position = 'absolute';
        marquee_Text.style.left = marquee_XPos;
        marquee_Text.innerHTML = marquee_Content;
        marquee_Text.style.overflow = 'hidden';
        marquee_Text.style.verticalAlign = 'middle';
        calctop = Math.round(marquee_Height / 2) - Math.round(marquee_Text.clientHeight / 2);
        marquee_Text.style.top = calctop + 'px';
    }

}

function DoMarquee() {
    if (marquee_Box && marquee_Text) {
      marquee_XPos--;
      if (marquee_XPos < -marquee_Text.clientWidth) { marquee_XPos = marquee_Width; }
      marquee_Text.style.left = marquee_XPos + 'px';

      if (marquee_Timeout) { clearTimeout(marquee_Timeout) };
      marquee_Wait = 55 - (marquee_Speed * 11);
      if (marquee_Wait < 10) { marquee_Wait = 10; }
      if (marquee_Wait > 60) { marquee_Wait = 60; }
      marquee_Timeout = setTimeout(DoMarquee, marquee_Wait);
    }
}
