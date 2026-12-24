var sb_Box;
var sb_Text;
var sb_YPos;
var sb_Timeout;
var sb_Wait = 120 - (sb_Speed * 30);

function InitScrollBox() {
    sb_Box = document.getElementById('sb_scrollbox');
    sb_Text = document.getElementById('sb_scrolltext');

    if (sb_Box) {
        sb_Box.onmouseover = new Function("clearTimeout(sb_Timeout)");
        sb_Box.onmouseout = new Function("sb_Timeout = setTimeout(DoScrollBox, sb_Wait);");
        if (sb_Width.indexOf('%') < 0) {
            sb_Box.style.width = sb_Width + 'px';
        } else {
            sb_Box.style.width = sb_Width;
        }
        sb_Box.style.height = sb_Height + 'px';
        sb_Box.style.position = 'relative';
        sb_Box.style.background = sb_BackColor;
        sb_Box.style.overflow = 'hidden';
    }

    sb_YPos = sb_Height;

    if (sb_Text) {
        if (sb_Width.indexOf('%') < 0) {
            sb_Text.style.width = sb_Width - 4 + 'px';
        } else {
            sb_Text.style.width = sb_Width;
        }
        sb_Text.style.height = 'auto';
        sb_Text.style.position = 'absolute';
        sb_Text.style.top = sb_YPos;
        sb_Text.style.left = '2px';
        sb_Text.innerHTML = sb_Content;
        sb_Text.style.overflow = 'hidden';
    }
}

function DoScrollBox() {
    if (sb_Box && sb_Text) {
      sb_YPos--;
      if (sb_YPos < -sb_Text.offsetHeight) { sb_YPos = sb_Height; }
      sb_Text.style.top = sb_YPos + 'px';
      sb_Timeout = setTimeout(DoScrollBox, sb_Wait);
    }
}
