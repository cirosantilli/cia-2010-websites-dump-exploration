if (document.images) {
	pic1 = new Image(24,24); 
	pic1.src = "http://d9projects.com/images/loading.gif"; 
}

hash = '';
getHash = function() {
    index = location.href.indexOf('#');
    return (index == -1 ? '' : location.href.substr(index + 1));
}
hashpoll = function() {
    newHash = getHash();
    if (newHash != hash) {
        hash = newHash;
        atp(hash.substr(1), true);
    }
}
if (getHash().substr(0,1) == "!") window.location.replace(getHash().substr(1));
setInterval(hashpoll, 50);

function atp(url, dontchange) {
	if (typeof(request) != "undefined") {
		if (request.readyState < 4) {
			request.onreadystatechange = function () {};
		}
	}
	request = new XMLHttpRequest();
	if (request == null)
		return true;
	ajaxurl = url.substr(url.indexOf('com/')+3);
	h = document.getElementById('Main').offsetHeight;
	h2 = Math.floor((h-82)/2); // 49 (height of loading box) + 33 (a rest to make it fit, could be 2*16 padding, but wtf about that last pixel?!) = 82
	document.getElementById("Main").innerHTML = '<div id="loadingajax" style="width: 200px; margin: '+h2+'px auto; text-align: center;"><img style="" alt="" src="/images/loading.gif"><br>&nbsp;&nbsp;&nbsp;Loading page...</div>';
	document.getElementById('Main').style.height = h+'px';
	request.onreadystatechange = function () {
		if (request.readyState == 4) {
			if (request.status == 200) {
				document.getElementById('Main').style.height = '';
				document.getElementById("OuterMain").innerHTML = request.responseText;
				if (dontchange == null)
					hash = location.hash = "!" + ajaxurl;
			} else
				document.getElementById("loadingajax").innerHTML = "Failed to retrieve content!";
		}
	}
	request.open("GET", url + "?ajax", true);
	request.send(null);
	return false;
} // AjaxThisPage(href)