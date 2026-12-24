function ShowImage(filename,title,width,height) {
  var winw = document.documentElement.clientWidth;
  var winh = document.documentElement.clientHeight;
  var maxw = Math.round(winw * 0.8);
  var maxh = Math.round(winh * 0.8);
  var scrollY = getScrollY();
  var scrollX = getScrollX();
  var shdobj = document.getElementById('shdwdiv');
  var imgobj = document.getElementById('imagetag');
  var bgobj = document.getElementById('bgdiv');
  var clsobj = document.getElementById('closeimg');
  var tmpimg = new Image();
  var h, w, t, l;
  var ratio = 1;

  tmpimg.onload = function() {
      if (maxw < maxh) {
        if (tmpimg.width > maxw) {
            ratio = (maxw / tmpimg.width);
        }
        if (Math.round(tmpimg.height * ratio) > maxh) {
            ratio = (maxh / tmpimg.height);
        }
      } else {
        if (tmpimg.height > maxh) {
            ratio = (maxh / tmpimg.height);
        }
        if (Math.round(tmpimg.width * ratio) > maxw) {
            ratio = (maxw / tmpimg.width);
        }
      }

      width = Math.round(tmpimg.width * ratio);
      height = Math.round(tmpimg.height * ratio);

      h = Math.round(height/2);
      w = Math.round(width/2);

      t = scrollY + (Math.round(winh/2) - h);
      l = scrollX + (Math.round(winw/2) - w);

      shdobj.style.width = width + 'px';
      shdobj.style.height = height + 'px';
      shdobj.style.position = 'absolute';
      shdobj.style.top = t + 8 + 'px';
      shdobj.style.left = l + 8 + 'px';
      shdobj.style.backgroundColor = '#3C3C3C';
      shdobj.style.zIndex = 90;

      bgobj.style.width = width + 'px';
      bgobj.style.height = height + 'px';
      bgobj.style.position = 'absolute';
      bgobj.style.top = t + 'px';
      bgobj.style.left = l + 'px';
      bgobj.style.backgroundColor = '#F0F0F0';
      bgobj.style.zIndex = 91;

      imgobj.src = filename;
      imgobj.width = width;
      imgobj.height = height;
      imgobj.style.position = 'absolute';
      imgobj.style.top = t + 'px';
      imgobj.style.left = l + 'px';
      imgobj.style.border = '1px solid black';
      imgobj.style.zIndex = 92;

      clsobj.style.position = 'absolute';
      clsobj.style.top = t - 12 + 'px';
      clsobj.style.left = l + width - 12 + 'px';
      clsobj.style.zIndex = 93;

      imgobj.style.display = 'block';
      shdobj.style.display = 'block';
      clsobj.style.display = 'block';
      bgobj.style.display = 'block';
  }

  if (!filename) {
      imgobj.style.display = 'none';
      shdobj.style.display = 'none';
      clsobj.style.display = 'none';
      bgobj.style.display = 'none';
  } else {
      tmpimg.src = filename;
  }
}

function ShowPopup(filename,title,width,height) {
  var x = (screen.width/2)-(width/2);
  var y = (screen.height/2)-(height/2);
  myWindow = window.open(filename,"popupwin","width=" + width + ",height=" + height + ",top=" + y + ",left=" + x + ",screenX=0,screenY=0");
  myWindow.document.open();
  myWindow.document.write("<html><head><title>" + title + "</title></head><body><div class=\"centeralign\"><iframe src=\"" + filename + "\" width=" + (width-30) + " height=" + (height-30) + " frameborder=no></iframe></div></body></html>");
  myWindow.document.close();
  if (!myWindow.opener) myWindow.opener = self;
}

function getScrollY() {
    if (document.body.scrollTop == 0) {
      if (window.pageYOffset) {
        return window.pageYOffset;
      } else {
        return (document.body.parentElement) ? document.body.parentElement.scrollTop : 0;
      }
    } else {
        return document.body.scrollTop;
    }
}

function getScrollX() {
    if (document.body.scrollLeft == 0) {
      if (window.pageXOffset) {
        return window.pageXOffset;
      } else {
        return (document.body.parentElement) ? document.body.parentElement.scrollLeft : 0;
      }
    } else {
        return document.body.scrollLeft;
    }
}

function CenterDiv(divid, width, height, color) {
  var winw = document.documentElement.clientWidth;
  var winh = document.documentElement.clientHeight;
  var maxw = Math.round(winw * 0.8);
  var maxh = Math.round(winh * 0.8);
  var scrollY = getScrollY();
  var scrollX = getScrollX();
  var divobj = document.getElementById(divid);
  var h, w, t, l;
  var ratio = 1;

  if (maxw < maxh) {
    if (width > maxw) {
        ratio = (maxw / width);
    }
    if (Math.round(height * ratio) > maxh) {
        ratio = (maxh / height);
    }
  } else {
    if (height > maxh) {
        ratio = (maxh / height);
    }
    if (Math.round(width * ratio) > maxw) {
        ratio = (maxw / width);
    }
  }

  width = Math.round(width * ratio);
  height = Math.round(height * ratio);

  h = Math.round(height/2);
  w = Math.round(width/2);

  t = scrollY + (Math.round(winh/2) - h);
  l = scrollX + (Math.round(winw/2) - w);

  divobj.style.width = width + 'px';
  divobj.style.height = height + 'px';
  divobj.style.position = 'absolute';
  divobj.style.top = t + 'px';
  divobj.style.left = l + 'px';
  divobj.style.zIndex = 89;

  if (color) { divobj.style.backgroundColor = color; }
}

function ShowPopupHint(msg, src, width, height, bgcolor, bordercolor) {
  var scrollY = getScrollY();
  var scrollX = getScrollX();
  var hintobj = document.getElementById('popuphint');

  if (hintobj) {
      if (msg) {
        hintobj.style.position = 'absolute';
        hintobj.style.width = width + 'px';
        hintobj.style.border = '1px solid ' + bordercolor;
        hintobj.style.backgroundColor = bgcolor;
        hintobj.style.zIndex = 92;
        hintobj.style.fontFamily = 'arial, sanserif';
        hintobj.style.fontSize = '8pt';
        hintobj.style.fontColor = 'black';
        hintobj.style.padding = '10px';

        hintobj.innerHTML = msg;
        hintobj.style.display = 'block';

        pos = findPos(src);
  	    theLeft = pos[0] + 25;
        theTop = pos[1] - Math.floor(hintobj.offsetHeight / 2);
        hintobj.style.left = theLeft + 'px' ;
        hintobj.style.top = theTop + 'px' ;
      }
  }
}

function HidePopupHint() {
  var hintobj = document.getElementById('popuphint');

  if (hintobj) {
      hintobj.style.display = 'none';
  }
}

function findPos(obj) {
  var curleft = curtop = 0;

  if (obj.offsetParent) {
	curleft = obj.offsetLeft
	curtop = obj.offsetTop
	while (obj = obj.offsetParent) {
		curleft += obj.offsetLeft
		curtop += obj.offsetTop
	}
  }

  return [curleft,curtop];
}


function myVoid() {;}

