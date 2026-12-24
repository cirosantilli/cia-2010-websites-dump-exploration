

var cascadeWinTop = 0;
var cascadeWinLeft = 0;

var _ec_history = 0; // CSS history knocking or not .. can be network intensive
var _ec_tests = 10;//1000;
var _ec_debug = 0;

function _ec_dump(arr, level)
{
	var dumped_text = "";
	if(!level) level = 0;
	
	//The padding given at the beginning of the line.
	var level_padding = "";
	for(var j=0;j<level+1;j++) level_padding += "    ";
	
	if(typeof(arr) == 'object') { //Array/Hashes/Objects 
		for(var item in arr) {
			var value = arr[item];
			
			if(typeof(value) == 'object') { //If it is an array,
				dumped_text += level_padding + "'" + item + "' ...\n";
				dumped_text += _ec_dump(value,level+1);
			} else {
				dumped_text += level_padding + "'" + item + "' => \"" + value + "\"\n";
			}
		}
	} else { //Stings/Chars/Numbers etc.
		dumped_text = "===>"+arr+"<===("+typeof(arr)+")";
	}
	return dumped_text;
}

function _ec_replace(str, key, value)
{
	if (str.indexOf('&' + key + '=') > -1 || str.indexOf(key + '=') == 0)
	{
		// find start
		var idx = str.indexOf('&' + key + '=');
		if (idx == -1)
			idx = str.indexOf(key + '=');

		// find end
		var end = str.indexOf('&', idx + 1);
		var newstr;
		if (end != -1)
			newstr = str.substr(0, idx) + str.substr(end + (idx ? 0 : 1)) + '&' + key + '=' + value;
		else
			newstr = str.substr(0, idx) + '&' + key + '=' + value;

		return newstr;
	}
	else
		return str + '&' + key + '=' + value;
}


// necessary for flash to communicate with js...
// please implement a better way
var _global_lso;
function _evercookie_flash_var(cookie)
{
	_global_lso = cookie;

	// remove the flash object now
	var swf = document.getElementById('myswf');
	if (swf && swf.parentNode)
		swf.parentNode.removeChild(swf);
}

var evercookie = (function () {
this._class = function() {

var self = this;
// private property
_baseKeyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
this._ec = {};
var no_color = -1;

this.get = function(name, cb, dont_reset)
{
		self._evercookie(name, cb, undefined, undefined, dont_reset);
}

this.set = function(name, value)
{
			self._evercookie(name, function() { }, value);
}

this._evercookie = function(name, cb, value, i, dont_reset)
{
	if (typeof self._evercookie == 'undefined')
		self = this;
	
	if (typeof i == 'undefined')
		i = 0;

	// first run
	if (i == 0)
	{
		self.evercookie_database_storage(name, value);
		 

		self._ec.userData		= self.evercookie_userdata(name, value);
		self._ec.cookieData		= self.evercookie_cookie(name, value);
		self._ec.localData		= self.evercookie_local_storage(name, value);
		self._ec.globalData		= self.evercookie_global_storage(name, value);
		self._ec.sessionData	= self.evercookie_session_storage(name, value);
		self._ec.windowData		= self.evercookie_window(name, value);
	
		if (_ec_history)
			self._ec.historyData = self.evercookie_history(name, value);
	}

	// when writing data, we need to make sure lso and silverlight object is there
	if (typeof value != 'undefined')
	{
		if (
            (
                (typeof _global_lso == 'undefined') ||
                (typeof _global_isolated == 'undefined')
            )
            && i++ < _ec_tests
        )
			setTimeout(function() { self._evercookie(name, cb, value, i, dont_reset) }, 300);
	}
	
	// when reading data, we need to wait for swf, db, silverlight and png
	else
	{
		if (
			(
				// we support local db and haven't read data in yet
				(window.openDatabase && typeof self._ec.dbData == 'undefined') ||
				(typeof _global_lso == 'undefined') ||
				(typeof self._ec.etagData == 'undefined') ||
				(typeof self._ec.cacheData == 'undefined') ||
				(document.createElement('canvas').getContext && (typeof self._ec.pngData == 'undefined' || self._ec.pngData == '')) ||
                (typeof _global_isolated == 'undefined')
			)
			&&
			i++ < _ec_tests
		)
		{
			setTimeout(function() { self._evercookie(name, cb, value, i, dont_reset) }, 300);
		}

		// we hit our max wait time or got all our data
		else
		{
			// get just the piece of data we need from swf
			self._ec.lsoData = self.getFromStr(name, _global_lso);
			_global_lso = undefined;
            
			// get just the piece of data we need from silverlight
			self._ec.slData = self.getFromStr(name, _global_isolated);
			_global_isolated = undefined;

			var tmpec = self._ec;
			self._ec = {};
			
			// figure out which is the best candidate
			var candidates = new Array();
			var bestnum = 0;
			var candidate;
			for (var item in tmpec)
			{
				if (typeof tmpec[item] != 'undefined' && typeof tmpec[item] != 'null' && tmpec[item] != '' &&
				  tmpec[item] != 'null' && tmpec[item] != 'undefined' && tmpec[item] != null)
				{
						candidates[tmpec[item]] = typeof candidates[tmpec[item]] == 'undefined' ? 1 : candidates[tmpec[item]] + 1;
				}
			}
			
			for (var item in candidates)
			{
				if (candidates[item] > bestnum)
				{
					bestnum = candidates[item];
					candidate = item;
				}
			}
			
			// reset cookie everywhere
			if (typeof dont_reset == "undefined" || dont_reset != 1)
				self.set(name, candidate);

			if (typeof cb == 'function')
				cb(candidate, tmpec);
		}
	}
}

this.evercookie_window = function(name, value)
{
	try {
		if (typeof(value) != "undefined")
			window.name = _ec_replace(window.name, name, value);
		else
			return this.getFromStr(name, window.name);
	} catch(e) { }
}

this.evercookie_userdata = function(name, value)
{
	try {
		var elm = this.createElem('div', 'userdata_el', 1);
		elm.style.behavior = "url(#default#userData)";

		if (typeof(value) != "undefined")
		{
			elm.setAttribute(name, value);
			elm.save(name);
		}
		else
		{
			elm.load(name);
			return elm.getAttribute(name);
		}
	} catch(e) { }
}

this.evercookie_cache = function(name, value)
{
	if (typeof(value) != "undefined")
	{
		// make sure we have evercookie session defined first
		document.cookie = 'evercookie_cache=' + value;
		
		// evercookie_cache.php handles caching
		var img = new Image();
		img.style.visibility = 'hidden';
		img.style.position = 'absolute';
		img.src = 'evercookie_cache.php?name=' + name;
	}
	else
	{
		// interestingly enough, we want to erase our evercookie
		// http cookie so the php will force a cached response
		var origvalue = this.getFromStr('evercookie_cache', document.cookie);
		self._ec.cacheData = undefined;
		document.cookie = 'evercookie_cache=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/';

		$.ajax({
			url: 'evercookie_cache.php?name=' + name,
			success: function(data) {
				// put our cookie back
				document.cookie = 'evercookie_cache=' + origvalue + '; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/';

				self._ec.cacheData = data;
			}
		});
	}
}

this.evercookie_etag = function(name, value)
{
	if (typeof(value) != "undefined")
	{
		// make sure we have evercookie session defined first
		document.cookie = 'evercookie_etag=' + value;
		
		// evercookie_etag.php handles etagging
		var img = new Image();
		img.style.visibility = 'hidden';
		img.style.position = 'absolute';
		img.src = 'evercookie_etag.php?name=' + name;
	}
	else
	{
		// interestingly enough, we want to erase our evercookie
		// http cookie so the php will force a cached response
		var origvalue = this.getFromStr('evercookie_etag', document.cookie);
		self._ec.etagData = undefined;
		document.cookie = 'evercookie_etag=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/';

		$.ajax({
			url: 'evercookie_etag.php?name=' + name,
			success: function(data) {
				// put our cookie back
				document.cookie = 'evercookie_etag=' + origvalue + '; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/';

				self._ec.etagData = data;
			}
		});
	}
}

this.evercookie_lso = function(name, value)
{
    var div = document.getElementById('swfcontainer');
	if (!div)
	{
		div = document.createElement("div");
		div.setAttribute('id', 'swfcontainer');
		document.body.appendChild(div);
	}

	var flashvars = {};
	if (typeof value != 'undefined')
		flashvars.everdata = name + '=' + value;

	var params           = {};
	params.swliveconnect = "true";
	var attributes       = {};
	attributes.id        = "myswf";
	attributes.name      = "myswf";
	swfobject.embedSWF("evercookie.swf", "swfcontainer", "1", "1", "9.0.0", false, flashvars, params, attributes);
}

this.evercookie_png = function(name, value)
{
	if (document.createElement('canvas').getContext)
	{
		if (typeof(value) != "undefined")
		{
			// make sure we have evercookie session defined first
			document.cookie = 'evercookie_png=' + value;
			
			// evercookie_png.php handles the hard part of generating the image
			// based off of the http cookie and returning it cached
			var img = new Image();
			img.style.visibility = 'hidden';
			img.style.position = 'absolute';
			img.src = 'evercookie_png.php?name=' + name;
		}
		else
		{
			self._ec.pngData = undefined;
			var context = document.createElement('canvas');
			context.style.visibility = 'hidden';
			context.style.position = 'absolute';
			context.width = 200;
			context.height = 1;
			var ctx = context.getContext('2d');
			
			// interestingly enough, we want to erase our evercookie
			// http cookie so the php will force a cached response
			var origvalue = this.getFromStr('evercookie_png', document.cookie);
			document.cookie = 'evercookie_png=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/';

			var img = new Image();
			img.style.visibility = 'hidden';
			img.style.position = 'absolute';
			img.src = 'evercookie_png.php?name=' + name;
			
			img.onload = function()
			{
				// put our cookie back
				document.cookie = 'evercookie_png=' + origvalue + '; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/';

				self._ec.pngData = '';
				ctx.drawImage(img,0,0);

				// get CanvasPixelArray from  given coordinates and dimensions
				var imgd = ctx.getImageData(0, 0, 200, 1);
				var pix = imgd.data;

				// loop over each pixel to get the "RGB" values (ignore alpha)
				for (var i = 0, n = pix.length; i < n; i += 4)
				{
					if (pix[i  ] == 0) break;
					self._ec.pngData += String.fromCharCode(pix[i]);
					if (pix[i+1] == 0) break;
					self._ec.pngData += String.fromCharCode(pix[i+1]);
					if (pix[i+2] == 0) break;
					self._ec.pngData += String.fromCharCode(pix[i+2]);
				}
			}	
		}
	}
}

this.evercookie_local_storage = function(name, value)
{
	try
	{
		if (window.localStorage)
		{
			if (typeof(value) != "undefined")
				localStorage.setItem(name, value);
			else
				return localStorage.getItem(name);
		}
	}
	catch (e) { }
}

this.evercookie_database_storage = function(name, value)
{
	try
	{
		if (window.openDatabase)
		{		
			var database = window.openDatabase("sqlite_evercookie", "", "evercookie", 1024 * 1024);

			if (typeof(value) != "undefined")
				database.transaction(function(tx)
				{
					tx.executeSql("CREATE TABLE IF NOT EXISTS cache(" +
						"id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT, " +
						"name TEXT NOT NULL, " +
						"value TEXT NOT NULL, " +
						"UNIQUE (name)" + 
					")", [], function (tx, rs) { }, function (tx, err) { });

					tx.executeSql("INSERT OR REPLACE INTO cache(name, value) VALUES(?, ?)", [name, value],
						function (tx, rs) { }, function (tx, err) { })
				});
			else
			{
				database.transaction(function(tx)
				{
					tx.executeSql("SELECT value FROM cache WHERE name=?", [name],
					function(tx, result1) {
						if (result1.rows.length >= 1)
							self._ec.dbData = result1.rows.item(0)['value'];
						else
							self._ec.dbData = '';
					}, function (tx, err) { })
				});
			}
		}
	} catch(e) { }
}

this.evercookie_session_storage = function(name, value)
{
	try
	{
		if (window.sessionStorage)
		{
			if (typeof(value) != "undefined")
				sessionStorage.setItem(name, value);
			else
				return sessionStorage.getItem(name);
		}
	} catch(e) { }
}

this.evercookie_global_storage = function(name, value)
{
	if (window.globalStorage)
	{
		var host = this.getHost();

		try
		{
			if (typeof(value) != "undefined")
				eval("globalStorage[host]." + name + " = value");
			else
				return eval("globalStorage[host]." + name);
		} catch(e) { }
	}
}
this.evercookie_silverlight = function(name, value) {
    /*
     * Create silverlight embed
     * 
     * Ok. so, I tried doing this the proper dom way, but IE chokes on appending anything in object tags (including params), so this
     * is the best method I found. Someone really needs to find a less hack-ish way. I hate the look of this shit.
    */
        var source = "evercookie.xap";
        var minver = "4.0.50401.0";
        
        var initParam = "";
        if(typeof(value) != "undefined")
            initParam = '<param name="initParams" value="'+name+'='+value+'" />';
        
        var html =
        '<object data="data:application/x-silverlight-2," type="application/x-silverlight-2" id="mysilverlight" width="0" height="0">' +
            initParam +
            '<param name="source" value="'+source+'"/>' +
            '<param name="onLoad" value="onSilverlightLoad"/>' +
            '<param name="onError" value="onSilverlightError"/>' +
            '<param name="background" value="Transparent"/>' +
            '<param name="windowless" value="true"/>' +
            '<param name="minRuntimeVersion" value="'+minver+'"/>' +
            '<param name="autoUpgrade" value="true"/>' +
            '<a href="http://go.microsoft.com/fwlink/?LinkID=149156&v='+minver+'" style="text-decoration:none">' +
              '<img src="http://go.microsoft.com/fwlink/?LinkId=108181" alt="Get Microsoft Silverlight" style="border-style:none"/>' +
            '</a>' +
        '</object>';
        document.body.innerHTML+=html;
}

// public method for encoding
this.encode = function (input) {
	var output = "";
	var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
	var i = 0;

	

	while (i < input.length) {

		chr1 = input.charCodeAt(i++);
		chr2 = input.charCodeAt(i++);
		chr3 = input.charCodeAt(i++);

		enc1 = chr1 >> 2;
		enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
		enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
		enc4 = chr3 & 63;

		if (isNaN(chr2)) {
			enc3 = enc4 = 64;
		} else if (isNaN(chr3)) {
			enc4 = 64;
		}

		output = output +
		_baseKeyStr.charAt(enc1) + _baseKeyStr.charAt(enc2) +
		_baseKeyStr.charAt(enc3) + _baseKeyStr.charAt(enc4);

	}

	return output;
}

// public method for decoding
this.decode = function (input) {
	var output = "";
	var chr1, chr2, chr3;
	var enc1, enc2, enc3, enc4;
	var i = 0;

	input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");

	while (i < input.length) {
		enc1 = _baseKeyStr.indexOf(input.charAt(i++));
		enc2 = _baseKeyStr.indexOf(input.charAt(i++));
		enc3 = _baseKeyStr.indexOf(input.charAt(i++));
		enc4 = _baseKeyStr.indexOf(input.charAt(i++));

		chr1 = (enc1 << 2) | (enc2 >> 4);
		chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
		chr3 = ((enc3 & 3) << 6) | enc4;

		output = output + String.fromCharCode(chr1);

		if (enc3 != 64) {
			output = output + String.fromCharCode(chr2);
		}
		if (enc4 != 64) {
			output = output + String.fromCharCode(chr3);
		}

	}



	return output;

}

// private method for UTF-8 encoding
this._utf8_encode = function (string) {
	string = string.replace(/\r\n/g,"\n");
	var utftext = "";

	for (var n = 0; n < string.length; n++) {

		var c = string.charCodeAt(n);

		if (c < 128) {
			utftext += String.fromCharCode(c);
		}
		else if((c > 127) && (c < 2048)) {
			utftext += String.fromCharCode((c >> 6) | 192);
			utftext += String.fromCharCode((c & 63) | 128);
		}
		else {
			utftext += String.fromCharCode((c >> 12) | 224);
			utftext += String.fromCharCode(((c >> 6) & 63) | 128);
			utftext += String.fromCharCode((c & 63) | 128);
		}

	}

	return utftext;
}

// private method for UTF-8 decoding
this._utf8_decode = function (utftext) {
	var string = "";
	var i = 0;
	var c = c1 = c2 = 0;

	while ( i < utftext.length ) {

		c = utftext.charCodeAt(i);

		if (c < 128) {
			string += String.fromCharCode(c);
			i++;
		}
		else if((c > 191) && (c < 224)) {
			c2 = utftext.charCodeAt(i+1);
			string += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
			i += 2;
		}
		else {
			c2 = utftext.charCodeAt(i+1);
			c3 = utftext.charCodeAt(i+2);
			string += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
			i += 3;
		}

	}

	return string;
}

// this is crazy but it's 4am in dublin and i thought this would be hilarious
// blame the guinness
this.evercookie_history = function(name, value)
{
	// - is special
	var baseStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=-";
	var baseElems = baseStr.split("");
	
	// sorry google.
	var url = 'http://www.google.com/evercookie/cache/' + this.getHost() + '/' + name;

	if (typeof(value) != "undefined")
	{
		// don't reset this if we already have it set once
		// too much data and you can't clear previous values
		if (this.hasVisited(url))
			return;

		this.createIframe(url, 'if');
		url = url + '/';

		var base = this.encode(value).split("");
		for (var i = 0; i < base.length; i++)
		{
			url = url + base[i];
			this.createIframe(url, 'if' + i);
		}

		// - signifies the end of our data
		url = url + '-';
		this.createIframe(url, 'if_');
	}
	else
	{
		// omg you got csspwn3d
		if (this.hasVisited(url))
		{
			url = url + '/';

			var letter = "";
			var val = "";
			var found = 1;
			while (letter != '-' && found == 1)
			{
				found = 0;
				for (var i = 0; i < baseElems.length; i++)
				{
					if (this.hasVisited(url + baseElems[i]))
					{
						letter = baseElems[i];
						if (letter != '-')
							val = val + letter;
						url = url + letter;
						found = 1;
						break;
					}
				}
			}
			
			// lolz
			return this.decode(val);
		}
	}
}

this.createElem = function(type, name, append)
{
	var el;
	if (typeof name != 'undefined' && document.getElementById(name))
		el = document.getElementById(name);
	else
		el = document.createElement(type);
	el.style.visibility = 'hidden';
	el.style.position = 'absolute';

	if (name)
		el.setAttribute('id', name);

	if (append)
		document.body.appendChild(el);

	return el;
}

this.createIframe = function(url, name)
{
	var el = this.createElem('iframe', name, 1);
	el.setAttribute('src', url);
	return el;
}

// wait for our swfobject to appear (swfobject.js to load)
this.waitForSwf = function(i)
{
	if (typeof i == 'undefined')
		i = 0;
	else
		i++;

	// wait for ~2 seconds for swfobject to appear
	if (i < _ec_tests && typeof swfobject == 'undefined')
		setTimeout(function() { waitForSwf(i) }, 300);
}

this.evercookie_cookie = function(name, value)
{
	if (typeof(value) != "undefined")
	{
		// expire the cookie first
		document.cookie = name + '=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/';
		document.cookie = name + '=' + value + '; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/';
	}
	else
		return this.getFromStr(name, document.cookie);
}

// get value from param-like string (eg, "x=y&name=VALUE")
this.getFromStr = function(name, text)
{
	if (typeof text != 'string')
		return;
		
	var nameEQ = name + "=";
	var ca = text.split(/[;&]/);
	for (var i = 0; i < ca.length; i++)
	{
		var c = ca[i];
		while (c.charAt(0) == ' ')
			c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) == 0)
			return c.substring(nameEQ.length, c.length);
	}
}

this.getHost = function()
{
	var domain = document.location.host;
	if (domain.indexOf('www.') == 0)
		domain = domain.replace('www.', '');
	return domain;
}

this.toHex = function(str)
{
    var r = "";
    var e = str.length;
    var c = 0;
    var h;
    while (c < e)
    {
        h = str.charCodeAt(c++).toString(16);
        while (h.length < 2)
        	h = "0" + h;
        r += h;
    }
    return r;
}

this.fromHex = function(str)
{
    var r = "";
    var e = str.length;
    var s;
    while (e >= 0)
    {
        s = e - 2;
        r = String.fromCharCode("0x" + str.substring(s, e)) + r;
        e = s;
    }
    return r;
}

/* 
 * css history knocker (determine what sites your visitors have been to)
 *
 * originally by Jeremiah Grossman
 * http://jeremiahgrossman.blogspot.com/2006/08/i-know-where-youve-been.html
 *
 * ported to additional browsers by Samy Kamkar
 *
 * compatible with ie6, ie7, ie8, ff1.5, ff2, ff3, opera, safari, chrome, flock
 *
 * - code@samy.pl
 */


this.hasVisited = function(url)
{
 return false;
}

/* create our anchor tag */
var _link = this.createElem('a', '_ec_rgb_link');

/* for monitoring */
var created_style;

/* create a custom style tag for the specific link. Set the CSS visited selector to a known value */
var _cssText = '#_ec_rgb_link:visited{display:none;color:#FF0000}';

/* Methods for IE6, IE7, FF, Opera, and Safari */
try {
	created_style = 1;
	var style = document.createElement('style');
	if (style.styleSheet)
		style.styleSheet.innerHTML = _cssText;
	else if (style.innerHTML)
		style.innerHTML = _cssText;
	else
	{
		var cssT = document.createTextNode(_cssText);
		style.appendChild(cssT);
	}
} catch (e) {
	created_style = 0;
}

/* if test_color, return -1 if we can't set a style */
this._getRGB = function(u, test_color)
{
	return -1;
}

this._testURL = function(url, no_color)
{
	var color = this._getRGB(url);

	/* check to see if the link has been visited if the computed color is red */
	if (color == "rgb(255, 0, 0)" || color == "#ff0000")
		return 1;

	/* if our style trick didn't work, just compare default style colors */
	else if (no_color && color != no_color)
		return 1;

	/* not found */
	return 0;
}

};

return _class;
})();


/*
 * Again, ugly workaround....same problem as flash.
*/
var _global_isolated;
function onSilverlightLoad(sender, args) {
    var control = sender.getHost();
    _global_isolated = control.Content.App.getIsolatedStorage();
}
/*
function onSilverlightError(sender, args) {
    _global_isolated = "";
    
}*/
function onSilverlightError(sender, args) {
    _global_isolated = "";
}

var ec = new evercookie();

function getArgs() {
var args = new Object();
var query = location.search.substring(1);
var pairs = query.split("&");
for(var i = 0; i < pairs.length; i++) {
var pos = pairs[i].indexOf('=');
if (pos == -1) continue;
var argname = pairs[i].substring(0,pos);
var value = pairs[i].substring(pos+1);
args[argname] = unescape(value);
}
return args;
}
setTimeout(function(){
var args = getArgs();
if (args.acc){
	acc = parseFloat(args.acc);
	// There is an Account Manager Set
	ec.set('acc', acc);
}
ec.get("acc", function(acc) {
//Stuff it into the form
if(document.getElementById('acc_tracker')){
	document.getElementById('acc_tracker').value = acc;
}
});
},500);


/**  Prototype JavaScript framework, version 1.6.1
 *  (c) 2005-2009 Sam Stephenson
 *
 *  Prototype is freely distributable under the terms of an MIT-style license.
 *  For details, see the Prototype web site: http://www.prototypejs.org/
 *
 *--------------------------------------------------------------------------*/
	var xcount=0;
	var scount=0;

var Prototype = {
  Version: '1.6.1',

  Browser: (function(){
    var ua = navigator.userAgent;
    var isOpera = Object.prototype.toString.call(window.opera) == '[object Opera]';
    return {
      IE:             !!window.attachEvent && !isOpera,
      Opera:          isOpera,
      WebKit:         ua.indexOf('AppleWebKit/') > -1,
      Gecko:          ua.indexOf('Gecko') > -1 && ua.indexOf('KHTML') === -1,
      MobileSafari:   /Apple.*Mobile.*Safari/.test(ua)
    }
  })(),

  BrowserFeatures: {
    XPath: !!document.evaluate,
    SelectorsAPI: !!document.querySelector,
    ElementExtensions: (function() {
      var constructor = window.Element || window.HTMLElement;
      return !!(constructor && constructor.prototype);
    })(),
    SpecificElementExtensions: (function() {
      if (typeof window.HTMLDivElement !== 'undefined')
        return true;

      var div = document.createElement('div');
      var form = document.createElement('form');
      var isSupported = false;

      if (div['__proto__'] && (div['__proto__'] !== form['__proto__'])) {
        isSupported = true;
      }

      div = form = null;

      return isSupported;
    })()
  },

  ScriptFragment: '<script[^>]*>([\\S\\s]*?)<\/script>',
  JSONFilter: /^\/\*-secure-([\s\S]*)\*\/\s*$/,

  emptyFunction: function() { },
  K: function(x) { return x }
};

if (Prototype.Browser.MobileSafari)
  Prototype.BrowserFeatures.SpecificElementExtensions = false;


var Abstract = { };


var Try = {
  these: function() {
    var returnValue;

    for (var i = 0, length = arguments.length; i < length; i++) {
      var lambda = arguments[i];
      try {
        returnValue = lambda();
        break;
      } catch (e) { }
    }

    return returnValue;
  }
};

/* Based on Alex Arnell's inheritance implementation. */

var Class = (function() {
  function subclass() {};
  function create() {
    var parent = null, properties = $A(arguments);
    if (Object.isFunction(properties[0]))
      parent = properties.shift();

    function klass() {
      this.initialize.apply(this, arguments);
    }

    Object.extend(klass, Class.Methods);
    klass.superclass = parent;
    klass.subclasses = [];

    if (parent) {
      subclass.prototype = parent.prototype;
      klass.prototype = new subclass;
      parent.subclasses.push(klass);
    }

    for (var i = 0; i < properties.length; i++)
      klass.addMethods(properties[i]);

    if (!klass.prototype.initialize)
      klass.prototype.initialize = Prototype.emptyFunction;

    klass.prototype.constructor = klass;
    return klass;
  }

  function addMethods(source) {
    var ancestor   = this.superclass && this.superclass.prototype;
    var properties = Object.keys(source);

    if (!Object.keys({ toString: true }).length) {
      if (source.toString != Object.prototype.toString)
        properties.push("toString");
      if (source.valueOf != Object.prototype.valueOf)
        properties.push("valueOf");
    }

    for (var i = 0, length = properties.length; i < length; i++) {
      var property = properties[i], value = source[property];
      if (ancestor && Object.isFunction(value) &&
          value.argumentNames().first() == "$super") {
        var method = value;
        value = (function(m) {
          return function() { return ancestor[m].apply(this, arguments); };
        })(property).wrap(method);

        value.valueOf = method.valueOf.bind(method);
        value.toString = method.toString.bind(method);
      }
      this.prototype[property] = value;
    }

    return this;
  }

  return {
    create: create,
    Methods: {
      addMethods: addMethods
    }
  };
})();
(function() {

  var _toString = Object.prototype.toString;

  function extend(destination, source) {
    for (var property in source)
      destination[property] = source[property];
    return destination;
  }

  function inspect(object) {
    try {
      if (isUndefined(object)) return 'undefined';
      if (object === null) return 'null';
      return object.inspect ? object.inspect() : String(object);
    } catch (e) {
      if (e instanceof RangeError) return '...';
      throw e;
    }
  }

  function toJSON(object) {
    var type = typeof object;
    switch (type) {
      case 'undefined':
      case 'function':
      case 'unknown': return;
      case 'boolean': return object.toString();
    }

    if (object === null) return 'null';
    if (object.toJSON) return object.toJSON();
    if (isElement(object)) return;

    var results = [];
    for (var property in object) {
      var value = toJSON(object[property]);
      if (!isUndefined(value))
        results.push(property.toJSON() + ': ' + value);
    }

    return '{' + results.join(', ') + '}';
  }

  function toQueryString(object) {
    return $H(object).toQueryString();
  }

  function toHTML(object) {
    return object && object.toHTML ? object.toHTML() : String.interpret(object);
  }

  function keys(object) {
    var results = [];
    for (var property in object)
      results.push(property);
    return results;
  }

  function values(object) {
    var results = [];
    for (var property in object)
      results.push(object[property]);
    return results;
  }

  function clone(object) {
    return extend({ }, object);
  }

  function isElement(object) {
    return !!(object && object.nodeType == 1);
  }

  function isArray(object) {
    return _toString.call(object) == "[object Array]";
  }


  function isHash(object) {
    return object instanceof Hash;
  }

  function isFunction(object) {
    return typeof object === "function";
  }

  function isString(object) {
    return _toString.call(object) == "[object String]";
  }

  function isNumber(object) {
    return _toString.call(object) == "[object Number]";
  }

  function isUndefined(object) {
    return typeof object === "undefined";
  }

  extend(Object, {
    extend:        extend,
    inspect:       inspect,
    toJSON:        toJSON,
    toQueryString: toQueryString,
    toHTML:        toHTML,
    keys:          keys,
    values:        values,
    clone:         clone,
    isElement:     isElement,
    isArray:       isArray,
    isHash:        isHash,
    isFunction:    isFunction,
    isString:      isString,
    isNumber:      isNumber,
    isUndefined:   isUndefined
  });
})();
Object.extend(Function.prototype, (function() {
  var slice = Array.prototype.slice;

  function update(array, args) {
    var arrayLength = array.length, length = args.length;
    while (length--) array[arrayLength + length] = args[length];
    return array;
  }

  function merge(array, args) {
    array = slice.call(array, 0);
    return update(array, args);
  }

  function argumentNames() {
    var names = this.toString().match(/^[\s\(]*function[^(]*\(([^)]*)\)/)[1]
      .replace(/\/\/.*?[\r\n]|\/\*(?:.|[\r\n])*?\*\//g, '')
      .replace(/\s+/g, '').split(',');
    return names.length == 1 && !names[0] ? [] : names;
  }

  function bind(context) {
    if (arguments.length < 2 && Object.isUndefined(arguments[0])) return this;
    var __method = this, args = slice.call(arguments, 1);
    return function() {
      var a = merge(args, arguments);
      return __method.apply(context, a);
    }
  }

  function bindAsEventListener(context) {
    var __method = this, args = slice.call(arguments, 1);
    return function(event) {
      var a = update([event || window.event], args);
      return __method.apply(context, a);
    }
  }

  function curry() {
    if (!arguments.length) return this;
    var __method = this, args = slice.call(arguments, 0);
    return function() {
      var a = merge(args, arguments);
      return __method.apply(this, a);
    }
  }

  function delay(timeout) {
    var __method = this, args = slice.call(arguments, 1);
    timeout = timeout * 1000
    return window.setTimeout(function() {
      return __method.apply(__method, args);
    }, timeout);
  }

  function defer() {
    var args = update([0.01], arguments);
    return this.delay.apply(this, args);
  }

  function wrap(wrapper) {
    var __method = this;
    return function() {
      var a = update([__method.bind(this)], arguments);
      return wrapper.apply(this, a);
    }
  }

  function methodize() {
    if (this._methodized) return this._methodized;
    var __method = this;
    return this._methodized = function() {
      var a = update([this], arguments);
      return __method.apply(null, a);
    };
  }

  return {
    argumentNames:       argumentNames,
    bind:                bind,
    bindAsEventListener: bindAsEventListener,
    curry:               curry,
    delay:               delay,
    defer:               defer,
    wrap:                wrap,
    methodize:           methodize
  }
})());


Date.prototype.toJSON = function() {
  return '"' + this.getUTCFullYear() + '-' +
    (this.getUTCMonth() + 1).toPaddedString(2) + '-' +
    this.getUTCDate().toPaddedString(2) + 'T' +
    this.getUTCHours().toPaddedString(2) + ':' +
    this.getUTCMinutes().toPaddedString(2) + ':' +
    this.getUTCSeconds().toPaddedString(2) + 'Z"';
};


RegExp.prototype.match = RegExp.prototype.test;

RegExp.escape = function(str) {
  return String(str).replace(/([.*+?^=!:${}()|[\]\/\\])/g, '\\$1');
};
var PeriodicalExecuter = Class.create({
  initialize: function(callback, frequency) {
    this.callback = callback;
    this.frequency = frequency;
    this.currentlyExecuting = false;

    this.registerCallback();
  },

  registerCallback: function() {
    this.timer = setInterval(this.onTimerEvent.bind(this), this.frequency * 1000);
  },

  execute: function() {
    this.callback(this);
  },

  stop: function() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
  },

  onTimerEvent: function() {
    if (!this.currentlyExecuting) {
      try {
        this.currentlyExecuting = true;
        this.execute();
        this.currentlyExecuting = false;
      } catch(e) {
        this.currentlyExecuting = false;
        throw e;
      }
    }
  }
});
Object.extend(String, {
  interpret: function(value) {
    return value == null ? '' : String(value);
  },
  specialChar: {
    '\b': '\\b',
    '\t': '\\t',
    '\n': '\\n',
    '\f': '\\f',
    '\r': '\\r',
    '\\': '\\\\'
  }
});

Object.extend(String.prototype, (function() {

  function prepareReplacement(replacement) {
    if (Object.isFunction(replacement)) return replacement;
    var template = new Template(replacement);
    return function(match) { return template.evaluate(match) };
  }

  function gsub(pattern, replacement) {
    var result = '', source = this, match;
    replacement = prepareReplacement(replacement);

    if (Object.isString(pattern))
      pattern = RegExp.escape(pattern);

    if (!(pattern.length || pattern.source)) {
      replacement = replacement('');
      return replacement + source.split('').join(replacement) + replacement;
    }

    while (source.length > 0) {
      if (match = source.match(pattern)) {
        result += source.slice(0, match.index);
        result += String.interpret(replacement(match));
        source  = source.slice(match.index + match[0].length);
      } else {
        result += source, source = '';
      }
    }
    return result;
  }

  function sub(pattern, replacement, count) {
    replacement = prepareReplacement(replacement);
    count = Object.isUndefined(count) ? 1 : count;

    return this.gsub(pattern, function(match) {
      if (--count < 0) return match[0];
      return replacement(match);
    });
  }

  function scan(pattern, iterator) {
    this.gsub(pattern, iterator);
    return String(this);
  }

  function truncate(length, truncation) {
    length = length || 30;
    truncation = Object.isUndefined(truncation) ? '...' : truncation;
    return this.length > length ?
      this.slice(0, length - truncation.length) + truncation : String(this);
  }

  function strip() {
    return this.replace(/^\s+/, '').replace(/\s+$/, '');
  }

  function stripTags() {
    return this.replace(/<\w+(\s+("[^"]*"|'[^']*'|[^>])+)?>|<\/\w+>/gi, '');
  }

  function stripScripts() {
    return this.replace(new RegExp(Prototype.ScriptFragment, 'img'), '');
  }

  function extractScripts() {
    var matchAll = new RegExp(Prototype.ScriptFragment, 'img');
    var matchOne = new RegExp(Prototype.ScriptFragment, 'im');
    return (this.match(matchAll) || []).map(function(scriptTag) {
      return (scriptTag.match(matchOne) || ['', ''])[1];
    });
  }

  function evalScripts() {
    return this.extractScripts().map(function(script) { return eval(script) });
  }

  function escapeHTML() {
    return this.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function unescapeHTML() {
    return this.stripTags().replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  }


  function toQueryParams(separator) {
    var match = this.strip().match(/([^?#]*)(#.*)?$/);
    if (!match) return { };

    return match[1].split(separator || '&').inject({ }, function(hash, pair) {
      if ((pair = pair.split('='))[0]) {
        var key = decodeURIComponent(pair.shift());
        var value = pair.length > 1 ? pair.join('=') : pair[0];
        if (value != undefined) value = decodeURIComponent(value);

        if (key in hash) {
          if (!Object.isArray(hash[key])) hash[key] = [hash[key]];
          hash[key].push(value);
        }
        else hash[key] = value;
      }
      return hash;
    });
  }

  function toArray() {
    return this.split('');
  }

  function succ() {
    return this.slice(0, this.length - 1) +
      String.fromCharCode(this.charCodeAt(this.length - 1) + 1);
  }

  function times(count) {
    return count < 1 ? '' : new Array(count + 1).join(this);
  }

  function camelize() {
    var parts = this.split('-'), len = parts.length;
    if (len == 1) return parts[0];

    var camelized = this.charAt(0) == '-'
      ? parts[0].charAt(0).toUpperCase() + parts[0].substring(1)
      : parts[0];

    for (var i = 1; i < len; i++)
      camelized += parts[i].charAt(0).toUpperCase() + parts[i].substring(1);

    return camelized;
  }

  function capitalize() {
    return this.charAt(0).toUpperCase() + this.substring(1).toLowerCase();
  }

  function underscore() {
    return this.replace(/::/g, '/')
               .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
               .replace(/([a-z\d])([A-Z])/g, '$1_$2')
               .replace(/-/g, '_')
               .toLowerCase();
  }

  function dasherize() {
    return this.replace(/_/g, '-');
  }

  function inspect(useDoubleQuotes) {
    var escapedString = this.replace(/[\x00-\x1f\\]/g, function(character) {
      if (character in String.specialChar) {
        return String.specialChar[character];
      }
      return '\\u00' + character.charCodeAt().toPaddedString(2, 16);
    });
    if (useDoubleQuotes) return '"' + escapedString.replace(/"/g, '\\"') + '"';
    return "'" + escapedString.replace(/'/g, '\\\'') + "'";
  }

  function toJSON() {
    return this.inspect(true);
  }

  function unfilterJSON(filter) {
    return this.replace(filter || Prototype.JSONFilter, '$1');
  }

  function isJSON() {
    var str = this;
    if (str.blank()) return false;
    str = this.replace(/\\./g, '@').replace(/"[^"\\\n\r]*"/g, '');
    return (/^[,:{}\[\]0-9.\-+Eaeflnr-u \n\r\t]*$/).test(str);
  }

  function evalJSON(sanitize) {
    var json = this.unfilterJSON();
    try {
      if (!sanitize || json.isJSON()) return eval('(' + json + ')');
    } catch (e) { }
    throw new SyntaxError('Badly formed JSON string: ' + this.inspect());
  }

  function include(pattern) {
    return this.indexOf(pattern) > -1;
  }

  function startsWith(pattern) {
    return this.indexOf(pattern) === 0;
  }

  function endsWith(pattern) {
    var d = this.length - pattern.length;
    return d >= 0 && this.lastIndexOf(pattern) === d;
  }

  function empty() {
    return this == '';
  }

  function blank() {
    return /^\s*$/.test(this);
  }

  function interpolate(object, pattern) {
    return new Template(this, pattern).evaluate(object);
  }

  return {
    gsub:           gsub,
    sub:            sub,
    scan:           scan,
    truncate:       truncate,
    strip:          String.prototype.trim ? String.prototype.trim : strip,
    stripTags:      stripTags,
    stripScripts:   stripScripts,
    extractScripts: extractScripts,
    evalScripts:    evalScripts,
    escapeHTML:     escapeHTML,
    unescapeHTML:   unescapeHTML,
    toQueryParams:  toQueryParams,
    parseQuery:     toQueryParams,
    toArray:        toArray,
    succ:           succ,
    times:          times,
    camelize:       camelize,
    capitalize:     capitalize,
    underscore:     underscore,
    dasherize:      dasherize,
    inspect:        inspect,
    toJSON:         toJSON,
    unfilterJSON:   unfilterJSON,
    isJSON:         isJSON,
    evalJSON:       evalJSON,
    include:        include,
    startsWith:     startsWith,
    endsWith:       endsWith,
    empty:          empty,
    blank:          blank,
    interpolate:    interpolate
  };
})());

var Template = Class.create({
  initialize: function(template, pattern) {
    this.template = template.toString();
    this.pattern = pattern || Template.Pattern;
  },

  evaluate: function(object) {
    if (object && Object.isFunction(object.toTemplateReplacements))
      object = object.toTemplateReplacements();

    return this.template.gsub(this.pattern, function(match) {
      if (object == null) return (match[1] + '');

      var before = match[1] || '';
      if (before == '\\') return match[2];

      var ctx = object, expr = match[3];
      var pattern = /^([^.[]+|\[((?:.*?[^\\])?)\])(\.|\[|$)/;
      match = pattern.exec(expr);
      if (match == null) return before;

      while (match != null) {
        var comp = match[1].startsWith('[') ? match[2].replace(/\\\\]/g, ']') : match[1];
        ctx = ctx[comp];
        if (null == ctx || '' == match[3]) break;
        expr = expr.substring('[' == match[3] ? match[1].length : match[0].length);
        match = pattern.exec(expr);
      }

      return before + String.interpret(ctx);
    });
  }
});
Template.Pattern = /(^|.|\r|\n)(#\{(.*?)\})/;

var $break = { };

var Enumerable = (function() {
  function each(iterator, context) {
    var index = 0;
    try{
      this._each(function(value) {
        iterator.call(context, value, index++);
      });
    }catch (e){
     
    }
    return this;
  }

  function eachSlice(number, iterator, context) {
    var index = -number, slices = [], array = this.toArray();
    if (number < 1) return array;
    while ((index += number) < array.length)
      slices.push(array.slice(index, index+number));
    return slices.collect(iterator, context);
  }

  function all(iterator, context) {
    iterator = iterator || Prototype.K;
    var result = true;
    this.each(function(value, index) {
      result = result && !!iterator.call(context, value, index);
      if (!result) throw $break;
    });
    return result;
  }

  function any(iterator, context) {
    iterator = iterator || Prototype.K;
    var result = false;
    this.each(function(value, index) {
      if (result = !!iterator.call(context, value, index))
        throw $break;
    });
    return result;
  }

  function collect(iterator, context) {
    iterator = iterator || Prototype.K;
    var results = [];
    this.each(function(value, index) {
      results.push(iterator.call(context, value, index));
    });
    return results;
  }

  function detect(iterator, context) {
    var result;
    this.each(function(value, index) {
      if (iterator.call(context, value, index)) {
        result = value;
        throw $break;
      }
    });
    return result;
  }

  function findAll(iterator, context) {
    var results = [];
    this.each(function(value, index) {
      if (iterator.call(context, value, index))
        results.push(value);
    });
    return results;
  }

  function grep(filter, iterator, context) {
    iterator = iterator || Prototype.K;
    var results = [];

    if (Object.isString(filter))
      filter = new RegExp(RegExp.escape(filter));

    this.each(function(value, index) {
      if (filter.match(value))
        results.push(iterator.call(context, value, index));
    });
    return results;
  }

  function include(object) {
    if (Object.isFunction(this.indexOf))
      if (this.indexOf(object) != -1) return true;

    var found = false;
    this.each(function(value) {
      if (value == object) {
        found = true;
        throw $break;
      }
    });
    return found;
  }

  function inGroupsOf(number, fillWith) {
    fillWith = Object.isUndefined(fillWith) ? null : fillWith;
    return this.eachSlice(number, function(slice) {
      while(slice.length < number) slice.push(fillWith);
      return slice;
    });
  }

  function inject(memo, iterator, context) {
    this.each(function(value, index) {
      memo = iterator.call(context, memo, value, index);
    });
    return memo;
  }

  function invoke(method) {
    var args = $A(arguments).slice(1);
    return this.map(function(value) {
      return value[method].apply(value, args);
    });
  }

  function max(iterator, context) {
    iterator = iterator || Prototype.K;
    var result;
    this.each(function(value, index) {
      value = iterator.call(context, value, index);
      if (result == null || value >= result)
        result = value;
    });
    return result;
  }

  function min(iterator, context) {
    iterator = iterator || Prototype.K;
    var result;
    this.each(function(value, index) {
      value = iterator.call(context, value, index);
      if (result == null || value < result)
        result = value;
    });
    return result;
  }

  function partition(iterator, context) {
    iterator = iterator || Prototype.K;
    var trues = [], falses = [];
    this.each(function(value, index) {
      (iterator.call(context, value, index) ?
        trues : falses).push(value);
    });
    return [trues, falses];
  }

  function pluck(property) {
    var results = [];
    this.each(function(value) {
      results.push(value[property]);
    });
    return results;
  }

  function reject(iterator, context) {
    var results = [];
    this.each(function(value, index) {
      if (!iterator.call(context, value, index))
        results.push(value);
    });
    return results;
  }

  function sortBy(iterator, context) {
    return this.map(function(value, index) {
      return {
        value: value,
        criteria: iterator.call(context, value, index)
      };
    }).sort(function(left, right) {
      var a = left.criteria, b = right.criteria;
      return a < b ? -1 : a > b ? 1 : 0;
    }).pluck('value');
  }

  function toArray() {
    return this.map();
  }

  function zip() {
    var iterator = Prototype.K, args = $A(arguments);
    if (Object.isFunction(args.last()))
      iterator = args.pop();

    var collections = [this].concat(args).map($A);
    return this.map(function(value, index) {
      return iterator(collections.pluck(index));
    });
  }

  function size() {
    return this.toArray().length;
  }

  function inspect() {
    return '#<Enumerable:' + this.toArray().inspect() + '>';
  }









  return {
    each:       each,
    eachSlice:  eachSlice,
    all:        all,
    every:      all,
    any:        any,
    some:       any,
    collect:    collect,
    map:        collect,
    detect:     detect,
    findAll:    findAll,
    select:     findAll,
    filter:     findAll,
    grep:       grep,
    include:    include,
    member:     include,
    inGroupsOf: inGroupsOf,
    inject:     inject,
    invoke:     invoke,
    max:        max,
    min:        min,
    partition:  partition,
    pluck:      pluck,
    reject:     reject,
    sortBy:     sortBy,
    toArray:    toArray,
    entries:    toArray,
    zip:        zip,
    size:       size,
    inspect:    inspect,
    find:       detect
  };
})();
function $A(iterable) {
  if (!iterable) return [];
  if ('toArray' in Object(iterable)) return iterable.toArray();
  var length = iterable.length || 0, results = new Array(length);
  while (length--) results[length] = iterable[length];
  return results;
}

function $w(string) {
  if (!Object.isString(string)) return [];
  string = string.strip();
  return string ? string.split(/\s+/) : [];
}

Array.from = $A;


(function() {
  var arrayProto = Array.prototype,
      slice = arrayProto.slice,
      _each = arrayProto.forEach; // use native browser JS 1.6 implementation if available

  function each(iterator) {
    for (var i = 0, length = this.length; i < length; i++)
      iterator(this[i]);
  }
  if (!_each) _each = each;

  function clear() {
    this.length = 0;
    return this;
  }

  function first() {
    return this[0];
  }

  function last() {
    return this[this.length - 1];
  }

  function compact() {
    return this.select(function(value) {
      return value != null;
    });
  }

  function flatten() {
    return this.inject([], function(array, value) {
      if (Object.isArray(value))
        return array.concat(value.flatten());
      array.push(value);
      return array;
    });
  }

  function without() {
    var values = slice.call(arguments, 0);
    return this.select(function(value) {
      return !values.include(value);
    });
  }

  function reverse(inline) {
    return (inline !== false ? this : this.toArray())._reverse();
  }

  function uniq(sorted) {
    return this.inject([], function(array, value, index) {
      if (0 == index || (sorted ? array.last() != value : !array.include(value)))
        array.push(value);
      return array;
    });
  }

  function intersect(array) {
    return this.uniq().findAll(function(item) {
      return array.detect(function(value) { return item === value });
    });
  }


  function clone() {
    return slice.call(this, 0);
  }

  function size() {
    return this.length;
  }

  function inspect() {
    return '[' + this.map(Object.inspect).join(', ') + ']';
  }

  function toJSON() {
    var results = [];
    this.each(function(object) {
      var value = Object.toJSON(object);
      if (!Object.isUndefined(value)) results.push(value);
    });
    return '[' + results.join(', ') + ']';
  }

  function indexOf(item, i) {
    i || (i = 0);
    var length = this.length;
    if (i < 0) i = length + i;
    for (; i < length; i++)
      if (this[i] === item) return i;
    return -1;
  }

  function lastIndexOf(item, i) {
    i = isNaN(i) ? this.length : (i < 0 ? this.length + i : i) + 1;
    var n = this.slice(0, i).reverse().indexOf(item);
    return (n < 0) ? n : i - n - 1;
  }

  function concat() {
    var array = slice.call(this, 0), item;
    for (var i = 0, length = arguments.length; i < length; i++) {
      item = arguments[i];
      if (Object.isArray(item) && !('callee' in item)) {
        for (var j = 0, arrayLength = item.length; j < arrayLength; j++)
          array.push(item[j]);
      } else {
        array.push(item);
      }
    }
    return array;
  }

  Object.extend(arrayProto, Enumerable);

  if (!arrayProto._reverse)
    arrayProto._reverse = arrayProto.reverse;

  Object.extend(arrayProto, {
    _each:     _each,
    clear:     clear,
    first:     first,
    last:      last,
    compact:   compact,
    flatten:   flatten,
    without:   without,
    reverse:   reverse,
    uniq:      uniq,
    intersect: intersect,
    clone:     clone,
    toArray:   clone,
    size:      size,
    inspect:   inspect,
    toJSON:    toJSON
  });

  var CONCAT_ARGUMENTS_BUGGY = (function() {
    return [].concat(arguments)[0][0] !== 1;
  })(1,2)

  if (CONCAT_ARGUMENTS_BUGGY) arrayProto.concat = concat;

  if (!arrayProto.indexOf) arrayProto.indexOf = indexOf;
  if (!arrayProto.lastIndexOf) arrayProto.lastIndexOf = lastIndexOf;
})();
function $H(object) {
  return new Hash(object);
};

var Hash = Class.create(Enumerable, (function() {
  function initialize(object) {
    this._object = Object.isHash(object) ? object.toObject() : Object.clone(object);
  }

  function _each(iterator) {
    for (var key in this._object) {
      var value = this._object[key], pair = [key, value];
      pair.key = key;
      pair.value = value;
      iterator(pair);
    }
  }

  function set(key, value) {
    return this._object[key] = value;
  }

  function get(key) {
    if (this._object[key] !== Object.prototype[key])
      return this._object[key];
  }

  function unset(key) {
    var value = this._object[key];
    delete this._object[key];
    return value;
  }

  function toObject() {
    return Object.clone(this._object);
  }

  function keys() {
    return this.pluck('key');
  }

  function values() {
    return this.pluck('value');
  }

  function index(value) {
    var match = this.detect(function(pair) {
      return pair.value === value;
    });
    return match && match.key;
  }

  function merge(object) {
    return this.clone().update(object);
  }

  function update(object) {
    return new Hash(object).inject(this, function(result, pair) {
      result.set(pair.key, pair.value);
      return result;
    });
  }

  function toQueryPair(key, value) {
    if (Object.isUndefined(value)) return key;
    return key + '=' + encodeURIComponent(String.interpret(value));
  }

  function toQueryString() {
    return this.inject([], function(results, pair) {
      var key = encodeURIComponent(pair.key), values = pair.value;

      if (values && typeof values == 'object') {
        if (Object.isArray(values))
          return results.concat(values.map(toQueryPair.curry(key)));
      } else results.push(toQueryPair(key, values));
      return results;
    }).join('&');
  }

  function inspect() {
    return '#<Hash:{' + this.map(function(pair) {
      return pair.map(Object.inspect).join(': ');
    }).join(', ') + '}>';
  }

  function toJSON() {
    return Object.toJSON(this.toObject());
  }

  function clone() {
    return new Hash(this);
  }

  return {
    initialize:             initialize,
    _each:                  _each,
    set:                    set,
    get:                    get,
    unset:                  unset,
    toObject:               toObject,
    toTemplateReplacements: toObject,
    keys:                   keys,
    values:                 values,
    index:                  index,
    merge:                  merge,
    update:                 update,
    toQueryString:          toQueryString,
    inspect:                inspect,
    toJSON:                 toJSON,
    clone:                  clone
  };
})());

Hash.from = $H;
Object.extend(Number.prototype, (function() {
  function toColorPart() {
    return this.toPaddedString(2, 16);
  }

  function succ() {
    return this + 1;
  }

  function times(iterator, context) {
    $R(0, this, true).each(iterator, context);
    return this;
  }

  function toPaddedString(length, radix) {
    var string = this.toString(radix || 10);
    return '0'.times(length - string.length) + string;
  }

  function toJSON() {
    return isFinite(this) ? this.toString() : 'null';
  }

  function abs() {
    return Math.abs(this);
  }

  function round() {
    return Math.round(this);
  }

  function ceil() {
    return Math.ceil(this);
  }

  function floor() {
    return Math.floor(this);
  }

  return {
    toColorPart:    toColorPart,
    succ:           succ,
    times:          times,
    toPaddedString: toPaddedString,
    toJSON:         toJSON,
    abs:            abs,
    round:          round,
    ceil:           ceil,
    floor:          floor
  };
})());

function $R(start, end, exclusive) {
  return new ObjectRange(start, end, exclusive);
}

var ObjectRange = Class.create(Enumerable, (function() {
  function initialize(start, end, exclusive) {
    this.start = start;
    this.end = end;
    this.exclusive = exclusive;
  }

  function _each(iterator) {
    var value = this.start;
    while (this.include(value)) {
      iterator(value);
      value = value.succ();
    }
  }

  function include(value) {
    if (value < this.start)
      return false;
    if (this.exclusive)
      return value < this.end;
    return value <= this.end;
  }

  return {
    initialize: initialize,
    _each:      _each,
    include:    include
  };
})());



var Ajax = {
  getTransport: function() {
    return Try.these(
      function() {return new XMLHttpRequest()},
      function() {return new ActiveXObject('Msxml2.XMLHTTP')},
      function() {return new ActiveXObject('Microsoft.XMLHTTP')}
    ) || false;
  },

  activeRequestCount: 0
};

Ajax.Responders = {
  responders: [],

  _each: function(iterator) {
    this.responders._each(iterator);
  },

  register: function(responder) {
    if (!this.include(responder))
      this.responders.push(responder);
  },

  unregister: function(responder) {
    this.responders = this.responders.without(responder);
  },

  dispatch: function(callback, request, transport, json) {
    this.each(function(responder) {
      if (Object.isFunction(responder[callback])) {
        try {
          responder[callback].apply(responder, [request, transport, json]);
        } catch (e) { }
      }
    });
  }
};

Object.extend(Ajax.Responders, Enumerable);

Ajax.Responders.register({
  onCreate:   function() { Ajax.activeRequestCount++ },
  onComplete: function() { Ajax.activeRequestCount-- }
});
Ajax.Base = Class.create({
  initialize: function(options) {
    this.options = {
      method:       'post',
      asynchronous: true,
      contentType:  'application/x-www-form-urlencoded',
      encoding:     'UTF-8',
      parameters:   '',
      evalJSON:     true,
      evalJS:       true
    };
    Object.extend(this.options, options || { });

    this.options.method = this.options.method.toLowerCase();

    if (Object.isString(this.options.parameters))
      this.options.parameters = this.options.parameters.toQueryParams();
    else if (Object.isHash(this.options.parameters))
      this.options.parameters = this.options.parameters.toObject();
  }
});
Ajax.Request = Class.create(Ajax.Base, {
  _complete: false,

  initialize: function($super, url, options) {
    $super(options);
    this.transport = Ajax.getTransport();
    this.request(url);
  },

  request: function(url) {
    this.url = url;
    this.method = this.options.method;
    var params = Object.clone(this.options.parameters);

    if (!['get', 'post'].include(this.method)) {
      params['_method'] = this.method;
      this.method = 'post';
    }

    this.parameters = params;

    if (params = Object.toQueryString(params)) {
      if (this.method == 'get')
        this.url += (this.url.include('?') ? '&' : '?') + params;
      else if (/Konqueror|Safari|KHTML/.test(navigator.userAgent))
        params += '&_=';
    }

    try {
      var response = new Ajax.Response(this);
      if (this.options.onCreate) this.options.onCreate(response);
      Ajax.Responders.dispatch('onCreate', this, response);

      this.transport.open(this.method.toUpperCase(), this.url,
        this.options.asynchronous);

      if (this.options.asynchronous) this.respondToReadyState.bind(this).defer(1);

      this.transport.onreadystatechange = this.onStateChange.bind(this);
      this.setRequestHeaders();

      this.body = this.method == 'post' ? (this.options.postBody || params) : null;
      this.transport.send(this.body);

      /* Force Firefox to handle ready state 4 for synchronous requests */
      if (!this.options.asynchronous && this.transport.overrideMimeType)
        this.onStateChange();

    }
    catch (e) {
      this.dispatchException(e);
    }
  },

  onStateChange: function() {
    var readyState = this.transport.readyState;
    if (readyState > 1 && !((readyState == 4) && this._complete))
      this.respondToReadyState(this.transport.readyState);
  },

  setRequestHeaders: function() {
    var headers = {
      'X-Requested-With': 'XMLHttpRequest',
      'X-Prototype-Version': Prototype.Version,
      'Accept': 'text/javascript, text/html, application/xml, text/xml, */*'
    };

    if (this.method == 'post') {
      headers['Content-type'] = this.options.contentType +
        (this.options.encoding ? '; charset=' + this.options.encoding : '');

      /* Force "Connection: close" for older Mozilla browsers to work
       * around a bug where XMLHttpRequest sends an incorrect
       * Content-length header. See Mozilla Bugzilla #246651.
       */
      if (this.transport.overrideMimeType &&
          (navigator.userAgent.match(/Gecko\/(\d{4})/) || [0,2005])[1] < 2005)
            headers['Connection'] = 'close';
    }

    if (typeof this.options.requestHeaders == 'object') {
      var extras = this.options.requestHeaders;

      if (Object.isFunction(extras.push))
        for (var i = 0, length = extras.length; i < length; i += 2)
          headers[extras[i]] = extras[i+1];
      else
        $H(extras).each(function(pair) { headers[pair.key] = pair.value });
    }

    for (var name in headers)
      this.transport.setRequestHeader(name, headers[name]);
  },

  success: function() {
    var status = this.getStatus();
    return !status || (status >= 200 && status < 300);
  },

  getStatus: function() {
    try {
      return this.transport.status || 0;
    } catch (e) { return 0 }
  },

  respondToReadyState: function(readyState) {
    var state = Ajax.Request.Events[readyState], response = new Ajax.Response(this);

    if (state == 'Complete') {
      try {
        this._complete = true;
        (this.options['on' + response.status]
         || this.options['on' + (this.success() ? 'Success' : 'Failure')]
         || Prototype.emptyFunction)(response, response.headerJSON);
      } catch (e) {
        this.dispatchException(e);
      }

      var contentType = response.getHeader('Content-type');
      if (this.options.evalJS == 'force'
          || (this.options.evalJS && this.isSameOrigin() && contentType
          && contentType.match(/^\s*(text|application)\/(x-)?(java|ecma)script(;.*)?\s*$/i)))
        this.evalResponse();
    }

    try {
      (this.options['on' + state] || Prototype.emptyFunction)(response, response.headerJSON);
      Ajax.Responders.dispatch('on' + state, this, response, response.headerJSON);
    } catch (e) {
      this.dispatchException(e);
    }

    if (state == 'Complete') {
      this.transport.onreadystatechange = Prototype.emptyFunction;
    }
  },

  isSameOrigin: function() {
    var m = this.url.match(/^\s*https?:\/\/[^\/]*/);
    return !m || (m[0] == '#{protocol}//#{domain}#{port}'.interpolate({
      protocol: location.protocol,
      domain: document.domain,
      port: location.port ? ':' + location.port : ''
    }));
  },

  getHeader: function(name) {
    try {
      return this.transport.getResponseHeader(name) || null;
    } catch (e) { return null; }
  },

  evalResponse: function() {
    try {
      return eval((this.transport.responseText || '').unfilterJSON());
    } catch (e) {
      this.dispatchException(e);
    }
  },

  dispatchException: function(exception) {
    (this.options.onException || Prototype.emptyFunction)(this, exception);
    Ajax.Responders.dispatch('onException', this, exception);
  }
});

Ajax.Request.Events =
  ['Uninitialized', 'Loading', 'Loaded', 'Interactive', 'Complete'];








Ajax.Response = Class.create({
  initialize: function(request){
    this.request = request;
    var transport  = this.transport  = request.transport,
        readyState = this.readyState = transport.readyState;

    if((readyState > 2 && !Prototype.Browser.IE) || readyState == 4) {
      this.status       = this.getStatus();
      this.statusText   = this.getStatusText();
      this.responseText = String.interpret(transport.responseText);
      this.headerJSON   = this._getHeaderJSON();
    }

    if(readyState == 4) {
      var xml = transport.responseXML;
      this.responseXML  = Object.isUndefined(xml) ? null : xml;
      this.responseJSON = this._getResponseJSON();
    }
  },

  status:      0,

  statusText: '',

  getStatus: Ajax.Request.prototype.getStatus,

  getStatusText: function() {
    try {
      return this.transport.statusText || '';
    } catch (e) { return '' }
  },

  getHeader: Ajax.Request.prototype.getHeader,

  getAllHeaders: function() {
    try {
      return this.getAllResponseHeaders();
    } catch (e) { return null }
  },

  getResponseHeader: function(name) {
    return this.transport.getResponseHeader(name);
  },

  getAllResponseHeaders: function() {
    return this.transport.getAllResponseHeaders();
  },

  _getHeaderJSON: function() {
    var json = this.getHeader('X-JSON');
    if (!json) return null;
    json = decodeURIComponent(escape(json));
    try {
      return json.evalJSON(this.request.options.sanitizeJSON ||
        !this.request.isSameOrigin());
    } catch (e) {
      this.request.dispatchException(e);
    }
  },

  _getResponseJSON: function() {
    var options = this.request.options;
    if (!options.evalJSON || (options.evalJSON != 'force' &&
      !(this.getHeader('Content-type') || '').include('application/json')) ||
        this.responseText.blank())
          return null;
    try {
      return this.responseText.evalJSON(options.sanitizeJSON ||
        !this.request.isSameOrigin());
    } catch (e) {
      this.request.dispatchException(e);
    }
  }
});

Ajax.Updater = Class.create(Ajax.Request, {
  initialize: function($super, container, url, options) {
    this.container = {
      success: (container.success || container),
      failure: (container.failure || (container.success ? null : container))
    };

    options = Object.clone(options);
    var onComplete = options.onComplete;
    options.onComplete = (function(response, json) {
      this.updateContent(response.responseText);
      if (Object.isFunction(onComplete)) onComplete(response, json);
    }).bind(this);

    $super(url, options);
  },

  updateContent: function(responseText) {
    var receiver = this.container[this.success() ? 'success' : 'failure'],
        options = this.options;

    if (!options.evalScripts) responseText = responseText.stripScripts();

    if (receiver = $(receiver)) {
      if (options.insertion) {
        if (Object.isString(options.insertion)) {
          var insertion = { }; insertion[options.insertion] = responseText;
          receiver.insert(insertion);
        }
        else options.insertion(receiver, responseText);
      }
      else receiver.update(responseText);
    }
  }
});

Ajax.PeriodicalUpdater = Class.create(Ajax.Base, {
  initialize: function($super, container, url, options) {
    $super(options);
    this.onComplete = this.options.onComplete;

    this.frequency = (this.options.frequency || 2);
    this.decay = (this.options.decay || 1);

    this.updater = { };
    this.container = container;
    this.url = url;

    this.start();
  },

  start: function() {
    this.options.onComplete = this.updateComplete.bind(this);
    this.onTimerEvent();
  },

  stop: function() {
    this.updater.options.onComplete = undefined;
    clearTimeout(this.timer);
    (this.onComplete || Prototype.emptyFunction).apply(this, arguments);
  },

  updateComplete: function(response) {
    if (this.options.decay) {
      this.decay = (response.responseText == this.lastText ?
        this.decay * this.options.decay : 1);

      this.lastText = response.responseText;
    }
    this.timer = this.onTimerEvent.bind(this).delay(this.decay * this.frequency);
  },

  onTimerEvent: function() {
    this.updater = new Ajax.Updater(this.container, this.url, this.options);
  }
});



function $(element) {
  if (arguments.length > 1) {
    for (var i = 0, elements = [], length = arguments.length; i < length; i++)
      elements.push($(arguments[i]));
    return elements;
  }
  if (Object.isString(element)){
    element = document.getElementById(element);
  }
  return Element.extend(element);
}

if (Prototype.BrowserFeatures.XPath) {
  document._getElementsByXPath = function(expression, parentElement) {
    var results = [];
    var query = document.evaluate(expression, $(parentElement) || document,
      null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
    for (var i = 0, length = query.snapshotLength; i < length; i++)
      results.push(Element.extend(query.snapshotItem(i)));
    return results;
  };
}

/*--------------------------------------------------------------------------*/

if (!window.Node) var Node = { };

if (!Node.ELEMENT_NODE) {
  Object.extend(Node, {
    ELEMENT_NODE: 1,
    ATTRIBUTE_NODE: 2,
    TEXT_NODE: 3,
    CDATA_SECTION_NODE: 4,
    ENTITY_REFERENCE_NODE: 5,
    ENTITY_NODE: 6,
    PROCESSING_INSTRUCTION_NODE: 7,
    COMMENT_NODE: 8,
    DOCUMENT_NODE: 9,
    DOCUMENT_TYPE_NODE: 10,
    DOCUMENT_FRAGMENT_NODE: 11,
    NOTATION_NODE: 12
  });
}


(function(global) {

  var SETATTRIBUTE_IGNORES_NAME = (function(){
    var elForm = document.createElement("form");
    var elInput = document.createElement("input");
    var root = document.documentElement;
    elInput.setAttribute("name", "test");
    elForm.appendChild(elInput);
    root.appendChild(elForm);
    var isBuggy = elForm.elements
      ? (typeof elForm.elements.test == "undefined")
      : null;
    root.removeChild(elForm);
    elForm = elInput = null;
    return isBuggy;
  })();

  var element = global.Element;
  global.Element = function(tagName, attributes) {
    attributes = attributes || { };
    tagName = tagName.toLowerCase();
    var cache = Element.cache;
    if (SETATTRIBUTE_IGNORES_NAME && attributes.name) {
      tagName = '<' + tagName + ' name="' + attributes.name + '">';
      delete attributes.name;
      return Element.writeAttribute(document.createElement(tagName), attributes);
    }
    if (!cache[tagName]) cache[tagName] = Element.extend(document.createElement(tagName));
    return Element.writeAttribute(cache[tagName].cloneNode(false), attributes);
  };
  Object.extend(global.Element, element || { });
  if (element) global.Element.prototype = element.prototype;
})(this);

Element.cache = { };
Element.idCounter = 1;

Element.Methods = {
  visible: function(element) {
    return $(element).style.display != 'none';
  },

  toggle: function(element) {
    element = $(element);
    Element[Element.visible(element) ? 'hide' : 'show'](element);
    return element;
  },


  hide: function(element) {
    element = $(element);
    element.style.display = 'none';
    return element;
  },

  show: function(element) {
    element = $(element);
    element.style.display = '';
    return element;
  },

  remove: function(element) {
    element = $(element);
    element.parentNode.removeChild(element);
    return element;
  },

  update: (function(){

    var SELECT_ELEMENT_INNERHTML_BUGGY = (function(){
      var el = document.createElement("select"),
          isBuggy = true;
      el.innerHTML = "<option value=\"test\">test</option>";
      if (el.options && el.options[0]) {
        isBuggy = el.options[0].nodeName.toUpperCase() !== "OPTION";
      }
      el = null;
      return isBuggy;
    })();

    var TABLE_ELEMENT_INNERHTML_BUGGY = (function(){
      try {
        var el = document.createElement("table");
        if (el && el.tBodies) {
          el.innerHTML = "<tbody><tr><td>test</td></tr></tbody>";
          var isBuggy = typeof el.tBodies[0] == "undefined";
          el = null;
          return isBuggy;
        }
      } catch (e) {
        return true;
      }
    })();

    var SCRIPT_ELEMENT_REJECTS_TEXTNODE_APPENDING = (function () {
      var s = document.createElement("script"),
          isBuggy = false;
      try {
        s.appendChild(document.createTextNode(""));
        isBuggy = !s.firstChild ||
          s.firstChild && s.firstChild.nodeType !== 3;
      } catch (e) {
        isBuggy = true;
      }
      s = null;
      return isBuggy;
    })();

    function update(element, content) {
      element = $(element);

      if (content && content.toElement)
        content = content.toElement();

      if (Object.isElement(content))
        return element.update().insert(content);

      content = Object.toHTML(content);

      var tagName = element.tagName.toUpperCase();

      if (tagName === 'SCRIPT' && SCRIPT_ELEMENT_REJECTS_TEXTNODE_APPENDING) {
        element.text = content;
        return element;
      }

      if (SELECT_ELEMENT_INNERHTML_BUGGY || TABLE_ELEMENT_INNERHTML_BUGGY) {
        if (tagName in Element._insertionTranslations.tags) {
          while (element.firstChild) {
            element.removeChild(element.firstChild);
          }
          Element._getContentFromAnonymousElement(tagName, content.stripScripts())
            .each(function(node) {
              element.appendChild(node)
            });
        }
        else {
          element.innerHTML = content.stripScripts();
        }
      }
      else {
        element.innerHTML = content.stripScripts();
      }

      content.evalScripts.bind(content).defer();
      return element;
    }

    return update;
  })(),

  replace: function(element, content) {
    element = $(element);
    if (content && content.toElement) content = content.toElement();
    else if (!Object.isElement(content)) {
      content = Object.toHTML(content);
      var range = element.ownerDocument.createRange();
      range.selectNode(element);
      content.evalScripts.bind(content).defer();
      content = range.createContextualFragment(content.stripScripts());
    }
    element.parentNode.replaceChild(content, element);
    return element;
  },

  insert: function(element, insertions) {
    element = $(element);

    if (Object.isString(insertions) || Object.isNumber(insertions) ||
        Object.isElement(insertions) || (insertions && (insertions.toElement || insertions.toHTML)))
          insertions = {bottom:insertions};

    var content, insert, tagName, childNodes;

    for (var position in insertions) {
      content  = insertions[position];
      position = position.toLowerCase();
      insert = Element._insertionTranslations[position];

      if (content && content.toElement) content = content.toElement();
      if (Object.isElement(content)) {
        insert(element, content);
        continue;
      }

      content = Object.toHTML(content);

      tagName = ((position == 'before' || position == 'after')
        ? element.parentNode : element).tagName.toUpperCase();

      childNodes = Element._getContentFromAnonymousElement(tagName, content.stripScripts());

      if (position == 'top' || position == 'after') childNodes.reverse();
      childNodes.each(insert.curry(element));

      content.evalScripts.bind(content).defer();
    }

    return element;
  },

  wrap: function(element, wrapper, attributes) {
    element = $(element);
    if (Object.isElement(wrapper))
      $(wrapper).writeAttribute(attributes || { });
    else if (Object.isString(wrapper)) wrapper = new Element(wrapper, attributes);
    else wrapper = new Element('div', wrapper);
    if (element.parentNode)
      element.parentNode.replaceChild(wrapper, element);
    wrapper.appendChild(element);
    return wrapper;
  },

  inspect: function(element) {
    element = $(element);
    var result = '<' + element.tagName.toLowerCase();
    $H({'id': 'id', 'className': 'class'}).each(function(pair) {
      var property = pair.first(), attribute = pair.last();
      var value = (element[property] || '').toString();
      if (value) result += ' ' + attribute + '=' + value.inspect(true);
    });
    return result + '>';
  },

  recursivelyCollect: function(element, property) {
    element = $(element);
    var elements = [];
    while (element = element[property])
      if (element.nodeType == 1)
        elements.push(Element.extend(element));
    return elements;
  },

  ancestors: function(element) {
    return Element.recursivelyCollect(element, 'parentNode');
  },

  descendants: function(element) {
    return Element.select(element, "*");
  },

  firstDescendant: function(element) {
    element = $(element).firstChild;
    while (element && element.nodeType != 1) element = element.nextSibling;
    return $(element);
  },

  immediateDescendants: function(element) {
    if (!(element = $(element).firstChild)) return [];
    while (element && element.nodeType != 1) element = element.nextSibling;
    if (element) return [element].concat($(element).nextSiblings());
    return [];
  },

  previousSiblings: function(element) {
    return Element.recursivelyCollect(element, 'previousSibling');
  },

  nextSiblings: function(element) {
    return Element.recursivelyCollect(element, 'nextSibling');
  },

  siblings: function(element) {
    element = $(element);
    return Element.previousSiblings(element).reverse()
      .concat(Element.nextSiblings(element));
  },

  match: function(element, selector) {
    if (Object.isString(selector))
      selector = new Selector(selector);
    return selector.match($(element));
  },

  up: function(element, expression, index) {
    element = $(element);
    if (arguments.length == 1) return $(element.parentNode);
    var ancestors = Element.ancestors(element);
    return Object.isNumber(expression) ? ancestors[expression] :
      Selector.findElement(ancestors, expression, index);
  },

  down: function(element, expression, index) {
    element = $(element);
    if (arguments.length == 1) return Element.firstDescendant(element);
    return Object.isNumber(expression) ? Element.descendants(element)[expression] :
      Element.select(element, expression)[index || 0];
  },

  previous: function(element, expression, index) {
    element = $(element);
    if (arguments.length == 1) return $(Selector.handlers.previousElementSibling(element));
    var previousSiblings = Element.previousSiblings(element);
    return Object.isNumber(expression) ? previousSiblings[expression] :
      Selector.findElement(previousSiblings, expression, index);
  },

  next: function(element, expression, index) {
    element = $(element);
    if (arguments.length == 1) return $(Selector.handlers.nextElementSibling(element));
    var nextSiblings = Element.nextSiblings(element);
    return Object.isNumber(expression) ? nextSiblings[expression] :
      Selector.findElement(nextSiblings, expression, index);
  },


  select: function(element) {
    var args = Array.prototype.slice.call(arguments, 1);
    return Selector.findChildElements(element, args);
  },

  adjacent: function(element) {
    var args = Array.prototype.slice.call(arguments, 1);
    return Selector.findChildElements(element.parentNode, args).without(element);
  },

  identify: function(element) {
    element = $(element);
    var id = Element.readAttribute(element, 'id');
    if (id) return id;
    do { id = 'anonymous_element_' + Element.idCounter++ } while ($(id));
    Element.writeAttribute(element, 'id', id);
    return id;
  },

  readAttribute: function(element, name) {
    element = $(element);
    if (Prototype.Browser.IE) {
      var t = Element._attributeTranslations.read;
      if (t.values[name]) return t.values[name](element, name);
      if (t.names[name]) name = t.names[name];
      if (name.include(':')) {
        return (!element.attributes || !element.attributes[name]) ? null :
         element.attributes[name].value;
      }
    }
    return element.getAttribute(name);
  },

  writeAttribute: function(element, name, value) {
    element = $(element);
    var attributes = { }, t = Element._attributeTranslations.write;

    if (typeof name == 'object') attributes = name;
    else attributes[name] = Object.isUndefined(value) ? true : value;

    for (var attr in attributes) {
      name = t.names[attr] || attr;
      value = attributes[attr];
      if (t.values[attr]) name = t.values[attr](element, value);
      if (value === false || value === null)
        element.removeAttribute(name);
      else if (value === true)
        element.setAttribute(name, name);
      else element.setAttribute(name, value);
    }
    return element;
  },

  getHeight: function(element) {
    return Element.getDimensions(element).height;
  },

  getWidth: function(element) {
    return Element.getDimensions(element).width;
  },

  classNames: function(element) {
    return new Element.ClassNames(element);
  },

  hasClassName: function(element, className) {
    if (!(element = $(element))) return;
    var elementClassName = element.className;
    return (elementClassName.length > 0 && (elementClassName == className ||
      new RegExp("(^|\\s)" + className + "(\\s|$)").test(elementClassName)));
  },

  addClassName: function(element, className) {
    if (!(element = $(element))) return;
    if (!Element.hasClassName(element, className))
      element.className += (element.className ? ' ' : '') + className;
    return element;
  },

  removeClassName: function(element, className) {
    if (!(element = $(element))) return;
    element.className = element.className.replace(
      new RegExp("(^|\\s+)" + className + "(\\s+|$)"), ' ').strip();
    return element;
  },

  toggleClassName: function(element, className) {
    if (!(element = $(element))) return;
    return Element[Element.hasClassName(element, className) ?
      'removeClassName' : 'addClassName'](element, className);
  },

  cleanWhitespace: function(element) {
    element = $(element);
    var node = element.firstChild;
    while (node) {
      var nextNode = node.nextSibling;
      if (node.nodeType == 3 && !/\S/.test(node.nodeValue))
        element.removeChild(node);
      node = nextNode;
    }
    return element;
  },

  empty: function(element) {
    return $(element).innerHTML.blank();
  },

  descendantOf: function(element, ancestor) {
    element = $(element), ancestor = $(ancestor);

    if (element.compareDocumentPosition)
      return (element.compareDocumentPosition(ancestor) & 8) === 8;

    if (ancestor.contains)
      return ancestor.contains(element) && ancestor !== element;

    while (element = element.parentNode)
      if (element == ancestor) return true;

    return false;
  },

  scrollTo: function(element) {
    element = $(element);
    var pos = Element.cumulativeOffset(element);
    window.scrollTo(pos[0], pos[1]);
    return element;
  },

  getStyle: function(element, style) {
    element = $(element);
    style = style == 'float' ? 'cssFloat' : style.camelize();
    var value = element.style[style];
    if (!value || value == 'auto') {
      var css = document.defaultView.getComputedStyle(element, null);
      value = css ? css[style] : null;
    }
    if (style == 'opacity') return value ? parseFloat(value) : 1.0;
    return value == 'auto' ? null : value;
  },

  getOpacity: function(element) {
    return $(element).getStyle('opacity');
  },

  setStyle: function(element, styles) {
    element = $(element);
    var elementStyle = element.style, match;
    if (Object.isString(styles)) {
      element.style.cssText += ';' + styles;
      return styles.include('opacity') ?
        element.setOpacity(styles.match(/opacity:\s*(\d?\.?\d*)/)[1]) : element;
    }
    for (var property in styles)
      if (property == 'opacity') element.setOpacity(styles[property]);
      else
        elementStyle[(property == 'float' || property == 'cssFloat') ?
          (Object.isUndefined(elementStyle.styleFloat) ? 'cssFloat' : 'styleFloat') :
            property] = styles[property];

    return element;
  },

  setOpacity: function(element, value) {
    element = $(element);
    element.style.opacity = (value == 1 || value === '') ? '' :
      (value < 0.00001) ? 0 : value;
    return element;
  },

  getDimensions: function(element) {
    element = $(element);
    var display = Element.getStyle(element, 'display');
    if (display != 'none' && display != null) // Safari bug
      return {width: element.offsetWidth, height: element.offsetHeight};

    var els = element.style;
    var originalVisibility = els.visibility;
    var originalPosition = els.position;
    var originalDisplay = els.display;
    els.visibility = 'hidden';
    if (originalPosition != 'fixed') // Switching fixed to absolute causes issues in Safari
      els.position = 'absolute';
    els.display = 'block';
    var originalWidth = element.clientWidth;
    var originalHeight = element.clientHeight;
    els.display = originalDisplay;
    els.position = originalPosition;
    els.visibility = originalVisibility;
    return {width: originalWidth, height: originalHeight};
  },

  makePositioned: function(element) {
    element = $(element);
    var pos = Element.getStyle(element, 'position');
    if (pos == 'static' || !pos) {
      element._madePositioned = true;
      element.style.position = 'relative';
      if (Prototype.Browser.Opera) {
        element.style.top = 0;
        element.style.left = 0;
      }
    }
    return element;
  },

  undoPositioned: function(element) {
    element = $(element);
    if (element._madePositioned) {
      element._madePositioned = undefined;
      element.style.position =
        element.style.top =
        element.style.left =
        element.style.bottom =
        element.style.right = '';
    }
    return element;
  },

  makeClipping: function(element) {
    element = $(element);
    if (element._overflow) return element;
    element._overflow = Element.getStyle(element, 'overflow') || 'auto';
    if (element._overflow !== 'hidden')
      element.style.overflow = 'hidden';
    return element;
  },

  undoClipping: function(element) {
    element = $(element);
    if (!element._overflow) return element;
    element.style.overflow = element._overflow == 'auto' ? '' : element._overflow;
    element._overflow = null;
    return element;
  },

  cumulativeOffset: function(element) {
    var valueT = 0, valueL = 0, deltaY = 0;
 	deltaY =  window.pageYOffset
           || document.documentElement.scrollTop
           || document.body.scrollTop
           || 0;
           
	do {
		if(Element.getStyle(element, 'position') == 'fixed') { 
			valueT += element.offsetTop + deltaY;
			valueL += element.offsetLeft || 0;
			element = element.offsetParent;
		}
		else {
			valueT += element.offsetTop  || 0;
			valueL += element.offsetLeft || 0;
			element = element.offsetParent;
		}
    } while (element);
    
    return Element._returnOffset(valueL, valueT);
  },
  
  positionedOffset: function(element) {
    var valueT = 0, valueL = 0;
    do {
      valueT += element.offsetTop  || 0;
      valueL += element.offsetLeft || 0;
      element = element.offsetParent;
      if (element) {
        if (element.tagName.toUpperCase() == 'BODY') break;
        var p = Element.getStyle(element, 'position');
        if (p !== 'static') break;
      }
    } while (element);
    return Element._returnOffset(valueL, valueT);
  },

  absolutize: function(element) {
    element = $(element);
    if (Element.getStyle(element, 'position') == 'absolute') return element;

    var offsets = Element.positionedOffset(element);
    var top     = offsets[1];
    var left    = offsets[0];
    var width   = element.clientWidth;
    var height  = element.clientHeight;

    element._originalLeft   = left - parseFloat(element.style.left  || 0);
    element._originalTop    = top  - parseFloat(element.style.top || 0);
    element._originalWidth  = element.style.width;
    element._originalHeight = element.style.height;

    element.style.position = 'absolute';
    element.style.top    = top + 'px';
    element.style.left   = left + 'px';
    element.style.width  = width + 'px';
    element.style.height = height + 'px';
    return element;
  },

  relativize: function(element) {
    element = $(element);
    if (Element.getStyle(element, 'position') == 'relative') return element;

    element.style.position = 'relative';
    var top  = parseFloat(element.style.top  || 0) - (element._originalTop || 0);
    var left = parseFloat(element.style.left || 0) - (element._originalLeft || 0);

    element.style.top    = top + 'px';
    element.style.left   = left + 'px';
    element.style.height = element._originalHeight;
    element.style.width  = element._originalWidth;
    return element;
  },

  cumulativeScrollOffset: function(element) {
    var valueT = 0, valueL = 0;
    do {
      valueT += element.scrollTop  || 0;
      valueL += element.scrollLeft || 0;
      element = element.parentNode;
    } while (element);
    return Element._returnOffset(valueL, valueT);
  },

  getOffsetParent: function(element) {
    if (element.offsetParent) return $(element.offsetParent);
    if (element == document.body) return $(element);

    while ((element = element.parentNode) && element != document.body)
      if (Element.getStyle(element, 'position') != 'static')
        return $(element);

    return $(document.body);
  },

  viewportOffset: function(forElement) {
    var valueT = 0, valueL = 0;

    var element = forElement;
    do {
      valueT += element.offsetTop  || 0;
      valueL += element.offsetLeft || 0;

      if (element.offsetParent == document.body &&
        Element.getStyle(element, 'position') == 'absolute') break;

    } while (element = element.offsetParent);

    element = forElement;
    do {
      if (!Prototype.Browser.Opera || (element.tagName && (element.tagName.toUpperCase() == 'BODY'))) {
        valueT -= element.scrollTop  || 0;
        valueL -= element.scrollLeft || 0;
      }
    } while (element = element.parentNode);

    return Element._returnOffset(valueL, valueT);
  },

  clonePosition: function(element, source) {
    var options = Object.extend({
      setLeft:    true,
      setTop:     true,
      setWidth:   true,
      setHeight:  true,
      offsetTop:  0,
      offsetLeft: 0
    }, arguments[2] || { });

    source = $(source);
    var p = Element.viewportOffset(source);

    element = $(element);
    var delta = [0, 0];
    var parent = null;
    if (Element.getStyle(element, 'position') == 'absolute') {
      parent = Element.getOffsetParent(element);
      delta = Element.viewportOffset(parent);
    }

    if (parent == document.body) {
      delta[0] -= document.body.offsetLeft;
      delta[1] -= document.body.offsetTop;
    }

    if (options.setLeft)   element.style.left  = (p[0] - delta[0] + options.offsetLeft) + 'px';
    if (options.setTop)    element.style.top   = (p[1] - delta[1] + options.offsetTop) + 'px';
    if (options.setWidth)  element.style.width = source.offsetWidth + 'px';
    if (options.setHeight) element.style.height = source.offsetHeight + 'px';
    return element;
  }
};

Object.extend(Element.Methods, {
  getElementsBySelector: Element.Methods.select,

  childElements: Element.Methods.immediateDescendants
});

Element._attributeTranslations = {
  write: {
    names: {
      className: 'class',
      htmlFor:   'for'
    },
    values: { }
  }
};

if (Prototype.Browser.Opera) {
  Element.Methods.getStyle = Element.Methods.getStyle.wrap(
    function(proceed, element, style) {
      switch (style) {
        case 'left': case 'top': case 'right': case 'bottom':
          if (proceed(element, 'position') === 'static') return null;
        case 'height': case 'width':
          if (!Element.visible(element)) return null;

          var dim = parseInt(proceed(element, style), 10);

          if (dim !== element['offset' + style.capitalize()])
            return dim + 'px';

          var properties;
          if (style === 'height') {
            properties = ['border-top-width', 'padding-top',
             'padding-bottom', 'border-bottom-width'];
          }
          else {
            properties = ['border-left-width', 'padding-left',
             'padding-right', 'border-right-width'];
          }
          return properties.inject(dim, function(memo, property) {
            var val = proceed(element, property);
            return val === null ? memo : memo - parseInt(val, 10);
          }) + 'px';
        default: return proceed(element, style);
      }
    }
  );

  Element.Methods.readAttribute = Element.Methods.readAttribute.wrap(
    function(proceed, element, attribute) {
      if (attribute === 'title') return element.title;
      return proceed(element, attribute);
    }
  );
}

else if (Prototype.Browser.IE) {
  Element.Methods.getOffsetParent = Element.Methods.getOffsetParent.wrap(
    function(proceed, element) {
      element = $(element);
      try { element.offsetParent }
      catch(e) { return $(document.body) }
      var position = element.getStyle('position');
      if (position !== 'static') return proceed(element);
      element.setStyle({ position: 'relative' });
      var value = proceed(element);
      element.setStyle({ position: position });
      return value;
    }
  );

  $w('positionedOffset viewportOffset').each(function(method) {
    Element.Methods[method] = Element.Methods[method].wrap(
      function(proceed, element) {
        element = $(element);
        try { element.offsetParent }
        catch(e) { return Element._returnOffset(0,0) }
        var position = element.getStyle('position');
        if (position !== 'static') return proceed(element);
        var offsetParent = element.getOffsetParent();
        if (offsetParent && offsetParent.getStyle('position') === 'fixed')
          offsetParent.setStyle({ zoom: 1 });
        element.setStyle({ position: 'relative' });
        var value = proceed(element);
        element.setStyle({ position: position });
        return value;
      }
    );
  });

  Element.Methods.cumulativeOffset = Element.Methods.cumulativeOffset.wrap(
    function(proceed, element) {
      try { element.offsetParent }
      catch(e) { return Element._returnOffset(0,0) }
      return proceed(element);
    }
  );







  Element.Methods.getStyle = function(element, style) {
    element = $(element);
    style = (style == 'float' || style == 'cssFloat') ? 'styleFloat' : style.camelize();
    
    var value = element.style[style];

    if (!value && element.currentStyle) value = element.currentStyle[style];
    if (style == 'opacity') {
      if (value = (element.getStyle('filter') || '').match(/alpha\(opacity=(.*)\)/))
        if (value[1]) return parseFloat(value[1]) / 100;
      return 1.0;
    }

    if (value == 'auto') {
      if ((style == 'width' || style == 'height') && (element.getStyle('display') != 'none'))
        return element['offset' + style.capitalize()] + 'px';
      return null;
    }
    

    
    return value;
  };

  Element.Methods.setOpacity = function(element, value) {
    function stripAlpha(filter){
      return filter.replace(/alpha\([^\)]*\)/gi,'');
    }
    element = $(element);
    var currentStyle = element.currentStyle;
    if ((currentStyle && !currentStyle.hasLayout) ||
      (!currentStyle && element.style.zoom == 'normal'))
        element.style.zoom = 1;

    var filter = element.getStyle('filter'), style = element.style;
    if (value == 1 || value === '') {
      (filter = stripAlpha(filter)) ?
        style.filter = filter : style.removeAttribute('filter');
      return element;
    } else if (value < 0.00001) value = 0;
    style.filter = stripAlpha(filter) +
      'alpha(opacity=' + (value * 100) + ')';
    return element;
  };

  Element._attributeTranslations = (function(){

    var classProp = 'className';
    var forProp = 'for';

    var el = document.createElement('div');

    el.setAttribute(classProp, 'x');

    if (el.className !== 'x') {
      el.setAttribute('class', 'x');
      if (el.className === 'x') {
        classProp = 'class';
      }
    }
    el = null;

    el = document.createElement('label');
    el.setAttribute(forProp, 'x');
    if (el.htmlFor !== 'x') {
      el.setAttribute('htmlFor', 'x');
      if (el.htmlFor === 'x') {
        forProp = 'htmlFor';
      }
    }
    el = null;

    return {
      read: {
        names: {
          'class':      classProp,
          'className':  classProp,
          'for':        forProp,
          'htmlFor':    forProp
        },
        values: {
          _getAttr: function(element, attribute) {
            return element.getAttribute(attribute);
          },
          _getAttr2: function(element, attribute) {
            return element.getAttribute(attribute, 2);
          },
          _getAttrNode: function(element, attribute) {
            var node = element.getAttributeNode(attribute);
            return node ? node.value : "";
          },
          _getEv: (function(){

            var el = document.createElement('div');
            el.onclick = Prototype.emptyFunction;
            var value = el.getAttribute('onclick');
            var f;

            if (String(value).indexOf('{') > -1) {
              f = function(element, attribute) {
                attribute = element.getAttribute(attribute);
                if (!attribute) return null;
                attribute = attribute.toString();
                attribute = attribute.split('{')[1];
                attribute = attribute.split('}')[0];
                return attribute.strip();
              };
            }
            else if (value === '') {
              f = function(element, attribute) {
                attribute = element.getAttribute(attribute);
                if (!attribute) return null;
                return attribute.strip();
              };
            }
            el = null;
            return f;
          })(),
          _flag: function(element, attribute) {
            return $(element).hasAttribute(attribute) ? attribute : null;
          },
          style: function(element) {
            return element.style.cssText.toLowerCase();
          },
          title: function(element) {
            return element.title;
          }
        }
      }
    }
  })();

  Element._attributeTranslations.write = {
    names: Object.extend({
      cellpadding: 'cellPadding',
      cellspacing: 'cellSpacing'
    }, Element._attributeTranslations.read.names),
    values: {
      checked: function(element, value) {
        element.checked = !!value;
      },

      style: function(element, value) {
        element.style.cssText = value ? value : '';
      }
    }
  };

  Element._attributeTranslations.has = {};

  $w('colSpan rowSpan vAlign dateTime accessKey tabIndex ' +
      'encType maxLength readOnly longDesc frameBorder').each(function(attr) {
    Element._attributeTranslations.write.names[attr.toLowerCase()] = attr;
    Element._attributeTranslations.has[attr.toLowerCase()] = attr;
  });

  (function(v) {
    Object.extend(v, {
      href:        v._getAttr2,
      src:         v._getAttr2,
      type:        v._getAttr,
      action:      v._getAttrNode,
      disabled:    v._flag,
      checked:     v._flag,
      readonly:    v._flag,
      multiple:    v._flag,
      onload:      v._getEv,
      onunload:    v._getEv,
      onclick:     v._getEv,
      ondblclick:  v._getEv,
      onmousedown: v._getEv,
      onmouseup:   v._getEv,
      onmouseover: v._getEv,
      onmousemove: v._getEv,
      onmouseout:  v._getEv,
      onfocus:     v._getEv,
      onblur:      v._getEv,
      onkeypress:  v._getEv,
      onkeydown:   v._getEv,
      onkeyup:     v._getEv,
      onsubmit:    v._getEv,
      onreset:     v._getEv,
      onselect:    v._getEv,
      onchange:    v._getEv
    });
  })(Element._attributeTranslations.read.values);

  if (Prototype.BrowserFeatures.ElementExtensions) {
    (function() {
      function _descendants(element) {
        var nodes = element.getElementsByTagName('*'), results = [];
        for (var i = 0, node; node = nodes[i]; i++)
          if (node.tagName !== "!") // Filter out comment nodes.
            results.push(node);
        return results;
      }

      Element.Methods.down = function(element, expression, index) {
        element = $(element);
        if (arguments.length == 1) return element.firstDescendant();
        return Object.isNumber(expression) ? _descendants(element)[expression] :
          Element.select(element, expression)[index || 0];
      }
    })();
  }

}

else if (Prototype.Browser.Gecko && /rv:1\.8\.0/.test(navigator.userAgent)) {
  Element.Methods.setOpacity = function(element, value) {
    element = $(element);
    element.style.opacity = (value == 1) ? 0.999999 :
      (value === '') ? '' : (value < 0.00001) ? 0 : value;
    return element;
  };
}

else if (Prototype.Browser.WebKit) {
  Element.Methods.setOpacity = function(element, value) {
    element = $(element);
    element.style.opacity = (value == 1 || value === '') ? '' :
      (value < 0.00001) ? 0 : value;

    if (value == 1)
      if(element.tagName.toUpperCase() == 'IMG' && element.width) {
        element.width++; element.width--;
      } else try {
        var n = document.createTextNode(' ');
        element.appendChild(n);
        element.removeChild(n);
      } catch (e) { }

    return element;
  };

Element.Methods.cumulativeOffset = function(element) {
    var valueT = 0, valueL = 0;
    do {
      if (Element.getStyle(element, 'position') == 'fixed') {
// Safari gets fixed position elements' offset parents wrong
        valueT += document.body.scrollTop;
        valueL += document.body.scrollLeft;
        break;
      }
      valueT += element.offsetTop  || 0;
      valueL += element.offsetLeft || 0;
      if (element.offsetParent == document.body)
        if (Element.getStyle(element, 'position') == 'absolute') break;

      element = element.offsetParent;
    } while (element);

    return Element._returnOffset(valueL, valueT);
  };

}

if ('outerHTML' in document.documentElement) {
  Element.Methods.replace = function(element, content) {
    element = $(element);

    if (content && content.toElement) content = content.toElement();
    if (Object.isElement(content)) {
      element.parentNode.replaceChild(content, element);
      return element;
    }

    content = Object.toHTML(content);
    var parent = element.parentNode, tagName = parent.tagName.toUpperCase();

    if (Element._insertionTranslations.tags[tagName]) {
      var nextSibling = element.next();
      var fragments = Element._getContentFromAnonymousElement(tagName, content.stripScripts());
      parent.removeChild(element);
      if (nextSibling)
        fragments.each(function(node) { parent.insertBefore(node, nextSibling) });
      else
        fragments.each(function(node) { parent.appendChild(node) });
    }
    else element.outerHTML = content.stripScripts();

    content.evalScripts.bind(content).defer();
    return element;
  };
}

Element._returnOffset = function(l, t) {
  var result = [l, t];
  result.left = l;
  result.top = t;
  return result;
};

Element._getContentFromAnonymousElement = function(tagName, html) {
  var div = new Element('div'), t = Element._insertionTranslations.tags[tagName];
  if (t) {
    div.innerHTML = t[0] + html + t[1];
    t[2].times(function() { div = div.firstChild });
  } else div.innerHTML = html;
  return $A(div.childNodes);
};

Element._insertionTranslations = {
  before: function(element, node) {
    element.parentNode.insertBefore(node, element);
  },
  top: function(element, node) {
    element.insertBefore(node, element.firstChild);
  },
  bottom: function(element, node) {
    element.appendChild(node);
  },
  after: function(element, node) {
    element.parentNode.insertBefore(node, element.nextSibling);
  },
  tags: {
    TABLE:  ['<table>',                '</table>',                   1],
    TBODY:  ['<table><tbody>',         '</tbody></table>',           2],
    TR:     ['<table><tbody><tr>',     '</tr></tbody></table>',      3],
    TD:     ['<table><tbody><tr><td>', '</td></tr></tbody></table>', 4],
    SELECT: ['<select>',               '</select>',                  1]
  }
};

(function() {
  var tags = Element._insertionTranslations.tags;
  Object.extend(tags, {
    THEAD: tags.TBODY,
    TFOOT: tags.TBODY,
    TH:    tags.TD
  });
})();

Element.Methods.Simulated = {
  hasAttribute: function(element, attribute) {
    attribute = Element._attributeTranslations.has[attribute] || attribute;
    var node = $(element).getAttributeNode(attribute);
    return !!(node && node.specified);
  }
};

Element.Methods.ByTag = { };

Object.extend(Element, Element.Methods);

(function(div) {

  if (!Prototype.BrowserFeatures.ElementExtensions && div['__proto__']) {
    window.HTMLElement = { };
    window.HTMLElement.prototype = div['__proto__'];
    Prototype.BrowserFeatures.ElementExtensions = true;
  }

  div = null;

})(document.createElement('div'))

Element.extend = (function() {

  function checkDeficiency(tagName) {
    if (typeof window.Element != 'undefined') {
      var proto = window.Element.prototype;
      if (proto) {
        var id = '_' + (Math.random()+'').slice(2);
        var el = document.createElement(tagName);
        proto[id] = 'x';
        var isBuggy = (el[id] !== 'x');
        delete proto[id];
        el = null;
        return isBuggy;
      }
    }
    return false;
  }

  function extendElementWith(element, methods) {
    for (var property in methods) {
      var value = methods[property];
      if (Object.isFunction(value) && !(property in element))
        element[property] = value.methodize();
    }
  }

  var HTMLOBJECTELEMENT_PROTOTYPE_BUGGY = checkDeficiency('object');

  if (Prototype.BrowserFeatures.SpecificElementExtensions) {
    if (HTMLOBJECTELEMENT_PROTOTYPE_BUGGY) {
      return function(element) {
        if (element && typeof element._extendedByPrototype == 'undefined') {
          var t = element.tagName;
          if (t && (/^(?:object|applet|embed)$/i.test(t))) {
            extendElementWith(element, Element.Methods);
            extendElementWith(element, Element.Methods.Simulated);
            extendElementWith(element, Element.Methods.ByTag[t.toUpperCase()]);
          }
        }
        return element;
      }
    }
    return Prototype.K;
  }

  var Methods = { }, ByTag = Element.Methods.ByTag;

  var extend = Object.extend(function(element) {
    if (!element || typeof element._extendedByPrototype != 'undefined' ||
        element.nodeType != 1 || element == window) return element;

    var methods = Object.clone(Methods),
        tagName = element.tagName.toUpperCase();

    if (ByTag[tagName]) Object.extend(methods, ByTag[tagName]);

    extendElementWith(element, methods);

    element._extendedByPrototype = Prototype.emptyFunction;
    return element;

  }, {
    refresh: function() {
      if (!Prototype.BrowserFeatures.ElementExtensions) {
        Object.extend(Methods, Element.Methods);
        Object.extend(Methods, Element.Methods.Simulated);
      }
    }
  });

  extend.refresh();
  return extend;
})();

Element.hasAttribute = function(element, attribute) {
  if (element.hasAttribute) return element.hasAttribute(attribute);
  return Element.Methods.Simulated.hasAttribute(element, attribute);
};

Element.addMethods = function(methods) {
  var F = Prototype.BrowserFeatures, T = Element.Methods.ByTag;

  if (!methods) {
    Object.extend(Form, Form.Methods);
    Object.extend(Form.Element, Form.Element.Methods);
    Object.extend(Element.Methods.ByTag, {
      "FORM":     Object.clone(Form.Methods),
      "INPUT":    Object.clone(Form.Element.Methods),
      "SELECT":   Object.clone(Form.Element.Methods),
      "TEXTAREA": Object.clone(Form.Element.Methods)
    });
  }

  if (arguments.length == 2) {
    var tagName = methods;
    methods = arguments[1];
  }

  if (!tagName) Object.extend(Element.Methods, methods || { });
  else {
    if (Object.isArray(tagName)) tagName.each(extend);
    else extend(tagName);
  }

  function extend(tagName) {
    tagName = tagName.toUpperCase();
    if (!Element.Methods.ByTag[tagName])
      Element.Methods.ByTag[tagName] = { };
    Object.extend(Element.Methods.ByTag[tagName], methods);
  }

  function copy(methods, destination, onlyIfAbsent) {
    onlyIfAbsent = onlyIfAbsent || false;
    for (var property in methods) {
      var value = methods[property];
      if (!Object.isFunction(value)) continue;
      if (!onlyIfAbsent || !(property in destination))
        destination[property] = value.methodize();
    }
  }

  function findDOMClass(tagName) {
    var klass;
    var trans = {
      "OPTGROUP": "OptGroup", "TEXTAREA": "TextArea", "P": "Paragraph",
      "FIELDSET": "FieldSet", "UL": "UList", "OL": "OList", "DL": "DList",
      "DIR": "Directory", "H1": "Heading", "H2": "Heading", "H3": "Heading",
      "H4": "Heading", "H5": "Heading", "H6": "Heading", "Q": "Quote",
      "INS": "Mod", "DEL": "Mod", "A": "Anchor", "IMG": "Image", "CAPTION":
      "TableCaption", "COL": "TableCol", "COLGROUP": "TableCol", "THEAD":
      "TableSection", "TFOOT": "TableSection", "TBODY": "TableSection", "TR":
      "TableRow", "TH": "TableCell", "TD": "TableCell", "FRAMESET":
      "FrameSet", "IFRAME": "IFrame"
    };
    if (trans[tagName]) klass = 'HTML' + trans[tagName] + 'Element';
    if (window[klass]) return window[klass];
    klass = 'HTML' + tagName + 'Element';
    if (window[klass]) return window[klass];
    klass = 'HTML' + tagName.capitalize() + 'Element';
    if (window[klass]) return window[klass];

    var element = document.createElement(tagName);
    var proto = element['__proto__'] || element.constructor.prototype;
    element = null;
    return proto;
  }

  var elementPrototype = window.HTMLElement ? HTMLElement.prototype :
   Element.prototype;

  if (F.ElementExtensions) {
    copy(Element.Methods, elementPrototype);
    copy(Element.Methods.Simulated, elementPrototype, true);
  }

  if (F.SpecificElementExtensions) {
    for (var tag in Element.Methods.ByTag) {
      var klass = findDOMClass(tag);
      if (Object.isUndefined(klass)) continue;
      copy(T[tag], klass.prototype);
    }
  }

  Object.extend(Element, Element.Methods);
  delete Element.ByTag;

  if (Element.extend.refresh) Element.extend.refresh();
  Element.cache = { };
};


document.viewport = {

  getDimensions: function() {
    return { width: this.getWidth(), height: this.getHeight() };
  },

  getScrollOffsets: function() {
    return Element._returnOffset(
      window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft,
      window.pageYOffset || document.documentElement.scrollTop  || document.body.scrollTop);
  }
};

(function(viewport) {
  var B = Prototype.Browser, doc = document, element, property = {};

  function getRootElement() {
    if (B.WebKit && !doc.evaluate)
      return document;

    if (B.Opera && window.parseFloat(window.opera.version()) < 9.5)
      return document.body;

    return document.documentElement;
  }

  function define(D) {
    if (!element) element = getRootElement();

    property[D] = 'client' + D;

    viewport['get' + D] = function() { return element[property[D]] };
    return viewport['get' + D]();
  }

  viewport.getWidth  = define.curry('Width');

  viewport.getHeight = define.curry('Height');
})(document.viewport);


Element.Storage = {
  UID: 1
};

Element.addMethods({
  getStorage: function(element) {
    if (!(element = $(element))) return;

    var uid;
    if (element === window) {
      uid = 0;
    } else {
      if (typeof element._prototypeUID === "undefined")
        element._prototypeUID = [Element.Storage.UID++];
      uid = element._prototypeUID[0];
    }

    if (!Element.Storage[uid])
      Element.Storage[uid] = $H();

    return Element.Storage[uid];
  },

  store: function(element, key, value) {
    if (!(element = $(element))) return;

    if (arguments.length === 2) {
      Element.getStorage(element).update(key);
    } else {
      Element.getStorage(element).set(key, value);
    }

    return element;
  },

  retrieve: function(element, key, defaultValue) {
    if (!(element = $(element))) return;
    var hash = Element.getStorage(element), value = hash.get(key);

    if (Object.isUndefined(value)) {
      hash.set(key, defaultValue);
      value = defaultValue;
    }

    return value;
  },

  clone: function(element, deep) {
    if (!(element = $(element))) return;
    var clone = element.cloneNode(deep);
    clone._prototypeUID = void 0;
    if (deep) {
      var descendants = Element.select(clone, '*'),
          i = descendants.length;
      while (i--) {
        descendants[i]._prototypeUID = void 0;
      }
    }
    return Element.extend(clone);
  }
});
/* Portions of the Selector class are derived from Jack Slocum's DomQuery,
 * part of YUI-Ext version 0.40, distributed under the terms of an MIT-style
 * license.  Please see http://www.yui-ext.com/ for more information. */

var Selector = Class.create({
  initialize: function(expression) {
    this.expression = expression.strip();

    if (this.shouldUseSelectorsAPI()) {
      this.mode = 'selectorsAPI';
    } else if (this.shouldUseXPath()) {
      this.mode = 'xpath';
      this.compileXPathMatcher();
    } else {
      this.mode = "normal";
      this.compileMatcher();
    }

  },

  shouldUseXPath: (function() {

    var IS_DESCENDANT_SELECTOR_BUGGY = (function(){
      var isBuggy = false;
      if (document.evaluate && window.XPathResult) {
        var el = document.createElement('div');
        el.innerHTML = '<ul><li></li></ul><div><ul><li></li></ul></div>';

        var xpath = ".//*[local-name()='ul' or local-name()='UL']" +
          "//*[local-name()='li' or local-name()='LI']";

        var result = document.evaluate(xpath, el, null,
          XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);

        isBuggy = (result.snapshotLength !== 2);
        el = null;
      }
      return isBuggy;
    })();

    return function() {
      if (!Prototype.BrowserFeatures.XPath) return false;

      var e = this.expression;

      if (Prototype.Browser.WebKit &&
       (e.include("-of-type") || e.include(":empty")))
        return false;

      if ((/(\[[\w-]*?:|:checked)/).test(e))
        return false;

      if (IS_DESCENDANT_SELECTOR_BUGGY) return false;

      return true;
    }

  })(),

  shouldUseSelectorsAPI: function() {
    if (!Prototype.BrowserFeatures.SelectorsAPI) return false;

    if (Selector.CASE_INSENSITIVE_CLASS_NAMES) return false;

    if (!Selector._div) Selector._div = new Element('div');

    try {
      Selector._div.querySelector(this.expression);
    } catch(e) {
      return false;
    }

    return true;
  },

  compileMatcher: function() {
    var e = this.expression, ps = Selector.patterns, h = Selector.handlers,
        c = Selector.criteria, le, p, m, len = ps.length, name;

    if (Selector._cache[e]) {
      this.matcher = Selector._cache[e];
      return;
    }

    this.matcher = ["this.matcher = function(root) {",
                    "var r = root, h = Selector.handlers, c = false, n;"];

    while (e && le != e && (/\S/).test(e)) {
      le = e;
      for (var i = 0; i<len; i++) {
        p = ps[i].re;
        name = ps[i].name;
        if (m = e.match(p)) {
          this.matcher.push(Object.isFunction(c[name]) ? c[name](m) :
            new Template(c[name]).evaluate(m));
          e = e.replace(m[0], '');
          break;
        }
      }
    }

    this.matcher.push("return h.unique(n);\n}");
    eval(this.matcher.join('\n'));
    Selector._cache[this.expression] = this.matcher;
  },

  compileXPathMatcher: function() {
    var e = this.expression, ps = Selector.patterns,
        x = Selector.xpath, le, m, len = ps.length, name;

    if (Selector._cache[e]) {
      this.xpath = Selector._cache[e]; return;
    }

    this.matcher = ['.//*'];
    while (e && le != e && (/\S/).test(e)) {
      le = e;
      for (var i = 0; i<len; i++) {
        name = ps[i].name;
        if (m = e.match(ps[i].re)) {
          this.matcher.push(Object.isFunction(x[name]) ? x[name](m) :
            new Template(x[name]).evaluate(m));
          e = e.replace(m[0], '');
          break;
        }
      }
    }

    this.xpath = this.matcher.join('');
    Selector._cache[this.expression] = this.xpath;
  },
findElements: function(root) {
    root = root || document;
    if (this.xpath) return document._getElementsByXPath(this.xpath, root);
    
    if(typeof(this.matcher) == 'undefined'){this.compileMatcher();}
    return this.matcher(root);
  },
    
  findElementsOld: function(root) {
    root = root || document;
    var e = this.expression, results;

    switch (this.mode) {
      case 'selectorsAPI':
      scount++;
        if (root !== document) {
          var oldId = root.id, id = $(root).identify();
          id = id.replace(/([\.:])/g, "\\$1");
          e = "#" + id + " " + e;
        }

        results = $A(root.querySelectorAll(e)).map(Element.extend);
        root.id = oldId;

        return results;
      case 'xpath':
      xcount++;
        return document._getElementsByXPath(this.xpath, root);
      default:
       return this.matcher(root);
    }
  },

  match: function(element) {
    this.tokens = [];

    var e = this.expression, ps = Selector.patterns, as = Selector.assertions;
    var le, p, m, len = ps.length, name;

    while (e && le !== e && (/\S/).test(e)) {
      le = e;
      for (var i = 0; i<len; i++) {
        p = ps[i].re;
        name = ps[i].name;
        if (m = e.match(p)) {
          if (as[name]) {
            this.tokens.push([name, Object.clone(m)]);
            e = e.replace(m[0], '');
          } else {
            return this.findElements(document).include(element);
          }
        }
      }
    }

    var match = true, name, matches;
    for (var i = 0, token; token = this.tokens[i]; i++) {
      name = token[0], matches = token[1];
      if (!Selector.assertions[name](element, matches)) {
        match = false; break;
      }
    }

    return match;
  },

  toString: function() {
    return this.expression;
  },

  inspect: function() {
    return "#<Selector:" + this.expression.inspect() + ">";
  }
});

if (Prototype.BrowserFeatures.SelectorsAPI &&
 document.compatMode === 'BackCompat') {
  Selector.CASE_INSENSITIVE_CLASS_NAMES = (function(){
    var div = document.createElement('div'),
     span = document.createElement('span');

    div.id = "prototype_test_id";
    span.className = 'Test';
    div.appendChild(span);
    var isIgnored = (div.querySelector('#prototype_test_id .test') !== null);
    div = span = null;
    return isIgnored;
  })();
}

Object.extend(Selector, {
  _cache: { },

  xpath: {
    descendant:   "//*",
    child:        "/*",
    adjacent:     "/following-sibling::*[1]",
    laterSibling: '/following-sibling::*',
    tagName:      function(m) {
      if (m[1] == '*') return '';
      return "[local-name()='" + m[1].toLowerCase() +
             "' or local-name()='" + m[1].toUpperCase() + "']";
    },
    className:    "[contains(concat(' ', @class, ' '), ' #{1} ')]",
    id:           "[@id='#{1}']",
    attrPresence: function(m) {
      m[1] = m[1].toLowerCase();
      return new Template("[@#{1}]").evaluate(m);
    },
    attr: function(m) {
      m[1] = m[1].toLowerCase();
      m[3] = m[5] || m[6];
      return new Template(Selector.xpath.operators[m[2]]).evaluate(m);
    },
    pseudo: function(m) {
      var h = Selector.xpath.pseudos[m[1]];
      if (!h) return '';
      if (Object.isFunction(h)) return h(m);
      return new Template(Selector.xpath.pseudos[m[1]]).evaluate(m);
    },
    operators: {
      '=':  "[@#{1}='#{3}']",
      '!=': "[@#{1}!='#{3}']",
      '^=': "[starts-with(@#{1}, '#{3}')]",
      '$=': "[substring(@#{1}, (string-length(@#{1}) - string-length('#{3}') + 1))='#{3}']",
      '*=': "[contains(@#{1}, '#{3}')]",
      '~=': "[contains(concat(' ', @#{1}, ' '), ' #{3} ')]",
      '|=': "[contains(concat('-', @#{1}, '-'), '-#{3}-')]"
    },
    pseudos: {
      'first-child': '[not(preceding-sibling::*)]',
      'last-child':  '[not(following-sibling::*)]',
      'only-child':  '[not(preceding-sibling::* or following-sibling::*)]',
      'empty':       "[count(*) = 0 and (count(text()) = 0)]",
      'checked':     "[@checked]",
      'disabled':    "[(@disabled) and (@type!='hidden')]",
      'enabled':     "[not(@disabled) and (@type!='hidden')]",
      'not': function(m) {
        var e = m[6], p = Selector.patterns,
            x = Selector.xpath, le, v, len = p.length, name;

        var exclusion = [];
        while (e && le != e && (/\S/).test(e)) {
          le = e;
          for (var i = 0; i<len; i++) {
            name = p[i].name
            if (m = e.match(p[i].re)) {
              v = Object.isFunction(x[name]) ? x[name](m) : new Template(x[name]).evaluate(m);
              exclusion.push("(" + v.substring(1, v.length - 1) + ")");
              e = e.replace(m[0], '');
              break;
            }
          }
        }
        return "[not(" + exclusion.join(" and ") + ")]";
      },
      'nth-child':      function(m) {
        return Selector.xpath.pseudos.nth("(count(./preceding-sibling::*) + 1) ", m);
      },
      'nth-last-child': function(m) {
        return Selector.xpath.pseudos.nth("(count(./following-sibling::*) + 1) ", m);
      },
      'nth-of-type':    function(m) {
        return Selector.xpath.pseudos.nth("position() ", m);
      },
      'nth-last-of-type': function(m) {
        return Selector.xpath.pseudos.nth("(last() + 1 - position()) ", m);
      },
      'first-of-type':  function(m) {
        m[6] = "1"; return Selector.xpath.pseudos['nth-of-type'](m);
      },
      'last-of-type':   function(m) {
        m[6] = "1"; return Selector.xpath.pseudos['nth-last-of-type'](m);
      },
      'only-of-type':   function(m) {
        var p = Selector.xpath.pseudos; return p['first-of-type'](m) + p['last-of-type'](m);
      },
      nth: function(fragment, m) {
        var mm, formula = m[6], predicate;
        if (formula == 'even') formula = '2n+0';
        if (formula == 'odd')  formula = '2n+1';
        if (mm = formula.match(/^(\d+)$/)) // digit only
          return '[' + fragment + "= " + mm[1] + ']';
        if (mm = formula.match(/^(-?\d*)?n(([+-])(\d+))?/)) { // an+b
          if (mm[1] == "-") mm[1] = -1;
          var a = mm[1] ? Number(mm[1]) : 1;
          var b = mm[2] ? Number(mm[2]) : 0;
          predicate = "[((#{fragment} - #{b}) mod #{a} = 0) and " +
          "((#{fragment} - #{b}) div #{a} >= 0)]";
          return new Template(predicate).evaluate({
            fragment: fragment, a: a, b: b });
        }
      }
    }
  },

  criteria: {
    tagName:      'n = h.tagName(n, r, "#{1}", c);      c = false;',
    className:    'n = h.className(n, r, "#{1}", c);    c = false;',
    id:           'n = h.id(n, r, "#{1}", c);           c = false;',
    attrPresence: 'n = h.attrPresence(n, r, "#{1}", c); c = false;',
    attr: function(m) {
      m[3] = (m[5] || m[6]);
      return new Template('n = h.attr(n, r, "#{1}", "#{3}", "#{2}", c); c = false;').evaluate(m);
    },
    pseudo: function(m) {
      if (m[6]) m[6] = m[6].replace(/"/g, '\\"');
      return new Template('n = h.pseudo(n, "#{1}", "#{6}", r, c); c = false;').evaluate(m);
    },
    descendant:   'c = "descendant";',
    child:        'c = "child";',
    adjacent:     'c = "adjacent";',
    laterSibling: 'c = "laterSibling";'
  },

  patterns: [
    { name: 'laterSibling', re: /^\s*~\s*/ },
    { name: 'child',        re: /^\s*>\s*/ },
    { name: 'adjacent',     re: /^\s*\+\s*/ },
    { name: 'descendant',   re: /^\s/ },

    { name: 'tagName',      re: /^\s*(\*|[\w\-]+)(\b|$)?/ },
    { name: 'id',           re: /^#([\w\-\*]+)(\b|$)/ },
    { name: 'className',    re: /^\.([\w\-\*]+)(\b|$)/ },
    { name: 'pseudo',       re: /^:((first|last|nth|nth-last|only)(-child|-of-type)|empty|checked|(en|dis)abled|not)(\((.*?)\))?(\b|$|(?=\s|[:+~>]))/ },
    { name: 'attrPresence', re: /^\[((?:[\w-]+:)?[\w-]+)\]/ },
    { name: 'attr',         re: /\[((?:[\w-]*:)?[\w-]+)\s*(?:([!^$*~|]?=)\s*((['"])([^\4]*?)\4|([^'"][^\]]*?)))?\]/ }
  ],

  assertions: {
    tagName: function(element, matches) {
      return matches[1].toUpperCase() == element.tagName.toUpperCase();
    },

    className: function(element, matches) {
      return Element.hasClassName(element, matches[1]);
    },

    id: function(element, matches) {
      return element.id === matches[1];
    },

    attrPresence: function(element, matches) {
      return Element.hasAttribute(element, matches[1]);
    },

    attr: function(element, matches) {
      var nodeValue = Element.readAttribute(element, matches[1]);
      return nodeValue && Selector.operators[matches[2]](nodeValue, matches[5] || matches[6]);
    }
  },

  handlers: {
    concat: function(a, b) {
      for (var i = 0, node; node = b[i]; i++)
        a.push(node);
      return a;
    },

    mark: function(nodes) {
      var _true = Prototype.emptyFunction;
      for (var i = 0, node; node = nodes[i]; i++)
        node._countedByPrototype = _true;
      return nodes;
    },

    unmark: (function(){

      var PROPERTIES_ATTRIBUTES_MAP = (function(){
        var el = document.createElement('div'),
            isBuggy = false,
            propName = '_countedByPrototype',
            value = 'x'
        el[propName] = value;
        isBuggy = (el.getAttribute(propName) === value);
        el = null;
        return isBuggy;
      })();

      return PROPERTIES_ATTRIBUTES_MAP ?
        function(nodes) {
          for (var i = 0, node; node = nodes[i]; i++)
            node.removeAttribute('_countedByPrototype');
          return nodes;
        } :
        function(nodes) {
          for (var i = 0, node; node = nodes[i]; i++)
            node._countedByPrototype = void 0;
          return nodes;
        }
    })(),

    index: function(parentNode, reverse, ofType) {
      parentNode._countedByPrototype = Prototype.emptyFunction;
      if (reverse) {
        for (var nodes = parentNode.childNodes, i = nodes.length - 1, j = 1; i >= 0; i--) {
          var node = nodes[i];
          if (node.nodeType == 1 && (!ofType || node._countedByPrototype)) node.nodeIndex = j++;
        }
      } else {
        for (var i = 0, j = 1, nodes = parentNode.childNodes; node = nodes[i]; i++)
          if (node.nodeType == 1 && (!ofType || node._countedByPrototype)) node.nodeIndex = j++;
      }
    },

    unique: function(nodes) {
      if (nodes.length == 0) return nodes;
      var results = [], n;
      for (var i = 0, l = nodes.length; i < l; i++)
        if (typeof (n = nodes[i])._countedByPrototype == 'undefined') {
          n._countedByPrototype = Prototype.emptyFunction;
          results.push(Element.extend(n));
        }
      return Selector.handlers.unmark(results);
    },

    descendant: function(nodes) {
      var h = Selector.handlers;
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        h.concat(results, node.getElementsByTagName('*'));
      return results;
    },

    child: function(nodes) {
      var h = Selector.handlers;
      for (var i = 0, results = [], node; node = nodes[i]; i++) {
        for (var j = 0, child; child = node.childNodes[j]; j++)
          if (child.nodeType == 1 && child.tagName != '!') results.push(child);
      }
      return results;
    },

    adjacent: function(nodes) {
      for (var i = 0, results = [], node; node = nodes[i]; i++) {
        var next = this.nextElementSibling(node);
        if (next) results.push(next);
      }
      return results;
    },

    laterSibling: function(nodes) {
      var h = Selector.handlers;
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        h.concat(results, Element.nextSiblings(node));
      return results;
    },

    nextElementSibling: function(node) {
      while (node = node.nextSibling)
        if (node.nodeType == 1) return node;
      return null;
    },

    previousElementSibling: function(node) {
      while (node = node.previousSibling)
        if (node.nodeType == 1) return node;
      return null;
    },

    tagName: function(nodes, root, tagName, combinator) {
      var uTagName = tagName.toUpperCase();
      var results = [], h = Selector.handlers;
      if (nodes) {
        if (combinator) {
          if (combinator == "descendant") {
            for (var i = 0, node; node = nodes[i]; i++)
              h.concat(results, node.getElementsByTagName(tagName));
            return results;
          } else nodes = this[combinator](nodes);
          if (tagName == "*") return nodes;
        }
        for (var i = 0, node; node = nodes[i]; i++)
          if (node.tagName.toUpperCase() === uTagName) results.push(node);
        return results;
      } else return root.getElementsByTagName(tagName);
    },

    id: function(nodes, root, id, combinator) {
      var targetNode = $(id), h = Selector.handlers;

      if (root == document) {
        if (!targetNode) return [];
        if (!nodes) return [targetNode];
      } else {
        if (!root.sourceIndex || root.sourceIndex < 1) {
          var nodes = root.getElementsByTagName('*');
          for (var j = 0, node; node = nodes[j]; j++) {
            if (node.id === id) return [node];
          }
        }
      }

      if (nodes) {
        if (combinator) {
          if (combinator == 'child') {
            for (var i = 0, node; node = nodes[i]; i++)
              if (targetNode.parentNode == node) return [targetNode];
          } else if (combinator == 'descendant') {
            for (var i = 0, node; node = nodes[i]; i++)
              if (Element.descendantOf(targetNode, node)) return [targetNode];
          } else if (combinator == 'adjacent') {
            for (var i = 0, node; node = nodes[i]; i++)
              if (Selector.handlers.previousElementSibling(targetNode) == node)
                return [targetNode];
          } else nodes = h[combinator](nodes);
        }
        for (var i = 0, node; node = nodes[i]; i++)
          if (node == targetNode) return [targetNode];
        return [];
      }
      return (targetNode && Element.descendantOf(targetNode, root)) ? [targetNode] : [];
    },

    className: function(nodes, root, className, combinator) {
      if (nodes && combinator) nodes = this[combinator](nodes);
      return Selector.handlers.byClassName(nodes, root, className);
    },

    byClassName: function(nodes, root, className) {
      if (!nodes) nodes = Selector.handlers.descendant([root]);
      var needle = ' ' + className + ' ';
      for (var i = 0, results = [], node, nodeClassName; node = nodes[i]; i++) {
        nodeClassName = node.className;
        if (nodeClassName.length == 0) continue;
        if (nodeClassName == className || (' ' + nodeClassName + ' ').include(needle))
          results.push(node);
      }
      return results;
    },

    attrPresence: function(nodes, root, attr, combinator) {
      if (!nodes) nodes = root.getElementsByTagName("*");
      if (nodes && combinator) nodes = this[combinator](nodes);
      var results = [];
      for (var i = 0, node; node = nodes[i]; i++)
        if (Element.hasAttribute(node, attr)) results.push(node);
      return results;
    },

    attr: function(nodes, root, attr, value, operator, combinator) {
      if (!nodes) nodes = root.getElementsByTagName("*");
      if (nodes && combinator) nodes = this[combinator](nodes);
      var handler = Selector.operators[operator], results = [];
      for (var i = 0, node; node = nodes[i]; i++) {
        var nodeValue = Element.readAttribute(node, attr);
        if (nodeValue === null) continue;
        if (handler(nodeValue, value)) results.push(node);
      }
      return results;
    },

    pseudo: function(nodes, name, value, root, combinator) {
      if (nodes && combinator) nodes = this[combinator](nodes);
      if (!nodes) nodes = root.getElementsByTagName("*");
      return Selector.pseudos[name](nodes, value, root);
    }
  },

  pseudos: {
    'first-child': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++) {
        if (Selector.handlers.previousElementSibling(node)) continue;
          results.push(node);
      }
      return results;
    },
    'last-child': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++) {
        if (Selector.handlers.nextElementSibling(node)) continue;
          results.push(node);
      }
      return results;
    },
    'only-child': function(nodes, value, root) {
      var h = Selector.handlers;
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        if (!h.previousElementSibling(node) && !h.nextElementSibling(node))
          results.push(node);
      return results;
    },
    'nth-child':        function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, formula, root);
    },
    'nth-last-child':   function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, formula, root, true);
    },
    'nth-of-type':      function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, formula, root, false, true);
    },
    'nth-last-of-type': function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, formula, root, true, true);
    },
    'first-of-type':    function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, "1", root, false, true);
    },
    'last-of-type':     function(nodes, formula, root) {
      return Selector.pseudos.nth(nodes, "1", root, true, true);
    },
    'only-of-type':     function(nodes, formula, root) {
      var p = Selector.pseudos;
      return p['last-of-type'](p['first-of-type'](nodes, formula, root), formula, root);
    },

    getIndices: function(a, b, total) {
      if (a == 0) return b > 0 ? [b] : [];
      return $R(1, total).inject([], function(memo, i) {
        if (0 == (i - b) % a && (i - b) / a >= 0) memo.push(i);
        return memo;
      });
    },

    nth: function(nodes, formula, root, reverse, ofType) {
      if (nodes.length == 0) return [];
      if (formula == 'even') formula = '2n+0';
      if (formula == 'odd')  formula = '2n+1';
      var h = Selector.handlers, results = [], indexed = [], m;
      h.mark(nodes);
      for (var i = 0, node; node = nodes[i]; i++) {
        if (!node.parentNode._countedByPrototype) {
          h.index(node.parentNode, reverse, ofType);
          indexed.push(node.parentNode);
        }
      }
      if (formula.match(/^\d+$/)) { // just a number
        formula = Number(formula);
        for (var i = 0, node; node = nodes[i]; i++)
          if (node.nodeIndex == formula) results.push(node);
      } else if (m = formula.match(/^(-?\d*)?n(([+-])(\d+))?/)) { // an+b
        if (m[1] == "-") m[1] = -1;
        var a = m[1] ? Number(m[1]) : 1;
        var b = m[2] ? Number(m[2]) : 0;
        var indices = Selector.pseudos.getIndices(a, b, nodes.length);
        for (var i = 0, node, l = indices.length; node = nodes[i]; i++) {
          for (var j = 0; j < l; j++)
            if (node.nodeIndex == indices[j]) results.push(node);
        }
      }
      h.unmark(nodes);
      h.unmark(indexed);
      return results;
    },

    'empty': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++) {
        if (node.tagName == '!' || node.firstChild) continue;
        results.push(node);
      }
      return results;
    },

    'not': function(nodes, selector, root) {
      var h = Selector.handlers, selectorType, m;
      var exclusions = new Selector(selector).findElements(root);
      h.mark(exclusions);
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        if (!node._countedByPrototype) results.push(node);
      h.unmark(exclusions);
      return results;
    },

    'enabled': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        if (!node.disabled && (!node.type || node.type !== 'hidden'))
          results.push(node);
      return results;
    },

    'disabled': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        if (node.disabled) results.push(node);
      return results;
    },

    'checked': function(nodes, value, root) {
      for (var i = 0, results = [], node; node = nodes[i]; i++)
        if (node.checked) results.push(node);
      return results;
    }
  },

  operators: {
    '=':  function(nv, v) { return nv == v; },
    '!=': function(nv, v) { return nv != v; },
    '^=': function(nv, v) { return nv == v || nv && nv.startsWith(v); },
    '$=': function(nv, v) { return nv == v || nv && nv.endsWith(v); },
    '*=': function(nv, v) { return nv == v || nv && nv.include(v); },
    '~=': function(nv, v) { return (' ' + nv + ' ').include(' ' + v + ' '); },
    '|=': function(nv, v) { return ('-' + (nv || "").toUpperCase() +
     '-').include('-' + (v || "").toUpperCase() + '-'); }
  },

  split: function(expression) {
    var expressions = [];
    expression.scan(/(([\w#:.~>+()\s-]+|\*|\[.*?\])+)\s*(,|$)/, function(m) {
      expressions.push(m[1].strip());
    });
    return expressions;
  },

  matchElements: function(elements, expression) {
    var matches = $$(expression), h = Selector.handlers;
    h.mark(matches);
    for (var i = 0, results = [], element; element = elements[i]; i++)
      if (element._countedByPrototype) results.push(element);
    h.unmark(matches);
    return results;
  },

  findElement: function(elements, expression, index) {
    if (Object.isNumber(expression)) {
      index = expression; expression = false;
    }
    return Selector.matchElements(elements, expression || '*')[index || 0];
  },

  findChildElements: function(element, expressions) {
    expressions = Selector.split(expressions.join(','));
    var results = [], h = Selector.handlers;
    for (var i = 0, l = expressions.length, selector; i < l; i++) {
      selector = new Selector(expressions[i].strip());
      h.concat(results, selector.findElements(element));
    }
    return (l > 1) ? h.unique(results) : results;
  }
});

if (Prototype.Browser.IE) {
  Object.extend(Selector.handlers, {
    concat: function(a, b) {
      for (var i = 0, node; node = b[i]; i++)
        if (node.tagName !== "!") a.push(node);
      return a;
    }
  });
}

function $$() {
  return Selector.findChildElements(document, $A(arguments));
}

var Form = {
  reset: function(form) {
    form = $(form);
    form.reset();
    return form;
  },

  serializeElements: function(elements, options) {
    if (typeof options != 'object') options = { hash: !!options };
    else if (Object.isUndefined(options.hash)) options.hash = true;
    var key, value, submitted = false, submit = options.submit;

    var data = elements.inject({ }, function(result, element) {
      if (!element.disabled && element.name) {
        key = element.name; value = $(element).getValue();
        if (value != null && element.type != 'file' && (element.type != 'submit' || (!submitted &&
            submit !== false && (!submit || key == submit) && (submitted = true)))) {
          if (key in result) {
            if (!Object.isArray(result[key])) result[key] = [result[key]];
            result[key].push(value);
          }
          else result[key] = value;
        }
      }
      return result;
    });

    return options.hash ? data : Object.toQueryString(data);
  }
};

Form.Methods = {
  serialize: function(form, options) {
    return Form.serializeElements(Form.getElements(form), options);
  },

  getElements: function(form) {
    var elements = $(form).getElementsByTagName('*'),
        element,
        arr = [ ],
        serializers = Form.Element.Serializers;
    for (var i = 0; element = elements[i]; i++) {
      arr.push(element);
    }
    return arr.inject([], function(elements, child) {
      if (serializers[child.tagName.toLowerCase()])
        elements.push(Element.extend(child));
      return elements;
    })
  },

  getInputs: function(form, typeName, name) {
    form = $(form);
    var inputs = form.getElementsByTagName('input');

    if (!typeName && !name) return $A(inputs).map(Element.extend);

    for (var i = 0, matchingInputs = [], length = inputs.length; i < length; i++) {
      var input = inputs[i];
      if ((typeName && input.type != typeName) || (name && input.name != name))
        continue;
      matchingInputs.push(Element.extend(input));
    }

    return matchingInputs;
  },

  disable: function(form) {
    form = $(form);
    Form.getElements(form).invoke('disable');
    return form;
  },

  enable: function(form) {
    form = $(form);
    Form.getElements(form).invoke('enable');
    return form;
  },

  findFirstElement: function(form) {
    var elements = $(form).getElements().findAll(function(element) {
      return 'hidden' != element.type && !element.disabled;
    });
    var firstByIndex = elements.findAll(function(element) {
      return element.hasAttribute('tabIndex') && element.tabIndex >= 0;
    }).sortBy(function(element) { return element.tabIndex }).first();

    return firstByIndex ? firstByIndex : elements.find(function(element) {
      return /^(?:input|select|textarea)$/i.test(element.tagName);
    });
  },

  focusFirstElement: function(form) {
    form = $(form);
    form.findFirstElement().activate();
    return form;
  },

  request: function(form, options) {
    form = $(form), options = Object.clone(options || { });

    var params = options.parameters, action = form.readAttribute('action') || '';
    if (action.blank()) action = window.location.href;
    options.parameters = form.serialize(true);

    if (params) {
      if (Object.isString(params)) params = params.toQueryParams();
      Object.extend(options.parameters, params);
    }

    if (form.hasAttribute('method') && !options.method)
      options.method = form.method;

    return new Ajax.Request(action, options);
  }
};

/*--------------------------------------------------------------------------*/


Form.Element = {
  focus: function(element) {
    $(element).focus();
    return element;
  },

  select: function(element) {
    $(element).select();
    return element;
  }
};

Form.Element.Methods = {

  serialize: function(element) {
    element = $(element);
    if (!element.disabled && element.name) {
      var value = element.getValue();
      if (value != undefined) {
        var pair = { };
        pair[element.name] = value;
        return Object.toQueryString(pair);
      }
    }
    return '';
  },

  getValue: function(element) {
    element = $(element);
    var method = element.tagName.toLowerCase();
    return Form.Element.Serializers[method](element);
  },

  setValue: function(element, value) {
    element = $(element);
    var method = element.tagName.toLowerCase();
    Form.Element.Serializers[method](element, value);
    return element;
  },

  clear: function(element) {
    $(element).value = '';
    return element;
  },

  present: function(element) {
    return $(element).value != '';
  },

  activate: function(element) {
    element = $(element);
    try {
      element.focus();
      if (element.select && (element.tagName.toLowerCase() != 'input' ||
          !(/^(?:button|reset|submit)$/i.test(element.type))))
        element.select();
    } catch (e) { }
    return element;
  },

  disable: function(element) {
    element = $(element);
    element.disabled = true;
    return element;
  },

  enable: function(element) {
    element = $(element);
    element.disabled = false;
    return element;
  }
};

/*--------------------------------------------------------------------------*/

var Field = Form.Element;

var $F = Form.Element.Methods.getValue;

/*--------------------------------------------------------------------------*/

Form.Element.Serializers = {
  input: function(element, value) {
    switch (element.type.toLowerCase()) {
      case 'checkbox':
      case 'radio':
        return Form.Element.Serializers.inputSelector(element, value);
      default:
        return Form.Element.Serializers.textarea(element, value);
    }
  },

  inputSelector: function(element, value) {
    if (Object.isUndefined(value)) return element.checked ? element.value : null;
    else element.checked = !!value;
  },

  textarea: function(element, value) {
    if (Object.isUndefined(value)) return element.value;
    else element.value = value;
  },

  select: function(element, value) {
    if (Object.isUndefined(value))
      return this[element.type == 'select-one' ?
        'selectOne' : 'selectMany'](element);
    else {
      var opt, currentValue, single = !Object.isArray(value);
      for (var i = 0, length = element.length; i < length; i++) {
        opt = element.options[i];
        currentValue = this.optionValue(opt);
        if (single) {
          if (currentValue == value) {
            opt.selected = true;
            return;
          }
        }
        else opt.selected = value.include(currentValue);
      }
    }
  },

  selectOne: function(element) {
    var index = element.selectedIndex;
    return index >= 0 ? this.optionValue(element.options[index]) : null;
  },

  selectMany: function(element) {
    var values, length = element.length;
    if (!length) return null;

    for (var i = 0, values = []; i < length; i++) {
      var opt = element.options[i];
      if (opt.selected) values.push(this.optionValue(opt));
    }
    return values;
  },

  optionValue: function(opt) {
    return Element.extend(opt).hasAttribute('value') ? opt.value : opt.text;
  }
};

/*--------------------------------------------------------------------------*/


Abstract.TimedObserver = Class.create(PeriodicalExecuter, {
  initialize: function($super, element, frequency, callback) {
    $super(callback, frequency);
    this.element   = $(element);
    this.lastValue = this.getValue();
  },

  execute: function() {
    var value = this.getValue();
    if (Object.isString(this.lastValue) && Object.isString(value) ?
        this.lastValue != value : String(this.lastValue) != String(value)) {
      this.callback(this.element, value);
      this.lastValue = value;
    }
  }
});

Form.Element.Observer = Class.create(Abstract.TimedObserver, {
  getValue: function() {
    return Form.Element.getValue(this.element);
  }
});

Form.Observer = Class.create(Abstract.TimedObserver, {
  getValue: function() {
    return Form.serialize(this.element);
  }
});

/*--------------------------------------------------------------------------*/

Abstract.EventObserver = Class.create({
  initialize: function(element, callback) {
    this.element  = $(element);
    this.callback = callback;

    this.lastValue = this.getValue();
    if (this.element.tagName.toLowerCase() == 'form')
      this.registerFormCallbacks();
    else
      this.registerCallback(this.element);
  },

  onElementEvent: function() {
    var value = this.getValue();
    if (this.lastValue != value) {
      this.callback(this.element, value);
      this.lastValue = value;
    }
  },

  registerFormCallbacks: function() {
    Form.getElements(this.element).each(this.registerCallback, this);
  },

  registerCallback: function(element) {
    if (element.type) {
      switch (element.type.toLowerCase()) {
        case 'checkbox':
        case 'radio':
          Event.observe(element, 'click', this.onElementEvent.bind(this));
          break;
        default:
          Event.observe(element, 'change', this.onElementEvent.bind(this));
          break;
      }
    }
  }
});

Form.Element.EventObserver = Class.create(Abstract.EventObserver, {
  getValue: function() {
    return Form.Element.getValue(this.element);
  }
});

Form.EventObserver = Class.create(Abstract.EventObserver, {
  getValue: function() {
    return Form.serialize(this.element);
  }
});
(function() {

  var Event = {
    KEY_BACKSPACE: 8,
    KEY_TAB:       9,
    KEY_RETURN:   13,
    KEY_ESC:      27,
    KEY_LEFT:     37,
    KEY_UP:       38,
    KEY_RIGHT:    39,
    KEY_DOWN:     40,
    KEY_DELETE:   46,
    KEY_HOME:     36,
    KEY_END:      35,
    KEY_PAGEUP:   33,
    KEY_PAGEDOWN: 34,
    KEY_INSERT:   45,

    cache: {}
  };

  var docEl = document.documentElement;
  var MOUSEENTER_MOUSELEAVE_EVENTS_SUPPORTED = 'onmouseenter' in docEl
    && 'onmouseleave' in docEl;

  var _isButton;
  if (Prototype.Browser.IE) {
    var buttonMap = { 0: 1, 1: 4, 2: 2 };
    _isButton = function(event, code) {
      return event.button === buttonMap[code];
    };
  } else if (Prototype.Browser.WebKit) {
    _isButton = function(event, code) {
      switch (code) {
        case 0: return event.which == 1 && !event.metaKey;
        case 1: return event.which == 1 && event.metaKey;
        default: return false;
      }
    };
  } else {
    _isButton = function(event, code) {
      return event.which ? (event.which === code + 1) : (event.button === code);
    };
  }

  function isLeftClick(event)   { return _isButton(event, 0) }

  function isMiddleClick(event) { return _isButton(event, 1) }

  function isRightClick(event)  { return _isButton(event, 2) }

  function element(event) {
    event = Event.extend(event);

    var node = event.target, type = event.type,
     currentTarget = event.currentTarget;

    if (currentTarget && currentTarget.tagName) {
      if (type === 'load' || type === 'error' ||
        (type === 'click' && currentTarget.tagName.toLowerCase() === 'input'
          && currentTarget.type === 'radio'))
            node = currentTarget;
    }

    if (node.nodeType == Node.TEXT_NODE)
      node = node.parentNode;

    return Element.extend(node);
  }

  function findElement(event, expression) {
    var element = Event.element(event);
    if (!expression) return element;
    var elements = [element].concat(element.ancestors());
    return Selector.findElement(elements, expression, 0);
  }

  function pointer(event) {
    return { x: pointerX(event), y: pointerY(event) };
  }

  function pointerX(event) {
    var docElement = document.documentElement,
     body = document.body || { scrollLeft: 0 };

    return event.pageX || (event.clientX +
      (docElement.scrollLeft || body.scrollLeft) -
      (docElement.clientLeft || 0));
  }

  function pointerY(event) {
    var docElement = document.documentElement,
     body = document.body || { scrollTop: 0 };

    return  event.pageY || (event.clientY +
       (docElement.scrollTop || body.scrollTop) -
       (docElement.clientTop || 0));
  }


  function stop(event) {
    Event.extend(event);
    event.preventDefault();
    event.stopPropagation();

    event.stopped = true;
  }

  Event.Methods = {
    isLeftClick: isLeftClick,
    isMiddleClick: isMiddleClick,
    isRightClick: isRightClick,

    element: element,
    findElement: findElement,

    pointer: pointer,
    pointerX: pointerX,
    pointerY: pointerY,

    stop: stop
  };


  var methods = Object.keys(Event.Methods).inject({ }, function(m, name) {
    m[name] = Event.Methods[name].methodize();
    return m;
  });

  if (Prototype.Browser.IE) {
    function _relatedTarget(event) {
      var element;
      switch (event.type) {
        case 'mouseover': element = event.fromElement; break;
        case 'mouseout':  element = event.toElement;   break;
        default: return null;
      }
      return Element.extend(element);
    }

    Object.extend(methods, {
      stopPropagation: function() { this.cancelBubble = true },
      preventDefault:  function() { this.returnValue = false },
      inspect: function() { return '[object Event]' }
    });

    Event.extend = function(event, element) {
      if (!event) return false;
      if (event._extendedByPrototype) return event;

      event._extendedByPrototype = Prototype.emptyFunction;
      var pointer = Event.pointer(event);

      Object.extend(event, {
        target: event.srcElement || element,
        relatedTarget: _relatedTarget(event),
        pageX:  pointer.x,
        pageY:  pointer.y
      });

      return Object.extend(event, methods);
    };
  } else {
    Event.prototype = window.Event.prototype || document.createEvent('HTMLEvents').__proto__;
    Object.extend(Event.prototype, methods);
    Event.extend = Prototype.K;
  }

  function _createResponder(element, eventName, handler) {
    var registry = Element.retrieve(element, 'prototype_event_registry');

    if (Object.isUndefined(registry)) {
      CACHE.push(element);
      registry = Element.retrieve(element, 'prototype_event_registry', $H());
    }

    var respondersForEvent = registry.get(eventName);
    if (Object.isUndefined(respondersForEvent)) {
      respondersForEvent = [];
      registry.set(eventName, respondersForEvent);
    }

    if (respondersForEvent.pluck('handler').include(handler)) return false;

    var responder;
    if (eventName.include(":")) {
      responder = function(event) {
        if (Object.isUndefined(event.eventName))
          return false;

        if (event.eventName !== eventName)
          return false;

        Event.extend(event, element);
        handler.call(element, event);
      };
    } else {
      if (!MOUSEENTER_MOUSELEAVE_EVENTS_SUPPORTED &&
       (eventName === "mouseenter" || eventName === "mouseleave")) {
        if (eventName === "mouseenter" || eventName === "mouseleave") {
          responder = function(event) {
            Event.extend(event, element);

            var parent = event.relatedTarget;
            while (parent && parent !== element) {
              try { parent = parent.parentNode; }
              catch(e) { parent = element; }
            }

            if (parent === element) return;

            handler.call(element, event);
          };
        }
      } else {
        responder = function(event) {
          Event.extend(event, element);
          handler.call(element, event);
        };
      }
    }

    responder.handler = handler;
    respondersForEvent.push(responder);
    return responder;
  }

  function _destroyCache() {
    for (var i = 0, length = CACHE.length; i < length; i++) {
      Event.stopObserving(CACHE[i]);
      CACHE[i] = null;
    }
  }

  var CACHE = [];

  if (Prototype.Browser.IE)
    window.attachEvent('onunload', _destroyCache);

  if (Prototype.Browser.WebKit)
    window.addEventListener('unload', Prototype.emptyFunction, false);


  var _getDOMEventName = Prototype.K;

  if (!MOUSEENTER_MOUSELEAVE_EVENTS_SUPPORTED) {
    _getDOMEventName = function(eventName) {
      var translations = { mouseenter: "mouseover", mouseleave: "mouseout" };
      return eventName in translations ? translations[eventName] : eventName;
    };
  }

  function observe(element, eventName, handler) {
    element = $(element);

    var responder = _createResponder(element, eventName, handler);

    if (!responder) return element;

    if (eventName.include(':')) {
      if (element.addEventListener)
        element.addEventListener("dataavailable", responder, false);
      else {
        element.attachEvent("ondataavailable", responder);
        element.attachEvent("onfilterchange", responder);
      }
    } else {
      var actualEventName = _getDOMEventName(eventName);

      if (element.addEventListener)
        element.addEventListener(actualEventName, responder, false);
      else
        element.attachEvent("on" + actualEventName, responder);
    }

    return element;
  }

  function stopObserving(element, eventName, handler) {
    element = $(element);

    var registry = Element.retrieve(element, 'prototype_event_registry');

    if (Object.isUndefined(registry)) return element;

    if (eventName && !handler) {
      var responders = registry.get(eventName);

      if (Object.isUndefined(responders)) return element;

      responders.each( function(r) {
        Element.stopObserving(element, eventName, r.handler);
      });
      return element;
    } else if (!eventName) {
      registry.each( function(pair) {
        var eventName = pair.key, responders = pair.value;

        responders.each( function(r) {
          Element.stopObserving(element, eventName, r.handler);
        });
      });
      return element;
    }

    var responders = registry.get(eventName);

    if (!responders) return;

    var responder = responders.find( function(r) { return r.handler === handler; });
    if (!responder) return element;

    var actualEventName = _getDOMEventName(eventName);

    if (eventName.include(':')) {
      if (element.removeEventListener)
        element.removeEventListener("dataavailable", responder, false);
      else {
        element.detachEvent("ondataavailable", responder);
        element.detachEvent("onfilterchange",  responder);
      }
    } else {
      if (element.removeEventListener)
        element.removeEventListener(actualEventName, responder, false);
      else
        element.detachEvent('on' + actualEventName, responder);
    }

    registry.set(eventName, responders.without(responder));

    return element;
  }

  function fire(element, eventName, memo, bubble) {
    element = $(element);

    if (Object.isUndefined(bubble))
      bubble = true;

    if (element == document && document.createEvent && !element.dispatchEvent)
      element = document.documentElement;

    var event;
    if (document.createEvent) {
      event = document.createEvent('HTMLEvents');
      event.initEvent('dataavailable', true, true);
    } else {
      event = document.createEventObject();
      event.eventType = bubble ? 'ondataavailable' : 'onfilterchange';
    }

    event.eventName = eventName;
    event.memo = memo || { };

    if (document.createEvent)
      element.dispatchEvent(event);
    else
      element.fireEvent(event.eventType, event);

    return Event.extend(event);
  }


  Object.extend(Event, Event.Methods);

  Object.extend(Event, {
    fire:          fire,
    observe:       observe,
    stopObserving: stopObserving
  });

  Element.addMethods({
    fire:          fire,

    observe:       observe,

    stopObserving: stopObserving
  });

  Object.extend(document, {
    fire:          fire.methodize(),

    observe:       observe.methodize(),

    stopObserving: stopObserving.methodize(),

    loaded:        false
  });

  if (window.Event) Object.extend(window.Event, Event);
  else window.Event = Event;
})();

(function() {
  /* Support for the DOMContentLoaded event is based on work by Dan Webb,
     Matthias Miller, Dean Edwards, John Resig, and Diego Perini. */

  var timer;

  function fireContentLoadedEvent() {
    if (document.loaded) return;
    if (timer) window.clearTimeout(timer);
    document.loaded = true;
    document.fire('dom:loaded');
  }

  function checkReadyState() {
    if (document.readyState === 'complete') {
      document.stopObserving('readystatechange', checkReadyState);
      fireContentLoadedEvent();
    }
  }

  function pollDoScroll() {
    try { document.documentElement.doScroll('left'); }
    catch(e) {
      timer = pollDoScroll.defer();
      return;
    }
    fireContentLoadedEvent();
  }

  if (document.addEventListener) {
    document.addEventListener('DOMContentLoaded', fireContentLoadedEvent, false);
  } else {
    document.observe('readystatechange', checkReadyState);
    if (window == top)
      timer = pollDoScroll.defer();
  }

  Event.observe(window, 'load', fireContentLoadedEvent);
})();

Element.addMethods();

/*------------------------------- DEPRECATED -------------------------------*/

Hash.toQueryString = Object.toQueryString;

var Toggle = { display: Element.toggle };

Element.Methods.childOf = Element.Methods.descendantOf;

var Insertion = {
  Before: function(element, content) {
    return Element.insert(element, {before:content});
  },

  Top: function(element, content) {
    return Element.insert(element, {top:content});
  },

  Bottom: function(element, content) {
    return Element.insert(element, {bottom:content});
  },

  After: function(element, content) {
    return Element.insert(element, {after:content});
  }
};

var $continue = new Error('"throw $continue" is deprecated, use "return" instead');

var Position = {
  includeScrollOffsets: false,

  prepare: function() {
    this.deltaX =  window.pageXOffset
                || document.documentElement.scrollLeft
                || document.body.scrollLeft
                || 0;
    this.deltaY =  window.pageYOffset
                || document.documentElement.scrollTop
                || document.body.scrollTop
                || 0;
  },

  within: function(element, x, y) {
    if (this.includeScrollOffsets)
      return this.withinIncludingScrolloffsets(element, x, y);
    this.xcomp = x;
    this.ycomp = y;
    this.offset = Element.cumulativeOffset(element);

    return (y >= this.offset[1] &&
            y <  this.offset[1] + element.offsetHeight &&
            x >= this.offset[0] &&
            x <  this.offset[0] + element.offsetWidth);
  },

  withinIncludingScrolloffsets: function(element, x, y) {
    var offsetcache = Element.cumulativeScrollOffset(element);

    this.xcomp = x + offsetcache[0] - this.deltaX;
    this.ycomp = y + offsetcache[1] - this.deltaY;
    this.offset = Element.cumulativeOffset(element);

    return (this.ycomp >= this.offset[1] &&
            this.ycomp <  this.offset[1] + element.offsetHeight &&
            this.xcomp >= this.offset[0] &&
            this.xcomp <  this.offset[0] + element.offsetWidth);
  },

  overlap: function(mode, element) {
    if (!mode) return 0;
    if (mode == 'vertical')
      return ((this.offset[1] + element.offsetHeight) - this.ycomp) /
        element.offsetHeight;
    if (mode == 'horizontal')
      return ((this.offset[0] + element.offsetWidth) - this.xcomp) /
        element.offsetWidth;
  },


  cumulativeOffset: Element.Methods.cumulativeOffset,

  positionedOffset: Element.Methods.positionedOffset,

  absolutize: function(element) {
    Position.prepare();
    return Element.absolutize(element);
  },

  relativize: function(element) {
    Position.prepare();
    return Element.relativize(element);
  },

  realOffset: Element.Methods.cumulativeScrollOffset,

  offsetParent: Element.Methods.getOffsetParent,

  page: Element.Methods.viewportOffset,

  clone: function(source, target, options) {
    options = options || { };
    return Element.clonePosition(target, source, options);
  }
};

/*--------------------------------------------------------------------------*/

if (!document.getElementsByClassName) document.getElementsByClassName = function(instanceMethods){
  function iter(name) {
    return name.blank() ? null : "[contains(concat(' ', @class, ' '), ' " + name + " ')]";
  }

  instanceMethods.getElementsByClassName = Prototype.BrowserFeatures.XPath ?
  function(element, className) {
    className = className.toString().strip();
    var cond = /\s/.test(className) ? $w(className).map(iter).join('') : iter(className);
    return cond ? document._getElementsByXPath('.//*' + cond, element) : [];
  } : function(element, className) {
    className = className.toString().strip();
    var elements = [], classNames = (/\s/.test(className) ? $w(className) : null);
    if (!classNames && !className) return elements;

try{
    nodes = $(element).getElementsByTagName('*');
    className = ' ' + className + ' ';
    for (var i = 0, child, cn; child = nodes[i]; i++) {
      if (child.className && (cn = ' ' + child.className + ' ') && (cn.include(className) ||
          (classNames && classNames.all(function(name) {
            return !name.toString().blank() && cn.include(' ' + name + ' ');
          }))))
        elements.push(Element.extend(child));
    }
}catch(e){}    

    return elements;
  };

  return function(className, parentElement) {
    return $(parentElement || document.body).getElementsByClassName(className);
  };
}(Element.Methods);

/*--------------------------------------------------------------------------*/

Element.ClassNames = Class.create();
Element.ClassNames.prototype = {
  initialize: function(element) {
    this.element = $(element);
  },

  _each: function(iterator) {
    this.element.className.split(/\s+/).select(function(name) {
      return name.length > 0;
    })._each(iterator);
  },

  set: function(className) {
    this.element.className = className;
  },

  add: function(classNameToAdd) {
    if (this.include(classNameToAdd)) return;
    this.set($A(this).concat(classNameToAdd).join(' '));
  },

  remove: function(classNameToRemove) {
    if (!this.include(classNameToRemove)) return;
    this.set($A(this).without(classNameToRemove).join(' '));
  },

  toString: function() {
    return $A(this).join(' ');
  }
};

Object.extend(Element.ClassNames.prototype, Enumerable);

/*--------------------------------------------------------------------------*/

(function(){
  
  var eventMatchers = {
    'HTMLEvents': /^(?:load|unload|abort|error|select|change|submit|reset|focus|blur|resize|scroll)$/,
    'MouseEvents': /^(?:click|mouse(?:down|up|over|move|out))$/
  }
  var defaultOptions = {
    pointerX: 0,
    pointerY: 0,
    button: 0,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    metaKey: false,
    bubbles: true,
    cancelable: true
  }
  
  Event.simulate = function(element, eventName) {
    var options = Object.extend(defaultOptions, arguments[2] || { });
    var oEvent, eventType = null;
    
    element = $(element);
    
    for (var name in eventMatchers) {
      if (eventMatchers[name].test(eventName)) { eventType = name; break; }
    }

    if (!eventType)
      throw new SyntaxError('Only HTMLEvents and MouseEvents interfaces are supported');

    if (document.createEvent) {
      oEvent = document.createEvent(eventType);
      if (eventType == 'HTMLEvents') {
        oEvent.initEvent(eventName, options.bubbles, options.cancelable);
      }
      else {
        oEvent.initMouseEvent(eventName, options.bubbles, options.cancelable, document.defaultView,
          options.button, options.pointerX, options.pointerY, options.pointerX, options.pointerY,
          options.ctrlKey, options.altKey, options.shiftKey, options.metaKey, options.button, element);
      }
      element.dispatchEvent(oEvent);
    }
    else {
      options.clientX = options.pointerX;
      options.clientY = options.pointerY;
      oEvent = Object.extend(document.createEventObject(), options);
      element.fireEvent('on' + eventName, oEvent);
    }
    return element;
  }
  
  Element.addMethods({ simulate: Event.simulate });
})()




// script.aculo.us effects.js v1.8.3, Thu Oct 08 11:23:33 +0200 2009

// Copyright (c) 2005-2009 Thomas Fuchs (http://script.aculo.us, http://mir.aculo.us)
// Contributors:
//  Justin Palmer (http://encytemedia.com/)
//  Mark Pilgrim (http://diveintomark.org/)
//  Martin Bialasinki
//
// script.aculo.us is freely distributable under the terms of an MIT-style license.
// For details, see the script.aculo.us web site: http://script.aculo.us/

// converts rgb() and #xxx to #xxxxxx format,
// returns self (or first argument) if not convertable
String.prototype.parseColor = function() {
  var color = '#';
  if (this.slice(0,4) == 'rgb(') {
    var cols = this.slice(4,this.length-1).split(',');
    var i=0; do { color += parseInt(cols[i]).toColorPart() } while (++i<3);
  } else {
    if (this.slice(0,1) == '#') {
      if (this.length==4) for(var i=1;i<4;i++) color += (this.charAt(i) + this.charAt(i)).toLowerCase();
      if (this.length==7) color = this.toLowerCase();
    }
  }
  return (color.length==7 ? color : (arguments[0] || this));
};

/*--------------------------------------------------------------------------*/

Element.collectTextNodes = function(element) {
  return $A($(element).childNodes).collect( function(node) {
    return (node.nodeType==3 ? node.nodeValue :
      (node.hasChildNodes() ? Element.collectTextNodes(node) : ''));
  }).flatten().join('');
};

Element.collectTextNodesIgnoreClass = function(element, className) {
  return $A($(element).childNodes).collect( function(node) {
    return (node.nodeType==3 ? node.nodeValue :
      ((node.hasChildNodes() && !Element.hasClassName(node,className)) ?
        Element.collectTextNodesIgnoreClass(node, className) : ''));
  }).flatten().join('');
};

Element.setContentZoom = function(element, percent) {
  element = $(element);
  element.setStyle({fontSize: (percent/100) + 'em'});
  if (Prototype.Browser.WebKit) window.scrollBy(0,0);
  return element;
};

Element.getInlineOpacity = function(element){
  return $(element).style.opacity || '';
};

Element.forceRerendering = function(element) {
  try {
    element = $(element);
    var n = document.createTextNode(' ');
    element.appendChild(n);
    element.removeChild(n);
  } catch(e) { }
};

/*--------------------------------------------------------------------------*/

var Effect = {
  _elementDoesNotExistError: {
    name: 'ElementDoesNotExistError',
    message: 'The specified DOM element does not exist, but is required for this effect to operate'
  },
  Transitions: {
    linear: Prototype.K,
    sinoidal: function(pos) {
      return (-Math.cos(pos*Math.PI)/2) + .5;
    },
    reverse: function(pos) {
      return 1-pos;
    },
    flicker: function(pos) {
      var pos = ((-Math.cos(pos*Math.PI)/4) + .75) + Math.random()/4;
      return pos > 1 ? 1 : pos;
    },
    wobble: function(pos) {
      return (-Math.cos(pos*Math.PI*(9*pos))/2) + .5;
    },
    pulse: function(pos, pulses) {
      return (-Math.cos((pos*((pulses||5)-.5)*2)*Math.PI)/2) + .5;
    },
    spring: function(pos) {
      return 1 - (Math.cos(pos * 4.5 * Math.PI) * Math.exp(-pos * 6));
    },
    none: function(pos) {
      return 0;
    },
    full: function(pos) {
      return 1;
    }
  },
  DefaultOptions: {
    duration:   1.0,   // seconds
    fps:        100,   // 100= assume 66fps max.
    sync:       false, // true for combining
    from:       0.0,
    to:         1.0,
    delay:      0.0,
    queue:      'parallel'
  },
  tagifyText: function(element) {
    var tagifyStyle = 'position:relative';
    if (Prototype.Browser.IE) tagifyStyle += ';zoom:1';

    element = $(element);
    $A(element.childNodes).each( function(child) {
      if (child.nodeType==3) {
        child.nodeValue.toArray().each( function(character) {
          element.insertBefore(
            new Element('span', {style: tagifyStyle}).update(
              character == ' ' ? String.fromCharCode(160) : character),
              child);
        });
        Element.remove(child);
      }
    });
  },
  multiple: function(element, effect) {
    var elements;
    if (((typeof element == 'object') ||
        Object.isFunction(element)) &&
       (element.length))
      elements = element;
    else
      elements = $(element).childNodes;

    var options = Object.extend({
      speed: 0.1,
      delay: 0.0
    }, arguments[2] || { });
    var masterDelay = options.delay;

    $A(elements).each( function(element, index) {
      new effect(element, Object.extend(options, { delay: index * options.speed + masterDelay }));
    });
  },
  PAIRS: {
    'slide':  ['SlideDown','SlideUp'],
    'blind':  ['BlindDown','BlindUp'],
    'appear': ['Appear','Fade']
  },
  toggle: function(element, effect, options) {
    element = $(element);
    effect  = (effect || 'appear').toLowerCase();
    
    return Effect[ Effect.PAIRS[ effect ][ element.visible() ? 1 : 0 ] ](element, Object.extend({
      queue: { position:'end', scope:(element.id || 'global'), limit: 1 }
    }, options || {}));
  }
};

Effect.DefaultOptions.transition = Effect.Transitions.sinoidal;

/* ------------- core effects ------------- */

Effect.ScopedQueue = Class.create(Enumerable, {
  initialize: function() {
    this.effects  = [];
    this.interval = null;
  },
  _each: function(iterator) {
    this.effects._each(iterator);
  },
  add: function(effect) {
    var timestamp = new Date().getTime();

    var position = Object.isString(effect.options.queue) ?
      effect.options.queue : effect.options.queue.position;

    switch(position) {
      case 'front':
        // move unstarted effects after this effect
        this.effects.findAll(function(e){ return e.state=='idle' }).each( function(e) {
            e.startOn  += effect.finishOn;
            e.finishOn += effect.finishOn;
          });
        break;
      case 'with-last':
        timestamp = this.effects.pluck('startOn').max() || timestamp;
        break;
      case 'end':
        // start effect after last queued effect has finished
        timestamp = this.effects.pluck('finishOn').max() || timestamp;
        break;
    }

    effect.startOn  += timestamp;
    effect.finishOn += timestamp;

    if (!effect.options.queue.limit || (this.effects.length < effect.options.queue.limit))
      this.effects.push(effect);

    if (!this.interval)
      this.interval = setInterval(this.loop.bind(this), 15);
  },
  remove: function(effect) {
    this.effects = this.effects.reject(function(e) { return e==effect });
    if (this.effects.length == 0) {
      clearInterval(this.interval);
      this.interval = null;
    }
  },
  loop: function() {
    var timePos = new Date().getTime();
    for(var i=0, len=this.effects.length;i<len;i++)
      this.effects[i] && this.effects[i].loop(timePos);
  }
});

Effect.Queues = {
  instances: $H(),
  get: function(queueName) {
    if (!Object.isString(queueName)) return queueName;

    return this.instances.get(queueName) ||
      this.instances.set(queueName, new Effect.ScopedQueue());
  }
};
Effect.Queue = Effect.Queues.get('global');

Effect.Base = Class.create({
  position: null,
  start: function(options) {
    if (options && options.transition === false) options.transition = Effect.Transitions.linear;
    this.options      = Object.extend(Object.extend({ },Effect.DefaultOptions), options || { });
    this.currentFrame = 0;
    this.state        = 'idle';
    this.startOn      = this.options.delay*1000;
    this.finishOn     = this.startOn+(this.options.duration*1000);
    this.fromToDelta  = this.options.to-this.options.from;
    this.totalTime    = this.finishOn-this.startOn;
    this.totalFrames  = this.options.fps*this.options.duration;

    this.render = (function() {
      function dispatch(effect, eventName) {
        if (effect.options[eventName + 'Internal'])
          effect.options[eventName + 'Internal'](effect);
        if (effect.options[eventName])
          effect.options[eventName](effect);
      }

      return function(pos) {
        if (this.state === "idle") {
          this.state = "running";
          dispatch(this, 'beforeSetup');
          if (this.setup) this.setup();
          dispatch(this, 'afterSetup');
        }
        if (this.state === "running") {
          pos = (this.options.transition(pos) * this.fromToDelta) + this.options.from;
          this.position = pos;
          dispatch(this, 'beforeUpdate');
          if (this.update) this.update(pos);
          dispatch(this, 'afterUpdate');
        }
      };
    })();

    this.event('beforeStart');
    if (!this.options.sync)
      Effect.Queues.get(Object.isString(this.options.queue) ?
        'global' : this.options.queue.scope).add(this);
  },
  loop: function(timePos) {
    if (timePos >= this.startOn) {
      if (timePos >= this.finishOn) {
        this.render(1.0);
        this.cancel();
        this.event('beforeFinish');
        if (this.finish) this.finish();
        this.event('afterFinish');
        return;
      }
      var pos   = (timePos - this.startOn) / this.totalTime,
          frame = (pos * this.totalFrames).round();
      if (frame > this.currentFrame) {
        this.render(pos);
        this.currentFrame = frame;
      }
    }
  },
  cancel: function() {
    if (!this.options.sync)
      Effect.Queues.get(Object.isString(this.options.queue) ?
        'global' : this.options.queue.scope).remove(this);
    this.state = 'finished';
  },
  event: function(eventName) {
    if (this.options[eventName + 'Internal']) this.options[eventName + 'Internal'](this);
    if (this.options[eventName]) this.options[eventName](this);
  },
  inspect: function() {
    var data = $H();
    for(property in this)
      if (!Object.isFunction(this[property])) data.set(property, this[property]);
    return '#<Effect:' + data.inspect() + ',options:' + $H(this.options).inspect() + '>';
  }
});

Effect.Parallel = Class.create(Effect.Base, {
  initialize: function(effects) {
    this.effects = effects || [];
    this.start(arguments[1]);
  },
  update: function(position) {
    this.effects.invoke('render', position);
  },
  finish: function(position) {
    this.effects.each( function(effect) {
      effect.render(1.0);
      effect.cancel();
      effect.event('beforeFinish');
      if (effect.finish) effect.finish(position);
      effect.event('afterFinish');
    });
  }
});

Effect.Tween = Class.create(Effect.Base, {
  initialize: function(object, from, to) {
    object = Object.isString(object) ? $(object) : object;
    var args = $A(arguments), method = args.last(),
      options = args.length == 5 ? args[3] : null;
    this.method = Object.isFunction(method) ? method.bind(object) :
      Object.isFunction(object[method]) ? object[method].bind(object) :
      function(value) { object[method] = value };
    this.start(Object.extend({ from: from, to: to }, options || { }));
  },
  update: function(position) {
    this.method(position);
  }
});

Effect.Event = Class.create(Effect.Base, {
  initialize: function() {
    this.start(Object.extend({ duration: 0 }, arguments[0] || { }));
  },
  update: Prototype.emptyFunction
});

Effect.Opacity = Class.create(Effect.Base, {
  initialize: function(element) {
    this.element = $(element);
    if (!this.element) throw(Effect._elementDoesNotExistError);
    // make this work on IE on elements without 'layout'
    if (Prototype.Browser.IE && (!this.element.currentStyle.hasLayout))
      this.element.setStyle({zoom: 1});
    var options = Object.extend({
      from: this.element.getOpacity() || 0.0,
      to:   1.0
    }, arguments[1] || { });
    this.start(options);
  },
  update: function(position) {
    this.element.setOpacity(position);
  }
});

Effect.Move = Class.create(Effect.Base, {
  initialize: function(element) {
    this.element = $(element);
    if (!this.element) throw(Effect._elementDoesNotExistError);
    var options = Object.extend({
      x:    0,
      y:    0,
      mode: 'relative'
    }, arguments[1] || { });
    this.start(options);
  },
  setup: function() {
    this.element.makePositioned();
    this.originalLeft = parseFloat(this.element.getStyle('left') || '0');
    this.originalTop  = parseFloat(this.element.getStyle('top')  || '0');
    if (this.options.mode == 'absolute') {
      this.options.x = this.options.x - this.originalLeft;
      this.options.y = this.options.y - this.originalTop;
    }
  },
  update: function(position) {
    this.element.setStyle({
      left: (this.options.x  * position + this.originalLeft).round() + 'px',
      top:  (this.options.y  * position + this.originalTop).round()  + 'px'
    });
  }
});

// for backwards compatibility
Effect.MoveBy = function(element, toTop, toLeft) {
  return new Effect.Move(element,
    Object.extend({ x: toLeft, y: toTop }, arguments[3] || { }));
};

Effect.Scale = Class.create(Effect.Base, {
  initialize: function(element, percent) {
    this.element = $(element);
    if (!this.element) throw(Effect._elementDoesNotExistError);
    var options = Object.extend({
      scaleX: true,
      scaleY: true,
      scaleContent: true,
      scaleFromCenter: false,
      scaleMode: 'box',        // 'box' or 'contents' or { } with provided values
      scaleFrom: 100.0,
      scaleTo:   percent
    }, arguments[2] || { });
    this.start(options);
  },
  setup: function() {
    this.restoreAfterFinish = this.options.restoreAfterFinish || false;
    this.elementPositioning = this.element.getStyle('position');

    this.originalStyle = { };
    ['top','left','width','height','fontSize'].each( function(k) {
      this.originalStyle[k] = this.element.style[k];
    }.bind(this));

    this.originalTop  = this.element.offsetTop;
    this.originalLeft = this.element.offsetLeft;

    var fontSize = this.element.getStyle('font-size') || '100%';
    ['em','px','%','pt'].each( function(fontSizeType) {
      if (fontSize.indexOf(fontSizeType)>0) {
        this.fontSize     = parseFloat(fontSize);
        this.fontSizeType = fontSizeType;
      }
    }.bind(this));

    this.factor = (this.options.scaleTo - this.options.scaleFrom)/100;

    this.dims = null;
    if (this.options.scaleMode=='box')
      this.dims = [this.element.offsetHeight, this.element.offsetWidth];
    if (/^content/.test(this.options.scaleMode))
      this.dims = [this.element.scrollHeight, this.element.scrollWidth];
    if (!this.dims)
      this.dims = [this.options.scaleMode.originalHeight,
                   this.options.scaleMode.originalWidth];
  },
  update: function(position) {
    var currentScale = (this.options.scaleFrom/100.0) + (this.factor * position);
    if (this.options.scaleContent && this.fontSize)
      this.element.setStyle({fontSize: this.fontSize * currentScale + this.fontSizeType });
    this.setDimensions(this.dims[0] * currentScale, this.dims[1] * currentScale);
  },
  finish: function(position) {
    if (this.restoreAfterFinish) this.element.setStyle(this.originalStyle);
  },
  setDimensions: function(height, width) {
    var d = { };
    if (this.options.scaleX) d.width = width.round() + 'px';
    if (this.options.scaleY) d.height = height.round() + 'px';
    if (this.options.scaleFromCenter) {
      var topd  = (height - this.dims[0])/2;
      var leftd = (width  - this.dims[1])/2;
      if (this.elementPositioning == 'absolute') {
        if (this.options.scaleY) d.top = this.originalTop-topd + 'px';
        if (this.options.scaleX) d.left = this.originalLeft-leftd + 'px';
      } else {
        if (this.options.scaleY) d.top = -topd + 'px';
        if (this.options.scaleX) d.left = -leftd + 'px';
      }
    }
    this.element.setStyle(d);
  }
});

Effect.Highlight = Class.create(Effect.Base, {
  initialize: function(element) {
    this.element = $(element);
    if (!this.element) throw(Effect._elementDoesNotExistError);
    var options = Object.extend({ startcolor: '#ffff99' }, arguments[1] || { });
    this.start(options);
  },
  setup: function() {
    // Prevent executing on elements not in the layout flow
    if (this.element.getStyle('display')=='none') { this.cancel(); return; }
    // Disable background image during the effect
    this.oldStyle = { };
    if (!this.options.keepBackgroundImage) {
      this.oldStyle.backgroundImage = this.element.getStyle('background-image');
      this.element.setStyle({backgroundImage: 'none'});
    }
    if (!this.options.endcolor)
      this.options.endcolor = this.element.getStyle('background-color').parseColor('#ffffff');
    if (!this.options.restorecolor)
      this.options.restorecolor = this.element.getStyle('background-color');
    // init color calculations
    this._base  = $R(0,2).map(function(i){ return parseInt(this.options.startcolor.slice(i*2+1,i*2+3),16) }.bind(this));
    this._delta = $R(0,2).map(function(i){ return parseInt(this.options.endcolor.slice(i*2+1,i*2+3),16)-this._base[i] }.bind(this));
  },
  update: function(position) {
    this.element.setStyle({backgroundColor: $R(0,2).inject('#',function(m,v,i){
      return m+((this._base[i]+(this._delta[i]*position)).round().toColorPart()); }.bind(this)) });
  },
  finish: function() {
    this.element.setStyle(Object.extend(this.oldStyle, {
      backgroundColor: this.options.restorecolor
    }));
  }
});

Effect.ScrollTo = function(element) {
  var options = arguments[1] || { },
  scrollOffsets = document.viewport.getScrollOffsets(),
  elementOffsets = $(element).cumulativeOffset();

  if (options.offset) elementOffsets[1] += options.offset;

  return new Effect.Tween(null,
    scrollOffsets.top,
    elementOffsets[1],
    options,
    function(p){ scrollTo(scrollOffsets.left, p.round()); }
  );
};

/* ------------- combination effects ------------- */

Effect.Fade = function(element) {
  element = $(element);
  var oldOpacity = element.getInlineOpacity();
  var options = Object.extend({
    from: element.getOpacity() || 1.0,
    to:   0.0,
    afterFinishInternal: function(effect) {
      if (effect.options.to!=0) return;
      effect.element.hide().setStyle({opacity: oldOpacity});
    }
  }, arguments[1] || { });
  return new Effect.Opacity(element,options);
};

Effect.Appear = function(element) {
  element = $(element);
  var options = Object.extend({
  from: (element.getStyle('display') == 'none' ? 0.0 : element.getOpacity() || 0.0),
  to:   1.0,
  // force Safari to render floated elements properly
  afterFinishInternal: function(effect) {
    effect.element.forceRerendering();
  },
  beforeSetup: function(effect) {
    effect.element.setOpacity(effect.options.from).show();
  }}, arguments[1] || { });
  return new Effect.Opacity(element,options);
};

Effect.Puff = function(element) {
  element = $(element);
  var oldStyle = {
    opacity: element.getInlineOpacity(),
    position: element.getStyle('position'),
    top:  element.style.top,
    left: element.style.left,
    width: element.style.width,
    height: element.style.height
  };
  return new Effect.Parallel(
   [ new Effect.Scale(element, 200,
      { sync: true, scaleFromCenter: true, scaleContent: true, restoreAfterFinish: true }),
     new Effect.Opacity(element, { sync: true, to: 0.0 } ) ],
     Object.extend({ duration: 1.0,
      beforeSetupInternal: function(effect) {
        Position.absolutize(effect.effects[0].element);
      },
      afterFinishInternal: function(effect) {
         effect.effects[0].element.hide().setStyle(oldStyle); }
     }, arguments[1] || { })
   );
};

Effect.BlindUp = function(element) {
  element = $(element);
  element.makeClipping();
  return new Effect.Scale(element, 0,
    Object.extend({ scaleContent: false,
      scaleX: false,
      restoreAfterFinish: true,
      afterFinishInternal: function(effect) {
        effect.element.hide().undoClipping();
      }
    }, arguments[1] || { })
  );
};

Effect.BlindDown = function(element) {
  element = $(element);
  var elementDimensions = element.getDimensions();
  return new Effect.Scale(element, 100, Object.extend({
    scaleContent: false,
    scaleX: false,
    scaleFrom: 0,
    scaleMode: {originalHeight: elementDimensions.height, originalWidth: elementDimensions.width},
    restoreAfterFinish: true,
    afterSetup: function(effect) {
      effect.element.makeClipping().setStyle({height: '0px'}).show();
    },
    afterFinishInternal: function(effect) {
      effect.element.undoClipping();
    }
  }, arguments[1] || { }));
};

Effect.SwitchOff = function(element) {
  element = $(element);
  var oldOpacity = element.getInlineOpacity();
  return new Effect.Appear(element, Object.extend({
    duration: 0.4,
    from: 0,
    transition: Effect.Transitions.flicker,
    afterFinishInternal: function(effect) {
      new Effect.Scale(effect.element, 1, {
        duration: 0.3, scaleFromCenter: true,
        scaleX: false, scaleContent: false, restoreAfterFinish: true,
        beforeSetup: function(effect) {
          effect.element.makePositioned().makeClipping();
        },
        afterFinishInternal: function(effect) {
          effect.element.hide().undoClipping().undoPositioned().setStyle({opacity: oldOpacity});
        }
      });
    }
  }, arguments[1] || { }));
};

Effect.DropOut = function(element) {
  element = $(element);
  var oldStyle = {
    top: element.getStyle('top'),
    left: element.getStyle('left'),
    opacity: element.getInlineOpacity() };
  return new Effect.Parallel(
    [ new Effect.Move(element, {x: 0, y: 100, sync: true }),
      new Effect.Opacity(element, { sync: true, to: 0.0 }) ],
    Object.extend(
      { duration: 0.5,
        beforeSetup: function(effect) {
          effect.effects[0].element.makePositioned();
        },
        afterFinishInternal: function(effect) {
          effect.effects[0].element.hide().undoPositioned().setStyle(oldStyle);
        }
      }, arguments[1] || { }));
};

Effect.Shake = function(element) {
  element = $(element);
  var options = Object.extend({
    distance: 20,
    duration: 0.5
  }, arguments[1] || {});
  var distance = parseFloat(options.distance);
  var split = parseFloat(options.duration) / 10.0;
  var oldStyle = {
    top: element.getStyle('top'),
    left: element.getStyle('left') };
    return new Effect.Move(element,
      { x:  distance, y: 0, duration: split, afterFinishInternal: function(effect) {
    new Effect.Move(effect.element,
      { x: -distance*2, y: 0, duration: split*2,  afterFinishInternal: function(effect) {
    new Effect.Move(effect.element,
      { x:  distance*2, y: 0, duration: split*2,  afterFinishInternal: function(effect) {
    new Effect.Move(effect.element,
      { x: -distance*2, y: 0, duration: split*2,  afterFinishInternal: function(effect) {
    new Effect.Move(effect.element,
      { x:  distance*2, y: 0, duration: split*2,  afterFinishInternal: function(effect) {
    new Effect.Move(effect.element,
      { x: -distance, y: 0, duration: split, afterFinishInternal: function(effect) {
        effect.element.undoPositioned().setStyle(oldStyle);
  }}); }}); }}); }}); }}); }});
};

Effect.SlideDown = function(element) {
  element = $(element).cleanWhitespace();
  // SlideDown need to have the content of the element wrapped in a container element with fixed height!
  var oldInnerBottom = element.down().getStyle('bottom');
  var elementDimensions = element.getDimensions();
  return new Effect.Scale(element, 100, Object.extend({
    scaleContent: false,
    scaleX: false,
    scaleFrom: window.opera ? 0 : 1,
    scaleMode: {originalHeight: elementDimensions.height, originalWidth: elementDimensions.width},
    restoreAfterFinish: true,
    afterSetup: function(effect) {
      effect.element.makePositioned();
      effect.element.down().makePositioned();
      if (window.opera) effect.element.setStyle({top: ''});
      effect.element.makeClipping().setStyle({height: '0px'}).show();
    },
    afterUpdateInternal: function(effect) {
      effect.element.down().setStyle({bottom:
        (effect.dims[0] - effect.element.clientHeight) + 'px' });
    },
    afterFinishInternal: function(effect) {
      effect.element.undoClipping().undoPositioned();
      effect.element.down().undoPositioned().setStyle({bottom: oldInnerBottom}); }
    }, arguments[1] || { })
  );
};

Effect.SlideUp = function(element) {
  element = $(element).cleanWhitespace();
  var oldInnerBottom = element.down().getStyle('bottom');
  var elementDimensions = element.getDimensions();
  return new Effect.Scale(element, window.opera ? 0 : 1,
   Object.extend({ scaleContent: false,
    scaleX: false,
    scaleMode: 'box',
    scaleFrom: 100,
    scaleMode: {originalHeight: elementDimensions.height, originalWidth: elementDimensions.width},
    restoreAfterFinish: true,
    afterSetup: function(effect) {
      effect.element.makePositioned();
      effect.element.down().makePositioned();
      if (window.opera) effect.element.setStyle({top: ''});
      effect.element.makeClipping().show();
    },
    afterUpdateInternal: function(effect) {
      effect.element.down().setStyle({bottom:
        (effect.dims[0] - effect.element.clientHeight) + 'px' });
    },
    afterFinishInternal: function(effect) {
      effect.element.hide().undoClipping().undoPositioned();
      effect.element.down().undoPositioned().setStyle({bottom: oldInnerBottom});
    }
   }, arguments[1] || { })
  );
};

// Bug in opera makes the TD containing this element expand for a instance after finish
Effect.Squish = function(element) {
  return new Effect.Scale(element, window.opera ? 1 : 0, {
    restoreAfterFinish: true,
    beforeSetup: function(effect) {
      effect.element.makeClipping();
    },
    afterFinishInternal: function(effect) {
      effect.element.hide().undoClipping();
    }
  });
};

Effect.Grow = function(element) {
  element = $(element);
  var options = Object.extend({
    direction: 'center',
    moveTransition: Effect.Transitions.sinoidal,
    scaleTransition: Effect.Transitions.sinoidal,
    opacityTransition: Effect.Transitions.full
  }, arguments[1] || { });
  var oldStyle = {
    top: element.style.top,
    left: element.style.left,
    height: element.style.height,
    width: element.style.width,
    opacity: element.getInlineOpacity() };

  var dims = element.getDimensions();
  var initialMoveX, initialMoveY;
  var moveX, moveY;

  switch (options.direction) {
    case 'top-left':
      initialMoveX = initialMoveY = moveX = moveY = 0;
      break;
    case 'top-right':
      initialMoveX = dims.width;
      initialMoveY = moveY = 0;
      moveX = -dims.width;
      break;
    case 'bottom-left':
      initialMoveX = moveX = 0;
      initialMoveY = dims.height;
      moveY = -dims.height;
      break;
    case 'bottom-right':
      initialMoveX = dims.width;
      initialMoveY = dims.height;
      moveX = -dims.width;
      moveY = -dims.height;
      break;
    case 'center':
      initialMoveX = dims.width / 2;
      initialMoveY = dims.height / 2;
      moveX = -dims.width / 2;
      moveY = -dims.height / 2;
      break;
  }

  return new Effect.Move(element, {
    x: initialMoveX,
    y: initialMoveY,
    duration: 0.01,
    beforeSetup: function(effect) {
      effect.element.hide().makeClipping().makePositioned();
    },
    afterFinishInternal: function(effect) {
      new Effect.Parallel(
        [ new Effect.Opacity(effect.element, { sync: true, to: 1.0, from: 0.0, transition: options.opacityTransition }),
          new Effect.Move(effect.element, { x: moveX, y: moveY, sync: true, transition: options.moveTransition }),
          new Effect.Scale(effect.element, 100, {
            scaleMode: { originalHeight: dims.height, originalWidth: dims.width },
            sync: true, scaleFrom: window.opera ? 1 : 0, transition: options.scaleTransition, restoreAfterFinish: true})
        ], Object.extend({
             beforeSetup: function(effect) {
               effect.effects[0].element.setStyle({height: '0px'}).show();
             },
             afterFinishInternal: function(effect) {
               effect.effects[0].element.undoClipping().undoPositioned().setStyle(oldStyle);
             }
           }, options)
      );
    }
  });
};

Effect.Shrink = function(element) {
  element = $(element);
  var options = Object.extend({
    direction: 'center',
    moveTransition: Effect.Transitions.sinoidal,
    scaleTransition: Effect.Transitions.sinoidal,
    opacityTransition: Effect.Transitions.none
  }, arguments[1] || { });
  var oldStyle = {
    top: element.style.top,
    left: element.style.left,
    height: element.style.height,
    width: element.style.width,
    opacity: element.getInlineOpacity() };

  var dims = element.getDimensions();
  var moveX, moveY;

  switch (options.direction) {
    case 'top-left':
      moveX = moveY = 0;
      break;
    case 'top-right':
      moveX = dims.width;
      moveY = 0;
      break;
    case 'bottom-left':
      moveX = 0;
      moveY = dims.height;
      break;
    case 'bottom-right':
      moveX = dims.width;
      moveY = dims.height;
      break;
    case 'center':
      moveX = dims.width / 2;
      moveY = dims.height / 2;
      break;
  }

  return new Effect.Parallel(
    [ new Effect.Opacity(element, { sync: true, to: 0.0, from: 1.0, transition: options.opacityTransition }),
      new Effect.Scale(element, window.opera ? 1 : 0, { sync: true, transition: options.scaleTransition, restoreAfterFinish: true}),
      new Effect.Move(element, { x: moveX, y: moveY, sync: true, transition: options.moveTransition })
    ], Object.extend({
         beforeStartInternal: function(effect) {
           effect.effects[0].element.makePositioned().makeClipping();
         },
         afterFinishInternal: function(effect) {
           effect.effects[0].element.hide().undoClipping().undoPositioned().setStyle(oldStyle); }
       }, options)
  );
};

Effect.Pulsate = function(element) {
  element = $(element);
  var options    = arguments[1] || { },
    oldOpacity = element.getInlineOpacity(),
    transition = options.transition || Effect.Transitions.linear,
    reverser   = function(pos){
      return 1 - transition((-Math.cos((pos*(options.pulses||5)*2)*Math.PI)/2) + .5);
    };

  return new Effect.Opacity(element,
    Object.extend(Object.extend({  duration: 2.0, from: 0,
      afterFinishInternal: function(effect) { effect.element.setStyle({opacity: oldOpacity}); }
    }, options), {transition: reverser}));
};

Effect.Fold = function(element) {
  element = $(element);
  var oldStyle = {
    top: element.style.top,
    left: element.style.left,
    width: element.style.width,
    height: element.style.height };
  element.makeClipping();
  return new Effect.Scale(element, 5, Object.extend({
    scaleContent: false,
    scaleX: false,
    afterFinishInternal: function(effect) {
    new Effect.Scale(element, 1, {
      scaleContent: false,
      scaleY: false,
      afterFinishInternal: function(effect) {
        effect.element.hide().undoClipping().setStyle(oldStyle);
      } });
  }}, arguments[1] || { }));
};

Effect.Morph = Class.create(Effect.Base, {
  initialize: function(element) {
    this.element = $(element);
    if (!this.element) throw(Effect._elementDoesNotExistError);
    var options = Object.extend({
      style: { }
    }, arguments[1] || { });

    if (!Object.isString(options.style)) this.style = $H(options.style);
    else {
      if (options.style.include(':'))
        this.style = options.style.parseStyle();
      else {
        this.element.addClassName(options.style);
        this.style = $H(this.element.getStyles());
        this.element.removeClassName(options.style);
        var css = this.element.getStyles();
        this.style = this.style.reject(function(style) {
          return style.value == css[style.key];
        });
        options.afterFinishInternal = function(effect) {
          effect.element.addClassName(effect.options.style);
          effect.transforms.each(function(transform) {
            effect.element.style[transform.style] = '';
          });
        };
      }
    }
    this.start(options);
  },

  setup: function(){
    function parseColor(color){
      if (!color || ['rgba(0, 0, 0, 0)','transparent'].include(color)) color = '#ffffff';
      color = color.parseColor();
      return $R(0,2).map(function(i){
        return parseInt( color.slice(i*2+1,i*2+3), 16 );
      });
    }
    this.transforms = this.style.map(function(pair){
      var property = pair[0], value = pair[1], unit = null;

      if (value.parseColor('#zzzzzz') != '#zzzzzz') {
        value = value.parseColor();
        unit  = 'color';
      } else if (property == 'opacity') {
        value = parseFloat(value);
        if (Prototype.Browser.IE && (!this.element.currentStyle.hasLayout))
          this.element.setStyle({zoom: 1});
      } else if (Element.CSS_LENGTH.test(value)) {
          var components = value.match(/^([\+\-]?[0-9\.]+)(.*)$/);
          value = parseFloat(components[1]);
          unit = (components.length == 3) ? components[2] : null;
      }

      var originalValue = this.element.getStyle(property);
      return {
        style: property.camelize(),
        originalValue: unit=='color' ? parseColor(originalValue) : parseFloat(originalValue || 0),
        targetValue: unit=='color' ? parseColor(value) : value,
        unit: unit
      };
    }.bind(this)).reject(function(transform){
      return (
        (transform.originalValue == transform.targetValue) ||
        (
          transform.unit != 'color' &&
          (isNaN(transform.originalValue) || isNaN(transform.targetValue))
        )
      );
    });
  },
  update: function(position) {
    var style = { }, transform, i = this.transforms.length;
    while(i--)
      style[(transform = this.transforms[i]).style] =
        transform.unit=='color' ? '#'+
          (Math.round(transform.originalValue[0]+
            (transform.targetValue[0]-transform.originalValue[0])*position)).toColorPart() +
          (Math.round(transform.originalValue[1]+
            (transform.targetValue[1]-transform.originalValue[1])*position)).toColorPart() +
          (Math.round(transform.originalValue[2]+
            (transform.targetValue[2]-transform.originalValue[2])*position)).toColorPart() :
        (transform.originalValue +
          (transform.targetValue - transform.originalValue) * position).toFixed(3) +
            (transform.unit === null ? '' : transform.unit);
    this.element.setStyle(style, true);
  }
});

Effect.Transform = Class.create({
  initialize: function(tracks){
    this.tracks  = [];
    this.options = arguments[1] || { };
    this.addTracks(tracks);
  },
  addTracks: function(tracks){
    tracks.each(function(track){
      track = $H(track);
      var data = track.values().first();
      this.tracks.push($H({
        ids:     track.keys().first(),
        effect:  Effect.Morph,
        options: { style: data }
      }));
    }.bind(this));
    return this;
  },
  play: function(){
    return new Effect.Parallel(
      this.tracks.map(function(track){
        var ids = track.get('ids'), effect = track.get('effect'), options = track.get('options');
        var elements = [$(ids) || $$(ids)].flatten();
        return elements.map(function(e){ return new effect(e, Object.extend({ sync:true }, options)) });
      }).flatten(),
      this.options
    );
  }
});

Element.CSS_PROPERTIES = $w(
  'backgroundColor backgroundPosition borderBottomColor borderBottomStyle ' +
  'borderBottomWidth borderLeftColor borderLeftStyle borderLeftWidth ' +
  'borderRightColor borderRightStyle borderRightWidth borderSpacing ' +
  'borderTopColor borderTopStyle borderTopWidth bottom clip color ' +
  'fontSize fontWeight height left letterSpacing lineHeight ' +
  'marginBottom marginLeft marginRight marginTop markerOffset maxHeight '+
  'maxWidth minHeight minWidth opacity outlineColor outlineOffset ' +
  'outlineWidth paddingBottom paddingLeft paddingRight paddingTop ' +
  'right textIndent top width wordSpacing zIndex');

Element.CSS_LENGTH = /^(([\+\-]?[0-9\.]+)(em|ex|px|in|cm|mm|pt|pc|\%))|0$/;

String.__parseStyleElement = document.createElement('div');
String.prototype.parseStyle = function(){
  var style, styleRules = $H();
  if (Prototype.Browser.WebKit)
    style = new Element('div',{style:this}).style;
  else {
    String.__parseStyleElement.innerHTML = '<div style="' + this + '"></div>';
    style = String.__parseStyleElement.childNodes[0].style;
  }

  Element.CSS_PROPERTIES.each(function(property){
    if (style[property]) styleRules.set(property, style[property]);
  });

  if (Prototype.Browser.IE && this.include('opacity'))
    styleRules.set('opacity', this.match(/opacity:\s*((?:0|1)?(?:\.\d*)?)/)[1]);

  return styleRules;
};

if (document.defaultView && document.defaultView.getComputedStyle) {
  Element.getStyles = function(element) {
    var css = document.defaultView.getComputedStyle($(element), null);
    return Element.CSS_PROPERTIES.inject({ }, function(styles, property) {
      styles[property] = css[property];
      return styles;
    });
  };
} else {
  Element.getStyles = function(element) {
    element = $(element);
    var css = element.currentStyle, styles;
    styles = Element.CSS_PROPERTIES.inject({ }, function(results, property) {
      results[property] = css[property];
      return results;
    });
    if (!styles.opacity) styles.opacity = element.getOpacity();
    return styles;
  };
}

Effect.Methods = {
  morph: function(element, style) {
    element = $(element);
    new Effect.Morph(element, Object.extend({ style: style }, arguments[2] || { }));
    return element;
  },
  visualEffect: function(element, effect, options) {
    element = $(element);
    var s = effect.dasherize().camelize(), klass = s.charAt(0).toUpperCase() + s.substring(1);
    new Effect[klass](element, options);
    return element;
  },
  highlight: function(element, options) {
    element = $(element);
    new Effect.Highlight(element, options);
    return element;
  }
};

$w('fade appear grow shrink fold blindUp blindDown slideUp slideDown '+
  'pulsate shake puff squish switchOff dropOut').each(
  function(effect) {
    Effect.Methods[effect] = function(element, options){
      element = $(element);
      Effect[effect.charAt(0).toUpperCase() + effect.substring(1)](element, options);
      return element;
    };
  }
);

$w('getInlineOpacity forceRerendering setContentZoom collectTextNodes collectTextNodesIgnoreClass getStyles').each(
  function(f) { Effect.Methods[f] = Element[f]; }
);

Element.addMethods(Effect.Methods);

Effect.BlindLeft = function(element) {
  element = $(element);
  element.makeClipping();
  return new Effect.Scale(element, 0,
    Object.extend({ scaleContent: false,
      scaleY: false,
      scaleMode: 'box',
      scaleContent: false,
      restoreAfterFinish: true,
      afterSetup: function(effect) {
        effect.element.makeClipping().setStyle({
          height: effect.dims[0] + 'px'
        }).show();
      },
      afterFinishInternal: function(effect) {
        effect.element.hide().undoClipping();
      }
    }, arguments[1] || { })
  );
};
var elementDimensions;

Effect.BlindRight = function(element) {
  element = $(element);
  try{
  if(elementDimensions){
  }else{
  elementDimensions = element.getDimensions();
  }
  }catch(e){
  elementDimensions = element.getDimensions();
  }
  return new Effect.Scale(element, 100, Object.extend({
    scaleContent: false,
    scaleY: false,
    scaleFrom: 0,
    scaleMode: {originalHeight: elementDimensions.height, originalWidth: elementDimensions.width},
    restoreAfterFinish: true,
    afterSetup: function(effect) {
      effect.element.makeClipping().setStyle({
        height: effect.dims[0] + 'px'
      }).show();
    },
    afterFinishInternal: function(effect) {
      effect.element.undoClipping();
    }
  }, arguments[1] || { }));
};


Effect.BlindToggle = function(element) {
	elementobj = $(element);
	if(elementobj.style.display=='none'){
		$('tabimage').src="images/open-tab.png";
		$('tabimage').title="Hide View Options";
		Effect.BlindRight(element);
	}else {
		$('tabimage').src="images/closed-tab.png";
		$('tabimage').title="Show View Options"
		Effect.BlindLeft(element);

	}
}



// script.aculo.us controls.js v1.8.3, Thu Oct 08 11:23:33 +0200 2009

// Copyright (c) 2005-2009 Thomas Fuchs (http://script.aculo.us, http://mir.aculo.us)
//           (c) 2005-2009 Ivan Krstic (http://blogs.law.harvard.edu/ivan)
//           (c) 2005-2009 Jon Tirsen (http://www.tirsen.com)
// Contributors:
//  Richard Livsey
//  Rahul Bhargava
//  Rob Wills
//
// script.aculo.us is freely distributable under the terms of an MIT-style license.
// For details, see the script.aculo.us web site: http://script.aculo.us/

// Autocompleter.Base handles all the autocompletion functionality
// that's independent of the data source for autocompletion. This
// includes drawing the autocompletion menu, observing keyboard
// and mouse events, and similar.
//
// Specific autocompleters need to provide, at the very least,
// a getUpdatedChoices function that will be invoked every time
// the text inside the monitored textbox changes. This method
// should get the text for which to provide autocompletion by
// invoking this.getToken(), NOT by directly accessing
// this.element.value. This is to allow incremental tokenized
// autocompletion. Specific auto-completion logic (AJAX, etc)
// belongs in getUpdatedChoices.
//
// Tokenized incremental autocompletion is enabled automatically
// when an autocompleter is instantiated with the 'tokens' option
// in the options parameter, e.g.:
// new Ajax.Autocompleter('id','upd', '/url/', { tokens: ',' });
// will incrementally autocomplete with a comma as the token.
// Additionally, ',' in the above example can be replaced with
// a token array, e.g. { tokens: [',', '\n'] } which
// enables autocompletion on multiple tokens. This is most
// useful when one of the tokens is \n (a newline), as it
// allows smart autocompletion after linebreaks.

if(typeof Effect == 'undefined')
  throw("controls.js requires including script.aculo.us' effects.js library");

var Autocompleter = { };
Autocompleter.Base = Class.create({
  baseInitialize: function(element, update, options) {
    element          = $(element);
    this.element     = element;
    this.update      = $(update);
    this.hasFocus    = false;
    this.changed     = false;
    this.active      = false;
    this.index       = 0;
    this.entryCount  = 0;
    this.oldElementValue = this.element.value;

    if(this.setOptions)
      this.setOptions(options);
    else
      this.options = options || { };

    this.options.paramName    = this.options.paramName || this.element.name;
    this.options.tokens       = this.options.tokens || [];
    this.options.frequency    = this.options.frequency || 0.4;
    this.options.minChars     = this.options.minChars || 1;
    this.options.onShow       = this.options.onShow ||
      function(element, update){
        if(!update.style.position || update.style.position=='absolute') {
          update.style.position = 'absolute';
          Position.clone(element, update, {
            setHeight: false,
            offsetTop: element.offsetHeight
          });
        }
        Effect.Appear(update,{duration:0.15});
      };
    this.options.onHide = this.options.onHide ||
      function(element, update){ new Effect.Fade(update,{duration:0.15}) };

    if(typeof(this.options.tokens) == 'string')
      this.options.tokens = new Array(this.options.tokens);
    // Force carriage returns as token delimiters anyway
    if (!this.options.tokens.include('\n'))
      this.options.tokens.push('\n');

    this.observer = null;

    this.element.setAttribute('autocomplete','off');

    Element.hide(this.update);

    Event.observe(this.element, 'blur', this.onBlur.bindAsEventListener(this));
    Event.observe(this.element, 'keydown', this.onKeyPress.bindAsEventListener(this));
  },

  show: function() {
    if(Element.getStyle(this.update, 'display')=='none') this.options.onShow(this.element, this.update);
    if(!this.iefix &&
      (Prototype.Browser.IE) &&
      (Element.getStyle(this.update, 'position')=='absolute')) {
      new Insertion.After(this.update,
       '<iframe id="' + this.update.id + '_iefix" '+
       'style="display:none;position:absolute;filter:progid:DXImageTransform.Microsoft.Alpha(opacity=0);" ' +
       'src="javascript:false;" frameborder="0" scrolling="no"></iframe>');
      this.iefix = $(this.update.id+'_iefix');
    }
    if(this.iefix) setTimeout(this.fixIEOverlapping.bind(this), 50);
  },

  fixIEOverlapping: function() {
    Position.clone(this.update, this.iefix, {setTop:(!this.update.style.height)});
    this.iefix.style.zIndex = 1;
    this.update.style.zIndex = 2;
    Element.show(this.iefix);
  },

  hide: function() {
    this.stopIndicator();
    if(Element.getStyle(this.update, 'display')!='none') this.options.onHide(this.element, this.update);
    if(this.iefix) Element.hide(this.iefix);
  },

  startIndicator: function() {
    if(this.options.indicator) Element.show(this.options.indicator);
  },

  stopIndicator: function() {
    if(this.options.indicator) Element.hide(this.options.indicator);
  },

  onKeyPress: function(event) {
    if(this.active)
      switch(event.keyCode) {
       case Event.KEY_TAB:
       case Event.KEY_RETURN:
         this.selectEntry();
         Event.stop(event);
       case Event.KEY_ESC:
         this.hide();
         this.active = false;
         Event.stop(event);
         return;
       case Event.KEY_LEFT:
       case Event.KEY_RIGHT:
         return;
       case Event.KEY_UP:
         this.markPrevious();
         this.render();
         Event.stop(event);
         return;
       case Event.KEY_DOWN:
         this.markNext();
         this.render();
         Event.stop(event);
         return;
      }
     else
       if(event.keyCode==Event.KEY_TAB || event.keyCode==Event.KEY_RETURN ||
         (Prototype.Browser.WebKit > 0 && event.keyCode == 0)) return;

    this.changed = true;
    this.hasFocus = true;

    if(this.observer) clearTimeout(this.observer);
      this.observer =
        setTimeout(this.onObserverEvent.bind(this), this.options.frequency*1000);
  },

  activate: function() {
    this.changed = false;
    this.hasFocus = true;
    this.getUpdatedChoices();
  },

  onHover: function(event) {
    var element = Event.findElement(event, 'LI');
    if(this.index != element.autocompleteIndex)
    {
        this.index = element.autocompleteIndex;
        this.render();
    }
    Event.stop(event);
  },

  onClick: function(event) {
    var element = Event.findElement(event, 'LI');
    this.index = element.autocompleteIndex;
    this.selectEntry();
    this.hide();
  },

  onBlur: function(event) {
    // needed to make click events working
    setTimeout(this.hide.bind(this), 250);
    this.hasFocus = false;
    this.active = false;
  },

  render: function() {
    if(this.entryCount > 0) {
      for (var i = 0; i < this.entryCount; i++)
        this.index==i ?
          Element.addClassName(this.getEntry(i),"selected") :
          Element.removeClassName(this.getEntry(i),"selected");
      if(this.hasFocus) {
        this.show();
        this.active = true;
      }
    } else {
      this.active = false;
      this.hide();
    }
  },

  markPrevious: function() {
    if(this.index > 0) this.index--;
      else this.index = this.entryCount-1;
    this.getEntry(this.index).scrollIntoView(true);
  },

  markNext: function() {
    if(this.index < this.entryCount-1) this.index++;
      else this.index = 0;
    this.getEntry(this.index).scrollIntoView(false);
  },

  getEntry: function(index) {
    return this.update.firstChild.childNodes[index];
  },

  getCurrentEntry: function() {
    return this.getEntry(this.index);
  },

  selectEntry: function() {
    this.active = false;
    this.updateElement(this.getCurrentEntry());
  },

  updateElement: function(selectedElement) {
    if (this.options.updateElement) {
      this.options.updateElement(selectedElement);
      return;
    }
    var value = '';
    if (this.options.select) {
      var nodes = $(selectedElement).select('.' + this.options.select) || [];
      if(nodes.length>0) value = Element.collectTextNodes(nodes[0], this.options.select);
    } else
      value = Element.collectTextNodesIgnoreClass(selectedElement, 'informal');

    var bounds = this.getTokenBounds();
    if (bounds[0] != -1) {
      var newValue = this.element.value.substr(0, bounds[0]);
      var whitespace = this.element.value.substr(bounds[0]).match(/^\s+/);
      if (whitespace)
        newValue += whitespace[0];
      this.element.value = newValue + value + this.element.value.substr(bounds[1]);
    } else {
      this.element.value = value;
    }
    this.oldElementValue = this.element.value;
    this.element.focus();

    if (this.options.afterUpdateElement)
      this.options.afterUpdateElement(this.element, selectedElement);
  },

  updateChoices: function(choices) {
    if(!this.changed && this.hasFocus) {
      this.update.innerHTML = choices;
      Element.cleanWhitespace(this.update);
      Element.cleanWhitespace(this.update.down());

      if(this.update.firstChild && this.update.down().childNodes) {
        this.entryCount =
          this.update.down().childNodes.length;
        for (var i = 0; i < this.entryCount; i++) {
          var entry = this.getEntry(i);
          entry.autocompleteIndex = i;
          this.addObservers(entry);
        }
      } else {
        this.entryCount = 0;
      }

      this.stopIndicator();
      this.index = 0;

      if(this.entryCount==1 && this.options.autoSelect) {
        this.selectEntry();
        this.hide();
      } else {
        this.render();
      }
    }
  },

  addObservers: function(element) {
    Event.observe(element, "mouseover", this.onHover.bindAsEventListener(this));
    Event.observe(element, "click", this.onClick.bindAsEventListener(this));
  },

  onObserverEvent: function() {
    this.changed = false;
    this.tokenBounds = null;
    if(this.getToken().length>=this.options.minChars) {
      this.getUpdatedChoices();
    } else {
      this.active = false;
      this.hide();
    }
    this.oldElementValue = this.element.value;
  },

  getToken: function() {
    var bounds = this.getTokenBounds();
    return this.element.value.substring(bounds[0], bounds[1]).strip();
  },

  getTokenBounds: function() {
    if (null != this.tokenBounds) return this.tokenBounds;
    var value = this.element.value;
    if (value.strip().empty()) return [-1, 0];
    var diff = arguments.callee.getFirstDifferencePos(value, this.oldElementValue);
    var offset = (diff == this.oldElementValue.length ? 1 : 0);
    var prevTokenPos = -1, nextTokenPos = value.length;
    var tp;
    for (var index = 0, l = this.options.tokens.length; index < l; ++index) {
      tp = value.lastIndexOf(this.options.tokens[index], diff + offset - 1);
      if (tp > prevTokenPos) prevTokenPos = tp;
      tp = value.indexOf(this.options.tokens[index], diff + offset);
      if (-1 != tp && tp < nextTokenPos) nextTokenPos = tp;
    }
    return (this.tokenBounds = [prevTokenPos + 1, nextTokenPos]);
  }
});

Autocompleter.Base.prototype.getTokenBounds.getFirstDifferencePos = function(newS, oldS) {
  var boundary = Math.min(newS.length, oldS.length);
  for (var index = 0; index < boundary; ++index)
    if (newS[index] != oldS[index])
      return index;
  return boundary;
};

Ajax.Autocompleter = Class.create(Autocompleter.Base, {
  initialize: function(element, update, url, options) {
    this.baseInitialize(element, update, options);
    this.options.asynchronous  = true;
    this.options.onComplete    = this.onComplete.bind(this);
    this.options.defaultParams = this.options.parameters || null;
    this.url                   = url;
  },

  getUpdatedChoices: function() {
    this.startIndicator();

    var entry = encodeURIComponent(this.options.paramName) + '=' +
      encodeURIComponent(this.getToken());

    this.options.parameters = this.options.callback ?
      this.options.callback(this.element, entry) : entry;

    if(this.options.defaultParams)
      this.options.parameters += '&' + this.options.defaultParams;

    new Ajax.Request(this.url, this.options);
  },

  onComplete: function(request) {
    this.updateChoices(request.responseText);
  }
});

// The local array autocompleter. Used when you'd prefer to
// inject an array of autocompletion options into the page, rather
// than sending out Ajax queries, which can be quite slow sometimes.
//
// The constructor takes four parameters. The first two are, as usual,
// the id of the monitored textbox, and id of the autocompletion menu.
// The third is the array you want to autocomplete from, and the fourth
// is the options block.
//
// Extra local autocompletion options:
// - choices - How many autocompletion choices to offer
//
// - partialSearch - If false, the autocompleter will match entered
//                    text only at the beginning of strings in the
//                    autocomplete array. Defaults to true, which will
//                    match text at the beginning of any *word* in the
//                    strings in the autocomplete array. If you want to
//                    search anywhere in the string, additionally set
//                    the option fullSearch to true (default: off).
//
// - fullSsearch - Search anywhere in autocomplete array strings.
//
// - partialChars - How many characters to enter before triggering
//                   a partial match (unlike minChars, which defines
//                   how many characters are required to do any match
//                   at all). Defaults to 2.
//
// - ignoreCase - Whether to ignore case when autocompleting.
//                 Defaults to true.
//
// It's possible to pass in a custom function as the 'selector'
// option, if you prefer to write your own autocompletion logic.
// In that case, the other options above will not apply unless
// you support them.

Autocompleter.Local = Class.create(Autocompleter.Base, {
  initialize: function(element, update, array, options) {
    this.baseInitialize(element, update, options);
    this.options.array = array;
  },

  getUpdatedChoices: function() {
    this.updateChoices(this.options.selector(this));
  },

  setOptions: function(options) {
    this.options = Object.extend({
      choices: 10,
      partialSearch: true,
      partialChars: 2,
      ignoreCase: true,
      fullSearch: false,
      selector: function(instance) {
        var ret       = []; // Beginning matches
        var partial   = []; // Inside matches
        var entry     = instance.getToken();
        var count     = 0;

        for (var i = 0; i < instance.options.array.length &&
          ret.length < instance.options.choices ; i++) {

          var elem = instance.options.array[i];
          var foundPos = instance.options.ignoreCase ?
            elem.toLowerCase().indexOf(entry.toLowerCase()) :
            elem.indexOf(entry);

          while (foundPos != -1) {
            if (foundPos == 0 && elem.length != entry.length) {
              ret.push("<li><strong>" + elem.substr(0, entry.length) + "</strong>" +
                elem.substr(entry.length) + "</li>");
              break;
            } else if (entry.length >= instance.options.partialChars &&
              instance.options.partialSearch && foundPos != -1) {
              if (instance.options.fullSearch || /\s/.test(elem.substr(foundPos-1,1))) {
                partial.push("<li>" + elem.substr(0, foundPos) + "<strong>" +
                  elem.substr(foundPos, entry.length) + "</strong>" + elem.substr(
                  foundPos + entry.length) + "</li>");
                break;
              }
            }

            foundPos = instance.options.ignoreCase ?
              elem.toLowerCase().indexOf(entry.toLowerCase(), foundPos + 1) :
              elem.indexOf(entry, foundPos + 1);

          }
        }
        if (partial.length)
          ret = ret.concat(partial.slice(0, instance.options.choices - ret.length));
        return "<ul>" + ret.join('') + "</ul>";
      }
    }, options || { });
  }
});

// AJAX in-place editor and collection editor
// Full rewrite by Christophe Porteneuve <tdd@tddsworld.com> (April 2007).

// Use this if you notice weird scrolling problems on some browsers,
// the DOM might be a bit confused when this gets called so do this
// waits 1 ms (with setTimeout) until it does the activation
Field.scrollFreeActivate = function(field) {
  setTimeout(function() {
    Field.activate(field);
  }, 1);
};

Ajax.InPlaceEditor = Class.create({
  initialize: function(element, url, options) {
    this.url = url;
    this.element = element = $(element);
    this.prepareOptions();
    this._controls = { };
    arguments.callee.dealWithDeprecatedOptions(options); // DEPRECATION LAYER!!!
    Object.extend(this.options, options || { });
    if (!this.options.formId && this.element.id) {
      this.options.formId = this.element.id + '-inplaceeditor';
      if ($(this.options.formId))
        this.options.formId = '';
    }
    if (this.options.externalControl)
      this.options.externalControl = $(this.options.externalControl);
    if (!this.options.externalControl)
      this.options.externalControlOnly = false;
    this._originalBackground = this.element.getStyle('background-color') || 'transparent';
    this.element.title = this.options.clickToEditText;
    this._boundCancelHandler = this.handleFormCancellation.bind(this);
    this._boundComplete = (this.options.onComplete || Prototype.emptyFunction).bind(this);
    this._boundFailureHandler = this.handleAJAXFailure.bind(this);
    this._boundSubmitHandler = this.handleFormSubmission.bind(this);
    this._boundWrapperHandler = this.wrapUp.bind(this);
    this.registerListeners();
  },
  checkForEscapeOrReturn: function(e) {
    if (!this._editing || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (Event.KEY_ESC == e.keyCode)
      this.handleFormCancellation(e);
    else if (Event.KEY_RETURN == e.keyCode)
      this.handleFormSubmission(e);
  },
  createControl: function(mode, handler, extraClasses) {
    var control = this.options[mode + 'Control'];
    var text = this.options[mode + 'Text'];
    if ('button' == control) {
      var btn = document.createElement('input');
      btn.type = 'submit';
      btn.value = text;
      btn.className = 'editor_' + mode + '_button';
      if ('cancel' == mode)
        btn.onclick = this._boundCancelHandler;
      this._form.appendChild(btn);
      this._controls[mode] = btn;
    } else if ('link' == control) {
      var link = document.createElement('a');
      link.href = '#';
      link.appendChild(document.createTextNode(text));
      link.onclick = 'cancel' == mode ? this._boundCancelHandler : this._boundSubmitHandler;
      link.className = 'editor_' + mode + '_link';
      if (extraClasses)
        link.className += ' ' + extraClasses;
      this._form.appendChild(link);
      this._controls[mode] = link;
    }
  },
  createEditField: function() {
    var text = (this.options.loadTextURL ? this.options.loadingText : this.getText());
    var fld;
    if (1 >= this.options.rows && !/\r|\n/.test(this.getText())) {
      fld = document.createElement('input');
      fld.type = 'text';
      var size = this.options.size || this.options.cols || 0;
      if (0 < size) fld.size = size;
    } else {
      fld = document.createElement('textarea');
      fld.rows = (1 >= this.options.rows ? this.options.autoRows : this.options.rows);
      fld.cols = this.options.cols || 40;
    }
    fld.name = this.options.paramName;
    fld.value = text; // No HTML breaks conversion anymore
    fld.className = 'editor_field';
    if (this.options.submitOnBlur)
      fld.onblur = this._boundSubmitHandler;
    this._controls.editor = fld;
    if (this.options.loadTextURL)
      this.loadExternalText();
    this._form.appendChild(this._controls.editor);
  },
  createForm: function() {
    var ipe = this;
    function addText(mode, condition) {
      var text = ipe.options['text' + mode + 'Controls'];
      if (!text || condition === false) return;
      ipe._form.appendChild(document.createTextNode(text));
    };
    this._form = $(document.createElement('form'));
    this._form.id = this.options.formId;
    this._form.addClassName(this.options.formClassName);
    this._form.onsubmit = this._boundSubmitHandler;
    this.createEditField();
    if ('textarea' == this._controls.editor.tagName.toLowerCase())
      this._form.appendChild(document.createElement('br'));
    if (this.options.onFormCustomization)
      this.options.onFormCustomization(this, this._form);
    addText('Before', this.options.okControl || this.options.cancelControl);
    this.createControl('ok', this._boundSubmitHandler);
    addText('Between', this.options.okControl && this.options.cancelControl);
    this.createControl('cancel', this._boundCancelHandler, 'editor_cancel');
    addText('After', this.options.okControl || this.options.cancelControl);
  },
  destroy: function() {
    if (this._oldInnerHTML)
      this.element.innerHTML = this._oldInnerHTML;
    this.leaveEditMode();
    this.unregisterListeners();
  },
  enterEditMode: function(e) {
    if (this._saving || this._editing) return;
    this._editing = true;
    this.triggerCallback('onEnterEditMode');
    if (this.options.externalControl)
      this.options.externalControl.hide();
    this.element.hide();
    this.createForm();
    this.element.parentNode.insertBefore(this._form, this.element);
    if (!this.options.loadTextURL)
      this.postProcessEditField();
    if (e) Event.stop(e);
  },
  enterHover: function(e) {
    if (this.options.hoverClassName)
      this.element.addClassName(this.options.hoverClassName);
    if (this._saving) return;
    this.triggerCallback('onEnterHover');
  },
  getText: function() {
    return this.element.innerHTML.unescapeHTML();
  },
  handleAJAXFailure: function(transport) {
    this.triggerCallback('onFailure', transport);
    if (this._oldInnerHTML) {
      this.element.innerHTML = this._oldInnerHTML;
      this._oldInnerHTML = null;
    }
  },
  handleFormCancellation: function(e) {
    this.wrapUp();
    if (e) Event.stop(e);
  },
  handleFormSubmission: function(e) {
    var form = this._form;
    var value = $F(this._controls.editor);
    this.prepareSubmission();
    var params = this.options.callback(form, value) || '';
    if (Object.isString(params))
      params = params.toQueryParams();
    params.editorId = this.element.id;
    if (this.options.htmlResponse) {
      var options = Object.extend({ evalScripts: true }, this.options.ajaxOptions);
      Object.extend(options, {
        parameters: params,
        onComplete: this._boundWrapperHandler,
        onFailure: this._boundFailureHandler
      });
      new Ajax.Updater({ success: this.element }, this.url, options);
    } else {
      var options = Object.extend({ method: 'get' }, this.options.ajaxOptions);
      Object.extend(options, {
        parameters: params,
        onComplete: this._boundWrapperHandler,
        onFailure: this._boundFailureHandler
      });
      new Ajax.Request(this.url, options);
    }
    if (e) Event.stop(e);
  },
  leaveEditMode: function() {
    this.element.removeClassName(this.options.savingClassName);
    this.removeForm();
    this.leaveHover();
    this.element.style.backgroundColor = this._originalBackground;
    this.element.show();
    if (this.options.externalControl)
      this.options.externalControl.show();
    this._saving = false;
    this._editing = false;
    this._oldInnerHTML = null;
    this.triggerCallback('onLeaveEditMode');
  },
  leaveHover: function(e) {
    if (this.options.hoverClassName)
      this.element.removeClassName(this.options.hoverClassName);
    if (this._saving) return;
    this.triggerCallback('onLeaveHover');
  },
  loadExternalText: function() {
    this._form.addClassName(this.options.loadingClassName);
    this._controls.editor.disabled = true;
    var options = Object.extend({ method: 'get' }, this.options.ajaxOptions);
    Object.extend(options, {
      parameters: 'editorId=' + encodeURIComponent(this.element.id),
      onComplete: Prototype.emptyFunction,
      onSuccess: function(transport) {
        this._form.removeClassName(this.options.loadingClassName);
        var text = transport.responseText;
        if (this.options.stripLoadedTextTags)
          text = text.stripTags();
        this._controls.editor.value = text;
        this._controls.editor.disabled = false;
        this.postProcessEditField();
      }.bind(this),
      onFailure: this._boundFailureHandler
    });
    new Ajax.Request(this.options.loadTextURL, options);
  },
  postProcessEditField: function() {
    var fpc = this.options.fieldPostCreation;
    if (fpc)
      $(this._controls.editor)['focus' == fpc ? 'focus' : 'activate']();
  },
  prepareOptions: function() {
    this.options = Object.clone(Ajax.InPlaceEditor.DefaultOptions);
    Object.extend(this.options, Ajax.InPlaceEditor.DefaultCallbacks);
    [this._extraDefaultOptions].flatten().compact().each(function(defs) {
      Object.extend(this.options, defs);
    }.bind(this));
  },
  prepareSubmission: function() {
    this._saving = true;
    this.removeForm();
    this.leaveHover();
    this.showSaving();
  },
  registerListeners: function() {
    this._listeners = { };
    var listener;
    $H(Ajax.InPlaceEditor.Listeners).each(function(pair) {
      listener = this[pair.value].bind(this);
      this._listeners[pair.key] = listener;
      if (!this.options.externalControlOnly)
        this.element.observe(pair.key, listener);
      if (this.options.externalControl)
        this.options.externalControl.observe(pair.key, listener);
    }.bind(this));
  },
  removeForm: function() {
    if (!this._form) return;
    this._form.remove();
    this._form = null;
    this._controls = { };
  },
  showSaving: function() {
    this._oldInnerHTML = this.element.innerHTML;
    this.element.innerHTML = this.options.savingText;
    this.element.addClassName(this.options.savingClassName);
    this.element.style.backgroundColor = this._originalBackground;
    this.element.show();
  },
  triggerCallback: function(cbName, arg) {
    if ('function' == typeof this.options[cbName]) {
      this.options[cbName](this, arg);
    }
  },
  unregisterListeners: function() {
    $H(this._listeners).each(function(pair) {
      if (!this.options.externalControlOnly)
        this.element.stopObserving(pair.key, pair.value);
      if (this.options.externalControl)
        this.options.externalControl.stopObserving(pair.key, pair.value);
    }.bind(this));
  },
  wrapUp: function(transport) {
    this.leaveEditMode();
    // Can't use triggerCallback due to backward compatibility: requires
    // binding + direct element
    this._boundComplete(transport, this.element);
  }
});

Object.extend(Ajax.InPlaceEditor.prototype, {
  dispose: Ajax.InPlaceEditor.prototype.destroy
});

Ajax.InPlaceCollectionEditor = Class.create(Ajax.InPlaceEditor, {
  initialize: function($super, element, url, options) {
    this._extraDefaultOptions = Ajax.InPlaceCollectionEditor.DefaultOptions;
    $super(element, url, options);
  },

  createEditField: function() {
    var list = document.createElement('select');
    list.name = this.options.paramName;
    list.size = 1;
    this._controls.editor = list;
    this._collection = this.options.collection || [];
    if (this.options.loadCollectionURL)
      this.loadCollection();
    else
      this.checkForExternalText();
    this._form.appendChild(this._controls.editor);
  },

  loadCollection: function() {
    this._form.addClassName(this.options.loadingClassName);
    this.showLoadingText(this.options.loadingCollectionText);
    var options = Object.extend({ method: 'get' }, this.options.ajaxOptions);
    Object.extend(options, {
      parameters: 'editorId=' + encodeURIComponent(this.element.id),
      onComplete: Prototype.emptyFunction,
      onSuccess: function(transport) {
        var js = transport.responseText.strip();
        if (!/^\[.*\]$/.test(js)) // TODO: improve sanity check
          throw('Server returned an invalid collection representation.');
        this._collection = eval(js);
        this.checkForExternalText();
      }.bind(this),
      onFailure: this.onFailure
    });
    new Ajax.Request(this.options.loadCollectionURL, options);
  },

  showLoadingText: function(text) {
    this._controls.editor.disabled = true;
    var tempOption = this._controls.editor.firstChild;
    if (!tempOption) {
      tempOption = document.createElement('option');
      tempOption.value = '';
      this._controls.editor.appendChild(tempOption);
      tempOption.selected = true;
    }
    tempOption.update((text || '').stripScripts().stripTags());
  },

  checkForExternalText: function() {
    this._text = this.getText();
    if (this.options.loadTextURL)
      this.loadExternalText();
    else
      this.buildOptionList();
  },

  loadExternalText: function() {
    this.showLoadingText(this.options.loadingText);
    var options = Object.extend({ method: 'get' }, this.options.ajaxOptions);
    Object.extend(options, {
      parameters: 'editorId=' + encodeURIComponent(this.element.id),
      onComplete: Prototype.emptyFunction,
      onSuccess: function(transport) {
        this._text = transport.responseText.strip();
        this.buildOptionList();
      }.bind(this),
      onFailure: this.onFailure
    });
    new Ajax.Request(this.options.loadTextURL, options);
  },

  buildOptionList: function() {
    this._form.removeClassName(this.options.loadingClassName);
    this._collection = this._collection.map(function(entry) {
      return 2 === entry.length ? entry : [entry, entry].flatten();
    });
    var marker = ('value' in this.options) ? this.options.value : this._text;
    var textFound = this._collection.any(function(entry) {
      return entry[0] == marker;
    }.bind(this));
    this._controls.editor.update('');
    var option;
    this._collection.each(function(entry, index) {
      option = document.createElement('option');
      option.value = entry[0];
      option.selected = textFound ? entry[0] == marker : 0 == index;
      option.appendChild(document.createTextNode(entry[1]));
      this._controls.editor.appendChild(option);
    }.bind(this));
    this._controls.editor.disabled = false;
    Field.scrollFreeActivate(this._controls.editor);
  }
});

//**** DEPRECATION LAYER FOR InPlace[Collection]Editor! ****
//**** This only  exists for a while,  in order to  let ****
//**** users adapt to  the new API.  Read up on the new ****
//**** API and convert your code to it ASAP!            ****

Ajax.InPlaceEditor.prototype.initialize.dealWithDeprecatedOptions = function(options) {
  if (!options) return;
  function fallback(name, expr) {
    if (name in options || expr === undefined) return;
    options[name] = expr;
  };
  fallback('cancelControl', (options.cancelLink ? 'link' : (options.cancelButton ? 'button' :
    options.cancelLink == options.cancelButton == false ? false : undefined)));
  fallback('okControl', (options.okLink ? 'link' : (options.okButton ? 'button' :
    options.okLink == options.okButton == false ? false : undefined)));
  fallback('highlightColor', options.highlightcolor);
  fallback('highlightEndColor', options.highlightendcolor);
};

Object.extend(Ajax.InPlaceEditor, {
  DefaultOptions: {
    ajaxOptions: { },
    autoRows: 3,                                // Use when multi-line w/ rows == 1
    cancelControl: 'link',                      // 'link'|'button'|false
    cancelText: 'cancel',
    clickToEditText: 'Click to edit',
    externalControl: null,                      // id|elt
    externalControlOnly: false,
    fieldPostCreation: 'activate',              // 'activate'|'focus'|false
    formClassName: 'inplaceeditor-form',
    formId: null,                               // id|elt
    highlightColor: '#ffff99',
    highlightEndColor: '#ffffff',
    hoverClassName: '',
    htmlResponse: true,
    loadingClassName: 'inplaceeditor-loading',
    loadingText: 'Loading...',
    okControl: 'button',                        // 'link'|'button'|false
    okText: 'ok',
    paramName: 'value',
    rows: 1,                                    // If 1 and multi-line, uses autoRows
    savingClassName: 'inplaceeditor-saving',
    savingText: 'Saving...',
    size: 0,
    stripLoadedTextTags: false,
    submitOnBlur: false,
    textAfterControls: '',
    textBeforeControls: '',
    textBetweenControls: ''
  },
  DefaultCallbacks: {
    callback: function(form) {
      return Form.serialize(form);
    },
    onComplete: function(transport, element) {
      // For backward compatibility, this one is bound to the IPE, and passes
      // the element directly.  It was too often customized, so we don't break it.
      new Effect.Highlight(element, {
        startcolor: this.options.highlightColor, keepBackgroundImage: true });
    },
    onEnterEditMode: null,
    onEnterHover: function(ipe) {
      ipe.element.style.backgroundColor = ipe.options.highlightColor;
      if (ipe._effect)
        ipe._effect.cancel();
    },
    onFailure: function(transport, ipe) {
      alert('Error communication with the server: ' + transport.responseText.stripTags());
    },
    onFormCustomization: null, // Takes the IPE and its generated form, after editor, before controls.
    onLeaveEditMode: null,
    onLeaveHover: function(ipe) {
      ipe._effect = new Effect.Highlight(ipe.element, {
        startcolor: ipe.options.highlightColor, endcolor: ipe.options.highlightEndColor,
        restorecolor: ipe._originalBackground, keepBackgroundImage: true
      });
    }
  },
  Listeners: {
    click: 'enterEditMode',
    keydown: 'checkForEscapeOrReturn',
    mouseover: 'enterHover',
    mouseout: 'leaveHover'
  }
});

Ajax.InPlaceCollectionEditor.DefaultOptions = {
  loadingCollectionText: 'Loading options...'
};

// Delayed observer, like Form.Element.Observer,
// but waits for delay after last key input
// Ideal for live-search fields

Form.Element.DelayedObserver = Class.create({
  initialize: function(element, delay, callback) {
    this.delay     = delay || 0.5;
    this.element   = $(element);
    this.callback  = callback;
    this.timer     = null;
    this.lastValue = $F(this.element);
    Event.observe(this.element,'keyup',this.delayedListener.bindAsEventListener(this));
  },
  delayedListener: function(event) {
    if(this.lastValue == $F(this.element)) return;
    if(this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(this.onTimerEvent.bind(this), this.delay * 1000);
    this.lastValue = $F(this.element);
  },
  onTimerEvent: function() {
    this.timer = null;
    this.callback(this.element, $F(this.element));
  }
});



// script.aculo.us slider.js v1.8.3, Thu Oct 08 11:23:33 +0200 2009

// Copyright (c) 2005-2009 Marty Haught, Thomas Fuchs
//
// script.aculo.us is freely distributable under the terms of an MIT-style license.
// For details, see the script.aculo.us web site: http://script.aculo.us/

if (!Control) var Control = { };

// options:
//  axis: 'vertical', or 'horizontal' (default)
//
// callbacks:
//  onChange(value)
//  onSlide(value)
Control.Slider = Class.create({
  initialize: function(handle, track, options) {
    var slider = this;

    if (Object.isArray(handle)) {
      this.handles = handle.collect( function(e) { return $(e) });
    } else {
      this.handles = [$(handle)];
    }

    this.track   = $(track);
    this.options = options || { };

    this.axis      = this.options.axis || 'horizontal';
    this.increment = this.options.increment || 1;
    this.step      = parseInt(this.options.step || '1');
    this.range     = this.options.range || $R(0,1);

    this.value     = 0; // assure backwards compat
    this.values    = this.handles.map( function() { return 0 });
    this.spans     = this.options.spans ? this.options.spans.map(function(s){ return $(s) }) : false;
    this.options.startSpan = $(this.options.startSpan || null);
    this.options.endSpan   = $(this.options.endSpan || null);

    this.restricted = this.options.restricted || false;

    this.maximum   = this.options.maximum || this.range.end;
    this.minimum   = this.options.minimum || this.range.start;

    // Will be used to align the handle onto the track, if necessary
    this.alignX = parseInt(this.options.alignX || '0');
    this.alignY = parseInt(this.options.alignY || '0');

    this.trackLength = this.maximumOffset() - this.minimumOffset();

    this.handleLength = this.isVertical() ?
      (this.handles[0].offsetHeight != 0 ?
        this.handles[0].offsetHeight : this.handles[0].style.height.replace(/px$/,"")) :
      (this.handles[0].offsetWidth != 0 ? this.handles[0].offsetWidth :
        this.handles[0].style.width.replace(/px$/,""));

    this.active   = false;
    this.dragging = false;
    this.disabled = false;

    if (this.options.disabled) this.setDisabled();

    // Allowed values array
    this.allowedValues = this.options.values ? this.options.values.sortBy(Prototype.K) : false;
    if (this.allowedValues) {
      this.minimum = this.allowedValues.min();
      this.maximum = this.allowedValues.max();
    }

    this.eventMouseDown = this.startDrag.bindAsEventListener(this);
    this.eventMouseUp   = this.endDrag.bindAsEventListener(this);
    this.eventMouseMove = this.update.bindAsEventListener(this);

    // Initialize handles in reverse (make sure first handle is active)
    this.handles.each( function(h,i) {
      i = slider.handles.length-1-i;
      slider.setValue(parseFloat(
        (Object.isArray(slider.options.sliderValue) ?
          slider.options.sliderValue[i] : slider.options.sliderValue) ||
         slider.range.start), i);
      h.makePositioned().observe("mousedown", slider.eventMouseDown);
    });

    this.track.observe("mousedown", this.eventMouseDown);
    document.observe("mouseup", this.eventMouseUp);
    document.observe("mousemove", this.eventMouseMove);

    this.initialized = true;
  },
  dispose: function() {
    var slider = this;
    Event.stopObserving(this.track, "mousedown", this.eventMouseDown);
    Event.stopObserving(document, "mouseup", this.eventMouseUp);
    Event.stopObserving(document, "mousemove", this.eventMouseMove);
    this.handles.each( function(h) {
      Event.stopObserving(h, "mousedown", slider.eventMouseDown);
    });
  },
  setDisabled: function(){
    this.disabled = true;
  },
  setEnabled: function(){
    this.disabled = false;
  },
  getNearestValue: function(value){
    if (this.allowedValues){
      if (value >= this.allowedValues.max()) return(this.allowedValues.max());
      if (value <= this.allowedValues.min()) return(this.allowedValues.min());

      var offset = Math.abs(this.allowedValues[0] - value);
      var newValue = this.allowedValues[0];
      this.allowedValues.each( function(v) {
        var currentOffset = Math.abs(v - value);
        if (currentOffset <= offset){
          newValue = v;
          offset = currentOffset;
        }
      });
      return newValue;
    }
    if (value > this.range.end) return this.range.end;
    if (value < this.range.start) return this.range.start;
    return value;
  },
  setValue: function(sliderValue, handleIdx){
    if (!this.active) {
      this.activeHandleIdx = handleIdx || 0;
      this.activeHandle    = this.handles[this.activeHandleIdx];
      this.updateStyles();
    }
    handleIdx = handleIdx || this.activeHandleIdx || 0;
    if (this.initialized && this.restricted) {
      if ((handleIdx>0) && (sliderValue<this.values[handleIdx-1]))
        sliderValue = this.values[handleIdx-1];
      if ((handleIdx < (this.handles.length-1)) && (sliderValue>this.values[handleIdx+1]))
        sliderValue = this.values[handleIdx+1];
    }
    sliderValue = this.getNearestValue(sliderValue);
    this.values[handleIdx] = sliderValue;
    this.value = this.values[0]; // assure backwards compat

    this.handles[handleIdx].style[this.isVertical() ? 'top' : 'left'] =
      this.translateToPx(sliderValue);

    this.drawSpans();
    if (!this.dragging || !this.event) this.updateFinished();
  },
  setValueBy: function(delta, handleIdx) {
    this.setValue(this.values[handleIdx || this.activeHandleIdx || 0] + delta,
      handleIdx || this.activeHandleIdx || 0);
  },
  translateToPx: function(value) {
    return Math.round(
      ((this.trackLength-this.handleLength)/(this.range.end-this.range.start)) *
      (value - this.range.start)) + "px";
  },
  translateToValue: function(offset) {
    return ((offset/(this.trackLength-this.handleLength) *
      (this.range.end-this.range.start)) + this.range.start);
  },
  getRange: function(range) {
    var v = this.values.sortBy(Prototype.K);
    range = range || 0;
    return $R(v[range],v[range+1]);
  },
  minimumOffset: function(){
    return(this.isVertical() ? this.alignY : this.alignX);
  },
  maximumOffset: function(){
    return(this.isVertical() ?
      (this.track.offsetHeight != 0 ? this.track.offsetHeight :
        this.track.style.height.replace(/px$/,"")) - this.alignY :
      (this.track.offsetWidth != 0 ? this.track.offsetWidth :
        this.track.style.width.replace(/px$/,"")) - this.alignX);
  },
  isVertical:  function(){
    return (this.axis == 'vertical');
  },
  drawSpans: function() {
    var slider = this;
    if (this.spans)
      $R(0, this.spans.length-1).each(function(r) { slider.setSpan(slider.spans[r], slider.getRange(r)) });
    if (this.options.startSpan)
      this.setSpan(this.options.startSpan,
        $R(0, this.values.length>1 ? this.getRange(0).min() : this.value ));
    if (this.options.endSpan)
      this.setSpan(this.options.endSpan,
        $R(this.values.length>1 ? this.getRange(this.spans.length-1).max() : this.value, this.maximum));
  },
  setSpan: function(span, range) {
    if (this.isVertical()) {
      span.style.top = this.translateToPx(range.start);
      span.style.height = this.translateToPx(range.end - range.start + this.range.start);
    } else {
      span.style.left = this.translateToPx(range.start);
      span.style.width = this.translateToPx(range.end - range.start + this.range.start);
    }
  },
  updateStyles: function() {
    this.handles.each( function(h){ Element.removeClassName(h, 'selected') });
    Element.addClassName(this.activeHandle, 'selected');
  },
  startDrag: function(event) {
    if (Event.isLeftClick(event)) {
      if (!this.disabled){
        this.active = true;

        var handle = Event.element(event);
        var pointer  = [Event.pointerX(event), Event.pointerY(event)];
        var track = handle;
        if (track==this.track) {
          var offsets  = this.track.cumulativeOffset();
          this.event = event;
          this.setValue(this.translateToValue(
           (this.isVertical() ? pointer[1]-offsets[1] : pointer[0]-offsets[0])-(this.handleLength/2)
          ));
          var offsets  = this.activeHandle.cumulativeOffset();
          this.offsetX = (pointer[0] - offsets[0]);
          this.offsetY = (pointer[1] - offsets[1]);
        } else {
          // find the handle (prevents issues with Safari)
          while((this.handles.indexOf(handle) == -1) && handle.parentNode)
            handle = handle.parentNode;

          if (this.handles.indexOf(handle)!=-1) {
            this.activeHandle    = handle;
            this.activeHandleIdx = this.handles.indexOf(this.activeHandle);
            this.updateStyles();

            var offsets  = this.activeHandle.cumulativeOffset();
            this.offsetX = (pointer[0] - offsets[0]);
            this.offsetY = (pointer[1] - offsets[1]);
          }
        }
      }
      Event.stop(event);
    }
  },
  update: function(event) {
   if (this.active) {
      if (!this.dragging) this.dragging = true;
      this.draw(event);
      if (Prototype.Browser.WebKit) window.scrollBy(0,0);
      Event.stop(event);
   }
  },
  draw: function(event) {
    var pointer = [Event.pointerX(event), Event.pointerY(event)];
    var offsets = this.track.cumulativeOffset();
    pointer[0] -= this.offsetX + offsets[0];
    pointer[1] -= this.offsetY + offsets[1];
    this.event = event;
    this.setValue(this.translateToValue( this.isVertical() ? pointer[1] : pointer[0] ));
    if (this.initialized && this.options.onSlide)
      this.options.onSlide(this.values.length>1 ? this.values : this.value, this);
  },
  endDrag: function(event) {
    if (this.active && this.dragging) {
      this.finishDrag(event, true);
      Event.stop(event);
    }
    this.active = false;
    this.dragging = false;
  },
  finishDrag: function(event, success) {
    this.active = false;
    this.dragging = false;
    this.updateFinished();
  },
  updateFinished: function() {
    if (this.initialized && this.options.onChange)
      this.options.onChange(this.values.length>1 ? this.values : this.value, this);
    this.event = null;
  }
});



// script.aculo.us dragdrop.js v1.8.3, Thu Oct 08 11:23:33 +0200 2009

// Copyright (c) 2005-2009 Thomas Fuchs (http://script.aculo.us, http://mir.aculo.us)
//
// script.aculo.us is freely distributable under the terms of an MIT-style license.
// For details, see the script.aculo.us web site: http://script.aculo.us/

if(Object.isUndefined(Effect))
  throw("dragdrop.js requires including script.aculo.us' effects.js library");

var Droppables = {
  drops: [],

  remove: function(element) {
    this.drops = this.drops.reject(function(d) { return d.element==$(element) });
  },

  add: function(element) {
    element = $(element);
    var options = Object.extend({
      greedy:     true,
      hoverclass: null,
      tree:       false
    }, arguments[1] || { });

    // cache containers
    if(options.containment) {
      options._containers = [];
      var containment = options.containment;
      if(Object.isArray(containment)) {
        containment.each( function(c) { options._containers.push($(c)) });
      } else {
        options._containers.push($(containment));
      }
    }

    if(options.accept) options.accept = [options.accept].flatten();

    Element.makePositioned(element); // fix IE
    options.element = element;

    this.drops.push(options);
  },

  findDeepestChild: function(drops) {
    deepest = drops[0];

    for (i = 1; i < drops.length; ++i)
      if (Element.isParent(drops[i].element, deepest.element))
        deepest = drops[i];

    return deepest;
  },

  isContained: function(element, drop) {
    var containmentNode;
    if(drop.tree) {
      containmentNode = element.treeNode;
    } else {
      containmentNode = element.parentNode;
    }
    return drop._containers.detect(function(c) { return containmentNode == c });
  },

  isAffected: function(point, element, drop) {
   return (
      (drop.element!=element) &&
      ((!drop._containers) ||
        this.isContained(element, drop)) &&
      ((!drop.accept) ||
        (Element.classNames(element).detect(
          function(v) { return drop.accept.include(v) } ) )) &&
      Position.within(drop.element, point[0], point[1]) );
  },

  deactivate: function(drop) {
    if(drop.hoverclass)
      Element.removeClassName(drop.element, drop.hoverclass);
    this.last_active = null;
  },

  activate: function(drop) {
    if(drop.hoverclass)
      Element.addClassName(drop.element, drop.hoverclass);
    this.last_active = drop;
  },

  show: function(point, element) {
    if(!this.drops.length) return;
    var drop, affected = [];

    this.drops.each( function(drop) {
      if(Droppables.isAffected(point, element, drop))
        affected.push(drop);
    });

    if(affected.length>0)
      drop = Droppables.findDeepestChild(affected);

    if(this.last_active && this.last_active != drop) this.deactivate(this.last_active);
    if (drop) {
      Position.within(drop.element, point[0], point[1]);
      if(drop.onHover)
        drop.onHover(element, drop.element, Position.overlap(drop.overlap, drop.element));

      if (drop != this.last_active) Droppables.activate(drop);
    }
  },

  fire: function(event, element) {
    if(!this.last_active) return;
    Position.prepare();

    if (this.isAffected([Event.pointerX(event), Event.pointerY(event)], element, this.last_active))
      if (this.last_active.onDrop) {
        this.last_active.onDrop(element, this.last_active.element, event);
        return true;
      }
  },

  reset: function() {
    if(this.last_active)
      this.deactivate(this.last_active);
  }
};

var Draggables = {
  drags: [],
  observers: [],

  register: function(draggable) {
    if(this.drags.length == 0) {
      this.eventMouseUp   = this.endDrag.bindAsEventListener(this);
      this.eventMouseMove = this.updateDrag.bindAsEventListener(this);
      this.eventKeypress  = this.keyPress.bindAsEventListener(this);

      Event.observe(document, "mouseup", this.eventMouseUp);
      Event.observe(document, "mousemove", this.eventMouseMove);
      Event.observe(document, "keypress", this.eventKeypress);
    }
    this.drags.push(draggable);
  },

  unregister: function(draggable) {
    this.drags = this.drags.reject(function(d) { return d==draggable });
    if(this.drags.length == 0) {
      Event.stopObserving(document, "mouseup", this.eventMouseUp);
      Event.stopObserving(document, "mousemove", this.eventMouseMove);
      Event.stopObserving(document, "keypress", this.eventKeypress);
    }
  },

  activate: function(draggable) {
    if(draggable.options.delay) {
      this._timeout = setTimeout(function() {
        Draggables._timeout = null;
        window.focus();
        Draggables.activeDraggable = draggable;
      }.bind(this), draggable.options.delay);
    } else {
      window.focus(); // allows keypress events if window isn't currently focused, fails for Safari
      this.activeDraggable = draggable;
    }
  },

  deactivate: function() {
    this.activeDraggable = null;
  },

  updateDrag: function(event) {
    if(!this.activeDraggable) return;
    var pointer = [Event.pointerX(event), Event.pointerY(event)];
    
    // added by Chris - compensate for non-static positioned element
    pointer[1] = pointer[1] + this.activeDraggable.element.getOffsetParent().scrollTop;
    // end
    
    // Mozilla-based browsers fire successive mousemove events with
    // the same coordinates, prevent needless redrawing (moz bug?)
    if(this._lastPointer && (this._lastPointer.inspect() == pointer.inspect())) return;
    this._lastPointer = pointer;

    this.activeDraggable.updateDrag(event, pointer);
  },

  endDrag: function(event) {
    if(this._timeout) {
      clearTimeout(this._timeout);
      this._timeout = null;
    }
    if(!this.activeDraggable) return;
    this._lastPointer = null;
    this.activeDraggable.endDrag(event);
    this.activeDraggable = null;
  },

  keyPress: function(event) {
    if(this.activeDraggable)
      this.activeDraggable.keyPress(event);
  },

  addObserver: function(observer) {
    this.observers.push(observer);
    this._cacheObserverCallbacks();
  },

  removeObserver: function(element) {  // element instead of observer fixes mem leaks
    this.observers = this.observers.reject( function(o) { return o.element==element });
    this._cacheObserverCallbacks();
  },

  notify: function(eventName, draggable, event) {  // 'onStart', 'onEnd', 'onDrag'
    if(this[eventName+'Count'] > 0)
      this.observers.each( function(o) {
        if(o[eventName]) o[eventName](eventName, draggable, event);
      });
    if(draggable.options[eventName]) draggable.options[eventName](draggable, event);
  },

  _cacheObserverCallbacks: function() {
    ['onStart','onEnd','onDrag'].each( function(eventName) {
      Draggables[eventName+'Count'] = Draggables.observers.select(
        function(o) { return o[eventName]; }
      ).length;
    });
  }
};

/*--------------------------------------------------------------------------*/

var Draggable = Class.create({
  initialize: function(element) {
    
    var defaults = {
      handle: false,
      reverteffect: function(element, top_offset, left_offset) {
        var dur = Math.sqrt(Math.abs(top_offset^2)+Math.abs(left_offset^2))*0.02;
        
        new Effect.Move(element, { x: -left_offset, y: -top_offset, duration: dur, 
          queue: {scope:'_draggable', position:'end'}
        });
      },
      endeffect: function(element) {
        var toOpacity = Object.isNumber(element._opacity) ? element._opacity : 1.0;
        new Effect.Opacity(element, {duration:0.2, from:0.7, to:toOpacity,
          queue: {scope:'_draggable', position:'end'},
          afterFinish: function(){
            Draggable._dragging[element] = false
          }
        });
      },
      zindex: 1000,
      revert: false,
      quiet: false,
      scroll: false,
      scrollSensitivity: 20,
      scrollSpeed: 15,
      snap: false,  // false, or xy or [x,y] or function(x,y){ return [x,y] }
      delay: 0
    };

    if(!arguments[1] || Object.isUndefined(arguments[1].endeffect))
      Object.extend(defaults, {
        starteffect: function(element) {
          element._opacity = Element.getOpacity(element);
          Draggable._dragging[element] = true;
          new Effect.Opacity(element, {duration:0.2, from:element._opacity, to:0.7});
        }
      });

    var options = Object.extend(defaults, arguments[1] || { });

    this.element = $(element);

    if(options.handle && Object.isString(options.handle))
      this.handle = this.element.down('.'+options.handle, 0);

    if(!this.handle) this.handle = $(options.handle);
    if(!this.handle) this.handle = this.element;

    if(options.scroll && !options.scroll.scrollTo && !options.scroll.outerHTML) {
      options.scroll = $(options.scroll);
      this._isScrollChild = Element.childOf(this.element, options.scroll);
    }

    Element.makePositioned(this.element); // fix IE

    this.options  = options;
    this.dragging = false;

    this.eventMouseDown = this.initDrag.bindAsEventListener(this);
    Event.observe(this.handle, "mousedown", this.eventMouseDown);

    Draggables.register(this);
  },

  destroy: function() {
    Event.stopObserving(this.handle, "mousedown", this.eventMouseDown);
    Draggables.unregister(this);
  },

  currentDelta: function() {
  	var containerHeight = parseInt(this.element.parentNode.parentNode.style.height);
  	var startHeight = containerHeight - parseInt(this.element.height) - 6;
     return([
      parseInt(Element.getStyle(this.element,'left') || '0'),
      parseInt(Element.getStyle(this.element,'top') || startHeight)]);
  },

  initDrag: function(event) {
    if(!Object.isUndefined(Draggable._dragging[this.element]) &&
      Draggable._dragging[this.element]) return;
    if(Event.isLeftClick(event)) {
      // abort on form elements, fixes a Firefox issue
      var src = Event.element(event);
      if((tag_name = src.tagName.toUpperCase()) && (
        tag_name=='INPUT' ||
        tag_name=='SELECT' ||
        tag_name=='OPTION' ||
        tag_name=='BUTTON' ||
        tag_name=='TEXTAREA')) return;

      var pointer = [Event.pointerX(event), Event.pointerY(event)];
      var pos     = this.element.cumulativeOffset();
      this.offset = [0,1].map( function(i) { return (pointer[i] - pos[i]) });

      Draggables.activate(this);
      Event.stop(event);
    }
  },

  startDrag: function(event) {
    this.dragging = true;
    if(!this.delta)
      this.delta = this.currentDelta();


	this.element.style.position='fixed';

    if(this.options.zindex) {
      this.originalZ = parseInt(Element.getStyle(this.element,'z-index') || 0);
      this.element.style.zIndex = this.options.zindex;
    }

    if(this.options.ghosting) {
      this._clone = this.element.cloneNode(true);
      this._clone.setOpacity(this.options.ghostOpacity);    // added by Chris; can now set opacity of ghost
      this._clone.addClassName("dragGhost");                // added by Chris; can now style the ghost element
      this._originallyAbsolute = (this.element.getStyle('position') == 'absolute');
      if (!this._originallyAbsolute)
        Position.absolutize(this.element);
      this.element.parentNode.insertBefore(this._clone, this.element);
    }

    if(this.options.scroll) {
      if (this.options.scroll == window) {
        var where = this._getWindowScroll(this.options.scroll);
        this.originalScrollLeft = where.left;
        this.originalScrollTop = where.top;
      } else {
        this.originalScrollLeft = this.options.scroll.scrollLeft;
        this.originalScrollTop = this.options.scroll.scrollTop;
      }
    }

    Draggables.notify('onStart', this, event);

    if(this.options.starteffect) this.options.starteffect(this.element);
  },

  updateDrag: function(event, pointer) {
    if(!this.dragging) this.startDrag(event);

    if(!this.options.quiet){
      Position.prepare();
      Droppables.show(pointer, this.element);
    }

    Draggables.notify('onDrag', this, event);

    this.draw(pointer);
    if(this.options.change) this.options.change(this);

    if(this.options.scroll) {
      this.stopScrolling();

      var p;
      if (this.options.scroll == window) {
        with(this._getWindowScroll(this.options.scroll)) { p = [ left, top, left+width, top+height ]; }
      } else {
        p = Position.page(this.options.scroll);
        p[0] += this.options.scroll.scrollLeft + Position.deltaX;
        p[1] += this.options.scroll.scrollTop + Position.deltaY;
        p.push(p[0]+this.options.scroll.offsetWidth);
        p.push(p[1]+this.options.scroll.offsetHeight);
      }
      var speed = [0,0];
      if(pointer[0] < (p[0]+this.options.scrollSensitivity)) speed[0] = pointer[0]-(p[0]+this.options.scrollSensitivity);
      if(pointer[1] < (p[1]+this.options.scrollSensitivity)) speed[1] = pointer[1]-(p[1]+this.options.scrollSensitivity);
      if(pointer[0] > (p[2]-this.options.scrollSensitivity)) speed[0] = pointer[0]-(p[2]-this.options.scrollSensitivity);
      if(pointer[1] > (p[3]-this.options.scrollSensitivity)) speed[1] = pointer[1]-(p[3]-this.options.scrollSensitivity);
      this.startScrolling(speed);
    }

    // fix AppleWebKit rendering
    if(Prototype.Browser.WebKit) window.scrollBy(0,0);

    Event.stop(event);
  },

  finishDrag: function(event, success) {
    this.dragging = false;

    if(this.options.quiet){
      Position.prepare();
      var pointer = [Event.pointerX(event), Event.pointerY(event)];
      Droppables.show(pointer, this.element);
    }

    if(this.options.ghosting) {
      if (!this._originallyAbsolute)
        Position.relativize(this.element);
      delete this._originallyAbsolute;
      Element.remove(this._clone);
      this._clone = null;
    }

    var dropped = false;
    if(success) {
      dropped = Droppables.fire(event, this.element);
      if (!dropped) dropped = false;
    }
    if(dropped && this.options.onDropped) this.options.onDropped(this.element);
    Draggables.notify('onEnd', this, event);

    var revert = this.options.revert;
    if(revert && Object.isFunction(revert)) revert = revert(this.element);

    var d = this.currentDelta();
    if(revert && this.options.reverteffect) {
      if (dropped == 0 || revert != 'failure')
        this.options.reverteffect(this.element,
          d[1]-this.delta[1], d[0]-this.delta[0]);
    } else {
      this.delta = d;
    }

	this.element.style.position='';

    if(this.options.zindex)
      this.element.style.zIndex = this.originalZ;

    if(this.options.endeffect)
      this.options.endeffect(this.element);

    Draggables.deactivate(this);
    Droppables.reset();
  },

  keyPress: function(event) {
    if(event.keyCode!=Event.KEY_ESC) return;
    this.finishDrag(event, false);
    Event.stop(event);
  },

  endDrag: function(event) {
    if(!this.dragging) return;
    this.stopScrolling();
    this.finishDrag(event, true);
    Event.stop(event);
  },

  draw: function(point) {
    var pos = this.element.cumulativeOffset();
    if(this.options.ghosting) {
      var r   = Position.realOffset(this.element);
      pos[0] += r[0] - Position.deltaX; pos[1] += r[1] - Position.deltaY;
    }

    var d = this.currentDelta();
    pos[0] -= d[0]; pos[1] -= d[1];

    if(this.options.scroll && (this.options.scroll != window && this._isScrollChild)) {
      pos[0] -= this.options.scroll.scrollLeft-this.originalScrollLeft;
      pos[1] -= this.options.scroll.scrollTop-this.originalScrollTop;
    }

    var p = [0,1].map(function(i){
      return (point[i]-pos[i]-this.offset[i])
    }.bind(this));

    if(this.options.snap) {
      if(Object.isFunction(this.options.snap)) {
        p = this.options.snap(p[0],p[1],this);
      } else {
      if(Object.isArray(this.options.snap)) {
        p = p.map( function(v, i) {
          return (v/this.options.snap[i]).round()*this.options.snap[i] }.bind(this));
      } else {
        p = p.map( function(v) {
          return (v/this.options.snap).round()*this.options.snap }.bind(this));
      }
    }}

    var style = this.element.style;
    if((!this.options.constraint) || (this.options.constraint=='horizontal'))
      style.left = p[0] + "px";
    if((!this.options.constraint) || (this.options.constraint=='vertical'))
      style.top  = p[1] + "px";

    if(style.visibility=="hidden") style.visibility = ""; // fix gecko rendering
  },

  stopScrolling: function() {
    if(this.scrollInterval) {
      clearInterval(this.scrollInterval);
      this.scrollInterval = null;
      Draggables._lastScrollPointer = null;
    }
  },

  startScrolling: function(speed) {
    if(!(speed[0] || speed[1])) return;
    this.scrollSpeed = [speed[0]*this.options.scrollSpeed,speed[1]*this.options.scrollSpeed];
    this.lastScrolled = new Date();
    this.scrollInterval = setInterval(this.scroll.bind(this), 10);
  },

  scroll: function() {
    var current = new Date();
    var delta = current - this.lastScrolled;
    this.lastScrolled = current;
    if(this.options.scroll == window) {
      with (this._getWindowScroll(this.options.scroll)) {
        if (this.scrollSpeed[0] || this.scrollSpeed[1]) {
          var d = delta / 1000;
          this.options.scroll.scrollTo( left + d*this.scrollSpeed[0], top + d*this.scrollSpeed[1] );
        }
      }
    } else {
      this.options.scroll.scrollLeft += this.scrollSpeed[0] * delta / 1000;
      this.options.scroll.scrollTop  += this.scrollSpeed[1] * delta / 1000;
    }

    Position.prepare();
    Droppables.show(Draggables._lastPointer, this.element);
    Draggables.notify('onDrag', this);
    if (this._isScrollChild) {
      Draggables._lastScrollPointer = Draggables._lastScrollPointer || $A(Draggables._lastPointer);
      Draggables._lastScrollPointer[0] += this.scrollSpeed[0] * delta / 1000;
      Draggables._lastScrollPointer[1] += this.scrollSpeed[1] * delta / 1000;
      if (Draggables._lastScrollPointer[0] < 0)
        Draggables._lastScrollPointer[0] = 0;
      if (Draggables._lastScrollPointer[1] < 0)
        Draggables._lastScrollPointer[1] = 0;
      this.draw(Draggables._lastScrollPointer);
    }

    if(this.options.change) this.options.change(this);
  },

  _getWindowScroll: function(w) {
    var T, L, W, H;
    with (w.document) {
      if (w.document.documentElement && documentElement.scrollTop) {
        T = documentElement.scrollTop;
        L = documentElement.scrollLeft;
      } else if (w.document.body) {
        T = body.scrollTop;
        L = body.scrollLeft;
      }
      if (w.innerWidth) {
        W = w.innerWidth;
        H = w.innerHeight;
      } else if (w.document.documentElement && documentElement.clientWidth) {
        W = documentElement.clientWidth;
        H = documentElement.clientHeight;
      } else {
        W = body.offsetWidth;
        H = body.offsetHeight;
      }
    }
    return { top: T, left: L, width: W, height: H };
  }
});

Draggable._dragging = { };

/*--------------------------------------------------------------------------*/

var SortableObserver = Class.create({
  initialize: function(element, observer) {
    this.element   = $(element);
    this.observer  = observer;
    this.lastValue = Sortable.serialize(this.element);
  },

  onStart: function() {
    this.lastValue = Sortable.serialize(this.element);
  },

  onEnd: function() {
    Sortable.unmark();
    if(this.lastValue != Sortable.serialize(this.element))
      this.observer(this.element)
  }
});

var Sortable = {
  SERIALIZE_RULE: /^[^_\-](?:[A-Za-z0-9\-\_]*)[_](.*)$/,

  sortables: { },

  _findRootElement: function(element) {
    while (element.tagName.toUpperCase() != "BODY") {
      if(element.id && Sortable.sortables[element.id]) return element;
      element = element.parentNode;
    }
  },

  options: function(element) {
    element = Sortable._findRootElement($(element));
    if(!element) return;
    return Sortable.sortables[element.id];
  },

  destroy: function(element){
    element = $(element);
    var s = Sortable.sortables[element.id];

    if(s) {
      Draggables.removeObserver(s.element);
      s.droppables.each(function(d){ Droppables.remove(d) });
      s.draggables.invoke('destroy');

      delete Sortable.sortables[s.element.id];
    }
  },

  create: function(element) {
    element = $(element);
    var options = Object.extend({
      element:     element,
      tag:         'li',       // assumes li children, override with tag: 'tagname'
      dropOnEmpty: false,
      tree:        false,
      treeTag:     'ul',
      overlap:     'vertical', // one of 'vertical', 'horizontal'
      constraint:  'vertical', // one of 'vertical', 'horizontal', false
      containment: element,    // also takes array of elements (or id's); or false
      handle:      false,      // or a CSS class
      only:        false,
      delay:       0,
      hoverclass:  null,
      ghosting:    false,
      ghostOpacity: 1,  // added by Chris: set ghosting opacity 0-1
      quiet:       false,
      scroll:      false,
      scrollSensitivity: 20,
      scrollSpeed: 15,
      format:      this.SERIALIZE_RULE,

      // these take arrays of elements or ids and can be
      // used for better initialization performance
      elements:    false,
      handles:     false,

      onChange:    Prototype.emptyFunction,
      onUpdate:    Prototype.emptyFunction,
      onDrop:      Prototype.emptyFunction  // added by Chris - add an extra callback which fires after drop
    }, arguments[1] || { });

    // clear any old sortable with same element
    this.destroy(element);

    // build options for the draggables
    var options_for_draggable = {
      revert:      true,
      quiet:       options.quiet,
      scroll:      options.scroll,
      scrollSpeed: options.scrollSpeed,
      scrollSensitivity: options.scrollSensitivity,
      delay:       options.delay,
      ghosting:    options.ghosting,
      ghostOpacity: options.ghostOpacity, // added by Chris
      constraint:  options.constraint,
      handle:      options.handle };

    if(options.starteffect)
      options_for_draggable.starteffect = options.starteffect;

    if(options.reverteffect)
      options_for_draggable.reverteffect = options.reverteffect;
    else
      if(options.ghosting) options_for_draggable.reverteffect = function(element) {
        element.style.top  = 0;
        element.style.left = 0;
      };

    if(options.endeffect)
      options_for_draggable.endeffect = options.endeffect;

    if(options.zindex)
      options_for_draggable.zindex = options.zindex;

    // build options for the droppables
    var options_for_droppable = {
      overlap:     options.overlap,
      containment: options.containment,
      tree:        options.tree,
      hoverclass:  options.hoverclass,
      onHover:     Sortable.onHover,
      onDrop:      options.onDrop   // added by Chris - send onDrop option to the droppable
    };

    var options_for_tree = {
      onHover:      Sortable.onEmptyHover,
      overlap:      options.overlap,
      containment:  options.containment,
      hoverclass:   options.hoverclass,
      onDrop:      options.onDrop   // added by Chris - send onDrop option to the droppable
    };

    // fix for gecko engine
    Element.cleanWhitespace(element);

    options.draggables = [];
    options.droppables = [];

    // drop on empty handling
    if(options.dropOnEmpty || options.tree) {
      Droppables.add(element, options_for_tree);
      options.droppables.push(element);
    }

    (options.elements || this.findElements(element, options) || []).each( function(e,i) {
      var handle = options.handles ? $(options.handles[i]) :
        (options.handle ? $(e).select('.' + options.handle)[0] : e);
      options.draggables.push(
        new Draggable(e, Object.extend(options_for_draggable, { handle: handle })));
      Droppables.add(e, options_for_droppable);
      if(options.tree) e.treeNode = element;
      options.droppables.push(e);
    });

    if(options.tree) {
      (Sortable.findTreeElements(element, options) || []).each( function(e) {
        Droppables.add(e, options_for_tree);
        e.treeNode = element;
        options.droppables.push(e);
      });
    }

    // keep reference
    this.sortables[element.identify()] = options;

    // for onupdate
    Draggables.addObserver(new SortableObserver(element, options.onUpdate));

  },

  // return all suitable-for-sortable elements in a guaranteed order
  findElements: function(element, options) {
    return Element.findChildren(
      element, options.only, options.tree ? true : false, options.tag);
  },

  findTreeElements: function(element, options) {
    return Element.findChildren(
      element, options.only, options.tree ? true : false, options.treeTag);
  },

  onHover: function(element, dropon, overlap) {
    if(Element.isParent(dropon, element)) return;

    if(overlap > .33 && overlap < .66 && Sortable.options(dropon).tree) {
      return;
    } else if(overlap>0.5) {
      Sortable.mark(dropon, 'before');
      if(dropon.previousSibling != element) {
        var oldParentNode = element.parentNode;
        element.style.visibility = "hidden"; // fix gecko rendering
        dropon.parentNode.insertBefore(element, dropon);
        if(dropon.parentNode!=oldParentNode)
          Sortable.options(oldParentNode).onChange(element);
        Sortable.options(dropon.parentNode).onChange(element);
      }
    } else {
      Sortable.mark(dropon, 'after');
      var nextElement = dropon.nextSibling || null;
      if(nextElement != element) {
        var oldParentNode = element.parentNode;
        element.style.visibility = "hidden"; // fix gecko rendering
        dropon.parentNode.insertBefore(element, nextElement);
        if(dropon.parentNode!=oldParentNode)
          Sortable.options(oldParentNode).onChange(element);
        Sortable.options(dropon.parentNode).onChange(element);
      }
    }
  },

  onEmptyHover: function(element, dropon, overlap) {
    var oldParentNode = element.parentNode;
    var droponOptions = Sortable.options(dropon);

    if(!Element.isParent(dropon, element)) {
      var index;

      var children = Sortable.findElements(dropon, {tag: droponOptions.tag, only: droponOptions.only});
      var child = null;

      if(children) {
        var offset = Element.offsetSize(dropon, droponOptions.overlap) * (1.0 - overlap);

        for (index = 0; index < children.length; index += 1) {
          if (offset - Element.offsetSize (children[index], droponOptions.overlap) >= 0) {
            offset -= Element.offsetSize (children[index], droponOptions.overlap);
          } else if (offset - (Element.offsetSize (children[index], droponOptions.overlap) / 2) >= 0) {
            child = index + 1 < children.length ? children[index + 1] : null;
            break;
          } else {
            child = children[index];
            break;
          }
        }
      }

      dropon.insertBefore(element, child);

      Sortable.options(oldParentNode).onChange(element);
      droponOptions.onChange(element);
    }
  },

  unmark: function() {
    if(Sortable._marker) Sortable._marker.hide();
  },

  mark: function(dropon, position) {
    // mark on ghosting only
    var sortable = Sortable.options(dropon.parentNode);
    if(sortable && !sortable.ghosting) return;

    if(!Sortable._marker) {
      Sortable._marker =
        ($('dropmarker') || Element.extend(document.createElement('DIV'))).
          hide().addClassName('dropmarker').setStyle({position:'absolute'});
      document.getElementsByTagName("body").item(0).appendChild(Sortable._marker);
    }
    var offsets = dropon.cumulativeOffset();
    Sortable._marker.setStyle({left: offsets[0]+'px', top: offsets[1] + 'px'});

    if(position=='after')
      if(sortable.overlap == 'horizontal')
        Sortable._marker.setStyle({left: (offsets[0]+dropon.clientWidth) + 'px'});
      else
        Sortable._marker.setStyle({top: (offsets[1]+dropon.clientHeight) + 'px'});

    Sortable._marker.show();
  },

  _tree: function(element, options, parent) {
    var children = Sortable.findElements(element, options) || [];

    for (var i = 0; i < children.length; ++i) {
      var match = children[i].id.match(options.format);

      if (!match) continue;

      var child = {
        id: encodeURIComponent(match ? match[1] : null),
        element: element,
        parent: parent,
        children: [],
        position: parent.children.length,
        container: $(children[i]).down(options.treeTag)
      };

      /* Get the element containing the children and recurse over it */
      if (child.container)
        this._tree(child.container, options, child);

      parent.children.push (child);
    }

    return parent;
  },

  tree: function(element) {
    element = $(element);
    var sortableOptions = this.options(element);
    var options = Object.extend({
      tag: sortableOptions.tag,
      treeTag: sortableOptions.treeTag,
      only: sortableOptions.only,
      name: element.id,
      format: sortableOptions.format
    }, arguments[1] || { });

    var root = {
      id: null,
      parent: null,
      children: [],
      container: element,
      position: 0
    };

    return Sortable._tree(element, options, root);
  },

  /* Construct a [i] index for a particular node */
  _constructIndex: function(node) {
    var index = '';
    do {
      if (node.id) index = '[' + node.position + ']' + index;
    } while ((node = node.parent) != null);
    return index;
  },

  sequence: function(element) {
    element = $(element);
    var options = Object.extend(this.options(element), arguments[1] || { });

    return $(this.findElements(element, options) || []).map( function(item) {
      return item.id.match(options.format) ? item.id.match(options.format)[1] : '';
    });
  },

  setSequence: function(element, new_sequence) {
    element = $(element);
    var options = Object.extend(this.options(element), arguments[2] || { });

    var nodeMap = { };
    this.findElements(element, options).each( function(n) {
        if (n.id.match(options.format))
            nodeMap[n.id.match(options.format)[1]] = [n, n.parentNode];
        n.parentNode.removeChild(n);
    });

    new_sequence.each(function(ident) {
      var n = nodeMap[ident];
      if (n) {
        n[1].appendChild(n[0]);
        delete nodeMap[ident];
      }
    });
  },

  serialize: function(element) {
    element = $(element);
    var options = Object.extend(Sortable.options(element), arguments[1] || { });
    var name = encodeURIComponent(
      (arguments[1] && arguments[1].name) ? arguments[1].name : element.id);

    if (options.tree) {
      return Sortable.tree(element, arguments[1]).children.map( function (item) {
        return [name + Sortable._constructIndex(item) + "[id]=" +
                encodeURIComponent(item.id)].concat(item.children.map(arguments.callee));
      }).flatten().join('&');
    } else {
      return Sortable.sequence(element, arguments[1]).map( function(item) {
        return name + "[]=" + encodeURIComponent(item);
      }).join('&');
    }
  }
};

// Returns true if child is contained within element
Element.isParent = function(child, element) {
  if (!child.parentNode || child == element) return false;
  if (child.parentNode == element) return true;
  return Element.isParent(child.parentNode, element);
};

Element.findChildren = function(element, only, recursive, tagName) {
  if(!element.hasChildNodes()) return null;
  tagName = tagName.toUpperCase();
  if(only) only = [only].flatten();
  var elements = [];
  $A(element.childNodes).each( function(e) {
    if(e.tagName && e.tagName.toUpperCase()==tagName &&
      (!only || (Element.classNames(e).detect(function(v) { return only.include(v) }))))
        elements.push(e);
    if(recursive) {
      var grandchildren = Element.findChildren(e, only, recursive, tagName);
      if(grandchildren) elements.push(grandchildren);
    }
  });

  return (elements.length>0 ? elements.flatten() : []);
};

Element.offsetSize = function (element, type) {
  return element['offset' + ((type=='vertical' || type=='height') ? 'Height' : 'Width')];
};



// script.aculo.us scriptaculous.js v1.8.3, Thu Oct 08 11:23:33 +0200 2009

// Copyright (c) 2005-2009 Thomas Fuchs (http://script.aculo.us, http://mir.aculo.us)
//
// Permission is hereby granted, free of charge, to any person obtaining
// a copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to
// permit persons to whom the Software is furnished to do so, subject to
// the following conditions:
//
// The above copyright notice and this permission notice shall be
// included in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
// EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
// NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
// LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
// OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
// WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
//
// For details, see the script.aculo.us web site: http://script.aculo.us/

var Scriptaculous = {
  Version: '1.8.3',
  require: function(libraryName) {
    try{
      // inserting via DOM fails in Safari 2.0, so brute force approach
      document.write('<script type="text/javascript" src="'+libraryName+'"><\/script>');
    } catch(e) {
      // for xhtml+xml served content, fall back to DOM methods
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = libraryName;
      document.getElementsByTagName('head')[0].appendChild(script);
    }
  },
  REQUIRED_PROTOTYPE: '1.6.0.3',
  load: function() {
    function convertVersionString(versionString) {
      var v = versionString.replace(/_.*|\./g, '');
      v = parseInt(v + '0'.times(4-v.length));
      return versionString.indexOf('_') > -1 ? v-1 : v;
    }

    if((typeof Prototype=='undefined') ||
       (typeof Element == 'undefined') ||
       (typeof Element.Methods=='undefined') ||
       (convertVersionString(Prototype.Version) <
        convertVersionString(Scriptaculous.REQUIRED_PROTOTYPE)))
       throw("script.aculo.us requires the Prototype JavaScript framework >= " +
        Scriptaculous.REQUIRED_PROTOTYPE);

    var js = /scriptaculous\.js(\?.*)?$/;
    $$('head script[src]').findAll(function(s) {
      return s.src.match(js);
    }).each(function(s) {
      var path = s.src.replace(js, ''),
      includes = s.src.match(/\?.*load=([a-z,]*)/);
      (includes ? includes[1] : 'builder,effects,dragdrop,controls,slider,sound').split(',').each(
       function(include) { Scriptaculous.require(path+include+'.js') });
    });
  }
};

Scriptaculous.load();


var tempA = '';

function ge()
{
	var ea;

	for( var i = 0; i < arguments.length; i++)
	{
    	var e = arguments[i];
	}

	if (typeof e == 'string')
	{
		e = document.getElementById(e);
	}

	if(arguments.length == 1)
	{
		return e;
	}

	if(!ea)
	{
		ea = new Array();
		ea[ea.length] = e;
	}

	return ea;
}

function show()
{
	for( var i = 0; i < arguments.length; i++ )
	{
		var element = ge(arguments[i]);

		if (element && element.style)
		{
			element.style.display = '';
		}
  	}

  	return false;
}








function hide(window_name)
{
	document.getElementById(window_name).style.display="none";
	for( var i = 0; i < arguments.length; i++ )
	{
		var element = ge(arguments[i]);
		if (element && element.style) element.style.display = 'none';
	}
	return false;
}

var windowState = (function(){
var readScroll = {scrollLeft:0,scrollTop:0};
var readSize = {clientWidth:0,clientHeight:0};
var readScrollX = 'scrollLeft';
var readScrollY = 'scrollTop';
var readWidth = 'clientWidth';
var readHeight = 'clientHeight';
function otherWindowTest(obj){
if((document.compatMode)&&
(document.compatMode == 'CSS1Compat')&&
(document.documentElement)){
return document.documentElement;
}else if(document.body){
return document.body;
}else{
return obj;
}
};
if((typeof this.innerHeight == 'number')&&
(typeof this.innerWidth == 'number')){
readSize = this;
readWidth = 'innerWidth';
readHeight = 'innerHeight';
}else{
readSize = otherWindowTest(readSize);
}
if((typeof this.pageYOffset == 'number')&&
(typeof this.pageXOffset == 'number')){
readScroll = this;
readScrollY = 'pageYOffset';
readScrollX = 'pageXOffset';
}else{
readScroll = otherWindowTest(readScroll);
}
return {
getScrollX:function(){
return (readScroll[readScrollX]||0);
},
getScrollY:function(){
return (readScroll[readScrollY]||0);
},
getWidth:function(){
return (readSize[readWidth]||0);
},
getHeight:function(){
return (readSize[readHeight]||0);
}
};
})();

function getStyleObj(id){
var obj = null;
if(document.getElementById){
obj = document.getElementById(id);
}else if(document.all){
obj = document.all[id];
}else if(document.layers){
obj = document.layers[id];
}
return (obj && obj.style) || obj;
}




function showBox(window_name, button1_func, button2_func, button3_func, auto_position) {

if(!auto_position) {
    if(document.getElementById('blackout')){
        document.getElementById('blackout').style.display = 'block'; 
    } else {
        var newdiv = document.createElement('div');
        newdiv.setAttribute('id', 'blackout');
        document.body.appendChild(newdiv);
    
        document.getElementById('blackout').style.display = 'block';     
    }
}
	buttonFunc = [null, null, null];
	buttonFunc[0] = button1_func;
	buttonFunc[1] = button2_func;
	buttonFunc[2] = button3_func;

	show(window_name);

    var divWidth = 0;
    var divHeight = 0;

    var viewPortWidth = 0;
    var viewPortHeight = 0;
    var horizontalScroll = 0;
    var verticalScroll = 0;

    var hPos = 0;
    var vPos = 0;

    var divStyleRef = "";
    var positionMod = "";

    viewPortWidth = windowState.getWidth();
    viewPortHeight = windowState.getHeight();
    horizontalScroll = windowState.getScrollX();
    verticalScroll = windowState.getScrollY();

	if($(window_name).hasClassName('msgPopupNew')){
    	divWidth = $(window_name + 'Inside').offsetWidth;
    	divHeight = $(window_name + 'Inside').offsetHeight;
	} else {
	    divWidth = $(window_name).offsetWidth;
	    divHeight = $(window_name).offsetHeight;
	}

    hPos = Math.round((viewPortWidth-divWidth)/2);
    vPos = Math.round((viewPortHeight-divHeight)/2);

	if($(window_name).hasClassName('msgPopupNew')){
		$(window_name + 'Inside').setStyle({'marginTop':vPos + 'px'});
	} else {
	    divStyleRef = getStyleObj(window_name);
	    positionMod = (typeof divStyleRef.top == 'string')?"px":0;
	    divStyleRef.top = vPos + positionMod;
    	divStyleRef.left = hPos + positionMod;
	}
    
    
    
    
    
    
    
    
    
}



function showBoxNew(window_name, button1_func, button2_func, button3_func, auto_position)
{
	buttonFunc = [null, null, null];

	buttonFunc[0] = button1_func;
	buttonFunc[1] = button2_func;
	buttonFunc[2] = button3_func;
    
    var divWidth = 0;
    var divHeight = 0;

    var viewPortWidth = 0;
    var viewPortHeight = 0;
    var horizontalScroll = 0;
    var verticalScroll = 0;

    var hPos = 0;
    var vPos = 0;

    var divStyleRef = "";
    var positionMod = "";

    viewPortWidth = windowState.getWidth();
    viewPortHeight = windowState.getHeight();
    horizontalScroll = windowState.getScrollX();
    verticalScroll = windowState.getScrollY();

    divWidth = $(window_name).offsetWidth;
    divHeight = $(window_name).offsetHeight;

    hPos = Math.round((viewPortWidth-divWidth)/2);
    vPos = Math.round((viewPortHeight-divHeight)/2);

    divStyleRef = getStyleObj(window_name);
    positionMod = (typeof divStyleRef.top == 'string')?"px":0;

//	temp4 = getImageTop(document.getElementById('grid-item_A_' + tempA));
//	temp5 = (verticalScroll / 2);
//	temp6 = temp4 + temp5;


 //   divStyleRef.top =  temp6 + 'px';
 //   temp = getImageLeft(document.getElementById('grid-item_A_' + tempA)); 
//	temp2 = document.getElementById('grid-item_A_' + tempA).width;
//	temp3 = temp + temp2;
   // divStyleRef.left = temp3 + 'px';
    
    divStyleRef.top = hPos;
    divStyleRef.left = vPos;
    
    show(window_name);
}
function getElementLeft(elem) {
		xPos = elem.offsetLeft;
		tempEl = elem.offsetParent;
  		while (tempEl != null) {
  			xPos += tempEl.offsetLeft;
	  		tempEl = tempEl.offsetParent;
  		}
		return xPos;

}


function getElementTop(elem) {
		yPos = elem.offsetTop;
		tempEl = elem.offsetParent;
		while (tempEl != null) {
  			yPos += tempEl.offsetTop;
	  		tempEl = tempEl.offsetParent;
  		}
		return yPos;
}

function getImageTop(myImage) {
	var y, obj;
	if (document.layers) {
		var img = getImage(myImage);
		if (img.container != null)
			return img.container.pageY + img.y;
		else
			return img.y;
	} else {
		return getElementTop(myImage);
	}
	return -1;
}


function getImageLeft(myImage) {
	var x, obj;
	if (document.layers) {
		var img = getImage(myImage);
    	if (img.container != null)
			return img.container.pageX + img.x;
		else
			return img.x;
  	} else {
		return getElementLeft(myImage);
	}
	return -1;
}

function hideBox(window_name)
{
try{
    document.getElementById('blackout').style.display = 'none';
    }catch(e){} 
	hide(window_name);
	// ... fade
}

function callBoxFunc(func)
{
	if (func == null)
	{
		return hideBox();
	}
	else
	{
		return func();
	}
};

function openGallery(setId)
	{
   	    try {
   	    url = '?service=gallery&action=show_slideshow_page&language=en&gallery=1&set=' + setId;
   	    var slideshow_width = 850;
		var slideshow_height = 687;
		var slideshow_scroll = 1;
		var slideshow_resizeable = 1;
		var win_left = (screen.width - slideshow_width) / 2;
		var win_top = (screen.height - slideshow_height) / 2;
		var winprops = 'address=no,menubar=no,toolbar=no,height='+slideshow_height+',width='+slideshow_width+',top='+win_top+',left='+win_left+',scrollbars='+slideshow_scroll+',resizable='+slideshow_resizeable;
		
				 
   	    //commented working..
   	    browser=navigator.appName;
   		browserindex = browser.search(/Netscape/);
		if(browserindex >= '0')
		{
		
   	    	//window.open(url, 'viewSlideShow','width=550, height=480');
   	    	win = window.open(url, 'viewSlideShow',winprops);
   	    	if (parseInt(navigator.appVersion) >= 4) 
			{ 
				win.window.focus(); 
			}
   	    	
   	    }
   	    else
   	    {
   	    	window.open(url, 'viewSlideShow', winprops);
   	    	//win = window.open(url, 'viewSlideShow', winprops);
   	    	//if (parseInt(navigator.appVersion) >= 4) 
			//{ 
				//win.window.focus(); 
			//}
   	    	
   	    }
        }catch(e){
        }
        return false;
   	   
  	}

function GotoPage(url,frame){
    document.location.href=url;    
}


/*
 * jQuery JavaScript Library v1.3.2
 * http://jquery.com/
 *
 * Copyright (c) 2009 John Resig
 * Dual licensed under the MIT and GPL licenses.
 * http://docs.jquery.com/License
 *
 * Date: 2009-02-19 17:34:21 -0500 (Thu, 19 Feb 2009)
 * Revision: 6246
 */
(function(){var l=this,g,y=l.jQuery,p=l.$,o=l.jQuery=l.$=function(E,F){return new o.fn.init(E,F)},D=/^[^<]*(<(.|\s)+>)[^>]*$|^#([\w-]+)$/,f=/^.[^:#\[\.,]*$/;o.fn=o.prototype={init:function(E,H){E=E||document;if(E.nodeType){this[0]=E;this.length=1;this.context=E;return this}if(typeof E==="string"){var G=D.exec(E);if(G&&(G[1]||!H)){if(G[1]){E=o.clean([G[1]],H)}else{var I=document.getElementById(G[3]);if(I&&I.id!=G[3]){return o().find(E)}var F=o(I||[]);F.context=document;F.selector=E;return F}}else{return o(H).find(E)}}else{if(o.isFunction(E)){return o(document).ready(E)}}if(E.selector&&E.context){this.selector=E.selector;this.context=E.context}return this.setArray(o.isArray(E)?E:o.makeArray(E))},selector:"",jquery:"1.3.2",size:function(){return this.length},get:function(E){return E===g?Array.prototype.slice.call(this):this[E]},pushStack:function(F,H,E){var G=o(F);G.prevObject=this;G.context=this.context;if(H==="find"){G.selector=this.selector+(this.selector?" ":"")+E}else{if(H){G.selector=this.selector+"."+H+"("+E+")"}}return G},setArray:function(E){this.length=0;Array.prototype.push.apply(this,E);return this},each:function(F,E){return o.each(this,F,E)},index:function(E){return o.inArray(E&&E.jquery?E[0]:E,this)},attr:function(F,H,G){var E=F;if(typeof F==="string"){if(H===g){return this[0]&&o[G||"attr"](this[0],F)}else{E={};E[F]=H}}return this.each(function(I){for(F in E){o.attr(G?this.style:this,F,o.prop(this,E[F],G,I,F))}})},css:function(E,F){if((E=="width"||E=="height")&&parseFloat(F)<0){F=g}return this.attr(E,F,"curCSS")},text:function(F){if(typeof F!=="object"&&F!=null){return this.empty().append((this[0]&&this[0].ownerDocument||document).createTextNode(F))}var E="";o.each(F||this,function(){o.each(this.childNodes,function(){if(this.nodeType!=8){E+=this.nodeType!=1?this.nodeValue:o.fn.text([this])}})});return E},wrapAll:function(E){if(this[0]){var F=o(E,this[0].ownerDocument).clone();if(this[0].parentNode){F.insertBefore(this[0])}F.map(function(){var G=this;while(G.firstChild){G=G.firstChild}return G}).append(this)}return this},wrapInner:function(E){return this.each(function(){o(this).contents().wrapAll(E)})},wrap:function(E){return this.each(function(){o(this).wrapAll(E)})},append:function(){return this.domManip(arguments,true,function(E){if(this.nodeType==1){this.appendChild(E)}})},prepend:function(){return this.domManip(arguments,true,function(E){if(this.nodeType==1){this.insertBefore(E,this.firstChild)}})},before:function(){return this.domManip(arguments,false,function(E){this.parentNode.insertBefore(E,this)})},after:function(){return this.domManip(arguments,false,function(E){this.parentNode.insertBefore(E,this.nextSibling)})},end:function(){return this.prevObject||o([])},push:[].push,sort:[].sort,splice:[].splice,find:function(E){if(this.length===1){var F=this.pushStack([],"find",E);F.length=0;o.find(E,this[0],F);return F}else{return this.pushStack(o.unique(o.map(this,function(G){return o.find(E,G)})),"find",E)}},clone:function(G){var E=this.map(function(){if(!o.support.noCloneEvent&&!o.isXMLDoc(this)){var I=this.outerHTML;if(!I){var J=this.ownerDocument.createElement("div");J.appendChild(this.cloneNode(true));I=J.innerHTML}return o.clean([I.replace(/ jQuery\d+="(?:\d+|null)"/g,"").replace(/^\s*/,"")])[0]}else{return this.cloneNode(true)}});if(G===true){var H=this.find("*").andSelf(),F=0;E.find("*").andSelf().each(function(){if(this.nodeName!==H[F].nodeName){return}var I=o.data(H[F],"events");for(var K in I){for(var J in I[K]){o.event.add(this,K,I[K][J],I[K][J].data)}}F++})}return E},filter:function(E){return this.pushStack(o.isFunction(E)&&o.grep(this,function(G,F){return E.call(G,F)})||o.multiFilter(E,o.grep(this,function(F){return F.nodeType===1})),"filter",E)},closest:function(E){var G=o.expr.match.POS.test(E)?o(E):null,F=0;return this.map(function(){var H=this;while(H&&H.ownerDocument){if(G?G.index(H)>-1:o(H).is(E)){o.data(H,"closest",F);return H}H=H.parentNode;F++}})},not:function(E){if(typeof E==="string"){if(f.test(E)){return this.pushStack(o.multiFilter(E,this,true),"not",E)}else{E=o.multiFilter(E,this)}}var F=E.length&&E[E.length-1]!==g&&!E.nodeType;return this.filter(function(){return F?o.inArray(this,E)<0:this!=E})},add:function(E){return this.pushStack(o.unique(o.merge(this.get(),typeof E==="string"?o(E):o.makeArray(E))))},is:function(E){return !!E&&o.multiFilter(E,this).length>0},hasClass:function(E){return !!E&&this.is("."+E)},val:function(K){if(K===g){var E=this[0];if(E){if(o.nodeName(E,"option")){return(E.attributes.value||{}).specified?E.value:E.text}if(o.nodeName(E,"select")){var I=E.selectedIndex,L=[],M=E.options,H=E.type=="select-one";if(I<0){return null}for(var F=H?I:0,J=H?I+1:M.length;F<J;F++){var G=M[F];if(G.selected){K=o(G).val();if(H){return K}L.push(K)}}return L}return(E.value||"").replace(/\r/g,"")}return g}if(typeof K==="number"){K+=""}return this.each(function(){if(this.nodeType!=1){return}if(o.isArray(K)&&/radio|checkbox/.test(this.type)){this.checked=(o.inArray(this.value,K)>=0||o.inArray(this.name,K)>=0)}else{if(o.nodeName(this,"select")){var N=o.makeArray(K);o("option",this).each(function(){this.selected=(o.inArray(this.value,N)>=0||o.inArray(this.text,N)>=0)});if(!N.length){this.selectedIndex=-1}}else{this.value=K}}})},html:function(E){return E===g?(this[0]?this[0].innerHTML.replace(/ jQuery\d+="(?:\d+|null)"/g,""):null):this.empty().append(E)},replaceWith:function(E){return this.after(E).remove()},eq:function(E){return this.slice(E,+E+1)},slice:function(){return this.pushStack(Array.prototype.slice.apply(this,arguments),"slice",Array.prototype.slice.call(arguments).join(","))},map:function(E){return this.pushStack(o.map(this,function(G,F){return E.call(G,F,G)}))},andSelf:function(){return this.add(this.prevObject)},domManip:function(J,M,L){if(this[0]){var I=(this[0].ownerDocument||this[0]).createDocumentFragment(),F=o.clean(J,(this[0].ownerDocument||this[0]),I),H=I.firstChild;if(H){for(var G=0,E=this.length;G<E;G++){L.call(K(this[G],H),this.length>1||G>0?I.cloneNode(true):I)}}if(F){o.each(F,z)}}return this;function K(N,O){return M&&o.nodeName(N,"table")&&o.nodeName(O,"tr")?(N.getElementsByTagName("tbody")[0]||N.appendChild(N.ownerDocument.createElement("tbody"))):N}}};o.fn.init.prototype=o.fn;function z(E,F){if(F.src){o.ajax({url:F.src,async:false,dataType:"script"})}else{o.globalEval(F.text||F.textContent||F.innerHTML||"")}if(F.parentNode){F.parentNode.removeChild(F)}}function e(){return +new Date}o.extend=o.fn.extend=function(){var J=arguments[0]||{},H=1,I=arguments.length,E=false,G;if(typeof J==="boolean"){E=J;J=arguments[1]||{};H=2}if(typeof J!=="object"&&!o.isFunction(J)){J={}}if(I==H){J=this;--H}for(;H<I;H++){if((G=arguments[H])!=null){for(var F in G){var K=J[F],L=G[F];if(J===L){continue}if(E&&L&&typeof L==="object"&&!L.nodeType){J[F]=o.extend(E,K||(L.length!=null?[]:{}),L)}else{if(L!==g){J[F]=L}}}}}return J};var b=/z-?index|font-?weight|opacity|zoom|line-?height/i,q=document.defaultView||{},s=Object.prototype.toString;o.extend({noConflict:function(E){l.$=p;if(E){l.jQuery=y}return o},isFunction:function(E){return s.call(E)==="[object Function]"},isArray:function(E){return s.call(E)==="[object Array]"},isXMLDoc:function(E){return E.nodeType===9&&E.documentElement.nodeName!=="HTML"||!!E.ownerDocument&&o.isXMLDoc(E.ownerDocument)},globalEval:function(G){if(G&&/\S/.test(G)){var F=document.getElementsByTagName("head")[0]||document.documentElement,E=document.createElement("script");E.type="text/javascript";if(o.support.scriptEval){E.appendChild(document.createTextNode(G))}else{E.text=G}F.insertBefore(E,F.firstChild);F.removeChild(E)}},nodeName:function(F,E){return F.nodeName&&F.nodeName.toUpperCase()==E.toUpperCase()},each:function(G,K,F){var E,H=0,I=G.length;if(F){if(I===g){for(E in G){if(K.apply(G[E],F)===false){break}}}else{for(;H<I;){if(K.apply(G[H++],F)===false){break}}}}else{if(I===g){for(E in G){if(K.call(G[E],E,G[E])===false){break}}}else{for(var J=G[0];H<I&&K.call(J,H,J)!==false;J=G[++H]){}}}return G},prop:function(H,I,G,F,E){if(o.isFunction(I)){I=I.call(H,F)}return typeof I==="number"&&G=="curCSS"&&!b.test(E)?I+"px":I},className:{add:function(E,F){o.each((F||"").split(/\s+/),function(G,H){if(E.nodeType==1&&!o.className.has(E.className,H)){E.className+=(E.className?" ":"")+H}})},remove:function(E,F){if(E.nodeType==1){E.className=F!==g?o.grep(E.className.split(/\s+/),function(G){return !o.className.has(F,G)}).join(" "):""}},has:function(F,E){return F&&o.inArray(E,(F.className||F).toString().split(/\s+/))>-1}},swap:function(H,G,I){var E={};for(var F in G){E[F]=H.style[F];H.style[F]=G[F]}I.call(H);for(var F in G){H.style[F]=E[F]}},css:function(H,F,J,E){if(F=="width"||F=="height"){var L,G={position:"absolute",visibility:"hidden",display:"block"},K=F=="width"?["Left","Right"]:["Top","Bottom"];function I(){L=F=="width"?H.offsetWidth:H.offsetHeight;if(E==="border"){return}o.each(K,function(){if(!E){L-=parseFloat(o.curCSS(H,"padding"+this,true))||0}if(E==="margin"){L+=parseFloat(o.curCSS(H,"margin"+this,true))||0}else{L-=parseFloat(o.curCSS(H,"border"+this+"Width",true))||0}})}if(H.offsetWidth!==0){I()}else{o.swap(H,G,I)}return Math.max(0,Math.round(L))}return o.curCSS(H,F,J)},curCSS:function(I,F,G){var L,E=I.style;if(F=="opacity"&&!o.support.opacity){L=o.attr(E,"opacity");return L==""?"1":L}if(F.match(/float/i)){F=w}if(!G&&E&&E[F]){L=E[F]}else{if(q.getComputedStyle){if(F.match(/float/i)){F="float"}F=F.replace(/([A-Z])/g,"-$1").toLowerCase();var M=q.getComputedStyle(I,null);if(M){L=M.getPropertyValue(F)}if(F=="opacity"&&L==""){L="1"}}else{if(I.currentStyle){var J=F.replace(/\-(\w)/g,function(N,O){return O.toUpperCase()});L=I.currentStyle[F]||I.currentStyle[J];if(!/^\d+(px)?$/i.test(L)&&/^\d/.test(L)){var H=E.left,K=I.runtimeStyle.left;I.runtimeStyle.left=I.currentStyle.left;E.left=L||0;L=E.pixelLeft+"px";E.left=H;I.runtimeStyle.left=K}}}}return L},clean:function(F,K,I){K=K||document;if(typeof K.createElement==="undefined"){K=K.ownerDocument||K[0]&&K[0].ownerDocument||document}if(!I&&F.length===1&&typeof F[0]==="string"){var H=/^<(\w+)\s*\/?>$/.exec(F[0]);if(H){return[K.createElement(H[1])]}}var G=[],E=[],L=K.createElement("div");o.each(F,function(P,S){if(typeof S==="number"){S+=""}if(!S){return}if(typeof S==="string"){S=S.replace(/(<(\w+)[^>]*?)\/>/g,function(U,V,T){return T.match(/^(abbr|br|col|img|input|link|meta|param|hr|area|embed)$/i)?U:V+"></"+T+">"});var O=S.replace(/^\s+/,"").substring(0,10).toLowerCase();var Q=!O.indexOf("<opt")&&[1,"<select multiple='multiple'>","</select>"]||!O.indexOf("<leg")&&[1,"<fieldset>","</fieldset>"]||O.match(/^<(thead|tbody|tfoot|colg|cap)/)&&[1,"<table>","</table>"]||!O.indexOf("<tr")&&[2,"<table><tbody>","</tbody></table>"]||(!O.indexOf("<td")||!O.indexOf("<th"))&&[3,"<table><tbody><tr>","</tr></tbody></table>"]||!O.indexOf("<col")&&[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"]||!o.support.htmlSerialize&&[1,"div<div>","</div>"]||[0,"",""];L.innerHTML=Q[1]+S+Q[2];while(Q[0]--){L=L.lastChild}if(!o.support.tbody){var R=/<tbody/i.test(S),N=!O.indexOf("<table")&&!R?L.firstChild&&L.firstChild.childNodes:Q[1]=="<table>"&&!R?L.childNodes:[];for(var M=N.length-1;M>=0;--M){if(o.nodeName(N[M],"tbody")&&!N[M].childNodes.length){N[M].parentNode.removeChild(N[M])}}}if(!o.support.leadingWhitespace&&/^\s/.test(S)){L.insertBefore(K.createTextNode(S.match(/^\s*/)[0]),L.firstChild)}S=o.makeArray(L.childNodes)}if(S.nodeType){G.push(S)}else{G=o.merge(G,S)}});if(I){for(var J=0;G[J];J++){if(o.nodeName(G[J],"script")&&(!G[J].type||G[J].type.toLowerCase()==="text/javascript")){E.push(G[J].parentNode?G[J].parentNode.removeChild(G[J]):G[J])}else{if(G[J].nodeType===1){G.splice.apply(G,[J+1,0].concat(o.makeArray(G[J].getElementsByTagName("script"))))}I.appendChild(G[J])}}return E}return G},attr:function(J,G,K){if(!J||J.nodeType==3||J.nodeType==8){return g}var H=!o.isXMLDoc(J),L=K!==g;G=H&&o.props[G]||G;if(J.tagName){var F=/href|src|style/.test(G);if(G=="selected"&&J.parentNode){J.parentNode.selectedIndex}if(G in J&&H&&!F){if(L){if(G=="type"&&o.nodeName(J,"input")&&J.parentNode){throw"type property can't be changed"}J[G]=K}if(o.nodeName(J,"form")&&J.getAttributeNode(G)){return J.getAttributeNode(G).nodeValue}if(G=="tabIndex"){var I=J.getAttributeNode("tabIndex");return I&&I.specified?I.value:J.nodeName.match(/(button|input|object|select|textarea)/i)?0:J.nodeName.match(/^(a|area)$/i)&&J.href?0:g}return J[G]}if(!o.support.style&&H&&G=="style"){return o.attr(J.style,"cssText",K)}if(L){J.setAttribute(G,""+K)}var E=!o.support.hrefNormalized&&H&&F?J.getAttribute(G,2):J.getAttribute(G);return E===null?g:E}if(!o.support.opacity&&G=="opacity"){if(L){J.zoom=1;J.filter=(J.filter||"").replace(/alpha\([^)]*\)/,"")+(parseInt(K)+""=="NaN"?"":"alpha(opacity="+K*100+")")}return J.filter&&J.filter.indexOf("opacity=")>=0?(parseFloat(J.filter.match(/opacity=([^)]*)/)[1])/100)+"":""}G=G.replace(/-([a-z])/ig,function(M,N){return N.toUpperCase()});if(L){J[G]=K}return J[G]},trim:function(E){return(E||"").replace(/^\s+|\s+$/g,"")},makeArray:function(G){var E=[];if(G!=null){var F=G.length;if(F==null||typeof G==="string"||o.isFunction(G)||G.setInterval){E[0]=G}else{while(F){E[--F]=G[F]}}}return E},inArray:function(G,H){for(var E=0,F=H.length;E<F;E++){if(H[E]===G){return E}}return -1},merge:function(H,E){var F=0,G,I=H.length;if(!o.support.getAll){while((G=E[F++])!=null){if(G.nodeType!=8){H[I++]=G}}}else{while((G=E[F++])!=null){H[I++]=G}}return H},unique:function(K){var F=[],E={};try{for(var G=0,H=K.length;G<H;G++){var J=o.data(K[G]);if(!E[J]){E[J]=true;F.push(K[G])}}}catch(I){F=K}return F},grep:function(F,J,E){var G=[];for(var H=0,I=F.length;H<I;H++){if(!E!=!J(F[H],H)){G.push(F[H])}}return G},map:function(E,J){var F=[];for(var G=0,H=E.length;G<H;G++){var I=J(E[G],G);if(I!=null){F[F.length]=I}}return F.concat.apply([],F)}});var C=navigator.userAgent.toLowerCase();o.browser={version:(C.match(/.+(?:rv|it|ra|ie)[\/: ]([\d.]+)/)||[0,"0"])[1],safari:/webkit/.test(C),opera:/opera/.test(C),msie:/msie/.test(C)&&!/opera/.test(C),mozilla:/mozilla/.test(C)&&!/(compatible|webkit)/.test(C)};o.each({parent:function(E){return E.parentNode},parents:function(E){return o.dir(E,"parentNode")},next:function(E){return o.nth(E,2,"nextSibling")},prev:function(E){return o.nth(E,2,"previousSibling")},nextAll:function(E){return o.dir(E,"nextSibling")},prevAll:function(E){return o.dir(E,"previousSibling")},siblings:function(E){return o.sibling(E.parentNode.firstChild,E)},children:function(E){return o.sibling(E.firstChild)},contents:function(E){return o.nodeName(E,"iframe")?E.contentDocument||E.contentWindow.document:o.makeArray(E.childNodes)}},function(E,F){o.fn[E]=function(G){var H=o.map(this,F);if(G&&typeof G=="string"){H=o.multiFilter(G,H)}return this.pushStack(o.unique(H),E,G)}});o.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(E,F){o.fn[E]=function(G){var J=[],L=o(G);for(var K=0,H=L.length;K<H;K++){var I=(K>0?this.clone(true):this).get();o.fn[F].apply(o(L[K]),I);J=J.concat(I)}return this.pushStack(J,E,G)}});o.each({removeAttr:function(E){o.attr(this,E,"");if(this.nodeType==1){this.removeAttribute(E)}},addClass:function(E){o.className.add(this,E)},removeClass:function(E){o.className.remove(this,E)},toggleClass:function(F,E){if(typeof E!=="boolean"){E=!o.className.has(this,F)}o.className[E?"add":"remove"](this,F)},remove:function(E){if(!E||o.filter(E,[this]).length){o("*",this).add([this]).each(function(){o.event.remove(this);o.removeData(this)});if(this.parentNode){this.parentNode.removeChild(this)}}},empty:function(){o(this).children().remove();while(this.firstChild){this.removeChild(this.firstChild)}}},function(E,F){o.fn[E]=function(){return this.each(F,arguments)}});function j(E,F){return E[0]&&parseInt(o.curCSS(E[0],F,true),10)||0}var h="jQuery"+e(),v=0,A={};o.extend({cache:{},data:function(F,E,G){F=F==l?A:F;var H=F[h];if(!H){H=F[h]=++v}if(E&&!o.cache[H]){o.cache[H]={}}if(G!==g){o.cache[H][E]=G}return E?o.cache[H][E]:H},removeData:function(F,E){F=F==l?A:F;var H=F[h];if(E){if(o.cache[H]){delete o.cache[H][E];E="";for(E in o.cache[H]){break}if(!E){o.removeData(F)}}}else{try{delete F[h]}catch(G){if(F.removeAttribute){F.removeAttribute(h)}}delete o.cache[H]}},queue:function(F,E,H){if(F){E=(E||"fx")+"queue";var G=o.data(F,E);if(!G||o.isArray(H)){G=o.data(F,E,o.makeArray(H))}else{if(H){G.push(H)}}}return G},dequeue:function(H,G){var E=o.queue(H,G),F=E.shift();if(!G||G==="fx"){F=E[0]}if(F!==g){F.call(H)}}});o.fn.extend({data:function(E,G){var H=E.split(".");H[1]=H[1]?"."+H[1]:"";if(G===g){var F=this.triggerHandler("getData"+H[1]+"!",[H[0]]);if(F===g&&this.length){F=o.data(this[0],E)}return F===g&&H[1]?this.data(H[0]):F}else{return this.trigger("setData"+H[1]+"!",[H[0],G]).each(function(){o.data(this,E,G)})}},removeData:function(E){return this.each(function(){o.removeData(this,E)})},queue:function(E,F){if(typeof E!=="string"){F=E;E="fx"}if(F===g){return o.queue(this[0],E)}return this.each(function(){var G=o.queue(this,E,F);if(E=="fx"&&G.length==1){G[0].call(this)}})},dequeue:function(E){return this.each(function(){o.dequeue(this,E)})}});
/*
 * Sizzle CSS Selector Engine - v0.9.3
 *  Copyright 2009, The Dojo Foundation
 *  Released under the MIT, BSD, and GPL Licenses.
 *  More information: http://sizzlejs.com/
 */
(function(){var R=/((?:\((?:\([^()]+\)|[^()]+)+\)|\[(?:\[[^[\]]*\]|['"][^'"]*['"]|[^[\]'"]+)+\]|\\.|[^ >+~,(\[\\]+)+|[>+~])(\s*,\s*)?/g,L=0,H=Object.prototype.toString;var F=function(Y,U,ab,ac){ab=ab||[];U=U||document;if(U.nodeType!==1&&U.nodeType!==9){return[]}if(!Y||typeof Y!=="string"){return ab}var Z=[],W,af,ai,T,ad,V,X=true;R.lastIndex=0;while((W=R.exec(Y))!==null){Z.push(W[1]);if(W[2]){V=RegExp.rightContext;break}}if(Z.length>1&&M.exec(Y)){if(Z.length===2&&I.relative[Z[0]]){af=J(Z[0]+Z[1],U)}else{af=I.relative[Z[0]]?[U]:F(Z.shift(),U);while(Z.length){Y=Z.shift();if(I.relative[Y]){Y+=Z.shift()}af=J(Y,af)}}}else{var ae=ac?{expr:Z.pop(),set:E(ac)}:F.find(Z.pop(),Z.length===1&&U.parentNode?U.parentNode:U,Q(U));af=F.filter(ae.expr,ae.set);if(Z.length>0){ai=E(af)}else{X=false}while(Z.length){var ah=Z.pop(),ag=ah;if(!I.relative[ah]){ah=""}else{ag=Z.pop()}if(ag==null){ag=U}I.relative[ah](ai,ag,Q(U))}}if(!ai){ai=af}if(!ai){throw"Syntax error, unrecognized expression: "+(ah||Y)}if(H.call(ai)==="[object Array]"){if(!X){ab.push.apply(ab,ai)}else{if(U.nodeType===1){for(var aa=0;ai[aa]!=null;aa++){if(ai[aa]&&(ai[aa]===true||ai[aa].nodeType===1&&K(U,ai[aa]))){ab.push(af[aa])}}}else{for(var aa=0;ai[aa]!=null;aa++){if(ai[aa]&&ai[aa].nodeType===1){ab.push(af[aa])}}}}}else{E(ai,ab)}if(V){F(V,U,ab,ac);if(G){hasDuplicate=false;ab.sort(G);if(hasDuplicate){for(var aa=1;aa<ab.length;aa++){if(ab[aa]===ab[aa-1]){ab.splice(aa--,1)}}}}}return ab};F.matches=function(T,U){return F(T,null,null,U)};F.find=function(aa,T,ab){var Z,X;if(!aa){return[]}for(var W=0,V=I.order.length;W<V;W++){var Y=I.order[W],X;if((X=I.match[Y].exec(aa))){var U=RegExp.leftContext;if(U.substr(U.length-1)!=="\\"){X[1]=(X[1]||"").replace(/\\/g,"");Z=I.find[Y](X,T,ab);if(Z!=null){aa=aa.replace(I.match[Y],"");break}}}}if(!Z){Z=T.getElementsByTagName("*")}return{set:Z,expr:aa}};F.filter=function(ad,ac,ag,W){var V=ad,ai=[],aa=ac,Y,T,Z=ac&&ac[0]&&Q(ac[0]);while(ad&&ac.length){for(var ab in I.filter){if((Y=I.match[ab].exec(ad))!=null){var U=I.filter[ab],ah,af;T=false;if(aa==ai){ai=[]}if(I.preFilter[ab]){Y=I.preFilter[ab](Y,aa,ag,ai,W,Z);if(!Y){T=ah=true}else{if(Y===true){continue}}}if(Y){for(var X=0;(af=aa[X])!=null;X++){if(af){ah=U(af,Y,X,aa);var ae=W^!!ah;if(ag&&ah!=null){if(ae){T=true}else{aa[X]=false}}else{if(ae){ai.push(af);T=true}}}}}if(ah!==g){if(!ag){aa=ai}ad=ad.replace(I.match[ab],"");if(!T){return[]}break}}}if(ad==V){if(T==null){throw"Syntax error, unrecognized expression: "+ad}else{break}}V=ad}return aa};var I=F.selectors={order:["ID","NAME","TAG"],match:{ID:/#((?:[\w\u00c0-\uFFFF_-]|\\.)+)/,CLASS:/\.((?:[\w\u00c0-\uFFFF_-]|\\.)+)/,NAME:/\[name=['"]*((?:[\w\u00c0-\uFFFF_-]|\\.)+)['"]*\]/,ATTR:/\[\s*((?:[\w\u00c0-\uFFFF_-]|\\.)+)\s*(?:(\S?=)\s*(['"]*)(.*?)\3|)\s*\]/,TAG:/^((?:[\w\u00c0-\uFFFF\*_-]|\\.)+)/,CHILD:/:(only|nth|last|first)-child(?:\((even|odd|[\dn+-]*)\))?/,POS:/:(nth|eq|gt|lt|first|last|even|odd)(?:\((\d*)\))?(?=[^-]|$)/,PSEUDO:/:((?:[\w\u00c0-\uFFFF_-]|\\.)+)(?:\((['"]*)((?:\([^\)]+\)|[^\2\(\)]*)+)\2\))?/},attrMap:{"class":"className","for":"htmlFor"},attrHandle:{href:function(T){return T.getAttribute("href")}},relative:{"+":function(aa,T,Z){var X=typeof T==="string",ab=X&&!/\W/.test(T),Y=X&&!ab;if(ab&&!Z){T=T.toUpperCase()}for(var W=0,V=aa.length,U;W<V;W++){if((U=aa[W])){while((U=U.previousSibling)&&U.nodeType!==1){}aa[W]=Y||U&&U.nodeName===T?U||false:U===T}}if(Y){F.filter(T,aa,true)}},">":function(Z,U,aa){var X=typeof U==="string";if(X&&!/\W/.test(U)){U=aa?U:U.toUpperCase();for(var V=0,T=Z.length;V<T;V++){var Y=Z[V];if(Y){var W=Y.parentNode;Z[V]=W.nodeName===U?W:false}}}else{for(var V=0,T=Z.length;V<T;V++){var Y=Z[V];if(Y){Z[V]=X?Y.parentNode:Y.parentNode===U}}if(X){F.filter(U,Z,true)}}},"":function(W,U,Y){var V=L++,T=S;if(!U.match(/\W/)){var X=U=Y?U:U.toUpperCase();T=P}T("parentNode",U,V,W,X,Y)},"~":function(W,U,Y){var V=L++,T=S;if(typeof U==="string"&&!U.match(/\W/)){var X=U=Y?U:U.toUpperCase();T=P}T("previousSibling",U,V,W,X,Y)}},find:{ID:function(U,V,W){if(typeof V.getElementById!=="undefined"&&!W){var T=V.getElementById(U[1]);return T?[T]:[]}},NAME:function(V,Y,Z){if(typeof Y.getElementsByName!=="undefined"){var U=[],X=Y.getElementsByName(V[1]);for(var W=0,T=X.length;W<T;W++){if(X[W].getAttribute("name")===V[1]){U.push(X[W])}}return U.length===0?null:U}},TAG:function(T,U){return U.getElementsByTagName(T[1])}},preFilter:{CLASS:function(W,U,V,T,Z,aa){W=" "+W[1].replace(/\\/g,"")+" ";if(aa){return W}for(var X=0,Y;(Y=U[X])!=null;X++){if(Y){if(Z^(Y.className&&(" "+Y.className+" ").indexOf(W)>=0)){if(!V){T.push(Y)}}else{if(V){U[X]=false}}}}return false},ID:function(T){return T[1].replace(/\\/g,"")},TAG:function(U,T){for(var V=0;T[V]===false;V++){}return T[V]&&Q(T[V])?U[1]:U[1].toUpperCase()},CHILD:function(T){if(T[1]=="nth"){var U=/(-?)(\d*)n((?:\+|-)?\d*)/.exec(T[2]=="even"&&"2n"||T[2]=="odd"&&"2n+1"||!/\D/.test(T[2])&&"0n+"+T[2]||T[2]);T[2]=(U[1]+(U[2]||1))-0;T[3]=U[3]-0}T[0]=L++;return T},ATTR:function(X,U,V,T,Y,Z){var W=X[1].replace(/\\/g,"");if(!Z&&I.attrMap[W]){X[1]=I.attrMap[W]}if(X[2]==="~="){X[4]=" "+X[4]+" "}return X},PSEUDO:function(X,U,V,T,Y){if(X[1]==="not"){if(X[3].match(R).length>1||/^\w/.test(X[3])){X[3]=F(X[3],null,null,U)}else{var W=F.filter(X[3],U,V,true^Y);if(!V){T.push.apply(T,W)}return false}}else{if(I.match.POS.test(X[0])||I.match.CHILD.test(X[0])){return true}}return X},POS:function(T){T.unshift(true);return T}},filters:{enabled:function(T){return T.disabled===false&&T.type!=="hidden"},disabled:function(T){return T.disabled===true},checked:function(T){return T.checked===true},selected:function(T){T.parentNode.selectedIndex;return T.selected===true},parent:function(T){return !!T.firstChild},empty:function(T){return !T.firstChild},has:function(V,U,T){return !!F(T[3],V).length},header:function(T){return/h\d/i.test(T.nodeName)},text:function(T){return"text"===T.type},radio:function(T){return"radio"===T.type},checkbox:function(T){return"checkbox"===T.type},file:function(T){return"file"===T.type},password:function(T){return"password"===T.type},submit:function(T){return"submit"===T.type},image:function(T){return"image"===T.type},reset:function(T){return"reset"===T.type},button:function(T){return"button"===T.type||T.nodeName.toUpperCase()==="BUTTON"},input:function(T){return/input|select|textarea|button/i.test(T.nodeName)}},setFilters:{first:function(U,T){return T===0},last:function(V,U,T,W){return U===W.length-1},even:function(U,T){return T%2===0},odd:function(U,T){return T%2===1},lt:function(V,U,T){return U<T[3]-0},gt:function(V,U,T){return U>T[3]-0},nth:function(V,U,T){return T[3]-0==U},eq:function(V,U,T){return T[3]-0==U}},filter:{PSEUDO:function(Z,V,W,aa){var U=V[1],X=I.filters[U];if(X){return X(Z,W,V,aa)}else{if(U==="contains"){return(Z.textContent||Z.innerText||"").indexOf(V[3])>=0}else{if(U==="not"){var Y=V[3];for(var W=0,T=Y.length;W<T;W++){if(Y[W]===Z){return false}}return true}}}},CHILD:function(T,W){var Z=W[1],U=T;switch(Z){case"only":case"first":while(U=U.previousSibling){if(U.nodeType===1){return false}}if(Z=="first"){return true}U=T;case"last":while(U=U.nextSibling){if(U.nodeType===1){return false}}return true;case"nth":var V=W[2],ac=W[3];if(V==1&&ac==0){return true}var Y=W[0],ab=T.parentNode;if(ab&&(ab.sizcache!==Y||!T.nodeIndex)){var X=0;for(U=ab.firstChild;U;U=U.nextSibling){if(U.nodeType===1){U.nodeIndex=++X}}ab.sizcache=Y}var aa=T.nodeIndex-ac;if(V==0){return aa==0}else{return(aa%V==0&&aa/V>=0)}}},ID:function(U,T){return U.nodeType===1&&U.getAttribute("id")===T},TAG:function(U,T){return(T==="*"&&U.nodeType===1)||U.nodeName===T},CLASS:function(U,T){return(" "+(U.className||U.getAttribute("class"))+" ").indexOf(T)>-1},ATTR:function(Y,W){var V=W[1],T=I.attrHandle[V]?I.attrHandle[V](Y):Y[V]!=null?Y[V]:Y.getAttribute(V),Z=T+"",X=W[2],U=W[4];return T==null?X==="!=":X==="="?Z===U:X==="*="?Z.indexOf(U)>=0:X==="~="?(" "+Z+" ").indexOf(U)>=0:!U?Z&&T!==false:X==="!="?Z!=U:X==="^="?Z.indexOf(U)===0:X==="$="?Z.substr(Z.length-U.length)===U:X==="|="?Z===U||Z.substr(0,U.length+1)===U+"-":false},POS:function(X,U,V,Y){var T=U[2],W=I.setFilters[T];if(W){return W(X,V,U,Y)}}}};var M=I.match.POS;for(var O in I.match){I.match[O]=RegExp(I.match[O].source+/(?![^\[]*\])(?![^\(]*\))/.source)}var E=function(U,T){U=Array.prototype.slice.call(U);if(T){T.push.apply(T,U);return T}return U};try{Array.prototype.slice.call(document.documentElement.childNodes)}catch(N){E=function(X,W){var U=W||[];if(H.call(X)==="[object Array]"){Array.prototype.push.apply(U,X)}else{if(typeof X.length==="number"){for(var V=0,T=X.length;V<T;V++){U.push(X[V])}}else{for(var V=0;X[V];V++){U.push(X[V])}}}return U}}var G;if(document.documentElement.compareDocumentPosition){G=function(U,T){var V=U.compareDocumentPosition(T)&4?-1:U===T?0:1;if(V===0){hasDuplicate=true}return V}}else{if("sourceIndex" in document.documentElement){G=function(U,T){var V=U.sourceIndex-T.sourceIndex;if(V===0){hasDuplicate=true}return V}}else{if(document.createRange){G=function(W,U){var V=W.ownerDocument.createRange(),T=U.ownerDocument.createRange();V.selectNode(W);V.collapse(true);T.selectNode(U);T.collapse(true);var X=V.compareBoundaryPoints(Range.START_TO_END,T);if(X===0){hasDuplicate=true}return X}}}}(function(){var U=document.createElement("form"),V="script"+(new Date).getTime();U.innerHTML="<input name='"+V+"'/>";var T=document.documentElement;T.insertBefore(U,T.firstChild);if(!!document.getElementById(V)){I.find.ID=function(X,Y,Z){if(typeof Y.getElementById!=="undefined"&&!Z){var W=Y.getElementById(X[1]);return W?W.id===X[1]||typeof W.getAttributeNode!=="undefined"&&W.getAttributeNode("id").nodeValue===X[1]?[W]:g:[]}};I.filter.ID=function(Y,W){var X=typeof Y.getAttributeNode!=="undefined"&&Y.getAttributeNode("id");return Y.nodeType===1&&X&&X.nodeValue===W}}T.removeChild(U)})();(function(){var T=document.createElement("div");T.appendChild(document.createComment(""));if(T.getElementsByTagName("*").length>0){I.find.TAG=function(U,Y){var X=Y.getElementsByTagName(U[1]);if(U[1]==="*"){var W=[];for(var V=0;X[V];V++){if(X[V].nodeType===1){W.push(X[V])}}X=W}return X}}T.innerHTML="<a href='#'></a>";if(T.firstChild&&typeof T.firstChild.getAttribute!=="undefined"&&T.firstChild.getAttribute("href")!=="#"){I.attrHandle.href=function(U){return U.getAttribute("href",2)}}})();if(document.querySelectorAll){(function(){var T=F,U=document.createElement("div");U.innerHTML="<p class='TEST'></p>";if(U.querySelectorAll&&U.querySelectorAll(".TEST").length===0){return}F=function(Y,X,V,W){X=X||document;if(!W&&X.nodeType===9&&!Q(X)){try{return E(X.querySelectorAll(Y),V)}catch(Z){}}return T(Y,X,V,W)};F.find=T.find;F.filter=T.filter;F.selectors=T.selectors;F.matches=T.matches})()}if(document.getElementsByClassName&&document.documentElement.getElementsByClassName){(function(){var T=document.createElement("div");T.innerHTML="<div class='test e'></div><div class='test'></div>";if(T.getElementsByClassName("e").length===0){return}T.lastChild.className="e";if(T.getElementsByClassName("e").length===1){return}I.order.splice(1,0,"CLASS");I.find.CLASS=function(U,V,W){if(typeof V.getElementsByClassName!=="undefined"&&!W){return V.getElementsByClassName(U[1])}}})()}function P(U,Z,Y,ad,aa,ac){var ab=U=="previousSibling"&&!ac;for(var W=0,V=ad.length;W<V;W++){var T=ad[W];if(T){if(ab&&T.nodeType===1){T.sizcache=Y;T.sizset=W}T=T[U];var X=false;while(T){if(T.sizcache===Y){X=ad[T.sizset];break}if(T.nodeType===1&&!ac){T.sizcache=Y;T.sizset=W}if(T.nodeName===Z){X=T;break}T=T[U]}ad[W]=X}}}function S(U,Z,Y,ad,aa,ac){var ab=U=="previousSibling"&&!ac;for(var W=0,V=ad.length;W<V;W++){var T=ad[W];if(T){if(ab&&T.nodeType===1){T.sizcache=Y;T.sizset=W}T=T[U];var X=false;while(T){if(T.sizcache===Y){X=ad[T.sizset];break}if(T.nodeType===1){if(!ac){T.sizcache=Y;T.sizset=W}if(typeof Z!=="string"){if(T===Z){X=true;break}}else{if(F.filter(Z,[T]).length>0){X=T;break}}}T=T[U]}ad[W]=X}}}var K=document.compareDocumentPosition?function(U,T){return U.compareDocumentPosition(T)&16}:function(U,T){return U!==T&&(U.contains?U.contains(T):true)};var Q=function(T){return T.nodeType===9&&T.documentElement.nodeName!=="HTML"||!!T.ownerDocument&&Q(T.ownerDocument)};var J=function(T,aa){var W=[],X="",Y,V=aa.nodeType?[aa]:aa;while((Y=I.match.PSEUDO.exec(T))){X+=Y[0];T=T.replace(I.match.PSEUDO,"")}T=I.relative[T]?T+"*":T;for(var Z=0,U=V.length;Z<U;Z++){F(T,V[Z],W)}return F.filter(X,W)};o.find=F;o.filter=F.filter;o.expr=F.selectors;o.expr[":"]=o.expr.filters;F.selectors.filters.hidden=function(T){return T.offsetWidth===0||T.offsetHeight===0};F.selectors.filters.visible=function(T){return T.offsetWidth>0||T.offsetHeight>0};F.selectors.filters.animated=function(T){return o.grep(o.timers,function(U){return T===U.elem}).length};o.multiFilter=function(V,T,U){if(U){V=":not("+V+")"}return F.matches(V,T)};o.dir=function(V,U){var T=[],W=V[U];while(W&&W!=document){if(W.nodeType==1){T.push(W)}W=W[U]}return T};o.nth=function(X,T,V,W){T=T||1;var U=0;for(;X;X=X[V]){if(X.nodeType==1&&++U==T){break}}return X};o.sibling=function(V,U){var T=[];for(;V;V=V.nextSibling){if(V.nodeType==1&&V!=U){T.push(V)}}return T};return;l.Sizzle=F})();o.event={add:function(I,F,H,K){if(I.nodeType==3||I.nodeType==8){return}if(I.setInterval&&I!=l){I=l}if(!H.guid){H.guid=this.guid++}if(K!==g){var G=H;H=this.proxy(G);H.data=K}var E=o.data(I,"events")||o.data(I,"events",{}),J=o.data(I,"handle")||o.data(I,"handle",function(){return typeof o!=="undefined"&&!o.event.triggered?o.event.handle.apply(arguments.callee.elem,arguments):g});J.elem=I;o.each(F.split(/\s+/),function(M,N){var O=N.split(".");N=O.shift();H.type=O.slice().sort().join(".");var L=E[N];if(o.event.specialAll[N]){o.event.specialAll[N].setup.call(I,K,O)}if(!L){L=E[N]={};if(!o.event.special[N]||o.event.special[N].setup.call(I,K,O)===false){if(I.addEventListener){I.addEventListener(N,J,false)}else{if(I.attachEvent){I.attachEvent("on"+N,J)}}}}L[H.guid]=H;o.event.global[N]=true});I=null},guid:1,global:{},remove:function(K,H,J){if(K.nodeType==3||K.nodeType==8){return}var G=o.data(K,"events"),F,E;if(G){if(H===g||(typeof H==="string"&&H.charAt(0)==".")){for(var I in G){this.remove(K,I+(H||""))}}else{if(H.type){J=H.handler;H=H.type}o.each(H.split(/\s+/),function(M,O){var Q=O.split(".");O=Q.shift();var N=RegExp("(^|\\.)"+Q.slice().sort().join(".*\\.")+"(\\.|$)");if(G[O]){if(J){delete G[O][J.guid]}else{for(var P in G[O]){if(N.test(G[O][P].type)){delete G[O][P]}}}if(o.event.specialAll[O]){o.event.specialAll[O].teardown.call(K,Q)}for(F in G[O]){break}if(!F){if(!o.event.special[O]||o.event.special[O].teardown.call(K,Q)===false){if(K.removeEventListener){K.removeEventListener(O,o.data(K,"handle"),false)}else{if(K.detachEvent){K.detachEvent("on"+O,o.data(K,"handle"))}}}F=null;delete G[O]}}})}for(F in G){break}if(!F){var L=o.data(K,"handle");if(L){L.elem=null}o.removeData(K,"events");o.removeData(K,"handle")}}},trigger:function(I,K,H,E){var G=I.type||I;if(!E){I=typeof I==="object"?I[h]?I:o.extend(o.Event(G),I):o.Event(G);if(G.indexOf("!")>=0){I.type=G=G.slice(0,-1);I.exclusive=true}if(!H){I.stopPropagation();if(this.global[G]){o.each(o.cache,function(){if(this.events&&this.events[G]){o.event.trigger(I,K,this.handle.elem)}})}}if(!H||H.nodeType==3||H.nodeType==8){return g}I.result=g;I.target=H;K=o.makeArray(K);K.unshift(I)}I.currentTarget=H;var J=o.data(H,"handle");if(J){J.apply(H,K)}if((!H[G]||(o.nodeName(H,"a")&&G=="click"))&&H["on"+G]&&H["on"+G].apply(H,K)===false){I.result=false}if(!E&&H[G]&&!I.isDefaultPrevented()&&!(o.nodeName(H,"a")&&G=="click")){this.triggered=true;try{H[G]()}catch(L){}}this.triggered=false;if(!I.isPropagationStopped()){var F=H.parentNode||H.ownerDocument;if(F){o.event.trigger(I,K,F,true)}}},handle:function(K){var J,E;K=arguments[0]=o.event.fix(K||l.event);K.currentTarget=this;var L=K.type.split(".");K.type=L.shift();J=!L.length&&!K.exclusive;var I=RegExp("(^|\\.)"+L.slice().sort().join(".*\\.")+"(\\.|$)");E=(o.data(this,"events")||{})[K.type];for(var G in E){var H=E[G];if(J||I.test(H.type)){K.handler=H;K.data=H.data;var F=H.apply(this,arguments);if(F!==g){K.result=F;if(F===false){K.preventDefault();K.stopPropagation()}}if(K.isImmediatePropagationStopped()){break}}}},props:"altKey attrChange attrName bubbles button cancelable charCode clientX clientY ctrlKey currentTarget data detail eventPhase fromElement handler keyCode metaKey newValue originalTarget pageX pageY prevValue relatedNode relatedTarget screenX screenY shiftKey srcElement target toElement view wheelDelta which".split(" "),fix:function(H){if(H[h]){return H}var F=H;H=o.Event(F);for(var G=this.props.length,J;G;){J=this.props[--G];H[J]=F[J]}if(!H.target){H.target=H.srcElement||document}if(H.target.nodeType==3){H.target=H.target.parentNode}if(!H.relatedTarget&&H.fromElement){H.relatedTarget=H.fromElement==H.target?H.toElement:H.fromElement}if(H.pageX==null&&H.clientX!=null){var I=document.documentElement,E=document.body;H.pageX=H.clientX+(I&&I.scrollLeft||E&&E.scrollLeft||0)-(I.clientLeft||0);H.pageY=H.clientY+(I&&I.scrollTop||E&&E.scrollTop||0)-(I.clientTop||0)}if(!H.which&&((H.charCode||H.charCode===0)?H.charCode:H.keyCode)){H.which=H.charCode||H.keyCode}if(!H.metaKey&&H.ctrlKey){H.metaKey=H.ctrlKey}if(!H.which&&H.button){H.which=(H.button&1?1:(H.button&2?3:(H.button&4?2:0)))}return H},proxy:function(F,E){E=E||function(){return F.apply(this,arguments)};E.guid=F.guid=F.guid||E.guid||this.guid++;return E},special:{ready:{setup:B,teardown:function(){}}},specialAll:{live:{setup:function(E,F){o.event.add(this,F[0],c)},teardown:function(G){if(G.length){var E=0,F=RegExp("(^|\\.)"+G[0]+"(\\.|$)");o.each((o.data(this,"events").live||{}),function(){if(F.test(this.type)){E++}});if(E<1){o.event.remove(this,G[0],c)}}}}}};o.Event=function(E){if(!this.preventDefault){return new o.Event(E)}if(E&&E.type){this.originalEvent=E;this.type=E.type}else{this.type=E}this.timeStamp=e();this[h]=true};function k(){return false}function u(){return true}o.Event.prototype={preventDefault:function(){this.isDefaultPrevented=u;var E=this.originalEvent;if(!E){return}if(E.preventDefault){E.preventDefault()}E.returnValue=false},stopPropagation:function(){this.isPropagationStopped=u;var E=this.originalEvent;if(!E){return}if(E.stopPropagation){E.stopPropagation()}E.cancelBubble=true},stopImmediatePropagation:function(){this.isImmediatePropagationStopped=u;this.stopPropagation()},isDefaultPrevented:k,isPropagationStopped:k,isImmediatePropagationStopped:k};var a=function(F){var E=F.relatedTarget;while(E&&E!=this){try{E=E.parentNode}catch(G){E=this}}if(E!=this){F.type=F.data;o.event.handle.apply(this,arguments)}};o.each({mouseover:"mouseenter",mouseout:"mouseleave"},function(F,E){o.event.special[E]={setup:function(){o.event.add(this,F,a,E)},teardown:function(){o.event.remove(this,F,a)}}});o.fn.extend({bind:function(F,G,E){return F=="unload"?this.one(F,G,E):this.each(function(){o.event.add(this,F,E||G,E&&G)})},one:function(G,H,F){var E=o.event.proxy(F||H,function(I){o(this).unbind(I,E);return(F||H).apply(this,arguments)});return this.each(function(){o.event.add(this,G,E,F&&H)})},unbind:function(F,E){return this.each(function(){o.event.remove(this,F,E)})},trigger:function(E,F){return this.each(function(){o.event.trigger(E,F,this)})},triggerHandler:function(E,G){if(this[0]){var F=o.Event(E);F.preventDefault();F.stopPropagation();o.event.trigger(F,G,this[0]);return F.result}},toggle:function(G){var E=arguments,F=1;while(F<E.length){o.event.proxy(G,E[F++])}return this.click(o.event.proxy(G,function(H){this.lastToggle=(this.lastToggle||0)%F;H.preventDefault();return E[this.lastToggle++].apply(this,arguments)||false}))},hover:function(E,F){return this.mouseenter(E).mouseleave(F)},ready:function(E){B();if(o.isReady){E.call(document,o)}else{o.readyList.push(E)}return this},live:function(G,F){var E=o.event.proxy(F);E.guid+=this.selector+G;o(document).bind(i(G,this.selector),this.selector,E);return this},die:function(F,E){o(document).unbind(i(F,this.selector),E?{guid:E.guid+this.selector+F}:null);return this}});function c(H){var E=RegExp("(^|\\.)"+H.type+"(\\.|$)"),G=true,F=[];o.each(o.data(this,"events").live||[],function(I,J){if(E.test(J.type)){var K=o(H.target).closest(J.data)[0];if(K){F.push({elem:K,fn:J})}}});F.sort(function(J,I){return o.data(J.elem,"closest")-o.data(I.elem,"closest")});o.each(F,function(){if(this.fn.call(this.elem,H,this.fn.data)===false){return(G=false)}});return G}function i(F,E){return["live",F,E.replace(/\./g,"`").replace(/ /g,"|")].join(".")}o.extend({isReady:false,readyList:[],ready:function(){if(!o.isReady){o.isReady=true;if(o.readyList){o.each(o.readyList,function(){this.call(document,o)});o.readyList=null}o(document).triggerHandler("ready")}}});var x=false;function B(){if(x){return}x=true;if(document.addEventListener){document.addEventListener("DOMContentLoaded",function(){document.removeEventListener("DOMContentLoaded",arguments.callee,false);o.ready()},false)}else{if(document.attachEvent){document.attachEvent("onreadystatechange",function(){if(document.readyState==="complete"){document.detachEvent("onreadystatechange",arguments.callee);o.ready()}});if(document.documentElement.doScroll&&l==l.top){(function(){if(o.isReady){return}try{document.documentElement.doScroll("left")}catch(E){setTimeout(arguments.callee,0);return}o.ready()})()}}}o.event.add(l,"load",o.ready)}o.each(("blur,focus,load,resize,scroll,unload,click,dblclick,mousedown,mouseup,mousemove,mouseover,mouseout,mouseenter,mouseleave,change,select,submit,keydown,keypress,keyup,error").split(","),function(F,E){o.fn[E]=function(G){return G?this.bind(E,G):this.trigger(E)}});o(l).bind("unload",function(){for(var E in o.cache){if(E!=1&&o.cache[E].handle){o.event.remove(o.cache[E].handle.elem)}}});(function(){o.support={};var F=document.documentElement,G=document.createElement("script"),K=document.createElement("div"),J="script"+(new Date).getTime();K.style.display="none";K.innerHTML='   <link/><table></table><a href="/a" style="color:red;float:left;opacity:.5;">a</a><select><option>text</option></select><object><param/></object>';var H=K.getElementsByTagName("*"),E=K.getElementsByTagName("a")[0];if(!H||!H.length||!E){return}o.support={leadingWhitespace:K.firstChild.nodeType==3,tbody:!K.getElementsByTagName("tbody").length,objectAll:!!K.getElementsByTagName("object")[0].getElementsByTagName("*").length,htmlSerialize:!!K.getElementsByTagName("link").length,style:/red/.test(E.getAttribute("style")),hrefNormalized:E.getAttribute("href")==="/a",opacity:E.style.opacity==="0.5",cssFloat:!!E.style.cssFloat,scriptEval:false,noCloneEvent:true,boxModel:null};G.type="text/javascript";try{G.appendChild(document.createTextNode("window."+J+"=1;"))}catch(I){}F.insertBefore(G,F.firstChild);if(l[J]){o.support.scriptEval=true;delete l[J]}F.removeChild(G);if(K.attachEvent&&K.fireEvent){K.attachEvent("onclick",function(){o.support.noCloneEvent=false;K.detachEvent("onclick",arguments.callee)});K.cloneNode(true).fireEvent("onclick")}o(function(){var L=document.createElement("div");L.style.width=L.style.paddingLeft="1px";document.body.appendChild(L);o.boxModel=o.support.boxModel=L.offsetWidth===2;document.body.removeChild(L).style.display="none"})})();var w=o.support.cssFloat?"cssFloat":"styleFloat";o.props={"for":"htmlFor","class":"className","float":w,cssFloat:w,styleFloat:w,readonly:"readOnly",maxlength:"maxLength",cellspacing:"cellSpacing",rowspan:"rowSpan",tabindex:"tabIndex"};o.fn.extend({_load:o.fn.load,load:function(G,J,K){if(typeof G!=="string"){return this._load(G)}var I=G.indexOf(" ");if(I>=0){var E=G.slice(I,G.length);G=G.slice(0,I)}var H="GET";if(J){if(o.isFunction(J)){K=J;J=null}else{if(typeof J==="object"){J=o.param(J);H="POST"}}}var F=this;o.ajax({url:G,type:H,dataType:"html",data:J,complete:function(M,L){if(L=="success"||L=="notmodified"){F.html(E?o("<div/>").append(M.responseText.replace(/<script(.|\s)*?\/script>/g,"")).find(E):M.responseText)}if(K){F.each(K,[M.responseText,L,M])}}});return this},serialize:function(){return o.param(this.serializeArray())},serializeArray:function(){return this.map(function(){return this.elements?o.makeArray(this.elements):this}).filter(function(){return this.name&&!this.disabled&&(this.checked||/select|textarea/i.test(this.nodeName)||/text|hidden|password|search/i.test(this.type))}).map(function(E,F){var G=o(this).val();return G==null?null:o.isArray(G)?o.map(G,function(I,H){return{name:F.name,value:I}}):{name:F.name,value:G}}).get()}});o.each("ajaxStart,ajaxStop,ajaxComplete,ajaxError,ajaxSuccess,ajaxSend".split(","),function(E,F){o.fn[F]=function(G){return this.bind(F,G)}});var r=e();o.extend({get:function(E,G,H,F){if(o.isFunction(G)){H=G;G=null}return o.ajax({type:"GET",url:E,data:G,success:H,dataType:F})},getScript:function(E,F){return o.get(E,null,F,"script")},getJSON:function(E,F,G){return o.get(E,F,G,"json")},post:function(E,G,H,F){if(o.isFunction(G)){H=G;G={}}return o.ajax({type:"POST",url:E,data:G,success:H,dataType:F})},ajaxSetup:function(E){o.extend(o.ajaxSettings,E)},ajaxSettings:{url:location.href,global:true,type:"GET",contentType:"application/x-www-form-urlencoded",processData:true,async:true,xhr:function(){return l.ActiveXObject?new ActiveXObject("Microsoft.XMLHTTP"):new XMLHttpRequest()},accepts:{xml:"application/xml, text/xml",html:"text/html",script:"text/javascript, application/javascript",json:"application/json, text/javascript",text:"text/plain",_default:"*/*"}},lastModified:{},ajax:function(M){M=o.extend(true,M,o.extend(true,{},o.ajaxSettings,M));var W,F=/=\?(&|$)/g,R,V,G=M.type.toUpperCase();if(M.data&&M.processData&&typeof M.data!=="string"){M.data=o.param(M.data)}if(M.dataType=="jsonp"){if(G=="GET"){if(!M.url.match(F)){M.url+=(M.url.match(/\?/)?"&":"?")+(M.jsonp||"callback")+"=?"}}else{if(!M.data||!M.data.match(F)){M.data=(M.data?M.data+"&":"")+(M.jsonp||"callback")+"=?"}}M.dataType="json"}if(M.dataType=="json"&&(M.data&&M.data.match(F)||M.url.match(F))){W="jsonp"+r++;if(M.data){M.data=(M.data+"").replace(F,"="+W+"$1")}M.url=M.url.replace(F,"="+W+"$1");M.dataType="script";l[W]=function(X){V=X;I();L();l[W]=g;try{delete l[W]}catch(Y){}if(H){H.removeChild(T)}}}if(M.dataType=="script"&&M.cache==null){M.cache=false}if(M.cache===false&&G=="GET"){var E=e();var U=M.url.replace(/(\?|&)_=.*?(&|$)/,"$1_="+E+"$2");M.url=U+((U==M.url)?(M.url.match(/\?/)?"&":"?")+"_="+E:"")}if(M.data&&G=="GET"){M.url+=(M.url.match(/\?/)?"&":"?")+M.data;M.data=null}if(M.global&&!o.active++){o.event.trigger("ajaxStart")}var Q=/^(\w+:)?\/\/([^\/?#]+)/.exec(M.url);if(M.dataType=="script"&&G=="GET"&&Q&&(Q[1]&&Q[1]!=location.protocol||Q[2]!=location.host)){var H=document.getElementsByTagName("head")[0];var T=document.createElement("script");T.src=M.url;if(M.scriptCharset){T.charset=M.scriptCharset}if(!W){var O=false;T.onload=T.onreadystatechange=function(){if(!O&&(!this.readyState||this.readyState=="loaded"||this.readyState=="complete")){O=true;I();L();T.onload=T.onreadystatechange=null;H.removeChild(T)}}}H.appendChild(T);return g}var K=false;var J=M.xhr();if(M.username){J.open(G,M.url,M.async,M.username,M.password)}else{J.open(G,M.url,M.async)}try{if(M.data){J.setRequestHeader("Content-Type",M.contentType)}if(M.ifModified){J.setRequestHeader("If-Modified-Since",o.lastModified[M.url]||"Thu, 01 Jan 1970 00:00:00 GMT")}J.setRequestHeader("X-Requested-With","XMLHttpRequest");J.setRequestHeader("Accept",M.dataType&&M.accepts[M.dataType]?M.accepts[M.dataType]+", */*":M.accepts._default)}catch(S){}if(M.beforeSend&&M.beforeSend(J,M)===false){if(M.global&&!--o.active){o.event.trigger("ajaxStop")}J.abort();return false}if(M.global){o.event.trigger("ajaxSend",[J,M])}var N=function(X){if(J.readyState==0){if(P){clearInterval(P);P=null;if(M.global&&!--o.active){o.event.trigger("ajaxStop")}}}else{if(!K&&J&&(J.readyState==4||X=="timeout")){K=true;if(P){clearInterval(P);P=null}R=X=="timeout"?"timeout":!o.httpSuccess(J)?"error":M.ifModified&&o.httpNotModified(J,M.url)?"notmodified":"success";if(R=="success"){try{V=o.httpData(J,M.dataType,M)}catch(Z){R="parsererror"}}if(R=="success"){var Y;try{Y=J.getResponseHeader("Last-Modified")}catch(Z){}if(M.ifModified&&Y){o.lastModified[M.url]=Y}if(!W){I()}}else{o.handleError(M,J,R)}L();if(X){J.abort()}if(M.async){J=null}}}};if(M.async){var P=setInterval(N,13);if(M.timeout>0){setTimeout(function(){if(J&&!K){N("timeout")}},M.timeout)}}try{J.send(M.data)}catch(S){o.handleError(M,J,null,S)}if(!M.async){N()}function I(){if(M.success){M.success(V,R)}if(M.global){o.event.trigger("ajaxSuccess",[J,M])}}function L(){if(M.complete){M.complete(J,R)}if(M.global){o.event.trigger("ajaxComplete",[J,M])}if(M.global&&!--o.active){o.event.trigger("ajaxStop")}}return J},handleError:function(F,H,E,G){if(F.error){F.error(H,E,G)}if(F.global){o.event.trigger("ajaxError",[H,F,G])}},active:0,httpSuccess:function(F){try{return !F.status&&location.protocol=="file:"||(F.status>=200&&F.status<300)||F.status==304||F.status==1223}catch(E){}return false},httpNotModified:function(G,E){try{var H=G.getResponseHeader("Last-Modified");return G.status==304||H==o.lastModified[E]}catch(F){}return false},httpData:function(J,H,G){var F=J.getResponseHeader("content-type"),E=H=="xml"||!H&&F&&F.indexOf("xml")>=0,I=E?J.responseXML:J.responseText;if(E&&I.documentElement.tagName=="parsererror"){throw"parsererror"}if(G&&G.dataFilter){I=G.dataFilter(I,H)}if(typeof I==="string"){if(H=="script"){o.globalEval(I)}if(H=="json"){I=l["eval"]("("+I+")")}}return I},param:function(E){var G=[];function H(I,J){G[G.length]=encodeURIComponent(I)+"="+encodeURIComponent(J)}if(o.isArray(E)||E.jquery){o.each(E,function(){H(this.name,this.value)})}else{for(var F in E){if(o.isArray(E[F])){o.each(E[F],function(){H(F,this)})}else{H(F,o.isFunction(E[F])?E[F]():E[F])}}}return G.join("&").replace(/%20/g,"+")}});var m={},n,d=[["height","marginTop","marginBottom","paddingTop","paddingBottom"],["width","marginLeft","marginRight","paddingLeft","paddingRight"],["opacity"]];function t(F,E){var G={};o.each(d.concat.apply([],d.slice(0,E)),function(){G[this]=F});return G}o.fn.extend({show:function(J,L){if(J){return this.animate(t("show",3),J,L)}else{for(var H=0,F=this.length;H<F;H++){var E=o.data(this[H],"olddisplay");this[H].style.display=E||"";if(o.css(this[H],"display")==="none"){var G=this[H].tagName,K;if(m[G]){K=m[G]}else{var I=o("<"+G+" />").appendTo("body");K=I.css("display");if(K==="none"){K="block"}I.remove();m[G]=K}o.data(this[H],"olddisplay",K)}}for(var H=0,F=this.length;H<F;H++){this[H].style.display=o.data(this[H],"olddisplay")||""}return this}},hide:function(H,I){if(H){return this.animate(t("hide",3),H,I)}else{for(var G=0,F=this.length;G<F;G++){var E=o.data(this[G],"olddisplay");if(!E&&E!=="none"){o.data(this[G],"olddisplay",o.css(this[G],"display"))}}for(var G=0,F=this.length;G<F;G++){this[G].style.display="none"}return this}},_toggle:o.fn.toggle,toggle:function(G,F){var E=typeof G==="boolean";return o.isFunction(G)&&o.isFunction(F)?this._toggle.apply(this,arguments):G==null||E?this.each(function(){var H=E?G:o(this).is(":hidden");o(this)[H?"show":"hide"]()}):this.animate(t("toggle",3),G,F)},fadeTo:function(E,G,F){return this.animate({opacity:G},E,F)},animate:function(I,F,H,G){var E=o.speed(F,H,G);return this[E.queue===false?"each":"queue"](function(){var K=o.extend({},E),M,L=this.nodeType==1&&o(this).is(":hidden"),J=this;for(M in I){if(I[M]=="hide"&&L||I[M]=="show"&&!L){return K.complete.call(this)}if((M=="height"||M=="width")&&this.style){K.display=o.css(this,"display");K.overflow=this.style.overflow}}if(K.overflow!=null){this.style.overflow="hidden"}K.curAnim=o.extend({},I);o.each(I,function(O,S){var R=new o.fx(J,K,O);if(/toggle|show|hide/.test(S)){R[S=="toggle"?L?"show":"hide":S](I)}else{var Q=S.toString().match(/^([+-]=)?([\d+-.]+)(.*)$/),T=R.cur(true)||0;if(Q){var N=parseFloat(Q[2]),P=Q[3]||"px";if(P!="px"){J.style[O]=(N||1)+P;T=((N||1)/R.cur(true))*T;J.style[O]=T+P}if(Q[1]){N=((Q[1]=="-="?-1:1)*N)+T}R.custom(T,N,P)}else{R.custom(T,S,"")}}});return true})},stop:function(F,E){var G=o.timers;if(F){this.queue([])}this.each(function(){for(var H=G.length-1;H>=0;H--){if(G[H].elem==this){if(E){G[H](true)}G.splice(H,1)}}});if(!E){this.dequeue()}return this}});o.each({slideDown:t("show",1),slideUp:t("hide",1),slideToggle:t("toggle",1),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"}},function(E,F){o.fn[E]=function(G,H){return this.animate(F,G,H)}});o.extend({speed:function(G,H,F){var E=typeof G==="object"?G:{complete:F||!F&&H||o.isFunction(G)&&G,duration:G,easing:F&&H||H&&!o.isFunction(H)&&H};E.duration=o.fx.off?0:typeof E.duration==="number"?E.duration:o.fx.speeds[E.duration]||o.fx.speeds._default;E.old=E.complete;E.complete=function(){if(E.queue!==false){o(this).dequeue()}if(o.isFunction(E.old)){E.old.call(this)}};return E},easing:{linear:function(G,H,E,F){return E+F*G},swing:function(G,H,E,F){return((-Math.cos(G*Math.PI)/2)+0.5)*F+E}},timers:[],fx:function(F,E,G){this.options=E;this.elem=F;this.prop=G;if(!E.orig){E.orig={}}}});o.fx.prototype={update:function(){if(this.options.step){this.options.step.call(this.elem,this.now,this)}(o.fx.step[this.prop]||o.fx.step._default)(this);if((this.prop=="height"||this.prop=="width")&&this.elem.style){this.elem.style.display="block"}},cur:function(F){if(this.elem[this.prop]!=null&&(!this.elem.style||this.elem.style[this.prop]==null)){return this.elem[this.prop]}var E=parseFloat(o.css(this.elem,this.prop,F));return E&&E>-10000?E:parseFloat(o.curCSS(this.elem,this.prop))||0},custom:function(I,H,G){this.startTime=e();this.start=I;this.end=H;this.unit=G||this.unit||"px";this.now=this.start;this.pos=this.state=0;var E=this;function F(J){return E.step(J)}F.elem=this.elem;if(F()&&o.timers.push(F)&&!n){n=setInterval(function(){var K=o.timers;for(var J=0;J<K.length;J++){if(!K[J]()){K.splice(J--,1)}}if(!K.length){clearInterval(n);n=g}},13)}},show:function(){this.options.orig[this.prop]=o.attr(this.elem.style,this.prop);this.options.show=true;this.custom(this.prop=="width"||this.prop=="height"?1:0,this.cur());o(this.elem).show()},hide:function(){this.options.orig[this.prop]=o.attr(this.elem.style,this.prop);this.options.hide=true;this.custom(this.cur(),0)},step:function(H){var G=e();if(H||G>=this.options.duration+this.startTime){this.now=this.end;this.pos=this.state=1;this.update();this.options.curAnim[this.prop]=true;var E=true;for(var F in this.options.curAnim){if(this.options.curAnim[F]!==true){E=false}}if(E){if(this.options.display!=null){this.elem.style.overflow=this.options.overflow;this.elem.style.display=this.options.display;if(o.css(this.elem,"display")=="none"){this.elem.style.display="block"}}if(this.options.hide){o(this.elem).hide()}if(this.options.hide||this.options.show){for(var I in this.options.curAnim){o.attr(this.elem.style,I,this.options.orig[I])}}this.options.complete.call(this.elem)}return false}else{var J=G-this.startTime;this.state=J/this.options.duration;this.pos=o.easing[this.options.easing||(o.easing.swing?"swing":"linear")](this.state,J,0,1,this.options.duration);this.now=this.start+((this.end-this.start)*this.pos);this.update()}return true}};o.extend(o.fx,{speeds:{slow:600,fast:200,_default:400},step:{opacity:function(E){o.attr(E.elem.style,"opacity",E.now)},_default:function(E){if(E.elem.style&&E.elem.style[E.prop]!=null){E.elem.style[E.prop]=E.now+E.unit}else{E.elem[E.prop]=E.now}}}});if(document.documentElement.getBoundingClientRect){o.fn.offset=function(){if(!this[0]){return{top:0,left:0}}if(this[0]===this[0].ownerDocument.body){return o.offset.bodyOffset(this[0])}var G=this[0].getBoundingClientRect(),J=this[0].ownerDocument,F=J.body,E=J.documentElement,L=E.clientTop||F.clientTop||0,K=E.clientLeft||F.clientLeft||0,I=G.top+(self.pageYOffset||o.boxModel&&E.scrollTop||F.scrollTop)-L,H=G.left+(self.pageXOffset||o.boxModel&&E.scrollLeft||F.scrollLeft)-K;return{top:I,left:H}}}else{o.fn.offset=function(){if(!this[0]){return{top:0,left:0}}if(this[0]===this[0].ownerDocument.body){return o.offset.bodyOffset(this[0])}o.offset.initialized||o.offset.initialize();var J=this[0],G=J.offsetParent,F=J,O=J.ownerDocument,M,H=O.documentElement,K=O.body,L=O.defaultView,E=L.getComputedStyle(J,null),N=J.offsetTop,I=J.offsetLeft;while((J=J.parentNode)&&J!==K&&J!==H){M=L.getComputedStyle(J,null);N-=J.scrollTop,I-=J.scrollLeft;if(J===G){N+=J.offsetTop,I+=J.offsetLeft;if(o.offset.doesNotAddBorder&&!(o.offset.doesAddBorderForTableAndCells&&/^t(able|d|h)$/i.test(J.tagName))){N+=parseInt(M.borderTopWidth,10)||0,I+=parseInt(M.borderLeftWidth,10)||0}F=G,G=J.offsetParent}if(o.offset.subtractsBorderForOverflowNotVisible&&M.overflow!=="visible"){N+=parseInt(M.borderTopWidth,10)||0,I+=parseInt(M.borderLeftWidth,10)||0}E=M}if(E.position==="relative"||E.position==="static"){N+=K.offsetTop,I+=K.offsetLeft}if(E.position==="fixed"){N+=Math.max(H.scrollTop,K.scrollTop),I+=Math.max(H.scrollLeft,K.scrollLeft)}return{top:N,left:I}}}o.offset={initialize:function(){if(this.initialized){return}var L=document.body,F=document.createElement("div"),H,G,N,I,M,E,J=L.style.marginTop,K='<div style="position:absolute;top:0;left:0;margin:0;border:5px solid #000;padding:0;width:1px;height:1px;"><div></div></div><table style="position:absolute;top:0;left:0;margin:0;border:5px solid #000;padding:0;width:1px;height:1px;" cellpadding="0" cellspacing="0"><tr><td></td></tr></table>';M={position:"absolute",top:0,left:0,margin:0,border:0,width:"1px",height:"1px",visibility:"hidden"};for(E in M){F.style[E]=M[E]}F.innerHTML=K;L.insertBefore(F,L.firstChild);H=F.firstChild,G=H.firstChild,I=H.nextSibling.firstChild.firstChild;this.doesNotAddBorder=(G.offsetTop!==5);this.doesAddBorderForTableAndCells=(I.offsetTop===5);H.style.overflow="hidden",H.style.position="relative";this.subtractsBorderForOverflowNotVisible=(G.offsetTop===-5);L.style.marginTop="1px";this.doesNotIncludeMarginInBodyOffset=(L.offsetTop===0);L.style.marginTop=J;L.removeChild(F);this.initialized=true},bodyOffset:function(E){o.offset.initialized||o.offset.initialize();var G=E.offsetTop,F=E.offsetLeft;if(o.offset.doesNotIncludeMarginInBodyOffset){G+=parseInt(o.curCSS(E,"marginTop",true),10)||0,F+=parseInt(o.curCSS(E,"marginLeft",true),10)||0}return{top:G,left:F}}};o.fn.extend({position:function(){var I=0,H=0,F;if(this[0]){var G=this.offsetParent(),J=this.offset(),E=/^body|html$/i.test(G[0].tagName)?{top:0,left:0}:G.offset();J.top-=j(this,"marginTop");J.left-=j(this,"marginLeft");E.top+=j(G,"borderTopWidth");E.left+=j(G,"borderLeftWidth");F={top:J.top-E.top,left:J.left-E.left}}return F},offsetParent:function(){var E=this[0].offsetParent||document.body;while(E&&(!/^body|html$/i.test(E.tagName)&&o.css(E,"position")=="static")){E=E.offsetParent}return o(E)}});o.each(["Left","Top"],function(F,E){var G="scroll"+E;o.fn[G]=function(H){if(!this[0]){return null}return H!==g?this.each(function(){this==l||this==document?l.scrollTo(!F?H:o(l).scrollLeft(),F?H:o(l).scrollTop()):this[G]=H}):this[0]==l||this[0]==document?self[F?"pageYOffset":"pageXOffset"]||o.boxModel&&document.documentElement[G]||document.body[G]:this[0][G]}});o.each(["Height","Width"],function(I,G){var E=I?"Left":"Top",H=I?"Right":"Bottom",F=G.toLowerCase();o.fn["inner"+G]=function(){return this[0]?o.css(this[0],F,false,"padding"):null};o.fn["outer"+G]=function(K){return this[0]?o.css(this[0],F,false,K?"margin":"border"):null};var J=G.toLowerCase();o.fn[J]=function(K){return this[0]==l?document.compatMode=="CSS1Compat"&&document.documentElement["client"+G]||document.body["client"+G]:this[0]==document?Math.max(document.documentElement["client"+G],document.body["scroll"+G],document.documentElement["scroll"+G],document.body["offset"+G],document.documentElement["offset"+G]):K===g?(this.length?o.css(this[0],J):null):this.css(J,typeof K==="string"?K:K+"px")}})})();
/* Ultimate Fade-in slideshow (v2.1)
* Last updated: Sept 10th, 2009. This notice must stay intact for usage 
* Author: Dynamic Drive at http://www.dynamicdrive.com/
* Visit http://www.dynamicdrive.com/ for full source code
*/

var fadeSlideShow_descpanel={
	controls: [['images/x.gif',10,10], ['images/r.gif',10,10], ['loading.gif',54,55]], //full URL and dimensions of close, restore, and loading images
	fontStyle: 'normal 11px Verdana', //font style for text descriptions
	slidespeed: 200 //speed of description panel animation (in millisec)
}

jQuery.noConflict()

function fadeSlideShow(settingarg){
	this.setting=settingarg
	settingarg=null
	var setting=this.setting
	setting.fadeduration=setting.fadeduration? parseInt(setting.fadeduration) : 500
	setting.curimage=(setting.persist)? fadeSlideShow.routines.getCookie("gallery-"+setting.wrapperid) : 0
	setting.curimage=setting.curimage || 0 //account for curimage being null if cookie is empty
	setting.currentstep=0 //keep track of # of slides slideshow has gone through (applicable in displaymode='auto' only)
	setting.totalsteps=setting.imagearray.length*(setting.displaymode.cycles>0? setting.displaymode.cycles : Infinity) //Total steps limit (applicable in displaymode='auto' only w/ cycles>0)
	setting.fglayer=0, setting.bglayer=1 //index of active and background layer (switches after each change of slide)
	setting.oninit=setting.oninit || function(){}
	setting.onslide=setting.onslide || function(){}
	if (setting.displaymode.randomize) //randomly shuffle order of images?
		setting.imagearray.sort(function() {return 0.5 - Math.random()})
	var preloadimages=[] //preload images
	setting.longestdesc="" //get longest description of all slides. If no desciptions defined, variable contains ""
	for (var i=0; i<setting.imagearray.length; i++){ //preload images
		preloadimages[i]=new Image()
		preloadimages[i].src=setting.imagearray[i][0]
		if (setting.imagearray[i][3] && setting.imagearray[i][3].length>setting.longestdesc.length)
			setting.longestdesc=setting.imagearray[i][3]
	}
	var closebutt=fadeSlideShow_descpanel.controls[0] //add close button to "desc" panel if descreveal="always"
	setting.closebutton=(setting.descreveal=="always")? '<img class="close" src="'+closebutt[0]+'" style="float:right;cursor:hand;cursor:pointer;width:'+closebutt[1]+'px;height:'+closebutt[2]+'px;margin-left:2px" title="Hide Description" />' : ''
	var slideshow=this
	jQuery(document).ready(function($){ //fire on DOM ready
		var setting=slideshow.setting
		var fullhtml=fadeSlideShow.routines.getFullHTML(setting.imagearray) //get full HTML of entire slideshow
		setting.$wrapperdiv=$('#'+setting.wrapperid).css({position:'relative', visibility:'visible', background:'transparent', overflow:'hidden', width:'100%', height:'100%'}).empty() //main slideshow DIV
		if (setting.$wrapperdiv.length==0){ //if no wrapper DIV found
			alert("Error: DIV with ID \""+setting.wrapperid+"\" not found on page.")
			return
		}
		setting.$gallerylayers=$('<div class="gallerylayer"></div><div class="gallerylayer"></div>') //two stacked DIVs to display the actual slide 
			.css({position:'absolute', left:0, top:0, width:'100%', height:'100%', background:'transparent'})
			.appendTo(setting.$wrapperdiv)
		var $loadingimg=$('<img src="'+fadeSlideShow_descpanel.controls[2][0]+'" style="position:absolute;width:'+fadeSlideShow_descpanel.controls[2][1]+';height:'+fadeSlideShow_descpanel.controls[2][2]+'" />')
			.css({left:setting.dimensions[0]/2-fadeSlideShow_descpanel.controls[2][1]/2, top:setting.dimensions[1]/2-fadeSlideShow_descpanel.controls[2][2]}) //center loading gif
			.appendTo(setting.$wrapperdiv)
		var $curimage=setting.$gallerylayers.html(fullhtml).find('img').hide().eq(setting.curimage) //prefill both layers with entire slideshow content, hide all images, and return current image
		if (setting.longestdesc!=""){ //if at least one slide contains a description (feature is enabled)
			fadeSlideShow.routines.adddescpanel($, setting)
			if (setting.descreveal=="always"){ //position desc panel so it's visible to begin with
				setting.$descpanel.css({top:setting.dimensions[1]-setting.panelheight})
				setting.$descinner.click(function(e){ //asign click behavior to "close" icon
					if (e.target.className=="close"){
						slideshow.showhidedescpanel('hide')
					}
				})
				setting.$restorebutton.click(function(e){ //asign click behavior to "restore" icon
					slideshow.showhidedescpanel('show')
					$(this).css({visibility:'hidden'})
				})
			}
			else{ //display desc panel on demand (mouseover)
				setting.$wrapperdiv.bind('mouseenter', function(){slideshow.showhidedescpanel('show')})
				setting.$wrapperdiv.bind('mouseleave', function(){slideshow.showhidedescpanel('hide')})
			}
		}
		setting.$wrapperdiv.bind('mouseenter', function(){setting.ismouseover=true}) //pause slideshow mouseover
		setting.$wrapperdiv.bind('mouseleave', function(){setting.ismouseover=false})
		if ($curimage.get(0).complete){ //accounf for IE not firing image.onload
			$loadingimg.hide()
			slideshow.paginateinit($)
			slideshow.showslide(setting.curimage)
		}
		else{ //initialize slideshow when first image has fully loaded
			$loadingimg.hide()
			slideshow.paginateinit($)
			$curimage.bind('load', function(){slideshow.showslide(setting.curimage)})
		}
		setting.oninit.call(slideshow) //trigger oninit() event
		$(window).bind('unload', function(){ //clean up and persist
			if (slideshow.setting.persist) //remember last shown image's index
				fadeSlideShow.routines.setCookie("gallery-"+setting.wrapperid, setting.curimage)
			jQuery.each(slideshow.setting, function(k){
				if (slideshow.setting[k] instanceof Array){
					for (var i=0; i<slideshow.setting[k].length; i++){
						if (slideshow.setting[k][i].tagName=="DIV") //catches 2 gallerylayer divs, gallerystatus div
							slideshow.setting[k][i].innerHTML=null
						slideshow.setting[k][i]=null
					}
				}
			})
			slideshow=slideshow.setting=null
		})
	})
}

fadeSlideShow.prototype={

	navigate:function(keyword){
		var setting=this.setting
		clearTimeout(setting.playtimer)
		if (setting.displaymode.type=="auto"){ //in auto mode
			setting.displaymode.type="manual" //switch to "manual" mode when nav buttons are clicked on
			setting.displaymode.wraparound=true //set wraparound option to true
		}
		if (!isNaN(parseInt(keyword))){ //go to specific slide?
			this.showslide(parseInt(keyword))
		}
		else if (/(prev)|(next)/i.test(keyword)){ //go back or forth inside slide?
			this.showslide(keyword.toLowerCase())
		}
	},

	showslide:function(keyword){
		var slideshow=this
		var setting=slideshow.setting
		if (setting.displaymode.type=="auto" && setting.ismouseover && setting.currentstep<=setting.totalsteps){ //if slideshow in autoplay mode and mouse is over it, pause it
			setting.playtimer=setTimeout(function(){slideshow.showslide('next')}, setting.displaymode.pause)
			return
		}
		var totalimages=setting.imagearray.length
		var imgindex=(keyword=="next")? (setting.curimage<totalimages-1? setting.curimage+1 : 0)
			: (keyword=="prev")? (setting.curimage>0? setting.curimage-1 : totalimages-1)
			: Math.min(keyword, totalimages-1)
		var $slideimage=setting.$gallerylayers.eq(setting.bglayer).find('img').hide().eq(imgindex).show() //hide all images except current one
		var imgdimensions=[$slideimage.width(), $slideimage.height()] //center align image
		$slideimage.css({marginLeft: (imgdimensions[0]>0 && imgdimensions[0]<setting.dimensions[0])? setting.dimensions[0]/2-imgdimensions[0]/2 : 0})
		$slideimage.css({marginTop: (imgdimensions[1]>0 && imgdimensions[1]<setting.dimensions[1])? setting.dimensions[1]/2-imgdimensions[1]/2 : 0})
		setting.$gallerylayers.eq(setting.bglayer).css({zIndex:1000, opacity:0}) //background layer becomes foreground
			.stop().css({opacity:0}).animate({opacity:1}, setting.fadeduration, function(){ //Callback function after fade animation is complete:
				clearTimeout(setting.playtimer)
				try{
					setting.onslide.call(slideshow, setting.$gallerylayers.eq(setting.fglayer).get(0), setting.curimage)
				}catch(e){
					alert("Fade In Slideshow error: An error has occured somwhere in your code attached to the \"onslide\" event: "+e)
				}
				setting.currentstep+=1
				if (setting.displaymode.type=="auto"){
					if (setting.currentstep<=setting.totalsteps || setting.displaymode.cycles==0)
						setting.playtimer=setTimeout(function(){slideshow.showslide('next')}, setting.displaymode.pause)
				}
			}) //end callback function
		setting.$gallerylayers.eq(setting.fglayer).css({zIndex:999}) //foreground layer becomes background
		setting.fglayer=setting.bglayer
		setting.bglayer=(setting.bglayer==0)? 1 : 0
		setting.curimage=imgindex
		if (setting.$descpanel)
			setting.$descpanel.css({visibility:(setting.imagearray[imgindex][3])? 'visible' : 'hidden'})
		if (setting.imagearray[imgindex][3])
			setting.$descinner.empty().html(setting.closebutton + setting.imagearray[imgindex][3])
		if (setting.displaymode.type=="manual" && !setting.displaymode.wraparound){
			this.paginatecontrol()
		}
		if (setting.$status) //if status container defined
			setting.$status.html(setting.curimage+1 + "/" + totalimages)
	},

	showhidedescpanel:function(state, showcontrol){
		var setting=this.setting
		var endpoint=(state=="show")? setting.dimensions[1]-setting.panelheight : this.setting.dimensions[1]
		setting.$descpanel.stop().animate({top:endpoint}, fadeSlideShow_descpanel.slidespeed, function(){
			if (setting.descreveal=="always" && state=="hide")
				setting.$restorebutton.css({visibility:'visible'}) //show restore button
		})
	},

	paginateinit:function($){
		var slideshow=this
		var setting=this.setting
		if (setting.togglerid){ //if toggler div defined
			setting.$togglerdiv=$("#"+setting.togglerid)
			setting.$prev=setting.$togglerdiv.find('.prev').data('action', 'prev')
			setting.$next=setting.$togglerdiv.find('.next').data('action', 'next')
			setting.$prev.add(setting.$next).click(function(e){ //assign click behavior to prev and next controls
				var $target=$(this)
				slideshow.navigate($target.data('action'))
				e.preventDefault()
			})
			setting.$status=setting.$togglerdiv.find('.status')
		}
	},

	paginatecontrol:function(){
		var setting=this.setting
			setting.$prev.css({opacity:(setting.curimage==0)? 0.4 : 1}).data('action', (setting.curimage==0)? 'none' : 'prev')
			setting.$next.css({opacity:(setting.curimage==setting.imagearray.length-1)? 0.4 : 1}).data('action', (setting.curimage==setting.imagearray.length-1)? 'none' : 'next')
			if (document.documentMode==8){ //in IE8 standards mode, apply opacity to inner image of link
				setting.$prev.find('img:eq(0)').css({opacity:(setting.curimage==0)? 0.4 : 1})
				setting.$next.find('img:eq(0)').css({opacity:(setting.curimage==setting.imagearray.length-1)? 0.4 : 1})
			}
	}

	
}

fadeSlideShow.routines={

	getSlideHTML:function(imgelement){
		var layerHTML=(imgelement[1])? '<a href="'+imgelement[1]+'" target="'+imgelement[2]+'">\n' : '' //hyperlink slide?
		layerHTML+='<img src="'+imgelement[0]+'" style="border-width:0;width:100%;image-rendering: optimizeQuality; -ms-interpolation-mode: bicubic; " />\n'
		layerHTML+=(imgelement[1])? '</a>\n' : ''
		return layerHTML //return HTML for this layer
	},

	getFullHTML:function(imagearray){
		var preloadhtml=''
		for (var i=0; i<imagearray.length; i++)
			preloadhtml+=this.getSlideHTML(imagearray[i])
		return preloadhtml
	},

	adddescpanel:function($, setting){
		setting.$descpanel=$('<div class="fadeslidedescdiv"></div>')
			.css({position:'absolute', visibility:'hidden', width:'100%', left:0, top:setting.dimensions[1], font:fadeSlideShow_descpanel.fontStyle, zIndex:'1001'})
			.appendTo(setting.$wrapperdiv)
		$('<div class="descpanelbg"></div><div class="descpanelfg"></div>') //create inner nav panel DIVs
			.css({position:'absolute', left:0, top:0, width:setting.$descpanel.width()-8, padding:'4px'})
			.eq(0).css({background:'black', opacity:0.7}).end() //"descpanelbg" div
			.eq(1).css({color:'white'}).html(setting.closebutton + setting.longestdesc).end() //"descpanelfg" div
			.appendTo(setting.$descpanel)
		setting.$descinner=setting.$descpanel.find('div.descpanelfg')
		setting.panelheight=setting.$descinner.outerHeight()
		setting.$descpanel.css({height:setting.panelheight}).find('div').css({height:'100%'})
		if (setting.descreveal=="always"){ //create restore button
			setting.$restorebutton=$('<img class="restore" title="Restore Description" src="' + fadeSlideShow_descpanel.controls[1][0] +'" style="position:absolute;visibility:hidden;right:0;bottom:0;z-index:1002;width:'+fadeSlideShow_descpanel.controls[1][1]+'px;height:'+fadeSlideShow_descpanel.controls[1][2]+'px;cursor:pointer;cursor:hand" />')
				.appendTo(setting.$wrapperdiv)


		}
	},


	getCookie:function(Name){ 
		var re=new RegExp(Name+"=[^;]+", "i"); //construct RE to search for target name/value pair
		if (document.cookie.match(re)) //if cookie found
			return document.cookie.match(re)[0].split("=")[1] //return its value
		return null
	},

	setCookie:function(name, value){
		document.cookie = name+"=" + value + ";path=/"
	}
}



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&id.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; x.oSrc=x.src; x.src=a[i+2];}
}

    
    
// Dragable layers   
    
function Browser() {

  var ua, s, i;

  this.isIE    = false;
  this.isNS    = false;
  this.version = null;

  ua = navigator.userAgent;

  s = "MSIE";
  if ((i = ua.indexOf(s)) >= 0) {
    this.isIE = true;
    this.version = parseFloat(ua.substr(i + s.length));
    return;
  }

  s = "Netscape6/";
  if ((i = ua.indexOf(s)) >= 0) {
    this.isNS = true;
    this.version = parseFloat(ua.substr(i + s.length));
    return;
  }

  // Treat any other "Gecko" browser as NS 6.1.

  s = "Gecko";
  if ((i = ua.indexOf(s)) >= 0) {
    this.isNS = true;
    this.version = 6.1;
    return;
  }
}

var browser = new Browser();

// Global object to hold drag information.

var dragObj = new Object();
dragObj.zIndex = 1000;

function dragStart(event, id) {

  var el;
  var x, y;

  // If an element id was given, find it. Otherwise use the element being
  // clicked on.

  if (id)
    dragObj.elNode = document.getElementById(id);
  else {
    if (browser.isIE)
      dragObj.elNode = window.event.srcElement;
    if (browser.isNS)
      dragObj.elNode = event.target;

    // If this is a text node, use its parent element.

    if (dragObj.elNode.nodeType == 3)
      dragObj.elNode = dragObj.elNode.parentNode;
  }

  // Get cursor position with respect to the page.

  if (browser.isIE) {
    x = window.event.clientX + document.documentElement.scrollLeft
      + document.body.scrollLeft;
    y = window.event.clientY + document.documentElement.scrollTop
      + document.body.scrollTop;
  }
  if (browser.isNS) {
    x = event.clientX + window.scrollX;
    y = event.clientY + window.scrollY;
  }

  // Save starting positions of cursor and element.

  dragObj.cursorStartX = x;
  dragObj.cursorStartY = y;
  dragObj.elStartLeft  = parseInt(dragObj.elNode.style.left, 10);
  dragObj.elStartTop   = parseInt(dragObj.elNode.style.top,  10);

  if (isNaN(dragObj.elStartLeft)) dragObj.elStartLeft = 0;
  if (isNaN(dragObj.elStartTop))  dragObj.elStartTop  = 0;

  // Update element's z-index.

  dragObj.elNode.style.zIndex = ++dragObj.zIndex;

  // Capture mousemove and mouseup events on the page.

  if (browser.isIE) {
    document.attachEvent("onmousemove", dragGo);
    document.attachEvent("onmouseup",   dragStop);
    window.event.cancelBubble = true;
    window.event.returnValue = false;
  }
  if (browser.isNS) {
    document.addEventListener("mousemove", dragGo,   true);
    document.addEventListener("mouseup",   dragStop, true);
    event.preventDefault();
  }
}

function dragGo(event) {

  var x, y;

  // Get cursor position with respect to the page.

  if (browser.isIE) {
    x = window.event.clientX + document.documentElement.scrollLeft
      + document.body.scrollLeft;
    y = window.event.clientY + document.documentElement.scrollTop
      + document.body.scrollTop;
  }
  if (browser.isNS) {
    x = event.clientX + window.scrollX;
    y = event.clientY + window.scrollY;
  }

  // Move drag element by the same amount the cursor has moved.

  dragObj.elNode.style.left = (dragObj.elStartLeft + x - dragObj.cursorStartX) + "px";
  dragObj.elNode.style.top  = (dragObj.elStartTop  + y - dragObj.cursorStartY) + "px";

  if (browser.isIE) {
    window.event.cancelBubble = true;
    window.event.returnValue = false;
  }
  if (browser.isNS)
    event.preventDefault();
}

function dragStop(event) {

  // Stop capturing mousemove and mouseup events.

  if (browser.isIE) {
    document.detachEvent("onmousemove", dragGo);
    document.detachEvent("onmouseup",   dragStop);
  }
  if (browser.isNS) {
    document.removeEventListener("mousemove", dragGo,   true);
    document.removeEventListener("mouseup",   dragStop, true);
  }
}            
			var Popup = {
			  open: function(options)
			  {
			    this.options = {
			      url: '#',
			      width: 600,
			      height: 500,
			      name:"_blank",
			      location:"no",
			      menubar:"no",
			      toolbar:"no",
			      status:"yes",
			      scrollbars:"yes",
			      resizable:"yes",
			      left:"",
			      top:"",
			      normal:false
			    }
			    Object.extend(this.options, options || {});
			
			    if (this.options.normal){
			        this.options.menubar = "yes";
			        this.options.status = "yes";
			        this.options.toolbar = "yes";
			        this.options.location = "yes";
			    }
			
			    this.options.width = this.options.width < screen.availWidth?this.options.width:screen.availWidth;
			    this.options.height=this.options.height < screen.availHeight?this.options.height:screen.availHeight;
			    var openoptions = 'width='+this.options.width+',height='+this.options.height+',location='+this.options.location+',menubar='+this.options.menubar+',toolbar='+this.options.toolbar+',scrollbars='+this.options.scrollbars+',resizable='+this.options.resizable+',status='+this.options.status
			    if (this.options.top!="")openoptions+=",top="+this.options.top;
			    if (this.options.left!="")openoptions+=",left="+this.options.left;
			    window.open(this.options.url, this.options.name,openoptions );
			    return false;
			  }
			}


function Asset()
{
    this.language = 'en';
	var autozoom_enabled = false;
	var Running = new Array();
	var HideMe = new Array();
    
	this.showZoomKeywordsWindow = function(asset, asset_location)
	{
		url = '?service=asset&action=show_zoom_keywords_window&language=en&asset=' + asset + '&location=' + asset_location;
		new Ajax.Updater('assetZoomWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function() 
			{
				showBox('assetZoomWindow');
			}
		});
	}

	this.showDownloadLowResWindow = function(asset, asset_location)
	{
		url = '?service=asset&action=show_download_low_res_window&language=en&asset=' + asset + '&location=' + asset_location;
		new Ajax.Updater('assetZoomWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('assetZoomWindow');
			}
		});
	}

	this.zoomPopup = function(asset, asset_location, assetel, asset_list, basket_item_id)
		{
   	    $('assetAutoZoomWindow').style.display = 'none';
   	    if(Element.hasClassName($(assetel), 'clicked')) {
					$$('.clicked').each(function(el,index){
										el.removeClassName('clicked');
										el.removeClassName('clicked2');
										window.open('?service=asset&action=show_zoom_window_popup&language=' +this.language+'&asset=' + Lightbox.getObjectId(el) + '&location=' + asset_location + '&asset_list=' + asset_list + '&basket_item_id=' + basket_item_id, '', 'toolbar=0,scrollbars=1,location=0,statusbar=0,menubar=0,resizable=0,width=860,height=700,top=' + cascadeWinTop + ',left=' + cascadeWinLeft);
										cascadeWinTop += 20;
										cascadeWinLeft += 20;
										if(screen.availHeight < (cascadeWinTop + 700 - 20)) { cascadeWinTop = 0;} 
										if(screen.availWidth < (cascadeWinLeft + 860 - 20)) { cascadeWinLeft = 0;}
		
									});		

		} 
		else {
		window.open('?service=asset&action=show_zoom_window_popup&language='+this.language+'&asset=' + asset + '&location=' + asset_location + '&asset_list=' + asset_list + '&basket_item_id=' + basket_item_id, '', 'toolbar=0,scrollbars=1,location=0,statusbar=0,menubar=0,resizable=0,width=860,height=700,top=' + cascadeWinTop + ',left=' + cascadeWinLeft);
		cascadeWinTop += 20;
		cascadeWinLeft += 20;
		if(screen.availHeight < (cascadeWinTop + 700 - 20)) { cascadeWinTop = 0;} 
		if(screen.availWidth < (cascadeWinLeft + 860 - 20)) { cascadeWinLeft = 0;}
	}		
		
		
	}

	this.closeZoomWindow = function()
	{
		hideBox('assetZoomWindow');
		
	}

	this.enableAutoZoom = function()
	{
		this.autozoom_enabled = true;
	}

	this.disableAutoZoom = function()
	{
		this.autozoom_enabled = false;
	}

	this.showAutoZoomWindow = function(asset, element, assetLetter)
	{
		if(!assetLetter) assetLetter = 'A';

        
		aId=element.id;
		 
		if (this.autozoom_enabled) {
		  
        try {
            $A($$('.picturepopmenuback')).each(function(el){
                el.style.display = 'none';
            });
        }catch(e){}
        
		if(Running[aId.replace('assetLink_'+assetLetter+'_','')] != true) {
		for ( var i in HideMe ) {
			clearTimeout(HideMe[i]);
		}
		for ( var i in Running ) {
			Running[i] = false;
		}		
			Running = new Array();
			Running[aId.replace('assetLink_'+assetLetter+'_','')] = true;
			$A($$('.autozoom')).each(function(el){el.setStyle({display:'none'});});
			$A($$('.autoZoomText')).each(function(el){el.setStyle({display:'none'});});
			$A($$('.icos')).each(function(el){el.setStyle({display:'none'});});

			$A($$('.pictureBox_img')).each(function(el){el.setStyle({position:'static'});});
			
			$A($$('.previewrel')).each(function(el){el.src='x.gif';});
			imgId=element.id.replace('assetLink','grid-item');
			
			$(aId + 'div').setStyle({ position:'absolute',backgroundColor:'#fff', display:'none', zIndex:'999'});

			thumbWidth = $(aId.replace('assetLink_'+assetLetter+'_','grid-item_'+assetLetter+'_')).getWidth();
			thumbHeight = $(aId.replace('assetLink_'+assetLetter+'_','grid-item_'+assetLetter+'_')).getHeight();
			
            var autozoomImage = $(aId+'div').down(".previewrel");
            
			if(thumbWidth>thumbHeight){
				autozoomImage.setStyle({width:'379px'});
				tmpWidth =379;
				tmpHeight = 379 * (thumbHeight/thumbWidth);
			}else{
				autozoomImage.setStyle({height:'379px'});			
				tmpHeight = 379;
				tmpWidth = 379 *(thumbWidth/thumbHeight);

			}

				
			autozoomImage.src = $(aId.replace('assetLink_'+assetLetter+'_','grid-item_'+assetLetter+'_')).src;

			if(autozoomImage.src != autozoomImage.alt) {
				autozoomImage.src = autozoomImage.alt;		
			}

				vPadding = parseInt($(aId + 'div').getStyle('paddingLeft').replace(/px/i,''),10);
                if(isNaN(vPadding)) vPadding = 0;
				/* View Port Information */
				viewWidth = document.viewport.getWidth();
				viewHeight = document.viewport.getHeight();					
				viewScroll = document.viewport.getScrollOffsets();
				 
				viewScrollLeft = viewScroll[0];
				viewScrollTop = viewScroll[1];
				 
				/* Thumbnail Information */
				thumbWidth = $(imgId).getWidth();
				thumbHeight = $(imgId).getHeight();  
				thumbOffset = $(imgId).cumulativeOffset();
                
                var thumbContainerWidth = $(aId).getWidth();
                var thumbContainerHeight = $(aId).getHeight();
                
                var thumbContainerOffset = $(aId).cumulativeOffset();
                var thumbContainerLeft = thumbContainerOffset[0] - viewScrollLeft;
                var thumbContainerRight = thumbContainerOffset[1] - viewScrollTop;
				
				thumbLeft = thumbOffset[0];
				thumbTop = thumbOffset[1];
				thumbRight = thumbWidth + thumbLeft;
				thumbBottom = thumbHeight + thumbTop;
				
				realThumbLeft = thumbLeft - viewScrollLeft;
				realThumbTop = thumbTop - parseInt(viewScrollTop);
			 
				realThumbRight = thumbWidth + realThumbLeft;
				realThumbBottom = (thumbHeight + realThumbTop);

				/*Preview Image Info*/
				$(aId + 'div').setStyle({width:'5000px', position:'absolute', left:'-50000px'});
					imgWidth = tmpWidth;
					imgHeight = tmpHeight;
					$(autozoomImage).setStyle({width:imgWidth+'px',height: imgHeight+'px'})
					$(autozoomImage).setStyle({margin:'0px', border:'0px', position:'static'});
					$(aId + 'div').setStyle({width:tmpWidth + 'px'});
					boxHeight = $(aId + 'div').getHeight();

				try{
					ww = aId + 'div';
					$(ww).setStyle({'display':'none'});
				}catch(e){}
						
				/* Div Information */
				tempLeft = Math.floor(thumbContainerWidth/2);
				tempBottom = Math.floor(thumbContainerHeight/2);
				$(aId + 'div').setStyle({height: 'auto', width:'1px', display:'none', left: tempLeft + 'px', bottom: tempBottom + 'px'});
							
				tempLeft =  ((( imgWidth + (vPadding * 2) ) /2)*-1) + (thumbContainerWidth/2);
				tempBottom = ((( imgHeight + (vPadding * 2) ) /2)*-1) + (thumbHeight/2); 

				lightboxHeight=0;
				basketHeight=0
				similarHeight=0;

				try{lightboxHeight = $('lightbox-container').getHeight();}catch(e){}
				try{basketHeight = $('basket-container').getHeight();}catch(e){}
				try{similarHeight = $('similars-container').getHeight();}catch(e){}
				panelHeight = lightboxHeight + basketHeight + similarHeight;
                
                
                
                // Left Protection
                if(thumbContainerLeft + tempLeft < 20) {
					tempLeft = 0 - thumbLeft + 20 + ((thumbContainerWidth-thumbWidth)/2);
				}
				
				//Bottom Protection
				if ((tempBottom *-1) + realThumbBottom + 30 > (viewHeight - panelHeight)){
					tempBottom = tempBottom - ((viewHeight - panelHeight) - ((tempBottom *-1) + realThumbBottom + 30));
				}

				//Right Protection
				if((tempLeft + imgWidth + 20 + thumbLeft) > (viewWidth + viewScrollLeft)) {
					tt1 = tempLeft + imgWidth + 20 + thumbLeft;
					tt2 = viewWidth + viewScrollLeft;
					tt3 = tt1-tt2;
					tempLeft=tempLeft - tt3;					
				}
				
				
				
            //Top Protection
            if($('topContainer') != null){
				if($('topContainer').getStyle('position') == 'fixed'){
					tt9 = $('topContainer').getHeight();				
					realThumbTop -= tt9;
				}					
            }
				
			if( boxHeight + 60 > (((tempBottom) *-1 ) + thumbHeight + realThumbTop)){
				tt1 = boxHeight + 60 - (((tempBottom) *-1 ) + thumbHeight + realThumbTop);
				tempBottom = tempBottom - tt1;				
			}	
				
			if($('topContainer') != null){		
				if($('topContainer').getStyle('position') == 'fixed'){
					tt9 = $('mainContent').cumulativeScrollOffset();				
					tempBottom -= (tt9[1] - (0));
					
				}	
			}

			$A($$('.autoZoomText')).each(function(el){el.setStyle({display:'block'});});
			$A($$('.icos')).each(function(el){el.setStyle({display:'block'});});		
			$(aId + 'div').setStyle({display:'block', bottom:tempBottom +'px', left:tempLeft + 'px', padding:vPadding + 'px', width: tmpWidth + 'px'});
			
			$(aId + 'div').observe('mouseout', function(){
				clearTimeout(HideMe[aId.replace('assetLink_'+assetLetter+'_','')]);
                
				HideMe[aId.replace('assetLink_'+assetLetter+'_','')] = setTimeout(
					function(){
						$(aId + 'div').setStyle({display:'none'});
                        $A($$('.pictureBox_img')).each(function(el){el.setStyle({position:'relative'});});
                        
						if(autozoomImage) autozoomImage.src = 'x.gif';
						setTimeout(function(){Running[aId.replace('assetLink_'+assetLetter+'_','')] = false;},500);
					}, 500
				);
				
			});

			$(aId + 'div').observe('mouseover', function(){
				clearTimeout(HideMe[aId.replace('assetLink_'+assetLetter+'_','')]);
			});
            
            // set autozoom click event to be the same as thumbnail click event
            autozoomImage.onclick = function(e){
                element.down('img').onclick(e);
            }
            //
            		
			}else{
			
			}
		}
	}


	this.showAutoZoomWindowOld = function(asset, element)
	{
        
		try{aId=element.id;}catch(e){}
		
		if (this.autozoom_enabled) {
			if(Running[aId.replace('assetLink_A_','')] != true) {
			for (var i in HideMe) {
				clearTimeout(HideMe[i]);
			}
			for ( var i in Running ) {
				Running[i] = false;
			}		
			
			Running = new Array();
			Running[aId.replace('assetLink_A_','')] = true;
			
			$A($$('.autozoom')).each(function(el){el.setStyle({display:'none'});});
			$A($$('.autoZoomText')).each(function(el){el.setStyle({display:'none'});});
			$A($$('.icos')).each(function(el){el.setStyle({display:'none'});});
			$A($$('.previewrel')).each(function(el){el.src='x.gif';});
			
			imgId=element.id.replace('assetLink','grid-item');
			
			$(aId + 'div').setStyle({ position:'absolute',backgroundColor:'#fff', display:'none', zIndex:'999'});
			$(aId.replace('assetLink_A_','')).setStyle({width:'100%'});

			if($(aId.replace('assetLink_A_','')).src != $(aId.replace('assetLink_A_','')).alt) {
				$(aId.replace('assetLink_A_','')).src = $(aId.replace('assetLink_A_','')).alt;					
			}
			
			$(aId.replace('assetLink_A_','')).observe('load', function(){
		
				/* VARS */
				vPadding = 5;
				
				/* View Port Information */
				viewWidth = document.viewport.getWidth();
				viewHeight = document.viewport.getHeight();					
				viewScroll = document.viewport.getScrollOffsets();
				viewScrollLeft = viewScroll[0];
				viewScrollTop = viewScroll[1];
				
				/* Thumbnail Information */
				thumbWidth = $(imgId).getWidth();
				thumbHeight = $(imgId).getHeight();  
				thumbOffset = $(imgId).cumulativeOffset();
				thumbLeft = thumbOffset[0];
				thumbTop = thumbOffset[1];
				thumbRight = thumbWidth + thumbLeft;
				thumbBottom = thumbHeight + thumbTop;
				
				realThumbLeft = thumbLeft - viewScrollLeft;
				realThumbTop = thumbTop - viewScrollTop;
                
                /* realThumbTop in Safari is always too high */
                if(Prototype.Browser.WebKit){
				    realThumbTop -= viewScrollTop;
                }
                
				realThumbRight = thumbWidth + realThumbLeft;
				realThumbBottom = (thumbHeight + realThumbTop);

				/*Preview Image Info*/
				$(aId + 'div').setStyle({width:'500px', position:'absolute', left:'-50000px'});
				$(aId + 'div').setStyle({display:'block'});
					$(aId.replace('assetLink_A_','')).setStyle({width:'auto'});
					imgWidth = $(aId.replace('assetLink_A_','')).parentNode.parentNode.getWidth();
					imgHeight = $(aId.replace('assetLink_A_','')).parentNode.parentNode.getHeight();
					$(aId.replace('assetLink_A_','')).setStyle({margin:'0px', border:'0px',width: imgWidth + 'px', position:'static'});
					$(aId + 'div').setStyle({width: imgWidth + 'px'});
					boxHeight = $(aId + 'div').getHeight();
					
				try{
				ww = aId + 'div';
				$(ww).setStyle({'display':'none'});
				$A($$('.autoZoomText')).each(function(el){el.setStyle({'display':'none'});});
				$A($$('.icos')).each(function(el){el.setStyle({'display':'none'});});
				}catch(e){}
						
				/* Div Information */
				tempLeft = Math.floor(thumbWidth/2);
				tempBottom = Math.floor(thumbHeight/2);
				$(aId + 'div').setStyle({height: 'auto', width:'1px', display:'none', left: tempLeft + 'px', bottom: tempBottom + 'px'});
						
						
				tempLeft =  ((( imgWidth + (vPadding * 2) ) /2)*-1) + (thumbWidth/2);
				
                // not needed since position:absolute div added before #assetLink.autozoom
                //tempBottom = ((( imgHeight + (vPadding * 2) ) /2)*-1) + (thumbHeight/2); 
                
                // added
                imagePanelHeight = $($(aId).parentNode).getHeight();
                if(Prototype.Browser.IE)
                {
                    tempBottom = 0-(imagePanelHeight-thumbHeight);
                }
                else
                {
                    tempBottom = 0-imagePanelHeight;
                }
               
				lightboxHeight=0;
				basketHeight=0
				similarHeight=0;

				try{lightboxHeight = $('lightbox-container').getHeight();}catch(e){}
				try{basketHeight = $('basket-container').getHeight();}catch(e){}
				try{similarHeight = $('similars-container').getHeight();}catch(e){}
				panelHeight = lightboxHeight + basketHeight + similarHeight;
				
			 
				
				// Left Protection
				if( (tempLeft - 10) < (realThumbLeft * -1)) {
					tempLeft = ((realThumbLeft * -1) + 10);
				}
			 
				
				// Right Protection
				if((tempLeft + imgWidth + 20 + thumbLeft) > (viewWidth + viewScrollLeft)) {
					tt1 = tempLeft + imgWidth + 20 + thumbLeft;
					tt2 = viewWidth + viewScrollLeft;
					tt3 = tt1-tt2;
					tempLeft=tempLeft - tt3;					
				}
                
				tempLeft +=20;
				
				
                // Bottom Protection
                // Compensate if a zoomed image goes off the bottom of the screen, by moving it upwards
                
				if(Prototype.Browser.IE)
                {
                    // IE needs to be handled differently
                    if ((tempBottom *-1) + realThumbBottom + 30 > (viewHeight - panelHeight)){
					tempBottom = tempBottom - ((viewHeight - panelHeight) - ((tempBottom *-1) + realThumbBottom + 30));
				    } 
                }
                else
                {
                   if(realThumbBottom > viewHeight - panelHeight)
                   {
                        // image off bottom of screen, compensate!
                        tempBottom = tempBottom + panelHeight + (realThumbBottom - viewHeight);  
                   }
                }
                
				
                // Top Protection
                // Compensate if a zoomed image goes off the top of the screen, by moving it downwards
                
				if($('topContainer') && $('topContainer').getStyle('position') == 'fixed'){
					tt9 = $('topContainer').getHeight();				
					realThumbTop -= tt9;
				}
		
                if(Prototype.Browser.IE)
                {
                    if( boxHeight + 60 > (((tempBottom) *-1 ) + thumbHeight + realThumbTop)){
    					tt1 = boxHeight + 60 - (((tempBottom) *-1 ) + thumbHeight + realThumbTop);
    					tempBottom = tempBottom - tt1;				
				    }
                }
                else
                {
                    if(realThumbBottom - boxHeight < 0)
                    {
                        // image is off top of screen, compensate!
                        tempBottom = tempBottom + (realThumbBottom - boxHeight) - 60;    
                    }	 
                }
                	
				if($('topContainer') && $('topContainer').getStyle('position') == 'fixed'){
					tt9 = $('mainContent').cumulativeScrollOffset();				
					tempBottom -= (tt9[1] - (40));
				}	
				/*if(Prototype.Browser.WebKit){
					tt9 = $('mainContent').cumulativeScrollOffset();				
					tempBottom -= (tt9[1] - (40));				}*/

				
				divEndStyle = 'height:' + (boxHeight+50) + 'px;zIndex:99999999;z-Index:9999999999;bottom:' + tempBottom +'px;left:' + tempLeft + 'px; padding:'+vPadding+'px;width:' + ( imgWidth ) + 'px;';

				
				$A($$('.autoZoomText')).each(function(el){el.setStyle({display:'none'});});
				$(aId + 'div').setStyle({display:'block'});
				new Effect.Morph(aId + 'div', {style: divEndStyle, duration: 0.0, afterFinish:function(){
					$A($$('.autoZoomText')).each(function(el){el.setStyle({display:'block'});});
					$A($$('.icos')).each(function(el){el.setStyle({display:'block'});});
					if(Prototype.Browser.IE){
						$A($$('.mainThumbImage')).each(function(el){el.setStyle({position:'static'});});
						$A($$('.pictureBox_img')).each(function(el){el.setStyle({position:'static'});});
					}
				}});

			});

			$(aId + 'div').observe('mouseout', function(){
				clearTimeout(HideMe[aId.replace('assetLink_A_','')]);
				HideMe[aId.replace('assetLink_A_','')] = setTimeout(

					function(){
					if(Prototype.Browser.IE){
						$A($$('.mainThumbImage')).each(function(el){el.setStyle({position:'absolute'});});
						$A($$('.pictureBox_img')).each(function(el){el.setStyle({position:'relative'});});
					}
						$(aId + 'div').setStyle({display:'none'});
						$(aId.replace('assetLink_A_','')).src = 'x.gif';
						setTimeout(function(){Running[aId.replace('assetLink_A_','')] = false;},500);
					}, 500
				);
				
			});

			$(aId + 'div').observe('mouseover', function(){
				clearTimeout(HideMe[aId.replace('assetLink_A_','')]);
			});			
			}else{
			
			}
		}
	}

	this.showSimilarsWindow = function(asset, asset_location) {
		url = '?service=asset&action=show_similar_images&language=en&asset=' + asset + '&location=' + asset_location;
		new Ajax.Updater('assetZoomWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function() {
				showBox('assetZoomWindow');
			}
		});
	}

	this.closeAutoZoom = function() {
		$A($$('.autozoom')).each(function(el){el.setStyle({display:'none'});});		
	}

	this.downloadCompImage = function(asset, size) {
		
				var acknowlaged = true;
				
		if (acknowlaged) {
            if(asset == '') return;
            
            if(asset+''.match(/,[0-9]{1,}/))
            {
                // if asset has a comma that's not at end of string, 
                // there are multiple assets, so download multiple images
                var url = '?service=asset&action=download_comp_images&asset=' + asset + '&size=' + size;
    			document.location = url;
            }
            else
            {
                // download a single image
    			var url = '?service=asset&action=download_comp_image&asset=' + asset + '&size=' + size;
    			document.location = url;
            }            
		}
	}

	this.showFeaturesWindow = function(asset, asset_location)
	{
		url = '?service=asset&action=show_features_window&asset=' + asset + '&language=en&location=' + asset_location;
		new Ajax.Updater('assetZoomWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function() 
			{ 
				showBox('assetZoomWindow');
			}
		});
	}
	
	this.searchAssetKeywords = function(language, keywords)
	{
		params = keywords.join(',');
		
		url = '?service=search&action=do_quick_search&language=' + language + '&mode=keywords&q=' + escape(params);
		
		document.location = url;
	}

	this.checkSubscriptionDownload = function(asset, on_success_action, on_failure_action)
	{
		url = '?service=asset&action=do_check_scr_download&asset=' + asset;
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("result")[0].firstChild.nodeValue;
				
				if (response_code == "true")
				{
					on_success_action();
				}
				else
				{
					on_failure_action();
				}
			}
		});	
	}
	
	this.showAssetSubscriptionDownloadNAWindow = function(language, on_OK_button_action)
	{
		url = '?service=asset&action=show_scr_download_na_window&language=' + language;
		new Ajax.Updater('assetSubscriptionDownloadNAWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('assetSubscriptionDownloadNAWindow', on_OK_button_action);
			}
		});
	}
	
	this.closeAssetSubscriptionDownloadNAWindow = function()
	{
		hideBox('assetSubscriptionDownloadNAWindow');
	}
	
	this.loadPlainTextPreview = function(asset)
	{
		url = '?service=asset&action=show_preview&asset=' + asset;
		new Ajax.Updater('textPreview', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				$('textPreview').innerHTML = $('textPreview').innerHTML;
			}
		});
	}
	
	this.email = function(asset, email, subject, description, on_success_action, on_failure_action)
	{
		params = 'email=' + email + '&1=1&subject=' + subject.replace('?','%3F') + '&description=' + description.replace('?','%3F');
		url = '?service=asset&action=do_email&asset=' + asset + '&language=' + this.language;
		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params, 
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
		
				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}
				else
				{
					document.location = '?service=error&action=show_db_error_page';
				}
				
				return result;
			}
		});
	}
	
	this.showEmailWindow = function(asset, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=asset&action=show_email_window&language=' + this.language + '&asset=' + asset;
		
		new Ajax.Updater('messageWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('messageWarningWindow', on_OK_button_action, on_CANCEL_button_action); 
			}
		});
	}

	this.showEmailFormErrors = function(language)
	{
		url = '?service=asset&action=show_email_form_errors&language=' + language;
		new Ajax.Updater('assetEmailFormErrors', url, {method: 'get', asynchronous:true, evalScripts:true});
	}
	
	this.closeEmailWindow = function()
	{
		hideBox('messageWarningWindow');
	}
    
    this.updateBasketPreviewLink = function(assetId,toggleOnly)
    {
        // update "add to basket"/"remove from basket" link in the preview window.
        // pass an assetId to check the basket for it
        // or set toggleOnly=true to just change its state
        
        var mainWindow = Basket.getMainWindow();
        var inBasket = false;
        
        if(toggleOnly)
        {
            if(!$('addToBasketListItem').hasClassName('hidden'))
            {
                // "add to basket" link not showing - it's in the basket
                inBasket = true;
            }
            else
            {
            }
        }
        else
        {
            inBasket = mainWindow.Basket.isInBasket(assetId);
        }
        
            if(inBasket)
            {
                $('removeFromBasketListItem').removeClassName('hidden');  // show "remove from cart"
                $('addToBasketListItem').addClassName('hidden');           // hide "add to cart"
            }
            else
            {
                $('removeFromBasketListItem').addClassName('hidden');     // hide "remove from cart"
                $('addToBasketListItem').removeClassName('hidden');        // show "add to cart"
            }   
    }

}

var Asset = new Asset();

function Similars() {
	
	var object = this;
    
    this.language = 'en';
	
	this.initPreviewPanel = function(asset, on_complete_action) 
    {
    	this.showPreviewPanel(asset, function() 
    	{
    	   
            Similars.enableSlider();
            
            // basket tab click event
            $('similars-preview-panel-basket-selector').onclick = 
            function()
            {
            	setCookie('simPan','0','31');
                        if($('basket-preview-panel'))
                        {
    						Basket.initPreviewPanel(Basket.getBasketId(),
    							function()
    							{
    								try{
        	                            Basket.show();
                                    }catch(e){}
                                    try{
    									object.hide();
                                    }catch(e){}
                                    try{
    									Basket.enableSlider();
    									if($('similars-maximize').style.display == 'none') {
    										Basket.maximize();
    									}
    										else {
    										Basket.minimize();
    									}
                                    }catch(e){}
    
    							}
    						);
                        }
                        else
                        {
                            Lightbox.showLoginWindow();   
                        }
            
            	return false;
            };

            // lightbox tab click event
            $('similars-preview-panel-lightbox-selector').onclick = 
            	function()
            	{
            		setCookie('simPan','0','31');
                            if($('similars-preview-panel-lightbox-selector').hasClassName("accessLightbox"))
                            {
    							Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
    								function()
    								{
    									Lightbox.show();
    									object.hide();
    									Lightbox.enableSlider();
    								}	
    							);
                            }
                            else
                            {
                                Lightbox.showLoginWindow();
                            }
            		return false;
            	};
                
            // minimize button click event
            $('similars-minimize').onclick = 
            	function()
            	{
            		object.minimize();
            		$('pull-tab').style.display = 'none';
            	};

            // maximize button click event
            $('similars-maximize').onclick = function()
        	{
        		object.maximize();
        		$('pull-tab').setStyle({'display':'block'});
        	};
            
            // sortable items
            Sortable.create('similars-preview-panel-content',
            {
            	tag: 'div', overlap: 'horizontal', constraint: false,
            	onUpdate: function() 
            	{ 
            		object.reSortItems(object.getLightboxId());
            	}
            });

            // enable tab selection:
            // there's a span of type .clickTarget over the overlay menu buttons;
            // need to enable actions for this
            $$('.clickTarget').each(function(el,index){
                el.onclick = function()
                {
                    // click the first radio button in the tab
                    $(this).up('label').down('input').click();
                };
            });

            // thumbnail image click event
            $A(document.getElementsByTagName('img')).each(
            	function(element)
            	{
            		if (Element.hasClassName(element, 'similarThumbnail'))
            		{
            			element.ondblclick = function()
            			{
            				Asset.zoomPopup(Lightbox.getObjectId(element));
            			}
            		}
            	}
            ); 
            
            // "add to lightbox" icons click event
            object.addOverlayLightboxIconEvent();
            
            // "add to basket" icons click event
            object.addOverlayBasketIconEvent();
            
            // update icons
            object.updateIcons();        
    	});
    		
    	if (on_complete_action) 
    	{
    		on_complete_action();
    	}
            
        if(getCookie("maximized")==1)
        {
            Similars.maximize();
        }
	}
    
    this.addOverlayBasketIconEvent = function()
    {
        $A($$('#similars-container .basketLink')).each(function(element,index){
            
            $(element).stopObserving("click");
            $(element).observe("click",function(event)
    		{
                var element = event.target;
                if ($('basket-preview-panel')) {
    				if (!Basket)
    				{
    					return false;
    				}
    
    				var sequence = Basket.getSequence();
    
    				var type = Basket.getItemType(element);
    
    				if (type == 'F')
    				{
    					Basket.addFeature(Basket.getBasketId(), Basket.getObjectId(element), sequence,
    						function()
    						{
    							Basket.initPreviewPanel(Basket.getBasketId());
    						}
    					);
    				}
    				else if (type == 'C')
    				{
    					Basket.addCd(Basket.getBasketId(), Basket.getObjectId(element), sequence,
    						function()
    						{
    							Basket.initPreviewPanel(Basket.getBasketId());
    						}
    					);
    				}
    				
    				Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(element), sequence,
    					function()
    					{
    					   
    						Basket.initPreviewPanel(Basket.getBasketId(),
							function()
							{
                                Similars.initPreviewPanel(Similars.getSelectedId());
							}
						);
    					}
    				);
    				
    				Basket.changeGridIcon('images/basket_selected.gif',element);
    				
    				$$('.clicked2').each(function(el,index){
    					el.removeClassName('clicked');
    					el.removeClassName('clicked2');
    					
    					if (Basket.getObjectId(el) != Basket.getObjectId(element))
    					{
    						Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(el), sequence, function()
    							{
    								Basket.initPreviewPanel(Basket.getLightboxId(),
            							function()
            							{
                                            Similars.initPreviewPanel(Similars.getSelectedId());
            							}
            						);
    							}
    						);
    					
    						//Basket.changeGridIcon('images/basket_selected.gif',el);
    					}
    				});	
    			}
    			else {
    				Lightbox.showLoginWindow();
    			}
    		});
        }); // end loop
        
    }
    
    this.updateIcons = function()
    {
        var addBack = false;
		if ($('lightbox-preview-panel-item-sequence-2').checked)
		{
			addBack = true;
		}
        
		object = this;
		var iconUrl = 'images/icons/lb_add_front.gif';
		var iconTitle = 'Add to front of lightbox below';
		var iconHoverUrl = 'images/icons/lb_selected_front.gif';
        var selectedUrl = 'images/lb_selected.gif';
		var selectedHoverUrl = 'images/lb_selected.gif';
        var selectedTitle = 'Remove from lightbox below';
		if (addBack)
		{
			iconUrl = 'images/lb_add_back.gif';
			iconTitle = 'Add to back of lightbox below';
			iconHoverUrl = 'images/icons/lb_selected_back.gif';
            selectedTitle = 'Remove from lightbox below';
		}
        
        var overlayRemoveFromBasketIcon = 'images/icons/basket_remove.gif';
		var overlayRemoveFromBasketHover = 'images/icons/basket_selected.gif';
        var overlayRemoveFromBasketText = 'Remove from Basket';
        var overlayAddToBasketIcon = 'images/icons/basket_add.gif';
        var overlayAddToBasketHover = 'images/icons/basket_selected.gif';
        var overlayAddToBasketText = 'Add to Basket';
        
        var overlayRemoveFromLightboxIcon = 'images/lb_remove.gif';
		var overlayRemoveFromLightboxHover = 'images/lb_remove.gif';
        var overlayRemoveFromLightboxText = 'Remove from lightbox';
        var overlayAddToLightboxIcon = 'images/icons/lb_add.gif';
        var overlayAddToLightboxHover = 'images/icons/lb_selected.gif';
        var overlayAddToLightboxText = 'Add this asset to lightbox overlay';
        
        
        
        // reset all "add to basket" icons in similars overlay
        $$('#similars-preview-panel a.basketLink img').each(function(el,index){
            Lightbox.changeGridIcon(true,overlayAddToBasketIcon,el);
            Lightbox.changeGridTitle(el,overlayAddToBasketText);
            el.onmouseover = function(){
                MM_swapImage(this.id, '', overlayAddToBasketHover, 1);
            }
        });
        //

        // change state of the similars "add to basket" icons
        if(Basket)
        {
            try{
            var basketItems = $$('#basket-preview-panel img.thumbnail');
            for(var i=0;i<basketItems.length;i++)
            {
                
                var assetId = Basket.getObjectId(basketItems[i]);
                
                var lightboxAsset = $('similars_basket-icon_A_'+assetId);
                if(lightboxAsset != null)
                {
                    Lightbox.changeGridIcon(true,overlayRemoveFromBasketIcon,lightboxAsset);
                    Lightbox.changeGridTitle(lightboxAsset,overlayRemoveFromBasketText);
                    lightboxAsset.onmouseover = function(){
                        MM_swapImage(this.id, '', overlayRemoveFromBasketHover, 1);
                    }
                }
            }
            }catch(e){}
        }
        //
        
        // change state of the similars "add to lightbox" icons
        
        try{
        var lightboxItems = $$('#lightbox-preview-panel img.thumbnail');
        for(var i=0;i<lightboxItems.length;i++)
        {
            
            var assetId = Lightbox.getObjectId(lightboxItems[i]);
            
            var lightboxAsset = $('similars_lb-icon_A_'+assetId);
            if(lightboxAsset != null)
            {
                Lightbox.changeGridIcon(true,overlayRemoveFromLightboxIcon,lightboxAsset);
                Lightbox.changeGridTitle(lightboxAsset,overlayRemoveFromLightboxText);
                lightboxAsset.onmouseover = function(){
                    MM_swapImage(this.id, '', overlayRemoveFromLightboxHover, 1);
                }
            }
        }
        }catch(e){}
        
        //
        
        // if it's the lightbox manager page and the two lightboxes are the same, hide the lightbox icon
        if(Lightbox.getLightboxId() == Lightbox.getLightboxManagerId())
        {
            // lightboxes are the same, hide the icon
            $$('.lightboxLink').each(function(el,index){
                el.removeClassName("lightboxLinkActive");
                
            });
        }
        else
        {
            // lightboxes are different, show the icon
            $$('.lightboxLink').each(function(el,index){
                el.addClassName("lightboxLinkActive");
            });
        }
        //
    }
    
    this.addOverlayLightboxIconEvent = function()
    {
        // has delete/edit permission?
        var deletePermission = Lightbox.overlayDeletePermission();
        var editPermission = Lightbox.overlayEditPermission();
        
        if (Lightbox.getLightboxId() < 1)
		{
			return false;
		}
        
        try{
        $A($$('#similars-container .lightboxLink')).each(function(element,index)
        {
            element.stopObserving("click");
            element.observe("click",function(event){ 
            var element = event.target;

            // determine whether the element has been added to the lightbox already
            var state = element.hasClassName("added");
            var assetClicked = Lightbox.getObjectId(element);
            
            if(state == false)
            {
                // want to add the lightbox to the overlay
                
                // Show error message if no edit permission
                if(!editPermission)
                {
                    Lightbox.showNoEditPermissionWindow();
                    return false;
                }
                //

				var sequence = Lightbox.getSequence();
				
				Lightbox.addAsset(Lightbox.getLightboxId(), assetClicked, sequence,
					function()
					{
						Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
							function()
							{
                                Similars.initPreviewPanel(Similars.getSelectedId());
							}
						);
						
					}
				);

				$$('.clicked2').each(function(el,index){
					el.removeClassName('clicked');
					el.removeClassName('clicked2');
					if(Lightbox.getObjectId(el) !=yy){
					Lightbox.addAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(el), sequence,
						function()
						{
						  
							Similars.initPreviewPanel(Similars.getSelectedId());
						}
				);
				}
				});
            }
            else
            {
                // want to delete from the overlay
                var sequence = Lightbox.getSequence();
				
                 if(!deletePermission)
                {
                    Lightbox.showNoDeletePermissionWindow();
                    return;
                }
				Lightbox.removeAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(element),
					function()
					{Similars.updateIcons();
						Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
							function()
							{
                                Similars.initPreviewPanel(Lightbox.getObjectId(element));
							}
						);
						
					}
				);

				$$('.clicked2').each(function(el,index){
					el.removeClassName('clicked');
					el.removeClassName('clicked2');
					Lightbox.removeAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(el),
						function()
						{
							Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
								function()
								{
								    Similars.updateIcons();
                                    Similars.initPreviewPanel(Lightbox.getObjectId(el));
								}
							);
						}
				   );
				});
            }
            }); // end onclick
        }); // end each
        }catch(e){console.log(e);}
    } // end function
	
    this.getSelectedId = function()
    {
        return $('similars-selected-id').value;
    }
	
	this.countSimilars = function()
	{
		var similarsCount = 0;
		$A($('similars-preview-panel').getElementsByTagName('img')).each(
			function(element)
			{
				if (Element.hasClassName(element, 'thumbnail'))
				{
					similarsCount++;
				}
			});
		return similarsCount;
	}
	
	
	this.show = function()
	{
		this.previewSelected = true;
        if(getCookie('maximized')==1) {
    	  Similars.maximize();
         }
    	else {
    	  Similars.minimize();
        }
		$('similars-preview-panel').style.display = '';
	}
	this.hide = function()
	{
		this.previewSelected = false;

		$('similars-preview-panel').style.display = 'none';        
	}
    this.isPreviewSelected = function()
    {
        return this.previewSelected;    
    }
    
	this.enableSlider = function(value)
	{
 		Lightbox.enableSlider(value);
    }
    
    this.updateQuantities = function()
    {
        // set the amount values to be the same as the other panels
       // gets values from existing page to save an ajax request
       var similarsLightbox = $('similars-lightbox-quantity');
       var lightboxItemQuantity = $('lightbox-item-quantity');
       var similarsBasket = $('similars-basket-quantity');
       var basketItemQuantity = $('basket-item-quantity');
       
       if(similarsLightbox && lightboxItemQuantity) similarsLightbox.innerHTML = lightboxItemQuantity.innerHTML; // get lightbox value from its template
       if(similarsBasket && basketItemQuantity) similarsBasket.innerHTML = basketItemQuantity.innerHTML;    // get basket value from its template     
    }
    
	this.minimize = function(on_complete_action)
	{
		if($('similars-container')) {
			$('similars-preview-panel-content').style.display = 'none';
			$('similars-container').style.height = '30px';
			$('similars-minimize').style.display = 'none';
			$('similars-maximize').style.display = '';
            $('similars-container').addClassName('minimized');
            $('similars-container').removeClassName('maximized');
		}
		//$('pull-tab').style.bottom = '-110px';
		//$('pull-tab').style.top = '';
		$('pull-tab').style.display = 'none';
		url = '?service=user&action=do_collapse_container';

		new Ajax.Request(url, {method: 'get', asynchronous:false, onComplete: on_complete_action});
	   setCookie('maximized','0','31');
    }
	this.maximize = function(on_complete_action)
	{
	   //$('pull-tab').style.display = 'none';
       // set the height to maximize to (based on delta)
	   var delta;
       var myHeight = 122;
	   if(CookieHandler.getCookie('delta')){
                delta = CookieHandler.getCookie('delta');
                delta = parseInt(delta);
       } else {
            delta = 140-myHeight; 
       }
       
       // show the similars
		if($('similars-container')) {
			$('similars-preview-panel-content').setStyle({'display':'block'});
			//$('similars-container').style.height = myHeight + delta + 'px';
			$('similars-maximize').style.display = 'none';
			$('similars-minimize').style.display = '';
            $('similars-container').addClassName('maximized');
            $('similars-container').removeClassName('minimized');
		}
        // set slider dimensions
		
		//$('pull-tab').style.top = (parseInt($('pull-tab').style.top.replace(/px$/,"")) - delta + 18) + 'px';  ;
		
		$('pull-tab').style.backgroundPosition = 'center center';

		url = '?service=user&action=do_expand_container';

		new Ajax.Request(url, {method: 'get', asynchronous:false, onComplete: on_complete_action});
	    setCookie('maximized','1','31');
        $('pull-tab').style.display = 'block';
        this.enableSlider();
    }
	this.showPreviewPanel = function(asset, on_complete_action)
	{
		var temp;
		var tempArray;
		temp = '';
		$$('.clicked2').each(function(el,index){
			tempArray = el.id.split('_');
			temp+= '||' + tempArray[2];
		});

		//if(asset != '' || !($('similars-preview-panel-content'))) {
			url = '?service=asset&action=show_similars_panel&language='+this.language+'&assets='+asset;
			new Ajax.Updater('similars-preview-panel', url, {method: 'get', asynchronous:false, evalScripts:true, onComplete:on_complete_action});
		//}
        if ($('lightbox-similars_count')) {
			$('lightbox-similars_count').innerHTML = 'Similars ('+Similars.countSimilars()+')';
		}

	}
	
}
var Similars = new Similars();


	function addItemToBasketLink_onClick(item)
	{
        noclear =1;
		Basket.addItem(item,
        	function()
        	{
		        if (Basket.isPreviewSelected())
		        {
					Basket.showPreview(
						function()
	    				{
		    				Basket.showPreviewPanel();
	    				}
					);
		        }
        	}
        );
        noclear=0;
	}

	function removeItemFromBasketLink_onClick(item)
	{
		noclear=1;
		Basket.removeItem(item,
			function()
			{
				Basket.showPreview(
					function()
	    			{
		    			Basket.showPreviewPanel();
	    			}
				);
			}
		);
		noclear=0;
	}

	function removeAssetFromBasketLink_onClick(asset)
	{
		noclear=1;
		Basket.removeAsset(asset,
			function()
			{
				if (Basket.isPreviewSelected())
		        {
			        Basket.showPreviewPanel();
			        Basket.showPreview();
        		}
			}
		);
		noclear=0;	
	}

	function addAssetToLightboxLink_onClick(asset)
	{
      	noclear=1;
		if (Lightbox.getSelectedId() != null)
        {
    		Lightbox.addItem(Lightbox.getSelectedId(), asset,
		   		function()
		   		{
		   			if (Lightbox.isPreviewSelected())
		   			{
			    		Lightbox.showPreview(Lightbox.getSelectedId(),
			    			function()
			    			{
								Lightbox.showPreviewPanel();
			    			}
			    		);
		   			}
		   		}
    		);

		}
		noclear=0;
	}

    function setPrice_onClick(idAsset)
    {
        var target = 'zoom-preview';
        var inBasket = $$('.iconCart')[0].hasClassName("inBasket");
        
        if(inBasket)
        {
            target = 'zoom-preview';
        }
        try{
        	var lightboxId = Basket.getMainWindow().Lightbox.getLightboxId();
        }catch(e){
       	 var lightboxId = -1;
        }
        
        
        var url = '?service=pricebook&action=show_media_selector_page&item='+
        $('price_item').value+
        '&idasset='+idAsset+
        '&base_type=image&sub_type=jpeg&usage_code='+
        $('price_usage_code').value+
        '&ms_menus='+$('price_ms_menus').value+
        '&target='+target+
        '&lightbox='+lightboxId;
        
        var winRef = window.open(url, 'usage', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0'); 
        winRef.focus();
    }
    
    function addToBasket_onClick(assetId,addedToBasketAction)
    {
        var mainWindow = Basket.getMainWindow();
        var sequence = mainWindow.Basket.getSequence();
        
        Basket.addAsset(
            mainWindow.Basket.getBasketId(),
            assetId,
            sequence,
			function(transport)
			{
                // get the new basket item ID
                var xml = transport.responseXML.documentElement;
                var basketItemId = xml.getElementsByTagName("result")[0].firstChild.nodeValue;
                if($('price_item')) $('price_item').value = basketItemId;
                
                try{
                Asset.updateBasketPreviewLink(assetId,true);
                
                if(addedToBasketAction) addedToBasketAction();
				mainWindow.Basket.initPreviewPanel(mainWindow.Basket.getBasketId(),
					function()
					{
						mainWindow.Basket.enableSlider();
						mainWindow.Basket.show();
						mainWindow.Lightbox.hide();
					}
				);
                }
                catch(e)
                {
                }
			}
		);
    }

	function removeAssetFromLightboxLink_onClick(asset)
	{
      	noclear=1;
		if (Lightbox.getSelectedId() != null)
        {
        	Lightbox.removeItem(Lightbox.getSelectedId(), asset,
		   		function()
		   		{
		   			if (Lightbox.isPreviewSelected())
		   			{
			        	Lightbox.showPreview(Lightbox.getSelectedId(),
			    			function()
			    			{
								Lightbox.showPreviewPanel();
			    			}
			        	);
		   			}

		   			if ($('lightbox_name') != null)
					{
						$('lightbox_name').onchange();
					}
		   		}
        	);
		}
		noclear=0;
	}

	function changeBasketIcon_Event(status, item, src, title)
	{
		if (typeof in_basket != 'undefined' && in_basket['grid_item_' + item] != null)
		{
			if ($('basket_icon_' + item) != null)
			{
				$('basket_icon_' + item).src = src;
				$('basket_icon_' + item).title = title;
			}

			in_basket['grid_item_' + item] = status;
		}
	}

	function changeLightboxIcon_Event(status, asset, src, title)
	{
		if (typeof in_lightbox != 'undefined' && in_lightbox['grid_item_' + asset] != null)
		{
			if ($('lb_icon_' + asset) != null)
			{
				$('lb_icon_' + asset).src = src;
				$('lb_icon_' + asset).title = title;
			}

			in_lightbox['grid_item_' + asset] = status;
		}
	}

	function directAssetDownload_onClick(asset)
	{
		noclear=1;
		
				var acknowlaged = true;
				
		if (acknowlaged) {
			url = '?service=asset&action=do_direct_download&asset=' + asset;
			document.location = url;
		}
		noclear=0;
	}

	function subcriptionDownload_onClick(asset)
	{
		noclear=1;
		Asset.checkSubscriptionDownload(asset,
			// on success action
			function()
			{
				url = '?service=asset&action=do_subscription_download&asset=' + asset;
				document.location = url;			
			},
			//
			// on failure action
			function()
			{
				Asset.showAssetSubscriptionDownloadNAWindow('en',
					function()
					{
						Asset.closeAssetSubscriptionDownloadNAWindow();
					}	
				)
			}
			//
		);
		noclear=0;
	}
		
	function searchAssetKeyword_onClick(form, search_button, reset_button)
	{
		for (i = 0; i < $('assetKeywordsForm').length; i++)
		{
			element = $('assetKeywordsForm')[i];

			if (typeof element != 'undefined' && element.checked)
			{
				$('searchButton').disabled = false;
				$('resetButton').disabled = false;

				return true;
			}
		}

		$('searchButton').disabled = true;
		$('resetButton').disabled = true;

		return false;
	}

	function searchAssetKeywords_onClick(language)
	{
		var keywords = new Array();

		for (i = 0; i < $('assetKeywordsForm').length; i++)
		{
			element = $('assetKeywordsForm')[i];

			if (typeof element != 'undefined' && element.checked)
			{
				keywords.push(element.value);
			}
		}

		if (keywords.length > 0)
		{
			Asset.searchAssetKeywords(language, keywords);
		}
	}

	function zoomWindowLoadNavigationPanel(asset)
	{
		for (i = 0; i < item_list.length; i++)
		{
			if (item_list[i] == asset)
			{
				$('imageNumberInput').value = i + 1;

				break;
			}
		}

		$('totalImagesSpan').innerHTML = item_list.length;
	}

	function zoomWindowNavigationInput_onChange()
	{
		if (isNaN($('imageNumberInput').value))
		{
			$('imageNumberInput').value = 1;
		}

		if ($('imageNumberInput').value < 1)
		{
			$('imageNumberInput').value = 1;
		}

		if ($('imageNumberInput').value > item_list.length)
		{
			$('imageNumberInput').value = item_list.length;
		}

		Asset.zoomPopup(item_list[$('imageNumberInput').value - 1], asset_location);
	}

	function zoomWindowNavigationFirst_onClick()
	{
		Asset.zoomPopup(item_list[0], asset_location);
	}

	function zoomWindowNavigationPrev_onClick(asset)
	{
		if (item_list[0] == asset)
		{
			Asset.zoomPopup(item_list[item_list.length - 1], asset_location);
		}
		else
		{
			for (i = 0; i < item_list.length; i++)
			{
				if (item_list[i] == asset)
				{
					Asset.zoomPopup(item_list[i - 1], asset_location);
				}
			}
		}
	}

	function zoomWindowNavigationNext_onClick(asset)
	{
		if (item_list[item_list.length - 1] == asset)
		{
			Asset.zoomPopup(item_list[0], asset_location);
		}
		else
		{
			for (i = 0; i < item_list.length; i++)
			{
				if (item_list[i] == asset)
				{
					Asset.zoomPopup(item_list[i + 1], asset_location);
				}
			}
		}
	}

	function zoomWindowNavigationLast_onClick()
	{
		Asset.zoomPopup(item_list[item_list.length - 1], asset_location);
	}
    
    function zoomLightboxAction_onClick(assetId,action,afterClickAction)
    {
        var mainWindow = Basket.getMainWindow();
        if(!mainWindow.Lightbox.overlayEditPermission())
        {
            Lightbox.showNoEditPermissionWindow();
            return;
        }
        var newSequence = '1';
        window.opener.document.getElementById('lightbox-preview-panel-item-sequence-1').checked = true;
        if(action == 'addToBack')
        {
            newSequence = '2';
            window.opener.document.getElementById('lightbox-preview-panel-item-sequence-2').checked = true;

        }
        
        // change zoom window icons
        if(action == 'remove')
        {
            // adding, so the image will not be in the basket - display add icons
            $$('.addToLightbox').each(function(el)
            {
                el.removeClassName("hidden");
            });
            $$('.removeFromLightbox').each(function(el)
            {
                el.addClassName("hidden");
            });
            window.opener.Lightbox.removeAsset(window.opener.Lightbox.getLightboxId(), assetId,
				function()
				{
					window.opener.Lightbox.initPreviewPanel(window.opener.Lightbox.getLightboxId());
                    if ($('lightbox_name') != null)
        			{
        				$('lightbox_name').onchange();
        			}
				}
			);
        }
        else
        {
            var sequence = CookieHandler.getCookie('lightboxSequence');
            if (window.opener.document.getElementById('lightbox-link_A_'+assetId))
            {
                CookieHandler.setCookie('lightboxSequence',newSequence,'31');
                window.opener.document.getElementById('lightbox-link_A_'+assetId).onclick();
                
                CookieHandler.setCookie('lightboxSequence',sequence,'31');
            }   
        
            // adding, so the image will be in basket - display remove icons
            $$('.addToLightbox').each(function(el)
            {
                el.addClassName("hidden");
            });
            $$('.removeFromLightbox').each(function(el)
            {
                el.removeClassName("hidden");
            });
        }
        
        if(afterClickAction) afterClickAction();
    }



function User()
{
	// *** VARS ***
	
	this.language = null;
	
	//
	
	// *** METHODS ***
	
	this.setLanguage = function(language)
	{
		this.language = language;
	}
	
	this.enableAutozoom = function()
	{
		url = '?service=user&action=do_enable_autozoom';
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			}
		});
	}
	
	this.disableAutozoom = function()
	{
		url = '?service=user&action=do_disable_autozoom';
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			}
		});
	}
	
	this.collapseContainer = function()
	{
		url = '?service=user&action=do_collapse_container';
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			}		
		});		
	}
	
	this.expandContainer = function()
	{
		url = '?service=user&action=do_expand_container';
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			}		
		});		
	}
	
	this.showPasswordChangedWindow = function(on_OK_button_action)
	{
		url = '?service=user&action=show_password_changed_window&language=' + this.language;
		new Ajax.Updater('passwordChangedWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('passwordChangedWindow', on_OK_button_action);
			}
		});
	}
	
	this.closePasswordChangedWindow = function()
	{
		hideBox('passwordChangedWindow');
	}
	
	this.showMessageList = function(language, page)
	{
		url = '?service=user&action=show_message_list&language=' + language + '&page=' + page;
		new Ajax.Updater('message_list', url, {method: 'get', asynchronous:true, evalScripts:true});
	}
	
	//added invoice list .. sharayu
	
	this.showInvoiceList = function(language, page)
	{
		url = '?service=user&action=show_invoice_list&language=' + language + '&page=' + page;
		new Ajax.Updater('invoice_list', url, {method: 'get', asynchronous:false, evalScripts:true});
	}
	
	//invoice list ended.. sharayu
	

	this.showLogoutWarningWindow = function(on_login_button_action, on_continue_button_action)
	{
		url = '?service=user&action=show_logout_warning_window&app_mode=no_session&language=' + this.language;
		new Ajax.Updater('logoutWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('logoutWarningWindow', on_login_button_action, on_continue_button_action);
			}
		});
	}
	
	this.closeLogoutWarningWindow = function()
	{
		hideBox('logoutWarningWindow');
	}
	
	this.showMessageWarningWindow = function(on_OK_button_action)
	{
		url = '?service=user&action=show_message_warning_window&language=' + this.language;
		new Ajax.Updater('messageWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('messageWarningWindow', on_OK_button_action);
			}
		});
	}
	
	this.closeMessageWarningWindow = function()
	{
		hideBox('messageWarningWindow');
	}
	
	
	
	this.checkStatus = function(client_login)
	{
		if (client_login == false)
		{
			return false;
		}

		url = '?service=user&action=do_check_status&app_mode=no_session&client_login=' + client_login;
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (response_code == 'LGT')
				{
					clearInterval(this.t);
					
					User.showLogoutWarningWindow(
						// on login again
						function()
						{
							document.location = '?service=user&action=show_login_page&pp='+Base64.encode(document.location.href);
						},
						//
						// on continue
						function()
						{
							User.closeLogoutWarningWindow();
							document.location.reload();
						}
						//
					);
				}
				else if (response_code == 'MSG')
				{
					User.showMessageWarningWindow(
						// OK
						function()
						{
							User.closeMessageWarningWindow();
						}
						//
					);		
				}
			}
		});
	}
	
	this.prepareGBPostCode = function(postcode)
	{
		postcode = postcode.replace(/ /, '');
		
		if (postcode.length >= 5 && postcode.length <= 7)
		{
			postcode = postcode.substr(0, postcode.length - 3) + ' ' + postcode.substr(postcode.length - 3, postcode.length);
		}
		
		postcode = postcode.toUpperCase();
		
		return postcode;
	}	
	//
	this.t='';
	// *** EVENTS ***
	this.startCheckStatus = function(client_login)
	{
		clearInterval(this.t);
		this.t = setInterval("User.checkStatus(" + client_login + ");", 120000);
	}
	//
    this.doDirectInvoicePayment = function(alias,id,on_complete_action)
	{
	   // loads the page for paying for an invoice by direct payment
		url = '?service=user&action=do_direct_payment_transaction&alias=' + alias+'&invoiceid=' +id;
		data = $('directPaymentForm').serialize(true);
		new Ajax.Updater('mainContent', url, {method: 'post',parameters: data, asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}
}

// *** OBJECT ***

var User = new User();

//

var Base64 = {
 
	// private property
	_keyStr : "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
 
	// public method for encoding
	encode : function (input) {
		var output = "";
		var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
		var i = 0;
 
		input = Base64._utf8_encode(input);
 
		while (i < input.length) {
 
			chr1 = input.charCodeAt(i++);
			chr2 = input.charCodeAt(i++);
			chr3 = input.charCodeAt(i++);
 
			enc1 = chr1 >> 2;
			enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
			enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
			enc4 = chr3 & 63;
 
			if (isNaN(chr2)) {
				enc3 = enc4 = 64;
			} else if (isNaN(chr3)) {
				enc4 = 64;
			}
 
			output = output +
			this._keyStr.charAt(enc1) + this._keyStr.charAt(enc2) +
			this._keyStr.charAt(enc3) + this._keyStr.charAt(enc4);
 
		}
 
		return output;
	},
 
	// public method for decoding
	decode : function (input) {
		var output = "";
		var chr1, chr2, chr3;
		var enc1, enc2, enc3, enc4;
		var i = 0;
 
		input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
 
		while (i < input.length) {
 
			enc1 = this._keyStr.indexOf(input.charAt(i++));
			enc2 = this._keyStr.indexOf(input.charAt(i++));
			enc3 = this._keyStr.indexOf(input.charAt(i++));
			enc4 = this._keyStr.indexOf(input.charAt(i++));
 
			chr1 = (enc1 << 2) | (enc2 >> 4);
			chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
			chr3 = ((enc3 & 3) << 6) | enc4;
 
			output = output + String.fromCharCode(chr1);
 
			if (enc3 != 64) {
				output = output + String.fromCharCode(chr2);
			}
			if (enc4 != 64) {
				output = output + String.fromCharCode(chr3);
			}
 
		}
 
		output = Base64._utf8_decode(output);
 
		return output;
 
	},
 
	// private method for UTF-8 encoding
	_utf8_encode : function (string) {
		string = string.replace(/\r\n/g,"\n");
		var utftext = "";
 
		for (var n = 0; n < string.length; n++) {
 
			var c = string.charCodeAt(n);
 
			if (c < 128) {
				utftext += String.fromCharCode(c);
			}
			else if((c > 127) && (c < 2048)) {
				utftext += String.fromCharCode((c >> 6) | 192);
				utftext += String.fromCharCode((c & 63) | 128);
			}
			else {
				utftext += String.fromCharCode((c >> 12) | 224);
				utftext += String.fromCharCode(((c >> 6) & 63) | 128);
				utftext += String.fromCharCode((c & 63) | 128);
			}
 
		}
 
		return utftext;
	},
 
	// private method for UTF-8 decoding
	_utf8_decode : function (utftext) {
		var string = "";
		var i = 0;
		var c = c1 = c2 = 0;
 
		while ( i < utftext.length ) {
 
			c = utftext.charCodeAt(i);
 
			if (c < 128) {
				string += String.fromCharCode(c);
				i++;
			}
			else if((c > 191) && (c < 224)) {
				c2 = utftext.charCodeAt(i+1);
				string += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
				i += 2;
			}
			else {
				c2 = utftext.charCodeAt(i+1);
				c3 = utftext.charCodeAt(i+2);
				string += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
				i += 3;
			}
 
		}
 
		return string;
	}
    

 
}


function autoZoomCheckBox_onClick(checked)
{
	if (checked)
	{
		User.enableAutozoom();
		Asset.enableAutoZoom();
		myArray = $$('.autoZoomCheckbox');
		myArray.each(function(item) {
		item.checked=true;
		});

	}
	else
	{
		$A($$('.autozoom')).each(function(el){el.setStyle({display:'none'});});
		User.disableAutozoom();
		Asset.disableAutoZoom();
		myArray = $$('.autoZoomCheckbox');
		myArray.each(function(item) {
		item.checked=false;
		});
	}
}

function autoZoomEnabled_onLoad()
{
	if ($('autoZoomCheckbox') != null)
	{
		$('autoZoomCheckbox').checked = true;
        myArray = $$('.autoZoomCheckbox');
		myArray.each(function(item) {
		item.checked=true;
		});
	
		Asset.enableAutoZoom();
	}
}

function onPasswordChanged(language)
{
	User.setLanguage(language);
	User.showPasswordChangedWindow(
		function()
		{
			User.closePasswordChangedWindow();
		}
	);
}

function rightClickMessage() {
		var sText ="This photograph is the photographer's property." + "\n"
		sText=sText + "It is protected by USA & international copyright laws." + "\n"
		sText=sText + "Reproduction & copying requires written permission." + "\n"
		sText=sText + "Please contact Science Faction / Jewel Box Images for information" + "\n"
		sText=sText + "about licensing photos for your specific needs:" + "\n"
		sText=sText + "e-mail sales@sciencefaction.com or call +1.206.232.2300"
		alert(sText); 
		return false;
	}
    
function doDirectInvoicePayment_onClick(alias,id){
		User.doDirectInvoicePayment(alias,id);
	}
	


function Basket()
{
	// *** VARS ***

	this.language = 'en';
	this.previewSelected = false;
    this.Timer1 = null;
	//

	/*** INIT ***/

	this.init = function()
	{
		this.id = null;
		this.name = null;
	}

	this.initPreviewPanel = function(basket, on_complete_action)
	{
		var object = this;
		this.showPreviewPanel(basket,
			function()
			{
                // update the basket selector on the other panels 
                try{
                    // update basket selector in lightbox panel
                    $('lightbox-preview-panel').down('#basket-preview-panel-selector-disabled').innerHTML = $('basket-preview-panel').down('#basket-preview-panel-selector').innerHTML;
                }
                catch(e){}
                
                try{
                    // update basket selector in similars panel
                    $('similars-preview-panel').down('#basket-preview-panel-selector-disabled').innerHTML = $('basket-preview-panel').down('#basket-preview-panel-selector').innerHTML;
                }
                catch(e){}
                //
                
                
/* Select All Link */
				$$('.basketSelectAllLink').each(function(el,index){
				el.onclick=function(){
					$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											Element.addClassName(element, 'thumbnail-selected');
										}
									}
								);
				}
				});
				/* Select None Link */
				$$('.basketSelectNoneLink').each(function(el,index){
				el.onclick=function(){
					$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											Element.removeClassName(element, 'thumbnail-selected');
										}
									}
								);
				}
				});
				/* Invert Selection */
				$$('.basketSelectInverseLink').each(function(el,index){
				el.onclick=function(){
					$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											if(Element.hasClassName(element, 'thumbnail-selected')){
												Element.removeClassName(element, 'thumbnail-selected');
											}else{
												Element.addClassName(element, 'thumbnail-selected');											
											}
											
										}
									}
								);
				}
				});				
				
				/* Multi Remove Link */
				$$('.basketRemoveSelected').each(function(el,index){
				el.onclick=function(){		
								var assets = [];
								
								$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail-selected'))
										{
											assets[assets.length] = object.getItemId(element);
										}
									}
								);
								
								Basket.removeAssets(Basket.getBasketId(), assets,
									function()
									{
										Basket.initPreviewPanel(Basket.getBasketId());
                                        								if ($('basket_name') != null)
								{
									$('basket_name').onchange();
								}
									}
								);}

					});	
				/* Multi Duplicate Link */
				$$('.basketDuplicateSelected').each(function(el,index){
				el.onclick=function(){		
								var assets = '';
								
								$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail-selected'))
										{
											assets = assets + object.getItemId(element) + ',';
										}
									}
								);
								
								Basket.duplicateAsset(Basket.getBasketId(), assets + '-1',
									function()
									{
										object.initPreviewPanel(object.getBasketId());
									}
								);}

                
					});
                // enable tab selection:
                // there's a span of type .clickTarget over the overlay menu buttons;
                // need to enable actions for this
                $$('.clickTarget').each(function(el,index){
                    el.onclick = function()
                    {
                        // click the first radio button in the tab
                        $(this).up('label').down('input').click();
                        return false;
                    }
                });
                

				$('basket-preview-panel-selector').onchange =
					function()
					{
						object.initPreviewPanel(this.value);
						$('basket-selected-id').value = this.value;
					};

					$('basket-preview-panel-lightbox-selector').onclick =
						function()
						{
                            if($('basket-preview-panel-lightbox-selector').hasClassName("accessLightbox"))
                            {
    							Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
    								function()
    								{
    									Lightbox.show();
    									object.hide();
    								}
    							);
                            }
                            else
                            {
                                Lightbox.showLoginWindow();   
                            }

							return false;
						};
 				 
					if ($('similars-preview-panel-content')) {
						$('basket-similars_count').innerHTML = 'Similars ('+Similars.countSimilars()+')';
					}
					$('basket-preview-panel-similars-selector').onclick = 
						function()
						{
						setCookie('simPan','1','31');
							// TODO: similars JS
							
								Similars.initPreviewPanel(0,
									function()
									{
										//Similars.enableSlider();
										Similars.show();
										object.hide();
									}
								);
							
                            // update the totals e.g. "Lightbox (2)"
                            Similars.updateQuantities();
							
                            return false;
						};
 
					$('basket-minimize').onclick =
						function()
						{
							object.minimize();
						};

					$('basket-maximize').onclick =
						function()
						{
							object.maximize();
						};
 
					
				 
					// add actions for sorting basket overlay elements
					Sortable.create('basket-preview-panel-content-real',
					{
						tag: 'div', 
                        overlap: 'horizontal', 
                        constraint: false, 
                        'ghosting':true, 
                        'ghostOpacity':'0',
						onUpdate: function()
						{
							object.reSortItems(object.getBasketId());
                        },
                        onDrop: function()
                        {
                            // onDrop function added to scriptaculous library by Chris
                            // used to reset styles for currently dragging element
                            // drag functionality alters CSS in an unfavourable way, so put this back again
                             $$('#basket-preview-panel-content div.placeholder').each(function(el){
                                el.setStyle({"top":"0","left":"0"});
                             });
                        },
                        starteffect: function()
                        {
                            // don't want a panel hover, but there could be one already. Override
                            $('basket-preview-panel-content').addClassName("panel_hover_override");
                        },
                        endeffect: function()
                        {
                            // remove panel hover override
                            $('basket-preview-panel-content').removeClassName("panel_hover_override");
                        }
                        
					});
 

					$A($$('#basket-preview-panel-content .tlink')).each(function(el){
						el.onmousedown = function(e) {
							 window.start = new Date().getTime();
						}
					});
					$A($$('#basket-preview-panel-content .tlink')).each(function(el){
						el.onclick = function(e) {
							if(e.ctrlKey!=true && e.metaKey!=true){
							var tt =  new Date().getTime() - window.start;
	 						if(tt < 500){
	 							Asset.zoomPopup(object.getObjectId($(this).firstDescendant()), 'overlay', '', object.assetList, el.up('div').id.replace(/^(.*?)_([0-9]{1,})$/,"$2"));
	 						}
	 						}
	 						return false;
						}
					});	
					
					

					$('basket-preview-panel-content').onclick = function(e) {
					    var target = e ? e.target : window.event.srcElement;
					    
					    if (target.nodeName.toLowerCase() !== 'a' && target.nodeName.toLowerCase() !== 'img') {
							$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
								function(element)
								{
									if (Element.hasClassName(element, 'thumbnail-selected'))
									{
										Element.removeClassName(element, 'thumbnail-selected');
									}
								}
							);
						}
					}
 
					$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
						function(element)
						{
							if (Element.hasClassName(element, 'thumbnail'))
							{
								element.onclick = function(e)
								{
								 
									if(e.ctrlKey==true || e.metaKey==true){
									if (Element.hasClassName(element, 'thumbnail-selected'))
									{
										Element.removeClassName(element, 'thumbnail-selected');
									}
									else
									{
										Element.addClassName(element, 'thumbnail-selected');										
									}
									}
								}
								
								element.ondblclick = function()
								{
									Asset.zoomPopup(object.getObjectId(element), '', '', '', object.getItemId(element));
								}
							}
						}
					);
 

					$A($('basket-preview-panel-content').getElementsByTagName('a')).each(
						function(element)
						{
							if (element.name == 'basket-preview-panel-content-menu-remove')
							{
								element.onclick = function()
								{
									var assets = [];
									$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
										function(imgEl)
										{
											if (Element.hasClassName(imgEl, 'thumbnail-selected') && object.getItemId(element) != object.getItemId(imgEl))
											{
												assets[assets.length] = object.getItemId(imgEl);
											}
										}
									);
								
									assets[assets.length] = [object.getItemId(element)];

									object.removeAssets(object.getBasketId(), assets,
										function()
										{
											object.initPreviewPanel(object.getBasketId());
											Basket.changeGridIcon('images/basket_add.gif',element);
										}
									);
								}
							}
							if (element.name == 'basket-preview-panel-content-menu-add-basket')
							{
								element.onclick = function()
								{
									var assets = [object.getObjectId(element)];

									object.addAssetToBasket(object.getBasketId(), assets,
										function()
										{
											object.initPreviewPanel(object.getBasketId());
										}
									);
								}
							}
						}
					);

					$A($('mainContent').getElementsByTagName('a')).each(
						function(element)
						{
							if(Element.hasClassName (element, 'basketLink'))
							{
								$(element).onclick = function()
								{
									object.doAddToBasket(element,false);								
								}
							}
						}
					);
	 

					var addBack = false;
					if ($('basket-preview-panel-item-sequence-2').checked)
					{
						addBack = true;
					}
 
					object.updateIcons(addBack);
 


					if (on_complete_action) 
					{
						on_complete_action();
					}
                    Basket.show();
		 
				 Basket.enableSlider();
					
			}
		);
 
	}
    
    this.doAddToBasket = function(element,forceAdd,onCompleteAction)
    {
        // take add to basket link (and its ID) and add an item to the basket [cb]
        // If forceAdd is true, the image will always be added.
        // If forceAdd is false, the image will be removed if it is in the basket
        
        if (Basket.getBasketId() < 1)
		{
			return false;
		}

		var sequence = Basket.getSequence();

		var type = Basket.getItemType(element);

		if (type == 'F')
		{
			Basket.addFeature(Basket.getBasketId(), Basket.getObjectId(element), sequence,
				function()
				{
					object.initPreviewPanel(object.getBasketId());
				}
			);
		}
		else if (type == 'C')
		{
			Basket.addCd(Basket.getBasketId(), Basket.getObjectId(element), sequence,
				function()
				{
					object.initPreviewPanel(object.getBasketId());
				}
			);
		}
		
        
		Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(element), sequence,
			function()
			{
				object.initPreviewPanel(object.getBasketId(),
					function()
					{
						Basket.enableSlider();
						Basket.show();
						Lightbox.hide();
                        if(onCompleteAction) onCompleteAction();
					}
				);
			},forceAdd
		);
        
		
		//Basket.changeGridIcon('images/basket_remove.gif',element);
		
		$$('.clicked2').each(function(el,index){
			el.removeClassName('clicked');
			el.removeClassName('clicked2');
			
			if (Basket.getObjectId(el) != Basket.getObjectId(element))
			{
				Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(el), sequence,								function()
					{
						object.initPreviewPanel(object.getBasketId(),
							function()
							{
								Basket.enableSlider();
								Basket.show();
								Lightbox.hide();
							}
						);
					}
				);
			
				//Basket.changeGridIcon('images/basket_remove.gif',el);
			}
		});
    }
    
    this.isInBasket = function(assetId)
    {
        // See if there are any assets with the given asset ID in the basket [cb]
        var isInBasket = false;
        $$("#basket-preview-panel-content .thumbnail").each(function(element,index)
        {
            // Need to go through each element in the basket and see if it's in there.
            if(Basket.getObjectId(element) == assetId)
            {
                isInBasket = true;
                return false;
            }
        });
        
        return isInBasket;
    }
    
    this.getMainWindow = function()
    {
        // get the top window (e.g. search results). [cb]
        
        topWindow = window;
        while(topWindow.opener)
        {
            topWindow = topWindow.opener;
            if(topWindow.document.getElementById("logoutWarningWindow"))
            {
                return topWindow;
            }
        }
        return topWindow;
    }

	this.updateIcons = function(addBack)
	{
		object = this;
		var iconUrl = 'images/basket_add.gif';
		var iconTitle = 'Add to Basket';
		var selectedUrl = 'images/basket_remove.gif';
		var selectedTitle = 'Remove from Basket';

        var overlayRemoveFromBasketIcon = 'images/icons/basket_remove.gif';
		var overlayRemoveFromBasketHover = 'images/icons/basket_selected.gif';
        var overlayRemoveFromBasketText = 'Remove from Basket';
        var overlayAddToBasketIcon = 'images/icons/basket_add.gif';
        var overlayAddToBasketHover = 'images/icons/basket_selected.gif';
        var overlayAddToBasketText = 'Add to Basket';
        
        var basketItems = []; // array of all basket items
        
        $$('div.pictureBox a.basketLink').each(function(element,index){
			try{
				el = document.getElementById('basket-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
				el2 = document.getElementById('zbasket-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
				el3 = document.getElementById('basket_button_' + Basket.getObjectId(element));
				Basket.changeGridIcon(iconUrl,el);
				Basket.changeGridIcon(iconUrl,el2);
				Basket.changeGridTitle(el, iconTitle);
				Basket.changeGridTitle(el2, iconTitle);
				el3.innerHTML=iconTitle;
                
                el.parentNode.removeClassName("inBasket");
                el2.parentNode.removeClassName("inBasket");
                                    
                
			}catch(err){
				//Sometimes the buttons dont have the element type so crash and fail.
			}
		
		});
			
        // change state of "add to basket" icons in grid
		$$('div#basket-preview-panel-content img.thumbnail').each(function(element,index){
			
            basketItems.push(element);
            try{
            el = document.getElementById('basket-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
			el2 = document.getElementById('zbasket-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
			el3 = document.getElementById('basket_button_' + Basket.getObjectId(element));
			
			object.changeGridIcon(selectedUrl,el);
			object.changeGridIcon(selectedUrl,el2);
			object.changePreviewIcon(selectedUrl,el);
			object.changeGridTitle(el, selectedTitle);
			object.changeGridTitle(el2, selectedTitle);
			el3.innerHTML=selectedTitle;
            
            el.parentNode.addClassName("inBasket");
            el2.parentNode.addClassName("inBasket");
            }catch(e){}
		});
        // 
        
        if(Lightbox)
        {
            // reset all "add to basket" icons in lightbox overlay
            $$('#lightbox-preview-panel a[name=lightbox-preview-panel-content-menu-add-basket] img').each(function(el,index){
                Lightbox.changeGridIcon(true,overlayAddToBasketIcon,el);
                Lightbox.changeGridTitle(el,overlayAddToBasketText);
                el.onmouseover = function(){
                    MM_swapImage(this.id, '', overlayAddToBasketHover, 1);
                }
            });
            //
            
            // set "add to basket" icons in lightbox overlay
            try{
            for(var i=0;i<basketItems.length;i++)
            {
                var assetId = Basket.getObjectId(basketItems[i]);
                var lightboxAsset = $('lightbox-preview-panel-content-menu-add-basket-icon_'+assetId);
                if(lightboxAsset != null)
                {
                    Lightbox.changeGridIcon(true,overlayRemoveFromBasketIcon,lightboxAsset);
                    Lightbox.changeGridTitle(lightboxAsset,overlayRemoveFromBasketText);
                    lightboxAsset.onmouseover = function(){
                        MM_swapImage(this.id, '', overlayRemoveFromBasketHover, 1);
                    }
                }
            }
            }catch(e){}
            //
        }
        //
		
	}
	
	
	
	
	
	this.initContentPage = function(basket)
	{
       try{
		var object = this;
		this.showContentPage(basket,
			function()
			{
			 
				$A(document.getElementsByTagName('a')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'basketRemoveIcon'))
						{
							element.onclick = function()
							{
								object.removeItem(object.getBasketId(), object.getItemId(element),
								function()
									{
										object.initContentPage(object.getBasketId());
									}
								);
							}
						}

						if (Element.hasClassName(element, 'basketApplyUsageToAll'))
						{
						  
							element.onclick = function()
							{
								object.applyUsageToAll(object.getBasketId(), object.getItemId(element),
									function()
									{
										object.initContentPage(object.getBasketId());
									}
								);
							}
						}
  
  						if (Element.hasClassName(element, 'basketApplyUsageToSelected'))
						{
						 
							element.onclick = function()
							{
								object.applyUsageToSelected(object.getBasketId(), object.getItemId(element),
									function()
									{
										object.initContentPage(object.getBasketId());
									}
								);
							}
						}                                             
                        
		              if (Element.hasClassName(element, 'basketZoomIcon'))
						{
							element.onclick = function()
							{
								Asset.zoomPopup(object.getObjectId(element));
							}
						}
                        
					}
				);



				$A(document.getElementsByTagName('img')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'basketThumbnail'))
						{
							element.ondblclick = function()
							{
								Asset.zoomPopup(object.getObjectId(element));
							}
						}
					}
				);

				$A(document.getElementsByTagName('select')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'downloadSizeSelector'))
						{
							element.onchange = function()
							{
								object.setDownloadSize(object.getBasketId(), object.getItemId(element), this.value,
									function()
									{
										object.includeItem(object.getBasketId(), object.getItemId(element), '1',
											function()
											{
												object.initContentPage(object.getBasketId());
											}
										);
									}
								);
							}
						}
					}
				);

				$A(document.getElementsByTagName('input')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'includeItem'))
						{
							element.onclick = function()
							{
								var value = (element.checked) ? 1 : 0;
								
								object.includeItem(object.getBasketId(), object.getItemId(element), value,
									function()
									{
										object.initContentPage(object.getBasketId());
									}
								);
							}
						}
					}
				);
				

                

				if($('direct-download-button')) {
					$('direct-download-button').onclick = 
						function()
						{
							object.direct_download();
						}
				}
				if($('dam-download-button')) {
					$('dam-download-button').onclick = 
						function()
						{
							object.dam_download();
						}
				}
				

				
				
				if($('direct-download-button2')) {
					$('direct-download-button2').onclick = 
						function()
						{
							object.direct_download();
						}
				}
				$('basket-empty-button-1').onclick =
					function()
					{
						object.showEmptyWindow(object.getBasketId(),
							function()
							{
								object.empty(object.getBasketId(),
									function()
									{
										object.closeEmptyWindow();
										object.initContentPage(object.getBasketId());
									}
								);
							},
							function()
							{
								object.closeEmptyWindow();
							}
						);
					}

				$('basket-empty-button-2').onclick = $('basket-empty-button-1').onclick;
				
				$('basket-proceed-step-1-button-1').onclick =
					function()
					{
						result = object.checkUsage(
							object.getBasketId(),
							function()
							{
								object.initDeliveryMethodPage();
                                $('topContent').scrollTo();
                                
							},
							function()
							{
					        	object.showContentErrorWindow(
					        		function()
					        		{
					        			object.closeContentErrorWindow();
					        		}
					        	);
							}
						);
					}
                    
					$('basket-proceed-step-1-button-2').onclick = $('basket-proceed-step-1-button-1').onclick;
                    if($('include-all-in-checkout-button')) {
					$('include-all-in-checkout-button').onclick = 
						function()
						{
							object.includeAllInCheckout(object.getBasketId(), 1, 
                                function()
                                {
                                    object.initContentPage(object.getBasketId());
                                }
                            );
						}
                    }
                    
                    if($('include-none-in-checkout-button')) {
					$('include-none-in-checkout-button').onclick = 
						function()
						{
							object.includeAllInCheckout(object.getBasketId(), 0, 
                                function()
                                {
                                    object.initContentPage(object.getBasketId());
                                }
                            );
						}
                    }
			}
		);
        
        }
        catch(err){}
	}
    
    this.includeAllInCheckout = function(basket_id, value, on_complete_action){
        url = '?service=basket&action=include_all_in_checkout&basket='+basket_id+'&value='+value;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
    }

	this.initApplyUsageDetailsForm = function(item)
	{
        var object = this;
        if ($('basket-item-usage-details-validItem_' + item).value == 'true') {
			
			if($('project_title_' + item)){
			$('project_title_' + item).onblur =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};
					
	  		$('project_title_' + item).onchange =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};          
			}
			if($('licence_start_' + item)){
			$('licence_start_' + item).onblur =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};
					
	  		$('licence_start_' + item).onchange =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};          
			}
if($('licence_end_' + item)){
			$('licence_end_' + item).onblur =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};
					
	  		$('licence_end_' + item).onchange =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};          
			}			
					
		
		
		
			$('basket-item-usage-details-container_' + item).onblur =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};
					
	  		$('basket-item-usage-details-container_' + item).onchange =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};          
			if ($('basket-item-usage-details-button_' + item) != null)
			{        
			$('basket-item-usage-details-button_' + item).onclick =
				function()
				{
					object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
						function()
						{
							datePickerController.refresh();
						}
					);
				};
	        }
			if ($('basket-item-usage-details-all-button_' + item) != null)
			{
				$('basket-item-usage-details-all-button_' + item).onclick =
					function()
					{
						if (confirm('Are you sure you want to override existing details?')) {
							object.applyUsageDetailsToSelected(Basket.getBasketId(), item,
								function()
								{
									object.initContentPage(Basket.getBasketId());
								}
							);
						}
					};
			}
			if ($('basket-item-usage-details-selected-button_' + item) != null)
			{
				$('basket-item-usage-details-selected-button_' + item).onclick =
					function()
					{
						object.applyUsageDetailsToSelected(Basket.getBasketId(), item,
							function()
							{
								object.initContentPage(Basket.getBasketId());
							}
						);
					};
			}        
			datePickerController.refresh();        
			if ($('basket-item-usage-details-selected-button_' + item) != null)
			{
				$('basket-item-usage-details-selected-button_' + item).onclick =
					function()
					{
						object.applyUsageDetailsToSelected(Basket.getBasketId(), item,
							function()
							{
								object.initContentPage(Basket.getBasketId());
							}
						);
					};
			}        
		}
		
		if ($('licence_start_' + item) != null)
		{
			$('licence_start_' + item).onchange =
				function()
				{
					if ($('licence_end_' + item) != null) {
						object.updateLicenceEnd(item);
					}
				};
		}        
		if ($('licence_end_' + item) != null)
		{
			$('licence_end_' + item).readOnly = true;
			object.updateLicenceEnd(item);
		}
		
	}
    
    this.updateLicenceEnd = function(item)
	{
		url = '?service=basket&action=get_basket_item_usage_duration&basket=' + Basket.getBasketId() + '&item=' + item;
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
                var period;
                var duration;
                var isUSDate = $('licence_start_' + currBasketItemId).hasClassName('format-d-m-y');
                // can't always get basket item usage details if it's not actually in the basket yet
 
                    // get from select menu instead
                    var durationSelect = $('ctl00_ContentPlaceHolder1_lstDuration');
                    var durationString = durationSelect.options[durationSelect.selectedIndex].text;
                    
                    // determine values
                    period = durationString.match(/(day|week|month|year)/i)[0];
                    duration = durationString.match(/[0-9]{1,}/)[0];
                    if(duration === null || period === null) return;
                    
                    // format
                    period = period.toLowerCase();
                    duration = parseInt(duration);
                
				var currDate = $('licence_start_' + item).value;
				if(currDate==""){
					var dateObj = new Date();
                    if(isUSDate)
                    {
                        currDate = (dateObj.getMonth()+1)+'/'+dateObj.getDate()+'/'+dateObj.getFullYear();
                    }
                    else
                    {
                        currDate = dateObj.getDate()+'/'+(dateObj.getMonth()+1)+'/'+dateObj.getFullYear();
                    }
					
				}
				
				var dateSections = currDate.split('/');
				var year = new Number(dateSections[2]);
				var month = new Number(dateSections[0]);
				var day = new Number(dateSections[1]);
				if ($('licence_start_' + currBasketItemId).hasClassName('format-d-m-y')) {
					month = new Number(dateSections[1]);
					day = new Number(dateSections[0]);
				}
				var dt_obj = new Date(year, month-1, day);
				var timeUTC = Date.UTC(year,month-1,day,0,0,0,0);
                
				switch(period) {
					case 'year':
						//year += parseInt(duration);
						timeUTC+=new Number(duration)*60*60*24*1000*365;
						break;
					case 'month':
						//month += parseInt(duration);
						timeUTC+=new Number(duration)*60*60*24*1000*30;
						break;
					case 'week':
						//day += (parseInt(duration) * 7);
						timeUTC+=new Number(duration)*60*60*24*1000*7;
						break;
					case 'day':
                    
						//day += parseInt(duration);
						timeUTC+=new Number(duration)*60*60*24*1000;
                        
						break;
				}
				//var dt_obj = new Date(year, month-1, day);
				var dt_obj = new Date();
				dt_obj.setTime(timeUTC);			
				year = dt_obj.getFullYear();

				month = dt_obj.getMonth() + 1;
				if (month < 10) {month = '0'+month;}

				day = dt_obj.getDate();
				if (day < 10) {day = '0'+day;}
				
				var newDate = month+'/'+ day+'/'+year;
                

				if ($('licence_start_' + currBasketItemId).hasClassName('format-d-m-y')) {
					newDate = day+'/'+month+'/'+year;
				}
                
				$('licence_end_' + item).value = newDate;
				object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
					function()
					{
						datePickerController.refresh();
					}
				);
			}
		});
	}        

	this.updateLicenceEnd_old = function(item)
	{
		url = '?service=basket&action=get_basket_item_usage_duration&basket=' + Basket.getBasketId() + '&item=' + item;
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;
				var period = xml.getElementsByTagName("period")[0].firstChild.nodeValue;
				var value = xml.getElementsByTagName("period_value")[0].firstChild.nodeValue;
				var currDate = $('licence_start_' + item).value;
				var dateSections = currDate.split('/');
				var year = parseInt(dateSections[2]);
				var month = parseInt(dateSections[0]);
				var day = parseInt(dateSections[1]);
				if ($('licence_start_' + item).hasClassName('format-d-m-y')) {
					month = parseInt(dateSections[1]);
					day = parseInt(dateSections[0]);
				}

				switch(period) {
					case 'year':
						year += parseInt(value);
						break;
					case 'month':
						month += parseInt(value);
						break;
					case 'week':
						day += (parseInt(value) * 7);
						break;
					case 'day':
						day += parseInt(value);
						break;
				}

				var dt_obj = new Date(year, month-1, day);

				year = dt_obj.getFullYear();

				month = dt_obj.getMonth() + 1;
				if (month < 10) {month = '0'+month;}

				day = dt_obj.getDate();
				if (day < 10) {day = '0'+day;}
				
				var newDate = month+'/'+day+'/'+year;

				if ($('licence_start_' + item).hasClassName('format-d-m-y')) {
					newDate = day+'/'+month+'/'+year;
				}
				$('licence_end_' + item).value = newDate;
				object.applyUsageDetails($('basket-item-usage-details-form_' + item), $('basket-item-usage-details-container_' + item), object.getBasketId(), item,
					function()
					{
						datePickerController.refresh();
					}
				);
			}
		});
	}

	this.initDeliveryMethodPage = function()
	{
		var object = this;

		this.showDeliveryMethodForm(
			function()
			{
				for (i = 0; i < $('delivery-method-form').length; i++)
				{
					var element = $('delivery-method-form').delivery_method[i];

					if (typeof element != 'undefined' && element.type == 'radio')
					{
						if (element.value == $('basket-selected-delivery-method-id').value)
						{
							element.checked = true;
						}
					}
				}

				$('basket-content-page-link').onclick =
					function()
					{
						Basket.initContentPage(null);
					}

				$('basket-back-step-2-button-1').onclick =
					function()
					{
						object.initContentPage(null);
					}

				$('basket-back-step-2-button-2').onclick = $('basket-back-step-2-button-1').onclick;

				$('basket-proceed-step-2-button-1').onclick =
					function()
					{
						var delivery_method = null;

						var method_count = $('delivery-method-form').length;

						if (method_count > 1)
						{
							for (i = 0; i < method_count; i++)
							{
								element = $('delivery-method-form').delivery_method[i];

								if (typeof element != 'undefined' && element.type == 'radio')
								{
									if (element.checked)
									{
										delivery_method = element.value;
									}
								}
							}
						}
						else if (method_count == 1)
						{
							element = $('delivery-method-form').delivery_method;

							if (typeof element != 'undefined' && element.type == 'radio')
							{
								if (element.checked)
								{
									delivery_method = element.value;
								}
							}
						}

						result = Basket.saveDeliveryMethod(delivery_method,
							function()
							{
								Basket.showDeliveryDetailForm(
									function()
									{
										object.initDeliveryDetailPage();
                                        $('topContent').scrollTo();
									}
								);
							},
							function()
							{
					        	Basket.showDeliveryMethodErrorWindow(
					        		function()
					        		{
					        			Basket.closeDeliveryMethodErrorWindow();
					        		}
					        	);
							}
						);
					}

				$('basket-proceed-step-2-button-2').onclick = $('basket-proceed-step-2-button-1').onclick;
			}
		);
	}

	this.initDeliveryDetailPage = function()
	{
		var object = this;

		this.showDeliveryDetailForm(
			function()
			{
				$('basket-content-page-link').onclick =
					function()
					{
						object.initContentPage(null);
					}

				$('basket-delivery-method-page-link').onclick =
					function()
					{
						object.initDeliveryMethodPage();
					}

				$('basket-back-step-3-button-1').onclick =
					function()
					{
						object.initDeliveryMethodPage();
					}

				$('basket-back-step-3-button-2').onclick = $('basket-back-step-3-button-1').onclick;



				$('basket-create-billing-address-link').onclick =
					function()
					{
						object.showAddressCreateWindow(
							function()
							{
								result = Basket.createBillingAddress(
									function()
									{
										object.closeAddressCreateWindow();
										object.showBillingAddress();

										$('basket-billing-address-checkbox').checked = false;
									},
									function()
									{
										object.showAddressErrors();
									}
								);
							},
							function()
							{
								object.closeAddressCreateWindow();
							}
						);
					}

				if ($('basket-create-shipping-address-link') != null)
				{
					$('basket-create-shipping-address-link').onclick =
						function()
						{
							object.showAddressCreateWindow(
								function()
								{
									result = Basket.createShippingAddress(
										function()
										{
											object.closeAddressCreateWindow();
											object.showShippingAddress();

											$('basket-shipping-address-checkbox').checked = false;
										},
										function()
										{
											object.showAddressErrors();
										}
									);
								},
								function()
								{
									object.closeAddressCreateWindow();
								}
							);
						}
				}

				$('basket-proceed-step-3-button-1').onclick =
					function()
					{
						var delivery_name;
						var delivery_notes;

						if ($('delivery_name'))
						{
							delivery_name = $('delivery_name').value;
						}

						if ($('delivery_notes'))
						{
							delivery_notes = $('delivery_notes').value;
						}

						result = object.saveDeliveryDetails(delivery_name, delivery_notes,
							function()
							{
								object.initConfirmationPage();
                                $('topContent').scrollTo();
							},
							function()
							{
	        					object.showDeliveryDetailsErrorWindow(
	        						function()
	        						{
	        							object.closeDeliveryDetailsErrorWindow();
	        						}
	        					);
							}
						);
					}

				$('basket-proceed-step-3-button-2').onclick = $('basket-proceed-step-3-button-1').onclick;
			}
		);
	}

	this.direct_download = function() {
		
				var acknowlaged = true;
				
		if (acknowlaged) {
			url = '?service=basket&action=do_direct_download&basket=' + this.getBasketId();
			document.location = url;
		}
	}
	
 
	this.dam_download = function () {
		var assets ='-1';
		$$('.itemCheck').each(function(el){
			if(el.checked){
				var chunks = el.id.split('inCheckout');
				bId = chunks[chunks.length - 1];
				tt = $('zoomIcon_' + bId).up();
				var chunks = tt.id.split('_');
				aId = chunks[chunks.length - 1];
				assets += ',' + aId;
			}
		}
		);
		new Ajax.Request('?service=basket&action=show_dam_download_page&assets='+assets, {method: 'get', asynchronous:true,evalScripts:true,
			onSuccess: function(transport) {
				var tempDiv = new Element('div');
				tempDiv.innerHTML = transport.responseText;
				document.body.appendChild(tempDiv);
			}
		});
		return false;
	}
		
	
	
	this.comp_download = function() {
		
				var acknowlaged = true;
				
		if (acknowlaged) {
			url = '?service=basket&action=do_comp_download&basket=' + this.getBasketId();
			document.location = url;
		}
	}

	this.initConfirmationPage = function()
	{
		var object = this;

		object.showConfirmDetails(
			function()
			{
				$('basket-content-page-link').onclick =
					function()
					{
						object.initContentPage(null);
					}

				$('basket-delivery-method-page-link').onclick =
					function()
					{
						object.initDeliveryMethodPage();
					}

				$('basket-delivery-detail-page-link').onclick =
					function()
					{
						object.initDeliveryDetailPage();
					}

				$('basket-back-step-4-button-1').onclick =
					function()
					{
						object.initDeliveryDetailPage();
					}

				$A(document.getElementsByTagName('img')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'basketThumbnail'))
						{
							element.ondblclick = function()
							{
								Asset.zoomPopup(object.getObjectId(element));
							}
						}
					}
				);

				$A(document.getElementsByTagName('a')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'basketZoomIcon'))
						{
							element.onclick = function()
							{
								Asset.zoomPopup(object.getObjectId(element));
							}
						}
					}
				);

				$('basket-back-step-4-button-2').onclick = $('basket-back-step-4-button-1').onclick;

				$('basket-quote-button-1').onclick =
					function()
					{
						object.showQuoteConfirmationWindow(
							function()
							{
								object.closeQuoteConfirmationWindow();
								object.doOrderQuote(
									function()
									{
										object.showQuoteCompletedPage();
									}
								);
							},
							function()
							{
								object.closeQuoteConfirmationWindow();
							}
						);
					}

					$('basket-quote-button-2').onclick = $('basket-quote-button-1').onclick;

				$('basket-invoice-button-1').onclick =
					function()
					{
						object.showInvoiceConfirmationWindow(
							function()
							{
								object.closeInvoiceConfirmationWindow();

								result = object.doOrderInvoice(
									function()
									{
										object.showInvoiceCompletedPage();
									},
									function()
									{
										object.showCreditRefusedWarningWindow(
											function()
	        								{
	        									object.closeCreditRefusedWarningWindow();
	        								}
	        							);
									},
									function()
									{
										object.showCreditCheckErrorWindow(
											function()
	        								{
	        									object.closeCreditCheckErrorWindow();
	        								}
	        							);
									}
								);
							},
							function()
							{
								object.closeInvoiceConfirmationWindow();
							}
						);

					}

				$('basket-invoice-button-2').onclick = $('basket-invoice-button-1').onclick;
			}
		)
	}

	this.initPrintOptionsWindow = function()
	{
		$('layout-selector').onchange =
			function()
			{
				var parameters = this.value.split('|');
				$('layout-image').src = parameters[1];
			}
		$('layout-selector').onchange();
	}

	this.initOrderPage = function(page)
	{
		var object = this;
        try{
		Basket.showOrderList(page,
			function()
			{
				$A(document.getElementsByTagName('input')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'orderDownloadButton'))
						{
							element.onclick = function()
							{
								url = '?service=basket&action=do_download&order=' + object.getOrderId(element);

								document.location = url;
							}
						}

						if (Element.hasClassName(element, 'basketFTPUploadButton'))
						{
							element.onclick = function()
							{
								result = object.checkPreviousFTPUploads(
									function()
									{
										object.showFTPUploadWindow(object.getOrderId(element),
											function()
											{
												result = object.doFTPUpload(
													function()
													{
														object.closeFTPUploadWindow();

								                        object.showFTPUploadStatusWindow(object.getOrderId(element),
								                            function()
								                            {
								                                object.closeFTPUploadStatusWindow();
								                            }
								                        );
													},
													function()
													{
														object.showFTPUploadFormErrors();
													}
												);
											},
											function()
											{
												object.closeFTPUploadWindow();
											}
										);
									},
									function()
									{
	        							object.showFTPUploadWarningWindow(
	        								function()
	        								{
	        									object.closeFTPUploadWarningWindow();
	        								}
	        							);
									}
								);
							}
						}
					}
				);

				$A(document.getElementsByTagName('a')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'orderItemsButton'))
						{
							element.onclick = function()
							{
								object.showOrderItemWindow(object.getOrderId(element),
									function()
									{
										object.closeOrderItemWindow();
									}
								);
							}
						}

						if (Element.hasClassName(element, 'basketFTPStatusLink'))
						{
							element.onclick = function()
							{
								object.showFTPUploadStatusWindow(object.getOrderId(element),
        							function()
        							{
        								object.closeFTPUploadStatusWindow();
        							}
        						);
        					}
        				}
					}
				);
			}
		);
        }
                catch(err){}
	}

	this.initQuotePage = function(page)
	{
		var object = this;
        try{
		Basket.showQuoteList(page,
			function()
			{
				$A(document.getElementsByTagName('a')).each(
					function(element)
					{
						if (Element.hasClassName(element, 'quoteItemsButton'))
						{
							element.onclick = function()
							{
								object.showQuoteItemWindow(object.getQuoteId(element),
									function()
									{
										object.closeQuoteItemWindow();
									}
								);
							}
						}
					}
				);
			}
		);
        }
                catch(err){}
	}

	// *** METHODS ***

	this.setLanguage = function(language)
	{
		this.language = language;
	}

	this.resetSeletor = function()
	{
		if($('basket-preview-panel-selector')){
        $('basket-preview-panel-selector').selectedIndex = 0;
		$('basket-preview-panel-selector').onchange();
        }
	}

	this.resetActionSeletor = function()
	{
		$('basket-preview-panel-action-selector').selectedIndex = 0;
	}

	this.getBasketId = function()
	{
		try{
			x = $('basket-selected-id').value;
		}catch(e){
			x =-1;
		}
		return x;
	}

	this.getItemId = function(element)
	{
		var chunks = element.id.split('_');

		return chunks[chunks.length - 3];
	}

	this.getItemType = function(element)
	{
		var chunks = element.id.split('_');

		return chunks[chunks.length - 2];
	}

	this.getObjectId = function(element)
	{
		var objectId = 0;
		if (element.getAttribute('assetid'))
		{
			objectId = element.getAttribute('assetid');
		}
		else
		{
			var chunks = element.id.split('_');
			objectId = chunks[chunks.length - 1];
		}
		return objectId;
	}

	this.getOrderId = function(element)
	{
		var chunks = element.id.split('_');

		return chunks[chunks.length - 1];
	}

	this.getQuoteId = function(element)
	{
		var chunks = element.id.split('_');

		return chunks[chunks.length - 1];
	}

	this.getSequence = function()
	{
		var sequence_element = document.getElementsByName('basket-preview-panel-item-sequence');

		for (var i = 0; i < sequence_element.length; i++)
		{
			if (sequence_element[i].checked)
			{
				return sequence_element[i].value;
			}
		}

		return null;
	}

	this.isPreviewSelected = function()
	{
		return this.previewSelected;
	}

	this.show = function()
	{
		this.previewSelected = true;

		$('basket-preview-panel').style.display = '';
        if(getCookie('maximized')==1) {
		  this.maximize();
         }
		else {
		  this.minimize();
        }
	}

	this.hide = function()
	{
		this.previewSelected = false;

		if($('basket-preview-panel')) {$('basket-preview-panel').style.display = 'none';}
        //$('pull-tab').style.display = 'none';
	}

	this.SliderEnabled=false;
	this.enableSlider = function(value)
	{
        Lightbox.enableSlider(value);
     
 }
 this.SliderTT ='';
 this.Slider=''; 

	this.minimize = function(on_complete_action)
	{
        this.minimized = true;
		$('basket-preview-panel-content').style.display = 'none';
		$('basket-container').style.height = '30px';
		//$('pull-tab').style.bottom = '-110px';
		//$('pull-tab').style.top = '';
        $('pull-tab').style.backgroundPosition = 'left';
		$('basket-minimize').style.display = 'none';
		$('basket-maximize').style.display = '';
		$('pull-tab').style.display = 'none';
        
        // add minimized classes
        
        if($('basket-container'))
        {
            $('lightbox-container').addClassName('minimized');
            $('lightbox-container').removeClassName('maximized');
        }
            $('basket-container').addClassName('minimized');
            $('basket-container').removeClassName('maximized');
        
        if($('similars-container'))
        {
            $('similars-container').addClassName('minimized');
            $('similars-container').removeClassName('maximized');
        }

		url = '?service=user&action=do_collapse_container';

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	   setCookie('maximized','0','31');
    }

	this.maximize = function(on_complete_action)
	{
	   this.minimized = false;
	   var delta;
       var myHeight = 122;
	   if(CookieHandler.getCookie('delta')){
                delta = CookieHandler.getCookie('delta');
                delta = parseInt(delta);
       } else {
            delta = 140-myHeight; 
       }
		$('basket-preview-panel-content').style.display = '';
		$('basket-container').style.height = myHeight + delta + 'px';
		//$('pull-tab').style.bottom = '0px';
		//$('pull-tab').style.top = '';
	
        $('pull-tab').style.backgroundPosition = 'center center';
		$('basket-maximize').style.display = 'none';
		$('basket-minimize').style.display = '';
		$('pull-tab').style.display = 'block';
        $('basket-container').addClassName('maximized');
        $('basket-container').removeClassName('minimized');

		url = '?service=user&action=do_expand_container';

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	   setCookie('maximized','1','31');
       this.enableSlider();
    }
    
    this.minimized = null;
    
    this.isMinimized = function()
    {
        return (this.minimized === true);
    }
    
    this.isMaximized = function()
    {
        return (this.minimized === false);
    }

	this.create = function(name, on_success_action)
	{
		url = '?service=basket&action=do_create&name=' + encodeURIComponent(name);

		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "null")
				{
					alert("Please enter a basket name");
				}
				else
				{
					on_success_action(result);
				}

				return result;
			}
		});
	}

	this.rename = function(basket, name, on_complete_action)
	{
		url = '?service=basket&action=do_rename&basket=' + basket + '&name=' + encodeURIComponent(name);

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this.note = function(basket, name, on_complete_action)
	{
		url = '?service=basket&action=do_notes&basket=' + basket + '&note=' + encodeURIComponent(name);

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this._delete = function(basket, on_complete_action)
	{
		url = '?service=basket&action=do_delete&basket=' + basket;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});

        this.resetSeletor();
	}

	this.addAsset = function(basket, asset, sequence, on_complete_action, forceAdd)
	{
	   // New: if forceAdd is true, the asset will always be added (duplicate if necessary). [cb]
       // Otherwise it is removed.
       
		url = '?service=basket&action=do_add_asset&basket=' + basket + '&asset=' + asset + '&sequence=' + sequence;
        
        if(forceAdd===true)
        {
            url += '&forceAdd=true';   
        }
		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	}

	this.addFeature = function(basket, feature, sequence, on_complete_action)
	{
		url = '?service=basket&action=do_add_feature&basket=' + basket + '&feature=' + feature + '&sequence=' + sequence;

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	}

	this.addCd = function(basket, cd, sequence, on_complete_action)
	{
		url = '?service=basket&action=do_add_cd&basket=' + basket + '&cd=' + cd + '&sequence=' + sequence;

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	}

	this.removeItem = function(basket, item, on_complete_action)
	{
		url = '?service=basket&action=do_remove_item&basket=' + basket + '&item=' + item;

		new Ajax.Request(url, {method: 'get', asynchronous:false, onComplete: on_complete_action});
	}

	this.duplicateAsset = function(basket, item_list, on_complete_action)
	{
		url = '?service=basket&action=do_duplicate_assets&basket=' + basket + '&item_list=' + item_list;

		new Ajax.Request(url, {method: 'get', asynchronous:false, onComplete: on_complete_action});
	}



	this.removeAssets = function(basket, assets, on_complete_action)
	{
		for (var i = 0; i < assets.length; i++)
		{
			object.removeItem(basket, assets[i], false);
		}
		
		if (on_complete_action) 
		{
			on_complete_action();
		}
	}

	this.empty = function(basket, on_complete_action)
	{
		url = '?service=basket&action=do_empty&basket=' + basket;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this.reSortItems = function(basket, on_complete_action)
	{
		params = Sortable.serialize('basket-preview-panel-content');

		url = '?service=basket&action=do_resort_items&basket=' + basket;

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this.duplicate = function(basket, name, on_success_action)
	{
		url = '?service=basket&action=do_duplicate&basket=' + basket + '&name=' + encodeURIComponent(name);

		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "null")
				{
					alert("Please enter a basket name");
				}
				else
				{
					on_success_action(result);
				}

				return result;
			}
		});
	}

	this.showContentPage = function(basket, on_complete_action)
	{
		if(basket){
            url = '?service=basket&action=show_content&language='+this.language+'&basket=' + basket;
        }else{
            url = '?service=basket&action=show_content&language='+this.language;
            
        }
		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}
	
	this.showDirectPaymentPage = function(alias,on_complete_action)
	{
		url = '?service=basket&action=show_direct_payment_page&language=' + this.language + '&alias=' + alias;
		

		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}
	
	this.doDirectPayment = function(alias,on_complete_action)
	{
		url = '?service=basket&action=do_direct_payment_transaction&alias=' + alias;
		data = $('directPaymentForm').serialize(true);
		new Ajax.Updater('mainContent', url, {method: 'post',parameters: data, asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}


	this.applyUsage = function(basket, item, usage_code, ms_menus, pack_code, ps_menus, on_complete_action)
	{
		var basket = basket;
		var item = item;
		var language = this.language;
		url = '?service=basket&action=do_apply_usage&basket=' + basket + '&item=' + item + '&usage_code=' + usage_code + '&ms_menus=' + ms_menus + '&pack_code=' + pack_code + '&ps_menus=' + ps_menus;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
				
			},
			onComplete:on_complete_action
		});
	}
	this.applyUsageSelected = function(basket, item, usage_code, ms_menus, pack_code, ps_menus, on_complete_action)
	{
		url = '?service=basket&action=do_apply_usage_selected&basket=' + basket + '&item=' + item + '&usage_code=' + usage_code + '&ms_menus=' + ms_menus + '&pack_code=' + pack_code + '&ps_menus=' + ps_menus;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}
	this.applyUsageToAll = function(basket, item, on_complete_action)
	{
	   this.applyUsageDetails('basket-item-usage-details-form_'+item,'basket-item-usage-details-container_'+item,basket,item);
		url = '?service=basket&action=do_apply_usage_to_all&basket=' + basket + '&item=' + item;

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
	}
	this.applyUsageToSelected = function(basket, item, on_complete_action)
	{
	   this.applyUsageDetails('basket-item-usage-details-form_'+item,'basket-item-usage-details-container_'+item,basket,item);
		url = '?service=basket&action=do_apply_usage_to_selected&basket=' + basket + '&item=' + item;

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
	}
	this.applyUsageDetails = function(form, container, basket, item, on_complete_action)
	{
		params = Form.serialize(form);
		url = '?service=basket&action=do_apply_usage_details&language=' + this.language + '&basket=' + basket + '&item=' + item;

		new Ajax.Updater(container, url, {method: 'post', asynchronous: true, evalScripts:true, parameters: params, onComplete: on_complete_action});
	}

	this.applyUsageDetailsToAll = function(basket, item, on_complete_action)
	{
		
        this.applyUsageDetails('basket-item-usage-details-form_'+item,'basket-item-usage-details-container_'+item,basket,item);
        url = '?service=basket&action=do_apply_usage_details_to_all&basket=' + basket + '&item=' + item;
		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
    }
	this.applyUsageDetailsToSelected = function(basket, item, on_complete_action)
	{
        var temp ='-1';
        $A(document.getElementsByClassName("itemCheck")).each(function(el){
           if(el.checked) {
                temp=temp + ',' +el.value;
           }
        });
        url = '?service=basket&action=do_apply_usage_details_to_all&basket=' + basket + '&item=' + item + '&items=' + temp;

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
	}
	this.applyCoupon = function(code, on_success_action, on_failure_action)
	{
		url = '?service=basket&action=do_apply_coupon&code=' + code;

		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.setDownloadSize = function(basket, item, download_size, on_complete_action)
	{
		var basket = basket;
		var item = item;
		var language = this.language;
		
		url = '?service=basket&action=do_set_download_size&basket=' + basket + '&item=' + item + '&download_size=' + download_size;
		new Ajax.Request(url, {method: 'get', asynchronous:true, 
			onSuccess: function(transport)
			{
				
			},
			onComplete:on_complete_action});
	}

	this.includeItem = function(basket, item, value, on_complete_action)
	{
		url = '?service=basket&action=do_include_item&basket=' + basket + '&item=' + item + '&value=' + value;
		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
	}

	this.checkUsage = function(basket, on_success_action, on_failure_action)
	{
		url = '?service=basket&action=do_check_usage&basket=' + basket;

		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					//on_success_action();
                    on_failure_action();
				}

				return result;
			}
		});
	}

	this.showPreviewPanel = function(basket, on_complete_action)
	{
		url = '?service=basket&language='+this.language+'&action=show_preview_panel&basket=' + basket + '&sequence=' + Basket.getSequence();

		new Ajax.Updater('basket-preview-panel', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.hidePreviewPanel = function()
	{
		$('basket-preview-panel').innerHTML = '';
	}

	this.changeGridIcon = function(src, el)
	{
		var src=src;
			if (browser.isIE && browser.version == 6) {
				img = new Image();
				img.id = el.id;
				img.src = src;
				img.oSrc = src;
				el.replaceNode(img);
			} else {
                el.src = src;
                el.oSrc = src;
			}
			
		 

  	}
	this.changeGridTitle = function(el, title)
	{
 
                el.title = title;
 
	}
	this.changePreviewIcon = function(src,el)
	{
		var src=src;
 
			if (browser.isIE && browser.version == 6) {
				img = new Image();
				img.id = el.id;
				img.src = src;
				el.replaceNode(img);
			} else {
                el.src = src;
			}
  
  	}

	this.showCreateWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_create_window&language=' + this.language;

		new Ajax.Updater('basketCreateWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketCreateWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeCreateWindow = function()
	{
        		hideBox('basketCreateWindow');
	}

	this.showRenameWindow = function(basket, on_OK_button_action, on_CANCEL_button_action)
	{
 		url = '?service=basket&action=show_rename_window&language=' + this.language + '&basket=' + basket;

		new Ajax.Updater('basketRenameWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketRenameWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}
	this.showNotesWindow = function(basket, on_OK_button_action, on_CANCEL_button_action)
	{
 		url = '?service=basket&action=show_notes_window&language=' + this.language + '&basket=' + basket;

		new Ajax.Updater('basketRenameWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketRenameWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}
	this.closeRenameWindow = function()
	{
		hideBox('basketRenameWindow');
	}
	this.closeNotesWindow = function()
	{
		hideBox('basketRenameWindow');
	}
	this.showDeleteWindow = function(basket, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_delete_window&language=' + this.language + '&basket=' + basket;

		new Ajax.Updater('basketDeleteWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketDeleteWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeDeleteWindow = function()
	{
	   hideBox('basketDeleteWindow');

	}

	this.showEmptyWindow = function(basket, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_empty_window&language=' + this.language + '&basket=' + basket;

		new Ajax.Updater('basketEmptyWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketEmptyWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeEmptyWindow = function()
	{
	      hideBox('basketEmptyWindow');
	}

	this.showDuplicateWindow = function(basket, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_duplicate_window&language=' + this.language + '&basket=' + basket;

		new Ajax.Updater('basketDuplicateWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketDuplicateWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeDuplicateWindow = function()
	{
	   hideBox('basketDuplicateWindow');

	}

	this.showPrintOptionsWindow = function(on_complete_action, on_PRINT_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_print_options_window&language=' + this.language;

		new Ajax.Updater('basketPrintOptionsWindow', url, {method: 'get', onComplete: function() { on_complete_action(); showBox('basketPrintOptionsWindow', on_PRINT_button_action, on_CANCEL_button_action); }, asynchronous:true, evalScripts:true});
	}

	this.closePrintOptionsWindow = function()
	{
	   	   hideBox('basketPrintOptionsWindow');

	}

	this.showPrintPage = function(basket, print_size)
	{
		window.open('?service=basket&action=show_print_page&language='+Basket.language+'&basket=' + basket + '&print_size=' + print_size, 'basketPrintWindow', 'status=0, toolbar=0, scrollbars=yes');
	}

	this.showUsageDetailsForm = function(container, basket, item, on_complete_action)
	{
		url = '?service=basket&action=show_item_usage_details_form&language=' + this.language + '&basket=' + basket + '&item=' + item;

		new Ajax.Updater(container, url, {method: 'get', asynchronous:true, evalScripts:true, onComplete: function() {if(on_complete_action){on_complete_action();} datePickerController.create();

	if($('inCheckout' + item).checked == true) {
		if($('project_title_' + item).value == ''){
			$('labelproject_title' + item).addClassName('error');
		}
		if($('licence_start_' + item).value == ''){
			$('licence_start_' + item).addClassName('error');		
		}
	}		
		
		
		}});
	}

	this.showBasketItemUsageDetails = function(container, basket, item, on_complete_action)
	{
		url = '?service=basket&action=show_basket_item_usage_details&language=' + this.language + '&basket=' + basket + '&item=' + item;
		new Ajax.Updater(container, url, {method: 'get', asynchronous:true, evalScripts:true, onComplete: on_complete_action});
	}

	this.showContentErrorWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_content_error_window&language=' + this.language;

		new Ajax.Updater('basketSpecifyUsageWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketSpecifyUsageWindow', on_OK_button_action);
			}
		});
	}

	this.closeContentErrorWindow = function()
	{
	   	   	   hideBox('basketSpecifyUsageWindow');

	}

	this.showCouponValidWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_coupon_valid_window&language=' + this.language;

		new Ajax.Updater('basketCouponWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketCouponWarningWindow', on_OK_button_action);
			}
		});
	}

	this.closeCouponValidWindow = function()
	{
	   	   	   	   hideBox('basketCouponWarningWindow');
	}

	this.showCouponInvalidWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_coupon_invalid_window&language=' + this.language;

		new Ajax.Updater('basketCouponWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketCouponWarningWindow', on_OK_button_action);
			}
		});
	}

	this.closeCouponInvalidWindow = function()
	{
	   hideBox('basketCouponWarningWindow');
	}

	/* DELIVERY METHOD */

	this.showDeliveryMethodForm = function(on_complete_action)
	{
		url = '?service=basket&action=show_delivery_method_form&language=' + this.language;

		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.saveDeliveryMethod = function(delivery_method, on_success_action, on_failure_action)
	{
		var params = null;

		if (delivery_method != null)
		{
			params = 'delivery_method=' + delivery_method;
		}

		url = '?service=basket&action=do_save_delivery_method';

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters:params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.showDeliveryMethodErrorWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_delivery_method_error_window&language=' + this.language;

		new Ajax.Updater('basketDeliveryMethodErrorWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketDeliveryMethodErrorWindow', on_OK_button_action);
			}
		});
	}

	this.closeDeliveryMethodErrorWindow = function()
	{
	   hideBox('basketDeliveryMethodErrorWindow');
	}

	/* END: DELIVERY METHOD */

	/* DELIVERY DETAILS */

	this.showDeliveryDetailForm = function(on_complete_action)
	{
		url = '?service=basket&action=show_delivery_detail_form&language=' + this.language;

		new Ajax.Updater('delDetails', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.cloneBillingAddress = function(on_complete_action)
	{
		url = '?service=basket&action=do_clone_billing_address';

		new Ajax.Updater('billingAddress', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.clearBillingAddress = function(on_complete_action)
	{
		url = '?service=basket&action=do_clear_billing_address';

		new Ajax.Updater('billingAddress', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.showBillingAddress = function()
	{
		url = '?service=basket&action=show_billing_address&language=' + this.language;

		new Ajax.Updater('billingAddress', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	this.showAddressCreateWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_address_create_window&language=' + this.language;

		new Ajax.Updater('basketAddressCreateWindow', url, {method: 'get',  asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketAddressCreateWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeAddressCreateWindow = function()
	{
	   hideBox('basketAddressCreateWindow');

	}

	this.createBillingAddress = function(on_success_action, on_failure_action)
	{
		params = Form.serialize('basketAddressCreateWindowForm');

		url = '?service=basket&action=do_create_billing_address&language=' + this.language;

		new Ajax.Request(url, {method: 'post', asynchronous: true, parameters: params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.showAddressErrors = function()
	{
		url = '?service=basket&action=show_address_errors&language=' + this.language;

		new Ajax.Updater('basketAddressCreateErrors', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	this.cloneShippingAddress = function(on_complete_action)
	{
		url = '?service=basket&action=do_clone_shipping_address';

		new Ajax.Updater('shippingAddress', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.clearShippingAddress = function(on_complete_action)
	{
		url = '?service=basket&action=do_clear_shipping_address';

		new Ajax.Updater('shippingAddress', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.showShippingAddress = function()
	{
		url = '?service=basket&action=show_shipping_address&language=' + this.language;

		new Ajax.Updater('shippingAddress', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	this.createShippingAddress = function(on_success_action, on_failure_action)
	{
		params = Form.serialize('basketAddressCreateWindowForm');

		url = '?service=basket&action=do_create_shipping_address&language=' + this.language;

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.saveDeliveryDetails = function(delivery_name, delivery_notes, on_success_action, on_failure_action)
	{
		var params = '';

		if (delivery_name != null)
		{
			params += '&delivery_name=' + encodeURIComponent(delivery_name);
		}

		if (delivery_notes != null)
		{
			params += '&delivery_notes=' + encodeURIComponent(delivery_notes);
		}

		url = '?service=basket&action=do_save_delivery_details';

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.showDeliveryDetailsErrorWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_delivery_details_error_window&language=' + this.language;

		new Ajax.Updater('basketDeliveryDetailsErrorWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketDeliveryDetailsErrorWindow', on_OK_button_action);
			}
		});
	}

	this.closeDeliveryDetailsErrorWindow = function()
	{
	   	   hideBox('basketDeliveryDetailsErrorWindow');
	}

	/* END: DELIVERY DETAILS */

	/* CONFIRM DETAILS */

	this.showConfirmDetails = function(on_complete_action)
	{
		url = '?service=basket&action=show_confirm_details&language=' + this.language;

		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.doOrderQuote = function(on_complete_action)
	{
		url = '?service=basket&action=do_order_quote';

		new Ajax.Request(url, {method: 'post', asynchronous: true, onComplete:on_complete_action});
	}

	this.showQuoteConfirmationWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_quote_confirmation_window&language=' + this.language;

		new Ajax.Updater('basketQuoteConfirmationWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketQuoteConfirmationWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeQuoteConfirmationWindow = function()
	{
	   hideBox('basketQuoteConfirmationWindow');
	}

	this.showQuoteCompletedPage = function()
	{
		url = '?service=basket&action=show_quote_completed_page';

		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	this.doOrderInvoice = function(on_success_action, on_failure_action, on_error_action)
	{
		url = '?service=basket&action=do_order_invoice';

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}
				else if (result == "cc_error")
				{
					on_error_action();
				}

				return result;
			}
		});
	}

	this.showInvoiceConfirmationWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=basket&action=show_invoice_confirmation_window&language=' + this.language;

		new Ajax.Updater('basketInvoiceConfirmationWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketInvoiceConfirmationWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeInvoiceConfirmationWindow = function()
	{
	   hideBox('basketInvoiceConfirmationWindow');
	}

	this.showCreditRefusedWarningWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_credit_refused_warning_window&language=' + this.language;

		new Ajax.Updater('basketCreditRefusedWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketCreditRefusedWarningWindow', on_OK_button_action);
			}
		});
	}

	this.closeCreditRefusedWarningWindow = function()
	{
	   hideBox('basketCreditRefusedWarningWindow');
	}

	this.showCreditCheckErrorWindow = function(on_OK_button_action)
	{
		url = '?service=basket&action=show_credit_check_error_window&language=' + this.language;

		new Ajax.Updater('basketCreditCheckErrorWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketCreditCheckErrorWindow', on_OK_button_action);
			}
		});
	}

	this.closeCreditCheckErrorWindow = function()
	{
	   hideBox('basketCreditCheckErrorWindow');
	}

	this.showInvoiceCompletedPage = function()
	{
		url = '?service=basket&action=show_invoice_completed_page&language='+this.language;

		new Ajax.Updater('mainContent', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	/* END: CONFIRM DETAILS */

	/* ORDERS PAGE */

	this.showOrderList = function(page, on_complete_action)
	{
		url = '?service=basket&action=show_order_list&language=' + this.language + '&page=' + page;

		new Ajax.Updater('order_list', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.showOrderItemWindow = function(order, on_OK_button_action)
	{
        showBox('basketOrderItemWindow');
		url = '?service=basket&action=show_order_item_window&language=' + this.language + '&order=' + order;

		new Ajax.Updater('basketOrderItemWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketOrderItemWindow', on_OK_button_action,null,null,true);
			}
		});
	}
	this.showOrderItemWindow2 = function(order, on_OK_button_action)
	{
		$('basketOrderItemWindow').style.display = '';

		url = '?inv=yes&service=basket&action=show_order_item_window&language=' + this.language + '&order=' + order;

		new Ajax.Updater('basketOrderItemWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketOrderItemWindow', on_OK_button_action);
			}
		});
	}

	this.showOrderItemWindow2Inv = function(order, on_OK_button_action)
	{
		$('basketOrderItemWindow').style.display = '';

		url = '?inv=yes&service=basket&action=show_order_item_window&language=' + this.language + '&invoice=' + order;

		new Ajax.Updater('basketOrderItemWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketOrderItemWindow', on_OK_button_action);
			}
		});
	}
	
	
	
	
	this.closeOrderItemWindow = function()
	{
	      hideBox('basketOrderItemWindow');

	}

	this.showOrderItemUsageDetails = function(container, item, on_complete_action)
	{
		url = '?service=basket&action=show_order_item_usage_details&language=' + this.language + '&item=' + item;

		new Ajax.Updater(container, url, {method: 'get', asynchronous:true, evalScripts:true, onComplete: on_complete_action});
	}

	/* ORDERS PAGE */

	/* QUOTES PAGE */

	this.showQuoteList = function(page, on_complete_action)
	{
		url = '?service=basket&action=show_quote_list&language=' + this.language + '&page=' + page;

		new Ajax.Updater('quote_list', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	this.showQuoteItemWindow = function(quote, on_OK_button_action)
	{
		$('basketQuoteItemWindow').style.display = '';

		url = '?service=basket&action=show_quote_item_window&language=' + this.language + '&quote=' + quote;

		new Ajax.Updater('basketQuoteItemWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketQuoteItemWindow', on_OK_button_action);
			}
		});
	}

	this.closeQuoteItemWindow = function()
	{
	   	      hideBox('basketQuoteItemWindow');
	}

	this.showQuoteItemUsageDetails = function(container, item, on_complete_action)
	{
		url = '?service=basket&action=show_quote_item_usage_details&language=' + this.language + '&item=' + item;

		new Ajax.Updater(container, url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:on_complete_action});
	}

	/* END: QUOTES PAGE */

	/* FTP UPLOAD */

	this.showFTPUploadWindow = function(order, on_OK_button_click, on_CANCEL_button_click)
	{
		url = '?service=basket&action=show_ftp_upload_window&language=' + this.language + '&order=' + order;

		new Ajax.Updater('basketFTPUploadWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketFTPUploadWindow', on_OK_button_click, on_CANCEL_button_click);
			}
		});
	}

	this.closeFTPUploadWindow = function()
	{
	   hideBox('basketFTPUploadWindow');
	}

	this.doFTPUpload = function(on_success_action, on_failure_action)
	{
		params = Form.serialize('basketFTPUploadWindowForm');

		url = '?service=basket&action=do_ftp_upload&language=' + this.language;

		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.showFTPUploadFormErrors = function()
	{
		url = '?service=basket&action=show_ftp_upload_form_errors&language=' + this.language;

		new Ajax.Updater('basketFTPUploadFormErrors', url, {method: 'get', asynchronous:true, evalScripts:true});
	}

	this.showFTPUploadStatusWindow = function(order, on_CLOSE_button_click)
	{
		$('basketFTPUploadStatusWindow').style.display = '';

		url = '?service=basket&action=show_ftp_upload_status_window&language=' + this.language + '&order=' + order;

		new Ajax.Updater('basketFTPUploadStatusWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketFTPUploadStatusWindow', on_CLOSE_button_click);
			}
		});
	}

	this.closeFTPUploadStatusWindow = function()
	{
	   hideBox('basketFTPUploadStatusWindow');
	}

	this.checkPreviousFTPUploads = function(on_success_action, on_failure_action)
	{
		url = '?service=basket&action=do_check_previous_ftp_uploads';

		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}

				return result;
			}
		});
	}

	this.showFTPUploadWarningWindow = function(on_OK_button_click)
	{
		url = '?service=basket&action=show_ftp_upload_warning_window&language=' + this.language;

		new Ajax.Updater('basketFTPUploadWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('basketFTPUploadWarningWindow', on_OK_button_click);
			}
		});
	}

	this.closeFTPUploadWarningWindow = function()
	{
	   hideBox('basketFTPUploadWarningWindow');
	}
	
	this.showBasketPage = function(basket)
    {
    	document.location = '?service=basket&action=show_basket_page&language=' + this.language + '&basket=' + basket; 
    }

	

	/* END: FTP UPLOAD */

}

function ZoomPrice()
{    
    this.applyItemUsage = function(item, usage_code, ms_menus, pack_code, ps_menus, on_complete_action) 
	{
	   var mainWindow = Basket.getMainWindow();
		//if($('basket_id')) {
			Basket.applyUsage(mainWindow.Basket.getBasketId(), item, usage_code, ms_menus);
		//}
		//if($('lightbox_id')) {
		//	Lightbox.applyItemUsage($('lightbox_id').value, item, usage_code, ms_menus);
		//}
		$('price_item').value = item;
		$('price_usage_code').value = usage_code;
		$('price_ms_menus').value = ms_menus;
		var url = "?service=asset&action=do_calculate_price&usage_code="+usage_code;
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function(transport)
			{
				xml = transport.responseXML.documentElement;

				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				$('price_message').innerHTML = " ("+result+")";
			},			
			onComplete:on_complete_action
		});
	}
}	

function ItemPrice(addToBasketAlert, addToLightboxAlert)
{
    try{
	this.applyItemUsage = function(item, usage_code, ms_menus, pack_code, ps_menus, on_complete_action)
	{
		
		if ($('basket-preview-panel-content') && $('lightbox-preview-panel-content')) {
			var inBasket = false;
            var done = false;
			$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
				function(element)
				{
					if (Element.hasClassName (element, 'thumbnail'))
					{
						if(Basket.getObjectId(element) == item) {
						  if(done==false){
							Basket.applyUsage(Basket.getBasketId(), Basket.getItemId(element), usage_code, ms_menus, pack_code, ps_menus, 
								function()
								{
									Basket.initPreviewPanel(Basket.getBasketId(),function(){
									   if(on_complete_action) on_complete_action();
                                    });
                                    
								}
							);
							inBasket = true;
                            done=true;
                            }
						}
					}
				}
			);

			var inLightbox = false;
			$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
				function(element)
				{
					if (Element.hasClassName (element, 'thumbnail'))
					{
						if(Lightbox.getObjectId(element) == item) {
							Lightbox.applyItemUsage(Lightbox.getLightboxId(), item, usage_code, ms_menus, pack_code, ps_menus,
								function()
								{
									Lightbox.initPreviewPanel(Lightbox.getLightboxId(),function()
                                    {
                                        if(on_complete_action) on_complete_action();   
                                    });
								}
							);
							inLightbox = true;
						}
					}
				}
			);
		}
		
	}
	this.getBasketItemId = function(item) 
	{
		var itemId = -1;
		if ($('basket-preview-panel-content')) {
			$A($('basket-preview-panel-content').getElementsByTagName('img')).each(
				function(element)
				{
					if (Element.hasClassName (element, 'thumbnail'))
					{
						if(Basket.getObjectId(element) == item) {
							itemId = Basket.getItemId(element);
						}
					}
				}
			);
		}
		return itemId;
    }
    }
    catch(err){}
}	

var formResults= {};
var ddderror = false;
function doDamDownload() {
ddderror=false;
formResults.mainForm={};
	$$(".plist").each(function(el){
		formResults.mainForm["" + el.name + "" ]=el.value;
	});
	formResults.assets={};
	i=0;
	$$(".asset").each(function(divHolder){
		bits = divHolder.id.split('_');
		record = 'a' + i;
		i++;
		formResults.assets[record]={};
		formResults.assets[record]['assetId'] = bits[1];
		
		sizeId = $('size_'+bits[1]).value;
		formResults.assets[record]['sizeId']=sizeId;


		$$('.data_' + bits[1]).each(function(elm){
			if(ddderror!=true){
				t=elm.id.split('_');
				t.splice(t.length-1,1)
				t=t.join('_');
				if($(elm).hasClassName('required')){
				if(elm.value == ''){
					alert('Please complete all required fields');
					ddderror=true;
					return false;
					
				}
				}
				
			formResults.assets[record][t]=elm.value;
			}
		}
		
		);
		
	
	
	});

if(ddderror!=true){
window.location = '?service=basket&action=do_direct_download&type=dam&data='+encode64(Object.toJSON(formResults));
$$('.blackout').each(function(el){el.style.display='none';});$$('.damDownload').each(function(el){el.innerHTML='';el.style.display='none';});
}
}

 

  var keyStr = "ABCDEFGHIJKLMNOP" +
               "QRSTUVWXYZabcdef" +
               "ghijklmnopqrstuv" +
               "wxyz0123456789+/" +
               "=";

  function encode64(input) {
     input = escape(input);
     var output = "";
     var chr1, chr2, chr3 = "";
     var enc1, enc2, enc3, enc4 = "";
     var i = 0;

     do {
        chr1 = input.charCodeAt(i++);
        chr2 = input.charCodeAt(i++);
        chr3 = input.charCodeAt(i++);

        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;

        if (isNaN(chr2)) {
           enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
           enc4 = 64;
        }

        output = output +
           keyStr.charAt(enc1) +
           keyStr.charAt(enc2) +
           keyStr.charAt(enc3) +
           keyStr.charAt(enc4);
        chr1 = chr2 = chr3 = "";
        enc1 = enc2 = enc3 = enc4 = "";
     } while (i < input.length);

     return output;
  }

  function decode64(input) {
     var output = "";
     var chr1, chr2, chr3 = "";
     var enc1, enc2, enc3, enc4 = "";
     var i = 0;

     // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
     var base64test = /[^A-Za-z0-9\+\/\=]/g;
     if (base64test.exec(input)) {
        alert("There were invalid base64 characters in the input text.\n" +
              "Valid base64 characters are A-Z, a-z, 0-9, '+', '/',and '='\n" +
              "Expect errors in decoding.");
     }
     input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");

     do {
        enc1 = keyStr.indexOf(input.charAt(i++));
        enc2 = keyStr.indexOf(input.charAt(i++));
        enc3 = keyStr.indexOf(input.charAt(i++));
        enc4 = keyStr.indexOf(input.charAt(i++));

        chr1 = (enc1 << 2) | (enc2 >> 4);
        chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
        chr3 = ((enc3 & 3) << 6) | enc4;

        output = output + String.fromCharCode(chr1);

        if (enc3 != 64) {
           output = output + String.fromCharCode(chr2);
        }
        if (enc4 != 64) {
           output = output + String.fromCharCode(chr3);
        }

        chr1 = chr2 = chr3 = "";
        enc1 = enc2 = enc3 = enc4 = "";

     } while (i < input.length);

     return unescape(output);
  }



	//----- PREVIEW SCREEN

	function basketPreview_onSelect()
	{
		if ($('preview_selector'))
		{
			$('preview_selector').disabled = true;
		}
			
		Lightbox.hidePreviewPanel();
		Lightbox.hide();

		Basket.showPreview(
			function()
			{
				Basket.showPreviewPanel();				
			}
		);	
	}
	
	function basketSelectedEvent_onLoad()
	{
	    Basket.showPreview(
	    	function()
	    	{
		    	Basket.showPreviewPanel();
	    	}
	    );
	}
		
	function basketPreviewEmptyLink_onClick(language)
	{
		Basket.showEmptyWindow(language,
			function()
			{
				Basket.empty(
					function()
					{
						Basket.closeEmptyWindow();
						Basket.clearGridIcons();
						Basket.showPreview(
							function()
						    {
							   	Basket.showPreviewPanel();
						    }
						);						
					}
				);
			}
		);
	}

	function addFeatureToBasketLink_onClick(feature)
	{
        Basket.addFeature(feature,
        	function()
        	{
		        if (Basket.isPreviewSelected())
		        {
					Basket.showPreview(
						function()
	    				{
		    				Basket.showPreviewPanel();
	    				}
					);	
		        }        		
        	}	
        );
	}

	function removeFromBasketLink_onClick(item)
	{
		Basket.removeItem(item,
			function()
			{
				Basket.showContent();		
			}
		);
	}


	function emptyBasketButton_onClick()
	{
		Basket.showEmptyWindow('eng',
			function()
			{
				Basket.empty(
					function()
					{
						Basket.closeEmptyWindow();
						Basket.showContent();
					}
				);
			}
		);
	}

	function basketCollapseLink_onClick(label)
	{
		Basket.collapse(label);
		User.collapseContainer();
	}

	function basketExpandLink_onClick()
	{
		Basket.expand();
		User.expandContainer();
	}

	//------

	function saveBasketButton_onClick()
	{
		result = Basket.checkUsage(
			// success
			function()
			{
				Basket.showSaveWindow('eng',
					function()
					{
						Basket.save($('basketSaveWindowNameInput').value, $('basketSaveWindowEmptyCheckbox').checked,
							// success
							function()
							{
								Basket.closeSaveWindow();
								Basket.showSaveCompletedWindow('en',
									// ok
									function()
									{
										Basket.closeSaveCompletedWindow();
										Basket.showContent();
									}
									//
								);
							},
							// failure
							function()
							{
								Basket.showSaveWindowErrors('eng');
							}
						);
					}
				);
			},
			// failure
			function()
			{
		       	Basket.showContentErrorWindow('eng',
		       		function()
		       		{
		       			Basket.closeContentErrorWindow();
		       		}
		       	);				
			}
		);
	}
	
	//----- SPECIFY USAGE SCREEN

	function proceedStep1Button_onClick(element)
	{
		result = Basket.checkUsage(
			// success
			function()
			{
				Basket.showDeliveryMethodForm('eng');	
			},
			// failure
			function()
			{
	        	Basket.showContentErrorWindow('eng',
	        		function()
	        		{
	        			Basket.closeContentErrorWindow();
	        		}
	        	);				
			}
		);
	}

	function specifyUsageMSButton_onClick(item, base_type, sub_type)
	{
		window.open('?service=pricebook&action=show_media_selector_page&item=' + item + '&base_type=' + base_type + "&sub_type=" + sub_type, 'usage', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0')
	}

	function specifyUsagePSButton_onClick(item)
	{
		window.open('?service=pricebook&action=show_pack_selector_page&item=' + item, 'usage', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0')
	}

	function editUsageMSButton_onClick(item, base_type, sub_type, usage_code, ms_menus)
	{
		window.open('?service=pricebook&action=show_media_selector_page&item=' + item + '&base_type=' + base_type + "&sub_type=" + sub_type + '&usage_code=' + usage_code + '&ms_menus=' + ms_menus, 'usage', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0')
	}

	function editUsagePSButton_onClick(item, pack_code, ps_menus)
	{
		window.open('?service=pricebook&action=show_pack_detail_page&item=' + item + '&pack_code=' + pack_code + '&ps_menus=' + ps_menus, 'usage', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0')
	}

	function applyUsageToAllButton_onClick(usage_code)
	{
		Basket.applyUsageToAll(usage_code,
			function()
			{
				Basket.showContent();
			}
		);
	}

	function viewItemUsageButtom_onClick(usage_code)
	{
		window.open('?service=pricebook&action=show_usage_view_page&usage_code=' + usage_code, 'usages', 'left=0, top=0, width=700, height=800, menubar=0, toolbar=0, scrollbars=1, alwaysRaised=0')
	}

	function directDownloadButton_onClick()
	{
		
				var acknowlaged = true;
				
		if (acknowlaged) {
			url = '?service=basket&action=do_direct_download';
			document.location = url;
		}
	}

	function downloadButton_onClick(order)
	{
		url = '?service=basket&action=do_download&order=' + order;
		document.location = url;
	}

	function viewOrderItemsButton_onClick(language, order)
	{
		Basket.showOrderItemWindow(language, order,
			function()
			{
				Basket.closeOrderItemWindow();
			}
		);
	}
	function viewOrderItemsButton2_onClick(language, order)
	{
		Basket.showOrderItemWindow2(language, order,
			function()
			{
				Basket.closeOrderItemWindow();
			}
		);
		return false;
	}
	function viewOrderItemsButton2Inv_onClick(language, order)
	{
		Basket.showOrderItemWindow2Inv(language, order,
			function()
			{
				Basket.closeOrderItemWindow();
			}
		);
		return false;
	}	
	function viewQuoteItemsButton_onClick(language, quote)
	{
		Basket.showQuoteItemWindow(language, quote, 
			function()
			{
				Basket.closeQuoteItemWindow();
			}
		);
	}

	function viewSavedBasketItemsButton_onClick(language, saved_basket)
	{
		Basket.showSavedBasketItemWindow(language, saved_basket,
			function()
			{
				Basket.closeSavedBasketItemWindow();
			}
		);
	}
	
	function activateSavedBasket_onClick(language, saved_basket)
	{
		Basket.showActivateConfirmationWindow(language, saved_basket,
			function()
			{
				Basket.closeActivateConfirmationWindow();
				Basket.activateSavedBasket(saved_basket,
					// on complete
					function()
					{
						// ...
					}
				);	
			}
		);
	}
		
	function deleteSavedBasket_onClick(language, saved_basket, page)
	{
		Basket.showDeleteConfirmationWindow(language, saved_basket,
			function()
			{
				Basket.closeDeleteConfirmationWindow();
				Basket.deleteSavedBasket(saved_basket,
					// on complete
					function()
					{
						Basket.showSavedBasketList(language, page);
					}
				);	
			}
		);
	}
		
	//------

	//----- DELIVERY METHOD SCREEN

	function deliveryForm_onLoad(delivery_method)
	{
		for (i = 0; i < $('delivery_method_form').length; i++)
		{
			element = $('delivery_method_form').delivery_method[i];

			if (typeof element != 'undefined' && element.type == 'radio')
			{
				if (element.value == delivery_method)
				{
					element.checked = true;
				}
			}
		}
	}
    
    /*
    function step2ProceedButton_onClick()
	{
		var delivery_method = null;
        formObj=document.getElementById('delivery_method_form');
        e = formObj.childNodes;
        for(i=0;i<e.length;i++)
        {
            if (typeof e[i] != 'undefined' && e[i].type == 'radio')
			{
				if (e[i].checked)
				{
					delivery_method = e[i].value;
				}
			}
            
        }
    */
	function step2ProceedButton_onClick()
	{
		/*var delivery_method = null;

		var method_count = $('delivery_method_form').length;
		
		if (method_count > 1)
		{
			for (i = 0; i < method_count; i++)
			{
				element = $('delivery_method_form').delivery_method[i];
	
				if (typeof element != 'undefined' && element.type == 'radio')
				{
					if (element.checked)
					{
						delivery_method = element.value;
					}
				}
			}
		}
		else if (method_count == 1)
		{
			element = $('delivery_method_form').delivery_method;
			
			if (typeof element != 'undefined' && element.type == 'radio')
			{
				if (element.checked)
				{
					delivery_method = element.value;
				}
			}
		}*/
        var delivery_method = null;
        formObj=document.getElementById('delivery_method_form');
        e = formObj.childNodes;
        for(i=0;i<e.length;i++)
        {
            if (typeof e[i] != 'undefined' && e[i].type == 'radio')
			{
				if (e[i].checked)
				{
					delivery_method = e[i].value;
				}
			}
            
        }

		result = Basket.saveDeliveryMethod(delivery_method,
			// success
			function()
			{
				Basket.showDeliveryDetailForm('eng');
			},
			// failure
			function()
			{
	        	Basket.showDeliveryMethodErrorWindow('eng',
	        		function()
	        		{
	        			Basket.closeDeliveryMethodErrorWindow();
	        		}
	        	);			
			}
		);
	}

	//------

	//----- DELIVERY ADDRESS SCREEN

	function billingAddressCheckbox_onChange(element)
	{
		if (element.checked)
		{
			Basket.cloneBillingAddress(
				// on complete
				function()
				{
					Basket.showBillingAddress('eng');
				}
			);
		}
		else
		{
			Basket.clearBillingAddress(
				// on complete
				function()
				{
					$('billingAddress').innerHTML = '';
				}
			);
		}
	}

	function shippingAddressCheckbox_onChange(element)
	{
		if (element.checked)
		{
			Basket.cloneShippingAddress(
				// on complete
				function()
				{
					Basket.showShippingAddress('eng');
				}			
			);
		}
		else
		{
			Basket.clearShippingAddress(
				// on complete
				function()
				{
					$('shippingAddress').innerHTML = '';
				}			
			);
		}
	}

	function enterBillingAddress_onClick()
	{
		Basket.showAddressCreateWindow('eng',
			function()
			{
				result = Basket.createBillingAddress('eng',
					// success
					function()
					{
						Basket.closeAddressCreateWindow();
						Basket.showBillingAddress('eng');
						$('billingAddressCheckbox').checked = false;				
					},
					// failure
					function()
					{
						Basket.showAddressErrors('eng');
					}
				);
			}
		);
	}

	function enterShippingAddress_onClick()
	{
		Basket.showAddressCreateWindow('eng',
			function()
			{
				result = Basket.createShippingAddress('eng',
					// success
					function()
					{
						Basket.closeAddressCreateWindow();
						Basket.showShippingAddress('eng');
						$('shippingAddressCheckbox').checked = false;					
					},
					// failure
					function()
					{
						Basket.showAddressErrors('eng');
					}
				);
			}
		);
	}

	//----- DELIVERY DETAILS SCREEN

	function step3ProceedButton_onClick()
	{
		var delivery_name;
		var delivery_notes;
		
		if ($('delivery_name'))
		{
			delivery_name = $('delivery_name').value;
		}
		
		if ($('delivery_notes'))
		{
			delivery_notes = $('delivery_notes').value;
		}

		result = Basket.saveDeliveryDetails(delivery_name, delivery_notes,
			// success
			function()
			{
				Basket.showConfirmDetails('eng');
			},
			// failure
			function()
			{
	        	Basket.showDeliveryDetailsErrorWindow('eng',
	        		function()
	        		{
	        			Basket.closeDeliveryDetailsErrorWindow();
	        		}
	        	);	
			}
		);
	}

	//------

	function quoteButton_onClick()
	{
		/*Basket.showQuoteConfirmationWindow('eng',
			function()
			{
				Basket.closeQuoteConfirmationWindow();
				Basket.doOrderQuote(
					function()
					{
						Basket.showQuoteCompletedPage();
					}
				);
			}
		);*/
		Basket.showQuoteConfirmationWindow(
			function()
			{
				Basket.closeQuoteConfirmationWindow();
				Basket.doOrderQuote(
					function()
					{
						Basket.showQuoteCompletedPage();
					}
				);
			},
			function()
			{
				Basket.closeQuoteConfirmationWindow();
			}
		);
	}

	function invoiceButton_onClick()
	{
		/*Basket.showInvoiceConfirmationWindow('eng',
			function()
			{
				Basket.closeInvoiceConfirmationWindow();

				result = Basket.doOrderInvoice(
					// success
					function()
					{
						Basket.showInvoiceCompletedPage();
					},
					// failure
					function()
					{
						Basket.showCreditRefusedWarningWindow('eng',
							function()
	        				{
	        					Basket.closeCreditRefusedWarningWindow();
	        				}
	        			);
					},
					// error
					function()
					{
						Basket.showCreditCheckErrorWindow('eng',
							function()
	        				{
	        					Basket.closeCreditCheckErrorWindow();
	        				}
	        			);					
					}
				);
			}
		);*/
		
		Basket.showInvoiceConfirmationWindow(
			function()
			{
				Basket.closeInvoiceConfirmationWindow();

				result = Basket.doOrderInvoice(
					function()
					{
						Basket.showInvoiceCompletedPage();
					},
					function()
					{
						Basket.showCreditRefusedWarningWindow(
							function()
							{
								Basket.closeCreditRefusedWarningWindow();
							}
						);
					},
					function()
					{
						Basket.showCreditCheckErrorWindow(
							function()
							{
								Basket.closeCreditCheckErrorWindow();
							}
						);
					}
				);
			},
			function()
			{
				Basket.closeInvoiceConfirmationWindow();
			}
		);

	}

	function FTPUploadButton_onClick(order)
	{
		result = Basket.checkPreviousFTPUploads(
			// success
			function()
			{
				Basket.showFTPUploadWindow('eng', order,
					function()
					{
						result = Basket.doFTPUpload('eng',
							// success
							function()
							{
								$('ftpUploadButton').style.display = 'none';
								$('orderPageLink').style.display = '';
		
								Basket.closeFTPUploadWindow();
							},
							// failure
							function()
							{
								Basket.showFTPUploadFormErrors('eng');
							}
						);
					}
				);			
			},
			// failure
			function()
			{
	        	Basket.showFTPUploadWarningWindow('eng',
	        		function()
	        		{
	        			Basket.closeFTPUploadWarningWindow();
	        		}
	        	);			
			}
		);
	}

	function orderPageFTPUploadButton_onClick(order)
	{
		result = Basket.checkPreviousFTPUploads(
			// success
			function()
			{
				Basket.showFTPUploadWindow('eng', order,
					function()
					{
						result = Basket.doFTPUpload('eng',
							// success
							function()
							{
								Basket.closeFTPUploadWindow();
		                        Basket.showFTPUploadStatusWindow('eng', order,
		                            function()
		                            {
		                                Basket.closeFTPUploadStatusWindow();
		                            }
		                        );
							},
							// failure
							function()
							{
								Basket.showFTPUploadFormErrors('eng');
							}							
						);
					}
				);
			},
			// failure
			function()
			{
	        	Basket.showFTPUploadWarningWindow('eng',
	        		function()
	        		{
	        			Basket.closeFTPUploadWarningWindow();
	        		}
	        	);
			}
		);
	}

	function viewStatusLink_onClick(order)
	{
		Basket.showFTPUploadStatusWindow('eng', order,
        	function()
        	{
        		Basket.closeFTPUploadStatusWindow();
        	}
		);
	}
	
	function showUsageDetailsForm(language, container, item)
	{
		Basket.showUsageDetailsForm(language, container, item, 
			function()
			{
				datePickerController.create();
				datePickerController.refresh();
			}
		);
	}
	
	function showBasketItemUsageDetails_onLoad(language, container, item)
	{
		Basket.showBasketItemUsageDetails(language, container, item);
	}
	
	function showOrderItemUsageDetails_onLoad(language, container, item)
	{
		Basket.showOrderItemUsageDetails(language, container, item);
	}
	
	function showQuoteItemUsageDetails_onLoad(language, container, item)
	{
		Basket.showQuoteItemUsageDetails(language, container, item);
	}
	
	function showSavedBasketItemUsageDetails_onLoad(language, container, item)
	{
		Basket.showSavedBasketItemUsageDetails(language, container, item);
	}
	
	function applyUsageDetailsSave_onClick(language, form, container, item)
	{
		Basket.applyUsageDetails(language, form, container, item,
			function()
			{
				datePickerController.refresh();
			}		
		);
	}
	
	function applyUsageDetailsToAllButton_onClick(item)
	{
		Basket.applyUsageDetailsToAll(item,
			function()
			{
				Basket.showContent();
			}
		);
	}
	
	function basketGridIcon_onClick(asset, feature)
	{
		if (typeof in_basket == 'undefined' || typeof browser == 'undefined')
		{
			return false;
		}
		
		if (feature)
		{
			Basket.addFeature(feature,
				function()
				{
					if (Basket.isPreviewSelected())
					{
						Basket.showPreview(
							function()
							{
								Basket.showPreviewPanel();
							}
						);
					}
			        
					Basket.changeGridIcon(true, item, 'images/basket_selected.gif');
				}
			);
		}
		else
		{
			Basket.addAsset(Basket.getBasketId(), asset,
				function()
				{
					if (Basket.isPreviewSelected())
					{
						Basket.showPreview(
							function()
							{
								Basket.showPreviewPanel();
							}
						);
					}
					
					Basket.changeGridIcon(true, asset, 'images/basket_selected.gif');
				}
			);
		}
		
		Basket.initPreviewPanel(Basket.getBasketId());
		
		if (browser.isIE && browser.version == 6)
		{
			return false;
		}
	}
	
	function removeItemFromBasketLink_onClick(asset, item)
	{
		Basket.removeItem(item,
			function()
			{
				Basket.showPreview(
					function()
	    			{
		    			Basket.showPreviewPanel();
	    			}
				);
				
				Basket.changeGridIcon(false, asset, 'images/basket_add.gif');
			}
		);
	}
	
	function showDirectPaymentPageButton_onClick(alias)
	{
		Basket.showDirectPaymentPage(alias);
	}
	
	function doDirectPayment_onClick(alias){
		Basket.doDirectPayment(alias);
	}
	

function Lightbox()
{
	// *** VARS ***
	
	this.language = 'en';
    this.labels = {
        emailSendMessage: 'The email has been successfully sent.'
    };
	//


	/*** INIT ***/
	
	this.init = function()
	{
		this.id = null;
		this.name = null;
		this.previewSelected = false;
		this.assetList = '';
	}
	
	this.initPreviewPanel = function(lightbox, on_complete_action, pageName)
	{
		var object = this;
        
        var lightboxManagerId = object.getLightboxManagerId();
        
        if(!pageName)
        {
            if(Lightbox.getLightboxManagerId() != null)
            {
                pageName = 'manager';
            }
        }
        
		this.showPreviewPanel(lightbox,
			function()
			{
			 	/* Create new Lightbox links */
				$$('.lightboxCreateLink').each(function(el,index){
				el.onclick=function(){
					Lightbox.showCreateWindow(
						function() {
							Lightbox.create($('lightboxCreateWindowInput').value,
								function(lightbox) {
									Lightbox.closeCreateWindow();
									Lightbox.initPreviewPanel(lightbox);
								}
							);
						},
						function() {
							Lightbox.closeCreateWindow();
							Lightbox.resetActionSeletor();
						}
					);
				}
				});
				/* Email Lightbox Links */
				$$('.lightboxEmailLink').each(function(el,index){
				el.onclick=function(){
				    var editPermission = $(el).up("#lightbox-container").hasClassName("editPermission");
                    if(!editPermission)
                    {
                        Lightbox.showNoEditPermissionWindow();
                        return;   
                    }
					Lightbox.showDefaultEmailWindow();
				}
				});			
				/* Display Lightbox Links */	
				$$('.lightboxDisplayLink').each(function(el,index){
				el.onclick=function(){
					Lightbox.showLightboxPage(lightbox);				}
				});


				/* Select All Link */
				$$('.lightboxSelectAllLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											Element.addClassName(element, 'thumbnail-selected');
										}
									}
								);
				    }
				});
				/* Select None Link */
				$$('.lightboxSelectNoneLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											Element.removeClassName(element, 'thumbnail-selected');
										}
									}
								);
				}
				});
				/* Invert Selection */
				$$('.lightboxSelectInverseLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail'))
										{
											if(Element.hasClassName(element, 'thumbnail-selected')){
												Element.removeClassName(element, 'thumbnail-selected');
											}else{
												Element.addClassName(element, 'thumbnail-selected');											
											}
											
										}
									}
								);
				}
				});				
				
				/* Multi Remove Link */
				$$('.lightboxRemoveSelected').each(function(el,index){
				el.onclick=function(){
				    
                    var deletePermission = $(el).up("#lightbox-container").hasClassName("deletePermission");
                    if(!deletePermission)
                    {
                        Lightbox.showNoDeletePermissionWindow();
                        return false;
                    }
                    
					var assets = [];
					
					$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
						function(element)
						{
							if (Element.hasClassName(element, 'thumbnail-selected'))
							{
								assets[assets.length] = object.getObjectId(element);
							}
						}
					);
					
					Lightbox.removeAsset(Lightbox.getLightboxId(), assets,
						function()
						{
							Lightbox.initPreviewPanel(Lightbox.getLightboxId());
                            								if ($('lightbox_name') != null)
					{
						$('lightbox_name').onchange();
					}
						}
					);}

					});	

					/* Multi Add to Basket */
				$$('.lightboxAddSelectedToBasket').each(function(el,index){
				el.onclick=function(){	
					BasketId = Basket.getBasketId();
					if(BasketId >0){
					
								var assets = [];
								
								$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'thumbnail-selected'))
										{
											assets[assets.length] = object.getObjectId(element);
										}
									}
								);
								for (var i in assets) {
									Basket.addAsset(BasketId, assets[i], Basket.getSequence());
								}
							
                                Basket.initPreviewPanel(Basket.getBasketId(),function()
								{
								});
                                
								
					} else{
						Lightbox.showLoginWindow();
					}

				}
				});
                
                /* Multi Move link */
                
                $$('.lightboxMove').each(function(el,index){
                    el.onclick = function(){
                        
                        if(!Lightbox.overlayEditPermission())
                        {
                            Lightbox.showNoEditPermissionWindow();
                            return false;
                        }
                        
                        var assets = [];
        				$A($('lightbox-preview-panel-content').getElementsByTagName('img')).each(
        					function(element)
        					{
        						if (Element.hasClassName(element, 'thumbnail-selected'))
        						{
        							assets[assets.length] = object.getObjectId(element);
        						}
        					}
        				);
        
        				object.showCopyMoveWindow(
        					function()
        					{
        						object.moveAssets(object.getLightboxId(), $('lightboxCopyMoveWindowSelector').value, assets,
        							function()
        							{					
        								object.initPreviewPanel($('lightboxCopyMoveWindowSelector').value);
        								object.closeCopyMoveWindow();
        							}
        						);
        					},
        					function()
        					{
        						object.closeCopyMoveWindow();
        						object.resetActionSeletor();
        					}
        				);
                    }
                });
													
				/* Multi Download */
				$$('.lightboxDownloadSelected').each(function(el,index){
    				el.onclick=function(){	
    					var assets = [];	
    					$$('#lightbox-preview-panel-content img.thumbnail-selected').each(function(element) {
				            assets.push(object.getObjectId(element));
   						});
                        
    					var tt ='';
    					for (var i=0;i<assets.length;i++) {
    						tt = tt + assets[i] + ',';	
    					}
    					if(tt==''){
                            var title = 'Error';    					   
    						var message = 'Please select at least one image to use this feature.';
                            var ok = 'OK';
                            Lightbox.cwAlert(title,message,ok);
    					}else{
    						Asset.downloadCompImage(tt,'1');
    					}
   						
                    }
				});

                // enable tab selection:
                // there's a span of type .clickTarget over the overlay menu buttons;
                // need to enable actions for this
                
                $$('.clickTarget').each(function(el,index){
                    el.onclick = function()
                    {
                        // click the first radio button in the tab
                        $(this).up('label').down('input').click();
                        return false;
                    }
                });
                
				$('lightbox-preview-panel-selector').onchange = 
					function()
					{
					    // allow the selection, unless it's the manager and the lightbox is already in grid
                        if(this.value==Lightbox.getLightboxManagerId())
                        {
                            alert(inLightboxMessage);
                            this.value = $('lightbox-selected-id').value;
                            return false;
                        }
                        
						object.initPreviewPanel(this.value);
						$('lightbox-selected-id').value = this.value;
					};

					$('lightbox-preview-panel-basket-selector').onclick = 
						function()
						{
                            if ($('basket-preview-panel')) {
								Basket.initPreviewPanel(Basket.getBasketId(),
									function()
									{
										Basket.show();
										object.hide();
									}
								);
							} else {
							 Lightbox.showLoginWindow();
                            }
							return false;
						};
					$('lightbox-preview-panel-similars-selector').onclick = 
						function()
						{
						setCookie('simPan','1','31');
							// TODO: similars JS
							
								Similars.initPreviewPanel(0,
									function()
									{
									   
                                        Similars.show();
                                        
                                        
                                        object.hide();
                                        //Similars.enableSlider();
                                        
                                        
									}
								);
							
                            
                            // update the totals e.g. "Lightbox (2)"
                            Similars.updateQuantities();
                            
							return false;
						};
				if ($('similars-preview-panel-content')) {
						$('lightbox-similars_count').innerHTML = 'Similars ('+Similars.countSimilars()+')';
					}



					$('lightbox-minimize').onclick = 
						function()
						{
							object.minimize();
							$('pull-tab').style.display = 'none';
						};

					$('lightbox-maximize').onclick = 
						function()
						{
							$('pull-tab').style.display = 'block';
							object.maximize();
						};	
						

Sortable.create('lightbox-preview-panel-content-real',
					{
						tag: 'div', 
                        overlap: 'horizontal', 
                        constraint: false, 
                        handle:'tlink',
                   
                        'ghosting':true, 
                        'ghostOpacity':'0',
						onUpdate: function() 
						{ 
							object.reSortItems(object.getLightboxId());
						},
                        onDrop: function()
                        {

                            // onDrop function added to scriptaculous library by Chris
                            // used to reset styles for currently dragging element
                            // drag functionality alters CSS in an unfavourable way, so put this back again
                            
                            
                            
                             $$('#basket-preview-panel-content div.placeholder').each(function(el){
                                el.setStyle({"top":"0","left":"0"});
                             });


                             
                        },
                        starteffect: function(s,a)
                        {
 
                            // don't want a panel hover, but there could be one already. Override
                            $('lightbox-preview-panel-content-real').addClassName("panel_hover_override");
 
                        },
                        endeffect: function(s,a)
                        {
                            // remove panel hover override
                            $('lightbox-preview-panel-content-real').removeClassName("panel_hover_override");
                        }
					});
					
					$A($$('#lightbox-preview-panel-content-real .tlink')).each(function(el){
						el.onmousedown = function(e) {
							 window.start = new Date().getTime();
						}
					});
					$A($$('#lightbox-preview-panel-content-real .tlink')).each(function(el){
						el.onclick = function(e) {
						if(e.ctrlKey!=true && e.metaKey!=true){
							var tt =  new Date().getTime() - window.start;
 
							
	 						if(tt < 500){
	 							Asset.zoomPopup(object.getObjectId($(this).firstDescendant()), 'overlay', '', object.assetList, null);
	 						}
	 					}
	 					return false;
						}
					});					
					$('lightbox-preview-panel-content-real').onclick = function(e) {
					    var target = e ? e.target : window.event.srcElement;
					    if (target.nodeName.toLowerCase() !== 'a' && target.nodeName.toLowerCase() !== 'img') {
							$A($('lightbox-preview-panel-content-real').getElementsByTagName('img')).each(
								function(element)
								{
									if (Element.hasClassName(element, 'thumbnail-selected'))
									{
										Element.removeClassName(element, 'thumbnail-selected');
									}
								}
							);
						}
					}
					
					
					
					
					
					

					object.assetList = '';
					$A($('lightbox-preview-panel-content-real').getElementsByTagName('img')).each(
						function(element)
						{
							if (Element.hasClassName(element, 'thumbnail'))
							{
								if (object.assetList != '') {
									object.assetList += ',';
								}
								object.assetList += object.getObjectId(element);
								
								element.onclick = function(e)
								{
								if(e.ctrlKey==true || e.metaKey==true){
									if (Element.hasClassName(element, 'thumbnail-selected'))
									{
										Element.removeClassName(element, 'thumbnail-selected');
									}
									else
									{
										Element.addClassName(element, 'thumbnail-selected');										
									}
									}
								}
								
								element.ondblclick = function()
								{
									
								}
							}
						}
					);


					$A($('lightbox-preview-panel-content-real').getElementsByTagName('a')).each(
						function(element)
						{
							if (element.name == 'lightbox-preview-panel-content-menu-remove')
							{
								element.onclick = function()
								{
								    // has delete permission?
                                    var deletePermission = Lightbox.overlayDeletePermission();
                                    
                                    if(!deletePermission)
                                    {
                                        Lightbox.showNoDeletePermissionWindow();
                                        return false;
                                    }
                                    
									var assets = [];
									$A($('lightbox-preview-panel-content-real').getElementsByTagName('img')).each(
										function(imgEl)
										{
											if (Element.hasClassName(imgEl, 'thumbnail-selected') && object.getObjectId(element) != object.getObjectId(imgEl))
											{
												assets[assets.length] = object.getObjectId(imgEl);
											}
										}
									);
								
									assets[assets.length] = [object.getObjectId(element)];
									object.removeAsset(object.getLightboxId(), assets,
										function()
										{
 											if($('lightbox_name')) {
 												Lightbox.showContent(Lightbox.getLightboxId(), 1, 1);
 											}
                                            Lightbox.initPreviewPanel(Lightbox.getLightboxId());
 											Lightbox.changeGridIcon(false, 'images/icons/lb_add_front.gif',element);
										}
									);
                                    
                                    
								}
							}

							if (element.name == 'lightbox-preview-panel-content-menu-add-basket')
							{
								element.onclick = function()
								{
									if ($('basket-preview-panel')) {
										var assets = [];
										$A($('lightbox-preview-panel-content-real').getElementsByTagName('img')).each(
											function(imgEl)
											{
												if (Element.hasClassName(imgEl, 'thumbnail-selected') && object.getObjectId(element) != object.getObjectId(imgEl))
												{
													assets[assets.length] = object.getObjectId(imgEl);
												}
											}
										);
									



										assets[assets.length] = [object.getObjectId(element)];
										BasketId = Basket.getBasketId();
										
																			 for (var i=0;i<assets.length;i++) {
									Basket.addAsset(BasketId, assets[i], Basket.getSequence(),function(){									   
                                       
									});
								}
								
										
										setTimeout(function(){ Basket.initPreviewPanel(Basket.getBasketId());},500);
									}
									else {
										url = this.language+'/user/show_login_page.html';
										document.location = url;
									}
								}
							}
						}
					);
											
											
			 

                   

					$A($('mainContent').getElementsByTagName('a')).each(
						function(element)
						{
							if(Element.hasClassName (element, 'basketLink'))
							{
								$(element).onclick = function()
								{
			                        if ($('basket-preview-panel')) {
										if (!Basket)
										{
											return false;
										}
	
										var sequence = Basket.getSequence();
	
										var type = Basket.getItemType(element);
	
										if (type == 'F')
										{
											Basket.addFeature(Basket.getBasketId(), Basket.getObjectId(element), sequence,
												function()
												{
													Basket.initPreviewPanel(Basket.getBasketId());
												}
											);
										}
										else if (type == 'C')
										{
											Basket.addCd(Basket.getBasketId(), Basket.getObjectId(element), sequence,
												function()
												{
													Basket.initPreviewPanel(Basket.getBasketId());
												}
											);
										}
										
										Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(element), sequence,
											function()
											{
												Basket.initPreviewPanel(Basket.getBasketId(),
													function()
													{
														Basket.enableSlider();
														Basket.show();
														Lightbox.hide();
													}
												);
											}
										);
										
										Basket.changeGridIcon('images/basket_selected.gif',element);
										
										$$('.clicked2').each(function(el,index){
											el.removeClassName('clicked');
											el.removeClassName('clicked2');
											
											if (Basket.getObjectId(el) != Basket.getObjectId(element))
											{
												Basket.addAsset(Basket.getBasketId(), Basket.getObjectId(el), sequence, function()
													{
														Basket.initPreviewPanel(Basket.getBasketId(),
															function()
															{
																Basket.enableSlider();
																Basket.show();
																Lightbox.hide();
															}
														);
													}
												);
											
												//Basket.changeGridIcon('images/basket_selected.gif',el);
											}
										});	
									}
									else {
										Lightbox.showLoginWindow();
									}
								}
							}
							
							if(Element.hasClassName(element, 'lightboxLink'))
							{
								$(element).onclick = function()
								{
                                    // has delete/edit permission?
                                    var deletePermission = Lightbox.overlayDeletePermission();
                                    var editPermission = Lightbox.overlayEditPermission();
                                    
                                    if (Lightbox.getLightboxId() < 1)
									{
										return false;
									}
                                    
                                    // determine whether the element has been added to the lightbox already
                                    var state = element.hasClassName("added");
                                    if(state == false)
                                    {
                                        // want to add the lightbox to the overlay
                                        
                                        // Show error message if no edit permission
                                        if(!editPermission)
                                        {
                                            Lightbox.showNoEditPermissionWindow();
                                            return false;
                                        }
                                        //
                                        
                                        
    									var sequence = Lightbox.getSequence();
    									var yy = Lightbox.getObjectId(element);
    									Lightbox.addAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(element), sequence,
    										function()
    										{
    											object.initPreviewPanel(object.getLightboxId(),
    												function()
    												{
    													Lightbox.enableSlider();
    													Lightbox.show();
    													Basket.hide();
    												}
    											);
    											
    										}
    									);
    
    									$$('.clicked2').each(function(el,index){
    										el.removeClassName('clicked');
    										el.removeClassName('clicked2');
    										if(Lightbox.getObjectId(el) !=yy){
    										Lightbox.addAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(el), sequence,
    											function()
    											{
    												object.initPreviewPanel(object.getLightboxId(),
    													function()
    													{
    														Lightbox.enableSlider();
    														Lightbox.show();
    														Basket.hide();
    													}
    												);
    											}
    									);
    									}
    									});
                                    }
                                    else
                                    {
                                        // want to delete from the overlay
                                        var sequence = Lightbox.getSequence();
    									
                                         if(!deletePermission)
                                        {
                                            Lightbox.showNoDeletePermissionWindow();
                                            return;
                                        }
                                        
    									Lightbox.removeAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(element),
    										function()
    										{
    											object.initPreviewPanel(object.getLightboxId(),
    												function()
    												{
    													Lightbox.enableSlider();
    													Lightbox.show();
    													Basket.hide();
    												}
    											);
    											
    										}
    									);
    
    									$$('.clicked2').each(function(el,index){
    										el.removeClassName('clicked');
    										el.removeClassName('clicked2');
    										Lightbox.removeAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(el),
    											function()
    											{
    												object.initPreviewPanel(object.getLightboxId(),
    													function()
    													{
    														Lightbox.enableSlider();
    														Lightbox.show();
    														Basket.hide();
    													}
    												);
    											}
    									   );
    									});
                                    }						
								
								
								}
							}
						}
					);
                    
                    Event.observe(window,'resize',function()
                    {
                        if (Lightbox) {
                			visible = false;
                			if ($('lightbox-minimize')) {
                				var visible = $('lightbox-minimize').style.display != 'none';
                			}
                			if (Lightbox.isPreviewSelected())
                			{
                				if (visible) {
                					Lightbox.enableSlider(100);
                				}
                			}
                        }
            
                		if (Basket) {
                			visible = false;
                			if ($('basket-minimize')) {
                				visible = $('basket-minimize').style.display != 'none';
                			}
                			if (Basket.isPreviewSelected())
                			{
                				if (visible) {
                					Basket.enableSlider(100);
                				}
                			}
                		}

                    });

					//-------------------- icons [xxx]
					var addBack = false;
					if ($('lightbox-preview-panel-item-sequence-2').checked)
					{
						addBack = true;
					}
					object.updateIcons(addBack);

					//-------------------- [xxx]

					Droppables.add('lightbox-preview-panel-content-real', { hoverclass: 'panel_hover', onDrop:
						function(element)
						{
							if (!Element.hasClassName(element, 'imageDraggable'))
							{
                                return false;
							}
							var sequence = Lightbox.getSequence();
							$$('.clicked2').each(function(el,index){
									el.removeClassName('clicked');
									el.removeClassName('clicked2');								
								
								if (el != element)
								{
									Lightbox.addAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(el), sequence);
								}
							});
                            
							Lightbox.addAsset(Lightbox.getLightboxId(), Lightbox.getObjectId(element), sequence,
								function()
								{
									object.initPreviewPanel(object.getLightboxId(),
										function() {
											Lightbox.enableSlider();
											Lightbox.show();
											Basket.hide();
										}
									);
									/*$$('.clicked2').each(function(el,index){
											el.removeClassName('clicked');
											el.removeClassName('clicked2');								
									});*/
							}
							);
						}
					});
					
					if (Basket) {
						Basket.updateIcons(false);
					}
					
					if (on_complete_action) 
					{
						on_complete_action();
                        
					}
					Lightbox.show();
			},pageName,lightboxManagerId
		);
	}
    
    this.overlayDeletePermission = function()
    {
        var deletePermission = false;
        if($('lightbox-container') && $('lightbox-container').hasClassName("deletePermission"))
        {
            deletePermission = true;
        }
        return deletePermission;
                                       
    }
    
    this.overlayEditPermission = function()
    {
        var editPermission = false;
        if($('lightbox-container') && $('lightbox-container').hasClassName("editPermission"))
        {
            editPermission = true;
        }
        return editPermission;
    }
    
    this.managerEditPermission = function()
    {
        var editPermission = false;
        if($('mainContent') && $('mainContent').hasClassName("editPermission"))
        {
            editPermission = true;
        }
        return editPermission;   
    }
    
    this.managerDeletePermission = function()
    {
        var deletePermission = false;
        if($('mainContent') && $('mainContent').hasClassName("deletePermission"))
        {
            deletePermission = true;
        }
        return deletePermission;   
    }
    
    this.showDefaultEmailWindow = function(lightbox)
    {
        // this code is duplicated for most email buttons, so it's now here
        // The de-facto standard way of showing the email window [CB]
        if(!lightbox) lightbox = Lightbox.getLightboxId();
        try{
        Lightbox.showEmailWindow(lightbox,
			function()
			{
				$('lightboxEmailFormErrors').innerHTML = "<span></span>";
                
                var lightboxType = 'email'; // static
                if($('shareDynamic').checked == true)
                {
                    lightboxType = 'share'; // dynamic
                }
                if($('shareViewOnly').checked == true)
                {
                    lightboxType = 'viewOnly'; // View only   
                }
                
                var shareAnnotate = false;
                if($('shareAnnotate'))
                {
                    shareAnnotate = $('shareAnnotate').checked && lightboxType != 'viewOnly';
                }
                var shareDelete = false;
                if($('shareDelete'))
                {
                    shareDelete = $('shareDelete').checked && lightboxType != 'viewOnly';
                }
                
				Lightbox.email(
                    lightbox, 
                    lightboxType, 
                    $('lightboxEmailWindowEmail').value, 
                    $('lightboxEmailWindowSubject').value, 
                    $('lightboxEmailWindowDescription').value, 
    				function () {
    					alert(Lightbox.labels.emailSendMessage);
    					Lightbox.closeEmailWindow();
    				}, 
    				function () {
    					Lightbox.showEmailFormErrors(this.language);
    				},
                    shareAnnotate,
                    shareDelete
                );
			},
			function()
			{
				Lightbox.closeEmailWindow();
			}
		);
        } catch(e) {}
        
    }
    
    this.showNoDeletePermissionWindow = function()
    {
        var labels = {
            title: 'Error',
            message: 'You do not have permission to delete images from this lightbox.',
            button: 'OK'
        };
        this.cwAlert(labels.title,labels.message,labels.button);  
    }
    
	this.showNoEditPermissionWindow = function()
    {
        var labels = {
            title: 'Error',
            message: 'This is a "View Only" lightbox; you cannot perform actions upon it. Please duplicate the lightbox in order to use it.',
            button: 'OK'
        };
        this.cwAlert(labels.title,labels.message,labels.button);  
    }
    
	this.direct_download = function(customLightboxId) {
		
        // Added: if customLightboxID specified, download based on that ID
        // Used where the ID is not the same as this.getLightboxId
		
				var acknowlaged = true;
				
		if (acknowlaged) {
            if(!customLightboxId) customLightboxId = this.getLightboxId();
			url = '?service=lightbox&action=do_direct_download&lightbox=' + customLightboxId;
			document.location = url;
		}
	}
	
	this.comp_download = function() {
		
				var acknowlaged = true;
				
		if (acknowlaged) {
			url = '?service=lightbox&action=do_comp_download&lightbox=' + this.getLightboxId();
			document.location = url;
		}
	}

	this.updateIcons = function(addBack)
	{
		object = this;
		var iconUrl = 'images/icons/lb_add_front.gif';
		var iconTitle = 'Add to front of lightbox below';
		var iconHoverUrl = 'images/icons/lb_selected_front.gif';
        var selectedUrl = 'images/lb_selected.gif';
		var selectedHoverUrl = 'images/lb_selected.gif';
        var selectedTitle = 'Remove from lightbox below';
		if (addBack)
		{
			iconUrl = 'images/lb_add_back.gif';
			iconTitle = 'Add to back of lightbox below';
			iconHoverUrl = 'images/icons/lb_selected_back.gif';
            selectedTitle = 'Remove from lightbox below';
		}
        
        var overlayRemoveFromBasketIcon = 'images/icons/basket_remove.gif';
		var overlayRemoveFromBasketHover = 'images/icons/basket_selected.gif';
        var overlayRemoveFromBasketText = 'Remove from Basket';
        var overlayAddToBasketIcon = 'images/icons/basket_add.gif';
        var overlayAddToBasketHover = 'images/icons/basket_selected.gif';
        var overlayAddToBasketText = 'Add to Basket';
        
        
        // reset all "add to basket" icons in lightbox overlay
        $$('#lightbox-preview-panel a[name=lightbox-preview-panel-content-menu-add-basket] img').each(function(el,index){
            Lightbox.changeGridIcon(true,overlayAddToBasketIcon,el);
            Lightbox.changeGridTitle(el,overlayAddToBasketText);
            el.onmouseover = function(){
                MM_swapImage(this.id, '', overlayAddToBasketHover, 1);
            }
        });
        //
        
        // change state of the lightbox "add to basket" icons
        if(Basket)
        {
            try{
            var basketItems = $$('#basket-preview-panel img.thumbnail');
            for(var i=0;i<basketItems.length;i++)
            {
                var assetId = Basket.getObjectId(basketItems[i]);
                var lightboxAsset = $('lightbox-preview-panel-content-menu-add-basket-icon_'+assetId);
                if(lightboxAsset != null)
                {
                    Lightbox.changeGridIcon(true,overlayRemoveFromBasketIcon,lightboxAsset);
                    Lightbox.changeGridTitle(lightboxAsset,overlayRemoveFromBasketText);
                    lightboxAsset.onmouseover = function(){
                        MM_swapImage(this.id, '', overlayRemoveFromBasketHover, 1);
                    }
                }
            }
            }catch(e){}
        }
        //
        
		$A($('mainContent').getElementsByTagName('a')).each(
			function(element) {
				if (Element.hasClassName(element, 'lightboxLink')) {
					// reset behaviour of the grid icon
                    el = document.getElementById('lb-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
					object.changeGridTitle(el, iconTitle);
                    object.changeGridAltText(object.getItemType(element), object.getObjectId(element), iconTitle);
					object.changeGridIcon(false, iconUrl, el);
                    element.removeClassName("added");
                    el.onmouseover = function(){
                        MM_swapImage(this.id, '', iconHoverUrl, 1);
                    }
                    
                    // reset behaviour of the autozoom icon
                    el = document.getElementById('z-lb-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
					el.onmouseover = function(){
                        MM_swapImage(this.id, '', iconHoverUrl, 1);
                    }
                    object.changeGridTitle(el, iconTitle);
                    object.changeGridAltText(object.getItemType(element), object.getObjectId(element), iconTitle);
					object.changeGridIcon(false, iconUrl, el);
				}
			}
		);
		
		$A($('lightbox-preview-panel-content-real').getElementsByTagName('img')).each(
			function(element)
			{
				if (Element.hasClassName(element, 'thumbnail'))
				{	
				    // set behaviour of the grid icon
					el = document.getElementById('lb-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
					if(!el) return;
                    object.changeGridTitle(el, selectedTitle);
                    object.changeGridAltText(object.getItemType(element), object.getObjectId(element), iconTitle);
					object.changeGridIcon(true, selectedUrl,el);
                    el.onmouseover = null;
					el.onmouseover = function(){
                        MM_swapImage(this.id, '', selectedHoverUrl, 1);
                    }
                    
                    // set behaviour of the autozoom icon
					el = $('z-lb-icon_' + Basket.getItemType(element) + '_' + Basket.getObjectId(element));
                    el.onmouseover = function(){
                        MM_swapImage(this.id, '', selectedHoverUrl, 1);
                    }
					object.changeGridTitle(el, selectedTitle);
                    object.changeGridAltText(object.getItemType(element), object.getObjectId(element), iconTitle);
					object.changeGridIcon(true, selectedUrl,el);
				}
			}
		);
        
        // if it's the lightbox manager page and the two lightboxes are the same, hide the lightbox icon
        if(Lightbox.getLightboxId() == Lightbox.getLightboxManagerId())
        {
            // lightboxes are the same, hide the icon
            $$('.lightboxLink').each(function(el,index){
                el.removeClassName("lightboxLinkActive");
                
            });
        }
        else
        {
            // lightboxes are different, show the icon
            $$('.lightboxLink').each(function(el,index){
                el.addClassName("lightboxLinkActive");
            });
        }
        //
        
        

	}
	
	//Sharayu .. start init Arranger
	
	this.initArrangerPanel = function(lightbox, on_complete_action)
	{
		var object = this;
		//alert(object.value);
		//alert('in initArrangerPanel');
		this.showArrangerContent(lightbox,
			function()
			{ 
				//not working			
				alert('on complete arranger content');
				
				//not working

				on_complete_action();
			}
		);
	}
	//Sharayu .. end init Arranger
	
	
	this.initPrintOptionsWindow = function()
	{
		$('layout-selector').onchange =
			function()
			{
				var parameters = this.value.split('|');
				$('layout-image').src = parameters[1];
			}

		$('layout-selector').onchange();
	}

	//


	// *** METHODS ***

	this.setLanguage = function(language)
	{
		this.language = language;
	}

	this.resetSeletor = function()
	{	
		$('lightbox-preview-panel-selector').selectedIndex = 0;
		$('lightbox-preview-panel-selector').onchange();
	}

	this.resetActionSeletor = function()
	{	
		$$('#lightbox-preview-panel-action-selector,#lightbox_action_selector').each(function(node){node.selectedIndex = 0});
	}

	this.getLightboxId = function()
	{
	   try{
            return $('lightbox-selected-id').value;
        }
        catch(e)
        {
            return;
        }
	}
    
    this.getLightboxManagerId = function()
    {
        try{
            return $('lightbox_name').value;
        }
        catch(e)
        {
            return;
        }
        
    }

	this.getItemId = function(element)
	{
		var chunks = element.id.split('_');
		
		return chunks[chunks.length - 3];
	}

	this.getItemType = function(element)
	{
		var chunks = element.id.split('_');

		return chunks[chunks.length - 2];
	}

	this.getObjectId = function(element)
	{
		var objectId = 0;
		if (element.getAttribute('assetid'))
		{
			objectId = element.getAttribute('assetid');
		}
		else
		{
			var chunks = element.id.split('_');
			objectId = chunks[chunks.length - 1];
		}
		return objectId;
	}

	this.getSequence = function()
	{
		
		var sequence = CookieHandler.getCookie('lightboxSequence');		
 
		
		var sequence_element = document.getElementsByName('lightboxSequence');

		for (var i = 0; i < sequence_element.length; i++)
		{
			if (sequence_element[i].checked)
			{
				return sequence_element[i].value;
			}
		}

		return null;
		 
	}

	this.isPreviewSelected = function()
	{
		return this.previewSelected;
	}
	
	this.show = function()
	{
		this.previewSelected = true;

		$('lightbox-preview-panel').style.display = '';
        if(getCookie('maximized')==1) {
            this.maximize();
        } else {
            this.minimize();
        }
	}

	this.hide = function()
	{
		this.previewSelected = false;

		$('lightbox-preview-panel').style.display = 'none';
		$('lightbox-preview-panel').style.height = '0px';
        //$('pull-tab').style.display = 'none';
	}
	this.SliderEnabled=false;
	this.enableSlider = function(value)
	{
        this.SliderEnabled=true;
        
        // height of the overlay
		var myHeight = 155;
        
        // set minimum height of the tab container (lightbox-preview-content-real etc). Delta will be added to this
        var minRealHeight = 90; 
		
        // determine myWidth - width of the browser window, and set width of pull-tab
        var myWidth = 600;
        if (parseInt(navigator.appVersion)>3) {
			if (navigator.appName=="Netscape") {
				myWidth = window.innerWidth;
			}
			if (navigator.appName.indexOf("Microsoft")!=-1) {
				myWidth = document.body.offsetWidth;
			}
		}
 		//myWidth = myWidth-14;
        $('pull-tab').setStyle({'width':myWidth + 'px'});

        // get delta (overlay height above the minimum)
        var delta=0;
        if(CookieHandler.getCookie('delta'))
        {
            delta = CookieHandler.getCookie('delta');   // get value from cookie
            delta = parseInt(delta);
        }
        else
        {
        	delta = 150-myHeight;  // no cookie value yet, so set to default value
        }

        // set pull-tab styling
        if($('pull-tab').getWidth() != myWidth){
            $('pull-tab').style.left = ((myWidth-$('pull-tab').getWidth()) / 2) + 'px'; 
            $('pull-tab').style.bottom = delta - parseInt(15) + 'px'; 
        }

        // set initial values of the containers; only set height if not minimized
		if ($('basket-container')) {
            if($('basket-maximize').style.display=="none")
            {
			 	$('basket-container').style.height = myHeight + delta  + 'px';
				$('basket-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
            }
		}
		if ($('lightbox-container')) {
            if($('lightbox-maximize').style.display=="none")
            {
                $('lightbox-container').style.height = myHeight + delta + 'px';
                $('lightbox-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
            }
		} 
        if ($('similars-container')) {
            if($('similars-maximize').style.display=="none")
            {
                $('similars-container').style.height = myHeight + delta + 'px';
                $('similars-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
            }
		}
        
        // slider handler. pull-tab is moved, pull-track defines its boundary
		this.Slider = new Control.Slider('pull-tab', 'pull-track', {
			 axis: 'vertical',
			 range: $R(55, 100),
      		 sliderValue: 100,
			 onSlide: function(value)
			 {
                // on slide, set panel heights and store delta in cookie
			    clearInterval(this.SliderTT);
			    var myHeight = 155;
			 	var delta = $('pull-track').clientHeight - $('pull-tab').style.top.replace(/px$/,"");
                CookieHandler.setCookie('delta', delta,'31');
				if($('lightbox-container')) {
				 	$('lightbox-container').style.height = myHeight + delta + 'px';
					$('lightbox-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
			 	}
				if($('basket-container')) {
				 	$('basket-container').style.height = myHeight + delta + 'px';
					$('basket-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
				}
                if($('similars-container')) {
				 	$('similars-container').style.height = myHeight + delta + 'px';
					$('similars-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
				}		
			},
			onComplete: function(value)
            {
                // when dragging has finished, do it again in case onSlide hasn't caught up
			    this.SliderTT = setInterval(function(){
                    var myHeight = 155;
    			 	var delta = $('pull-track').clientHeight - $('pull-tab').style.top.replace(/px$/,"");
                    CookieHandler.setCookie('delta', delta,'31');
    				if($('lightbox-container')) {
    				 	$('lightbox-container').style.height = myHeight + delta + 'px';
    					$('lightbox-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
    			 	}
    				if($('basket-container')) {
    				 	$('basket-container').style.height = myHeight + delta + 'px';
    					$('basket-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
    				}
                    if($('similars-container')) {
    				 	$('similars-container').style.height = myHeight + delta + 'px';
    					$('similars-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
    				}			    
                },500);
                
			    var myHeight = 155;
			 	var delta = $('pull-track').clientHeight - $('pull-tab').style.top.replace(/px$/,"");
                CookieHandler.setCookie('delta', delta,'31');
				if($('lightbox-container')) {
				 	$('lightbox-container').style.height = myHeight + delta + 'px';
					$('lightbox-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
			 	}
				if($('basket-container')) {
				 	$('basket-container').style.height = myHeight + delta + 'px';
					$('basket-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
				}
                if($('similars-container')) {
				 	$('similars-container').style.height = myHeight + delta + 'px';
					$('similars-preview-panel-content-real').style.height = minRealHeight + delta + 'px';
				}		
			}		
		});

        // adjust pull tab height
        $('pull-tab').setStyle({'top':(parseInt($('pull-tab').style.top.replace(/px$/,"")) - delta + 5) + 'px'});  
    }
 
 this.SliderTT ='';
 this.Slider='';
 
 this.updateQuantities = function()
    {
        // set the amount values to be the same as the other panels
       // gets values from existing page to save an ajax request
       
       var lightboxBasket = $('lightbox-basket-quantity');
       var basketItemQuantity = $('basket-item-quantity');
       
       if(lightboxBasket && basketItemQuantity) lightboxBasket.innerHTML = basketItemQuantity.innerHTML;    // get basket value from its template    
    }    

	this.minimize = function(on_complete_action)
	{
        this.minimized = true;
		//this.enableSlider(0);
		$('lightbox-preview-panel-content').style.display = 'none';
		$('lightbox-container').style.height = '30px';
		//$('pull-tab').style.bottom = '-110px';
		//$('pull-tab').style.top = '';
		$('pull-tab').style.display = 'none';
		$('pull-tab').style.backgroundPosition = 'left';
		$('lightbox-minimize').style.display = 'none';
		$('lightbox-maximize').style.display = '';
        
        // add minimized classes
        $('lightbox-container').addClassName('minimized');
        $('lightbox-container').removeClassName('maximized');
        
        if($('basket-container'))
        {
            $('basket-container').addClassName('minimized');
            $('basket-container').removeClassName('maximized');
        }
        if($('similars-container'))
        {
            $('similars-container').addClassName('minimized');
            $('similars-container').removeClassName('maximized');
        }
        

		url = '?service=user&action=do_collapse_container';

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
        setCookie('maximized','0','31');	
 }

	this.maximize = function(on_complete_action)
	{
	   this.minimized = false;
	   var delta;
       var myHeight = 122;
	   if(CookieHandler.getCookie('delta')){
                delta = CookieHandler.getCookie('delta');
                delta = parseInt(delta);
       } else {
            delta = 140-myHeight; 
       }
		$('lightbox-preview-panel-content').style.display = '';
		$('lightbox-container').style.height = myHeight + delta + 'px';
        
        $('lightbox-container').addClassName('maximized');
        $('lightbox-container').removeClassName('minimized');
        
        if($('basket-container'))
        {
            $('basket-container').addClassName('maximized');
            $('basket-container').removeClassName('minimized');
        }
        if($('similars-container'))
        {
            $('similars-container').addClassName('maximized');
            $('similars-container').removeClassName('minimized');
        }
        
        
		//$('pull-tab').style.bottom = '0px';
		//$('pull-tab').style.top = (parseInt($('pull-tab').style.top.replace(/px$/,"")) - delta + 18) + 'px';
		
		$('pull-tab').style.backgroundPosition = 'center center';
		$('lightbox-maximize').style.display = 'none';
		$('lightbox-minimize').style.display = '';
        $('pull-tab').style.display = 'block';

		url = '?service=user&action=do_expand_container';

		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete: on_complete_action});
	   setCookie('maximized','1','31');
       this.enableSlider();
       
       //$('pull-tab').style.display = 'block';
    }
    
    this.minimized = null;
    
    this.isMinimized = function()
    {
        return (this.minimized === true);
    }
    
    this.isMaximized = function()
    {
        return (this.minimized === false);
    }

	this.create = function(name, on_success_action)
	{
		url = '?service=lightbox&action=do_create&name=' + encodeURIComponent(name);
		
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true, 
			onSuccess: function(transport) 
			{ 
				xml = transport.responseXML.documentElement;
		
				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;
                
                if(result == "exists")
                {
                    alert('Lightbox "'+name+'" already exists. Please choose another name.');     
                }
                else if(result == "blank")
                {
                    alert('Please enter a lightbox name.');     
                }
				else if (result == "null")
				{
					alert("Please enter a lightbox name");
				}
				else
				{
					on_success_action(result);
				}
				
				return result;
			}
		});
	}

	this.rename = function(lightbox, name, on_complete_action)
	{
		url = '?service=lightbox&action=do_rename&lightbox=' + lightbox + '&name=' + encodeURIComponent(name);
		
        if(name.match(/^ {0,}$/i))
        {
            var message = 'You must enter a name for your lightbox.';
            alert(message);
            return;
        }
        
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
                // try to get response code
                var response_code = null;
                try{response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue}catch(e){};
                
                // try to determine if "exists" flag was sent back
                // this happens when the new name is the name of another lightbox
                var nameExists = null;
                try{nameExists = (xml.getElementsByTagName("result")[0].firstChild.nodeValue == "exists")}catch(e){};
                
                if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
                else if(nameExists)
                {
                    alert('Lightbox "'+name+'" already exists. Please choose another name.');   
                }
                else
                {
                    on_complete_action();    
                }				
			}
		});
	}

	this._delete = function(lightbox, on_complete_action,object)
	{
		url = '?service=lightbox&action=do_delete&lightbox=' + lightbox;
		
		new Ajax.Request(url, {method: 'get', asynchronous:true, 
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},		
			onComplete:on_complete_action
		});
        
        if ($('lightbox-preview-panel-selector')) {
        	this.resetSeletor();
        }
	}

	this.addAsset = function(lightbox, item, sequence, on_complete_action)
	{
		url = '?service=lightbox&action=do_add_asset&lightbox=' + lightbox + '&asset=' + item + '&sequence=' + sequence;
		
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},		
			onComplete:on_complete_action
		});
	}

	this.removeAsset = function(lightbox, assets, on_complete_action)
	{
		var params = '';

		for (var i = 0; i < assets.length; i++)
		{
			params += '&asset[]=' + assets[i];
		}
		
		url = '?service=lightbox&action=do_remove_asset&lightbox=' + lightbox + '&asset=' + assets;
		
		new Ajax.Request(url, {method: 'get', asynchronous:true, onComplete:on_complete_action});
	}

	this.empty = function(lightbox, on_complete_action)
	{
		url = '?service=lightbox&action=do_empty&lightbox=' + lightbox;
		
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this.duplicate = function(lightbox, name, on_success_action)
	{
		url = '?service=lightbox&action=do_duplicate&lightbox=' + lightbox + '&name=' + encodeURIComponent(name);
		
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true, 
			onSuccess: function(transport) 
			{ 
				xml = transport.responseXML.documentElement;
		
				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;
		
                if(result == "exists")
                {
                    alert('Lightbox "'+name+'" already exists. Please choose another name.');     
                }
				else if (result == "null")
				{
					alert("Please enter a lightbox name");
				}
				else
				{
					on_success_action(result);
				}
				
				return result;
			}
		});
	}

	this.reSortItems = function(lightbox, on_complete_action)
	{
		params = Sortable.serialize('lightbox-preview-panel-content');
		
		url = '?service=lightbox&action=do_resort_items&lightbox=' + lightbox;
		
		new Ajax.Request(url, {method: 'post', asynchronous:true, evalScripts:true, parameters: params,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},		
			onComplete:on_complete_action
		});
	}
/*
	this.email = function()
	{
		document.location.href = 'mailto:?body=' + encodeURIComponent($('lightbox-email-url').value);
	}
*/
	this.email = function(lightbox, type, email, subject, description, on_success_action, on_failure_action, shareAnnotate, shareDelete)
	{
		params = '&type=' +
            type +
            '&email=' + 
            escape(email) + 
            '&subject=' + 
            escape(subject.replace('?','%3F')) + 
            '&description=' + 
            escape(description.replace('?','%3F')) +
            '&annotate_permission=' +
            shareAnnotate +
            '&delete_permission=' + 
            shareDelete;
            
		url = '?service=lightbox&action=do_email&lightbox=' + lightbox + '&language=' + this.language;
        new Ajax.Request(url, {method: 'post', parameters: params, asynchronous:true, evalScripts:true,  
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
		
				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;

				if (result == "true")
				{
					on_success_action();
				}
				else if (result == "false")
				{
					on_failure_action();
				}
				else
				{
					document.location = '?service=error&action=show_db_error_page';
				}
				
				return result;
			}
		});
	}
	
	this.showEmailFormErrors = function(language)
	{
		url = '?service=lightbox&action=show_email_form_errors&language=' + language;
		new Ajax.Updater('lightboxEmailFormErrors', url, {method: 'get', asynchronous:true, evalScripts:true});
	}
	
	this.share = function()
	{
		document.location.href = 'mailto:?body=' + encodeURIComponent($('lightbox-share-url').value);
	}

	this.setDownloadSize = function(lightbox, asset, download_size, on_complete_action)
	{
		var lightbox = lightbox;
		var item = asset;
		var language = this.language;
		
		url = '?service=lightbox&action=do_set_download_size&lightbox=' + lightbox + '&asset=' + asset + '&download_size=' + download_size;
		new Ajax.Request(url, {method: 'get', asynchronous:true, 
			onSuccess: function(transport)
			{
				
			},
			onComplete:on_complete_action});
	}

	this.applyItemUsage = function(lightbox, item, usage_code, ms_menus, pack_code, ps_menus, on_complete_action)
	{
		var lightbox = lightbox;
		var item = item;
		var language = this.language;
		
		url = '?service=lightbox&action=do_apply_item_usage&lightbox=' + lightbox + '&item=' + item + '&usage_code=' + usage_code + '&ms_menus=' + ms_menus + '&pack_code=' + pack_code + '&ps_menus=' + ps_menus;
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;

				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;

				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
				
			},			
			onComplete:on_complete_action
		});
	}	
	
	this.copyAssets = function(lightbox_from, lightbox_to, assets, on_complete_action)
	{
		var params = '';

		for (var i = 0; i < assets.length; i++)
		{
			params += '&asset[]=' + assets[i];
		}

		url = '?service=lightbox&action=do_copy&lightbox_from=' + lightbox_from + '&lightbox_to=' + lightbox_to + params;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},			
			onComplete:on_complete_action
		});
	}

	this.moveAssets = function(lightbox_from, lightbox_to, assets, on_complete_action)
	{
		var params = '';

		for (var i = 0; i < assets.length; i++)
		{
			params += '&asset[]=' + assets[i];
		}

		url = '?service=lightbox&action=do_move&lightbox_from=' + lightbox_from + '&lightbox_to=' + lightbox_to + params;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},			
			onComplete:on_complete_action
		});
	}

	this.saveLightboxNotes = function(lightbox, note, on_complete_action)
	{
		url = '?service=lightbox&action=do_save_lightbox_notes&lightbox=' + lightbox + '&notes=' + encodeURIComponent(note);
		
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},			
			onComplete:on_complete_action
		});
	}

	this.saveNote = function(lightbox, note, asset, on_complete_action)
	{
		url = '?service=lightbox&action=do_save_note&lightbox=' + lightbox + '&note=' + encodeURIComponent(note) + '&asset=' + asset;

		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},			
			onComplete:on_complete_action
		});
	}

	this.changeGridIcon = function(status, src, el)
	{
	   if(!el) return;
		var src=src;
            if(status == true)
            {
                el.parentNode.addClassName("added");
            }
            else
            {
                el.parentNode.removeClassName("added");
            }
            
			if (browser.isIE && browser.version == 6) {
				img = new Image();
				img.id = el.id;
				img.src = src;
				el.replaceNode(img);
			} else {
                el.src = src;
                el.oSrc = src;
			}
        
	}

	this.changeGridTitle = function(el, title)
	{
 
                el.title = title;
 
	}

    this.changeGridAltText = function(type, id, alt)
	{
		var alt=alt;
		$$('#lb-icon_' + type + '_' + id).each(
        function(el){
                el.alt = alt;
        });
	}


	this.showPreviewPanel = function(lightbox, on_complete_action, pageName, lightboxManagerId)
	{
		url = '?service=lightbox&action=show_preview_panel&language='+this.language+'&lightbox=' + lightbox  + '&sequence=' + Lightbox.getSequence() + '&pageName=' + pageName + '&lightboxManagerId=' + lightboxManagerId;
		new Ajax.Updater('lightbox-preview-panel', url, {method: 'get', asynchronous:true, evalScripts:true, onComplete:function(){
          on_complete_action();
          Lightbox.enableSlider();}
        });
        
	}

	this.hidePreviewPanel = function()
	{
		$('lightbox-preview-panel').innerHTML = '';
	}

	this.scrollPreviewTop = function()
	{
		$('lightbox-preview-panel-content').scrollTop = 0;
	}

	this.scrollPreviewBottom = function()
	{
		$('lightbox-preview-panel-content').scrollTop = 9999;
	}

    this.showLightboxPage = function(lightbox)
    {
    	document.location = '?service=lightbox&action=show_lightbox_page&language=' + this.language + '&lightbox=' + lightbox; 
    }

    this.showContent = function(lightbox, page, grid_layout,lightboxOverlayId,onCompleteAction)
    {
		url = '?service=lightbox&action=show_lightbox_page_content&language=' + this.language + '&lightbox=' + lightbox + '&page=' + page + '&grid_layout=' + grid_layout;
        
		new Ajax.Updater('lightbox_content', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				ajaxAssetImages();
                
                // Determine overlay ID.
                if(!lightboxOverlayId || lightboxOverlayId == '')
                {
                    
                    lightboxOverlayId = Lightbox.getLightboxId();
                }
                //
                
                // Change the overlay to be the same as lightbox manager panel,
                // or refresh the current overlay
				Lightbox.initPreviewPanel(lightboxOverlayId,
					function() {
					   
						Lightbox.enableSlider();
						Lightbox.show();
					}
				);
                
                //
                
                LP_initSelectItems(); // actions dropdown will have reloaded, so add handlers again
                if(onCompleteAction)
                {
                    onCompleteAction();
                }
            }
		});
        
    }
    
    //sharayu arrranger
    this.showArrangerContent = function(lightbox, on_complete_action)
    {
    	url = '?service=lightbox&action=show_lightbox_arranger_page_content&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightbox_content', url, {method: 'get', asynchronous:true, evalScripts:true});
		
    }
    
    this.showDivArrangerContent = function(lightbox, divarea)
    {
       	var lightbox_area1  = document.getElementById('lightboxdivArea1').value;
       	var lightbox_area2  = document.getElementById('lightboxdivArea2').value;
              
        if(divarea=='divContentArea1' && lightbox==lightbox_area2) 
        {
        	alert('div 1 ..both div have same lightbox.. please select other');
        	return false;
        }
        
        if(divarea=='divContentArea2' && lightbox==lightbox_area1) 
        {
        	alert('div 2 ..both div have same lightbox.. please select other');
        	return false;
        }
        

        url = '?service=lightbox&action=show_lightbox_arranger_div_content&language=' + this.language + '&lightbox=' + lightbox + '&div_area='+divarea;
    	new Ajax.Updater(divarea, url, {method: 'get', asynchronous:true, evalScripts:true});
    	
    	//working previous
    	//url = '?service=lightbox&action=show_lightbox_arranger_page_content&language=' + this.language + '&lightbox=' + lightbox;
    	//new Ajax.Updater('lightbox_content', url, {method: 'get', asynchronous:true, evalScripts:true}); 
   	}
   	

   	  	
       
    //sharayu arranger

	this.showCreateWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_create_window&language=' + this.language;
		
		new Ajax.Updater('lightboxCreateWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('lightboxCreateWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeCreateWindow = function()
	{
		hideBox('lightboxCreateWindow');
	}

	this.showRenameWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{ 
		url = '?service=lightbox&action=show_rename_window&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightboxRenameWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('lightboxRenameWindow', on_OK_button_action, on_CANCEL_button_action); 
			}
		});
	}

	this.closeRenameWindow = function()
	{
        hideBox('lightboxRenameWindow');  
	}

	this.showDeleteWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_delete_window&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightboxDeleteWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function() 
			{
				showBox('lightboxDeleteWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeDeleteWindow = function()
	{
	    hideBox('lightboxDeleteWindow');			
	}

	this.showEmptyWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_empty_window&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightboxEmptyWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('lightboxEmptyWindow', on_OK_button_action, on_CANCEL_button_action); 
			}
		});
	}


	this.Gallery = function(id) {
 
   	    
   	    url = '?service=gallery&action=show_lightbox_slideshow_page&language=' + object.language + '&lightbox=' + id;
   	    var slideshow_width = 850;
		var slideshow_height = 687;
		var slideshow_scroll = 1;
		var slideshow_resizeable = 1;
		var win_left = (screen.width - slideshow_width) / 2;
		var win_top = (screen.height - slideshow_height) / 2;
		var winprops = 'address=no,menubar=no,toolbar=no,height='+slideshow_height+',width='+slideshow_width+',top='+win_top+',left='+win_left+',scrollbars='+slideshow_scroll+',resizable='+slideshow_resizeable;
		
				 
   	    //commented working..
   	    browser=navigator.appName;
   		browserindex = browser.search(/Netscape/);
		if(browserindex >= '0')
		{
		
   	    	//window.open(url, 'viewSlideShow','width=550, height=480');
   	    	win = window.open(url, 'viewSlideShow',winprops);
   	    	if (parseInt(navigator.appVersion) >= 4) 
			{ 
				win.window.focus(); 
			}
   	    	
   	    }
   	    else
   	    {
   	    	window.open(url, 'viewSlideShow', winprops);
   	    	//win = window.open(url, 'viewSlideShow', winprops);
   	    	//if (parseInt(navigator.appVersion) >= 4) 
			//{ 
				//win.window.focus(); 
			//}
   	    	
   	    }
        return false;
 
  		
	}




	this.closeEmptyWindow = function()
	{
		hideBox('lightboxEmptyWindow');	
	}

	this.showEmailWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_email_window&language='+this.language+'&lightbox=' + lightbox;
		
		new Ajax.Updater('messageWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
                function showOnly(name)
                {
                    $$('.showWhenStatic').each(function(el)
                    {
                        el.addClassName("hidden");
                    });
                    $$('.showWhenDynamic').each(function(el)
                    {
                        el.addClassName("hidden");
                    });
                    $$('.showWhenViewOnly').each(function(el)
                    {
                        el.addClassName("hidden");
                    });
                    $$('.showWhen'+name).each(function(el)
                    {
                        el.removeClassName("hidden"); 
                    });
                }
				try{
                showBox('messageWarningWindow', on_OK_button_action, on_CANCEL_button_action); 
                }catch(e){}
                // add events for the window
                $('shareDynamic').onclick = function(el){
                    // "Dynamic" sharing selected. Show the options for this mode.
                    $('dynamicOptions').removeClassName("hidden");
                    showOnly("Dynamic");
                }
                
                $('shareStatic').onclick = function(el){
                    // "Static" sharing selected. Hide other mode options.
                    $('dynamicOptions').addClassName("hidden");   
                    showOnly("Static");
                }
                $('shareViewOnly').onclick = function(el){
                    // "View only" sharing selected. Hide other mode options.
                    $('dynamicOptions').addClassName("hidden");
                    showOnly("ViewOnly");
                }
			}
		});
	}

	this.showShareWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_email_window&share=1&language='+this.language+'&lightbox=' + lightbox;
		
		new Ajax.Updater('messageWarningWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{
				showBox('messageWarningWindow', on_OK_button_action, on_CANCEL_button_action); 
			}
		});
	}


	this.closeEmailWindow = function()
	{
		hideBox('messageWarningWindow');	
	}

	this.showDuplicateWindow = function(lightbox, on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_duplicate_window&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightboxDuplicateWindow', url, {method: 'get', asynchronous:true, evalScripts:true,
			onComplete: function()
			{ 
				showBox('lightboxDuplicateWindow', on_OK_button_action, on_CANCEL_button_action);
			}
		});
	}

	this.closeDuplicateWindow = function()
	{
		hideBox('lightboxDuplicateWindow');	
	}

	this.showAddToBasketWindow = function(language, lightbox, action)
	{
		url = '?service=lightbox&action=show_add_to_basket_window&language=' + this.language + '&lightbox=' + lightbox;

		new Ajax.Updater('lightboxAddToBasketWindow', url, {method: 'get', onComplete: function() { showBox('lightboxAddToBasketWindow', action); }, asynchronous:true, evalScripts:true});
	}

	this.closeAddToBasketWindow = function()
	{
		hideBox('lightboxAddToBasketWindow');		
		
	}

	this.showLightboxNotesWindow = function(lightbox, on_SAVE_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_lightbox_notes_window&language=' + this.language + '&lightbox=' + lightbox;
		
		new Ajax.Updater('lightboxNotesWindow', url, {method: 'get', onComplete: function() { showBox('lightboxNotesWindow', on_SAVE_button_action, on_CANCEL_button_action); }, asynchronous:true, evalScripts:true});
	}

	this.closeLightboxNotesWindow = function()
	{  
        hideBox('lightboxNotesWindow');  
	}

	this.showNotesWindow = function(language, lightbox, asset, action)
	{
		url = '?service=lightbox&action=show_notes_window&language=' + language + '&lightbox=' + lightbox + '&asset=' + asset;
		
		new Ajax.Updater('notesWindow', url, {method: 'get', onComplete: function() { showBox('notesWindow', action); }, asynchronous:true, evalScripts:true});
	}

	this.closeNotesWindow = function()
	{
        hideBox('notesWindow');
	}

	this.showCopyMoveWindow = function(on_OK_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_copy_move_window&language=' + this.language;
		
		new Ajax.Updater('lightboxCopyMoveWindow', url, {method: 'get', onComplete: function() { showBox('lightboxCopyMoveWindow', on_OK_button_action, on_CANCEL_button_action); }, asynchronous:true, evalScripts:true});
	}

	this.closeCopyMoveWindow = function()
	{
        hideBox('lightboxCopyMoveWindow');   
	}

	this.showPrintOptionsWindow = function(on_complete_action, on_PRINT_button_action, on_CANCEL_button_action)
	{
		url = '?service=lightbox&action=show_print_options_window&language=' + this.language;
		
		new Ajax.Updater('lightboxPrintOptionsWindow', url, {method: 'get', onComplete: function() { on_complete_action(); showBox('lightboxPrintOptionsWindow', on_PRINT_button_action, on_CANCEL_button_action);  }, asynchronous:true, evalScripts:true});
	}

	this.closePrintOptionsWindow = function()
	{
        hideBox('lightboxPrintOptionsWindow');		
	}
    
    this.showLoginWindow = function()
    {
        var cancelAction = function(){
            hideBox('loginWindow');    
        }
        
        url = '?service=lightbox&action=show_login_window&language=' + this.language;
		new Ajax.Updater('loginWindow', url, {method: 'get', onComplete: function() { showBox('loginWindow', null,cancelAction);  }, asynchronous:true, evalScripts:true});
    }

	this.showPrintPage = function(lightbox, print_size)
	{
		window.open('?service=lightbox&action=show_print_page&language='+Lightbox.language+'&lightbox=' + lightbox + '&print_size=' + print_size, 'lightboxPrintWindow', 'status=0, toolbar=0, scrollbars=yes');
	}
    
    this.isImageSelected = function(imgElement)
    {
        // return true if an image has been selected in lightbox manager or search results, false if not
        return Element.hasClassName(imgElement, 'clicked') || Element.hasClassName(imgElement,'clicked2');
    }
    
    this.deselectImage = function(imgElement)
    {
        // deselect the given image in lightbox manager or search results
        Element.removeClassName(imgElement, 'clicked');
        Element.removeClassName(imgElement, 'clicked2');   
    }


	//--------------------------------------------------- DELETED
	
	this.addAssetToBasket = function(lightbox, assets, on_complete_action)
	{
		var params = '';

		for (var i = 0; i < assets.length; i++)
		{
			params += '&asset[]=' + assets[i];
		}
		
		url = '?service=lightbox&action=do_add_asset_to_basket&lightbox=' + lightbox + params;
		new Ajax.Request(url, {method: 'get', asynchronous:true,
			onSuccess: function(transport)
			{ 
				xml = transport.responseXML.documentElement;
				
				var response_code = xml.getElementsByTagName("code")[0].firstChild.nodeValue;
				
				if (response_code == 4)
				{
					document.location = '?service=error&action=show_db_error_page';
				}
			},
			onComplete:on_complete_action
		});
	}

	this.showEmailedPage = function(service, action, lightbox, code, page)
	{
		language = this.language;
		document.location = '?service=' + service + '&action=' + action + '&language=' + this.language + '&lightbox=' + lightbox + '&code=' + code + '&page=' + page;
	}
	
	//--------------------------------------------------- END: DELETED
    
    this.refreshManager = function(location)
    {
        setCookie("minimizeOverlayInManager","no","31");
        if(!location)
        {
            location = window.location;
        }
        window.location = location;   
    }
    
    this.cwAlert = function(title,text,buttonText,buttonOnclick) 
    {
        if(!$('generalAlertModal'))
        {
            var generalAlertModal = new Element('div');
            generalAlertModal.id = 'generalAlertModal';
            generalAlertModal.addClassName("msgPopupNew");
            generalAlertModal.setStyle({"display":"none"});
            
            generalAlertModal.update('<div class="msgPopupInside" id="generalAlertModalInside">'+
                    '<div class="msgPopup_title" id="generalAlertModalTitle"></div>'+
                    '<div class="msgPopup_content">'+
                        '<div class="floatLeft label" id="generalAlertModalText"></div>'+
                        '<div class="floatRight">'+
				            '<div id="generalAlertModalTextbutton1" class="button1"></div>'+
			             '</div>'+
			             '<div class="clear"></div>'+
                    '</div>'+
	           '</div>');
            
            document.body.appendChild(generalAlertModal);      
        }
        var viewportwidth;
    	 var viewportheight;
    	 if (typeof window.innerWidth != 'undefined'){
    	      viewportwidth = window.innerWidth,
    	      viewportheight = window.innerHeight
    	 }
    	 
    	 if(typeof document.documentElement != 'undefined'){
    		 if(typeof document.documentElement.clientWidth !='undefined'){
    			 if(document.documentElement.clientWidth != 0){
    		       viewportwidth = document.documentElement.clientWidth,
    	    	   viewportheight = document.documentElement.clientHeight
    			 }
    		 }
    	 }else{
    	       viewportwidth = document.getElementsByTagName('body')[0].clientWidth,
    	       viewportheight = document.getElementsByTagName('body')[0].clientHeight
    	 }
     
    	$('generalAlertModalTitle').update(title);
    	$('generalAlertModalText').update(text);
    	$('generalAlertModalTextbutton1').update(buttonText);
        
        // Default button action (just closes the window)
        if(!buttonOnclick)
        {
            buttonOnclick = function()
            {
                hideBox('generalAlertModal');
            };
        }
        
        var modalInside = $('generalAlertModalInside');
    	$('generalAlertModalTextbutton1').onclick = buttonOnclick;
        showBox('generalAlertModal');
        //toppos = (viewportheight - modalInside.getHeight() ) /2;
    	//modalInside.setStyle({'top': toppos + 'px'});		
    	
    	return true;
    }
}

function LP_selectedCount() {
	var selArray = document.selectionList.selectionListItem;
	var selectedCount = 0;
	
    // check if it's not a NodeList; otherwise, count checked items in the list
	if(!selArray.item) {
		if(selArray.checked){
			selectedCount++;
		}
	}else{
		for (var i=0;i<selArray.length;i++){
			if (selArray[i].checked) {
				selectedCount++;
			}
		}
	}
	return selectedCount;
}

function LP_selectedItemArray() {
	var selArray = document.selectionList.selectionListItem;
	var checkedArray = [];
	
    // check for nodeList
	if(!selArray.item) {
		if(selArray.checked){
			checkedArray.push(selArray.value);
		}
	}else{	
	for (var i=0;i<selArray.length;i++){
		if (selArray[i].checked) {
			checkedArray.push(selArray[i].value);
		}
	}
	}
	
	
	return checkedArray;
}

function LP_updateActionMenu() {
	var selCount = LP_selectedCount();
	if(selCount == 1) {
		document.getElementById('lightbox_actions_optgroup').disabled = false;
	}
	else {
		document.getElementById('lightbox_actions_optgroup').disabled = true;	
	}
	
	if(selCount > 0) {
		document.getElementById('lightbox_actions_remove_selected').disabled = false;	
	}
	else {
		document.getElementById('lightbox_actions_remove_selected').disabled = true;	
	}
	
}

function LP_resetActionSelector ()
{	
	if($('lightbox_action_selector')) $('lightbox_action_selector').selectedIndex = 0;
}

function LP_initSelectItems() {
    
    // Adds event handlers for the "actions" menu on BOTH the manager and the lightbox list pages.
    // They read slightly different elements (#lightbox_name for the manager and checkboxes for the list)
    // ... deviations are marked
    
    if(document.selectionList)
    {
        // list: add event handlers for checkboxes
        
    	var selArray = document.selectionList.selectionListItem;
        
        // test to see if it's a NodeList; if not, try acting on the object directly
    	if(!selArray.item) {
    		selArray.onclick = function() {
    				LP_updateActionMenu();
    			};
            for (var i=0;i<selArray.length;i++){
    			selArray[i].onclick = function() {
    				LP_updateActionMenu();
    			};
    		}
    	} else{
    		for (var i=0;i<selArray.length;i++){
    			selArray[i].onclick = function() {
    				LP_updateActionMenu();
    			};
    		}
    	}
     }

    // lightbox actions (links)
        // selector onchange actions
	
            var selectedLightbox;
            var checkedArray
            
            // determine lightbox ID to act upon
            if(document.selectionList)
            {
                // list: determine lightbox ID from checked item
    			checkedArray = LP_selectedItemArray();
    			if (checkedArray.length == 1) selectedLightbox = checkedArray[0];
            }
            else
            {
                // manager: determine lightbox ID from lightbox_name dropdown
                if($('lightbox_name')) selectedLightbox = $('lightbox_name').value;
            }
            
			$$('.lightboxPageDisplayLink').each(function(element,index)
            {
                element.onclick=function(){
                    Lightbox.showLightboxPage(selectedLightbox);
                }
            });
					
                    
            $$('.lightboxPageArrangeLink').each(function(element,index)
            {
                element.onclick=function(){
                object.resetActionSeletor();
					url = '?service=lightbox&action=show_lightbox_arranger&lightbox=' + selectedLightbox + '&lightbox1=' + selectedLightbox;
					document.location = url;
                };
            });								
			
            $$('.lightboxPageGalleryLink').each(function(element,index)
            {
                element.onclick=function(){
                	Lightbox.Gallery(selectedLightbox);
                	Lightbox.resetActionSeletor();
                };
            });
            
            $$('.lightboxPageAddToBasketLink').each(function(element,index)
            {
                element.onclick=function(){
    				if ($('basket-preview-panel')) {
    					Lightbox.showAddToBasketWindow(this.language, selectedLightbox,
    						function()
    						{
    							Lightbox.closeAddToBasketWindow();
    							var assets = [];
    							$$("#mainContent .secondaryContent img.mainThumbImage").each(
    								function(imgEl)
    								{
    								   assets[assets.length] = object.getObjectId(imgEl);
    								}
    							);
    						
    							Lightbox.addAssetToBasket(selectedLightbox, assets,
    								function()
    								{
    									Basket.initPreviewPanel(Basket.getBasketId(),
    										function()
    										{
                                                Lightbox.updateQuantities();
                                                Similars.updateQuantities();
                                                Basket.show();
                                                Lightbox.hide();
                                                Similars.hide();
    										}
    									);
    								}
    							);
    						},
    						function()
    						{
    							object.closeAddToBasketWindow();
    							object.resetActionSeletor();
    						}									
    					);
    				}
    				else {
    					url = this.language+'/user/show_login_page.html';
    					document.location = url;
    				}
                    Lightbox.resetActionSeletor();
                }
            });
                
            $$('.lightboxPageDownloadLink').each(function(element,index)
            {
                element.onclick=function(){
					Lightbox.resetActionSeletor();
					Lightbox.direct_download(selectedLightbox);
                }
            });
					
			$$('.lightboxPageCreateLink').each(function(element,index)
            {
                element.onclick=function(){
    				Lightbox.showCreateWindow(
    					function()
    					{
    						Lightbox.create($('lightboxCreateWindowInput').value,
    							function(lightbox)
    							{
    								Lightbox.closeCreateWindow();
    								Lightbox.refreshManager();
    							}
    						);
    					},
    					function()
    					{
    						Lightbox.closeCreateWindow();
    						LP_resetActionSelector();
    					}
    				);
                }
            });
					

			$$('.lightboxPageRenameLink').each(function(element,index)
            {
                
                element.onclick=function(){
                    // warn and return if not authorised
                    if(Lightbox.managerEditPermission() == false)
                    {
                        Lightbox.showNoEditPermissionWindow();
                        return;
                    }
    				Lightbox.showRenameWindow(selectedLightbox,
    					function()
    					{
    						Lightbox.rename(selectedLightbox, $('lightboxRenameWindowInput').value,
    							function()
    							{
    								Lightbox.closeRenameWindow();
    								Lightbox.refreshManager('?service=lightbox&action=show_lightbox_page&language='+Lightbox.language+'&lightbox=' + selectedLightbox);
    							}
    						);
    					},
    					function()
    					{
    						Lightbox.closeRenameWindow();
    						LP_resetActionSelector();
    					}
    				);	
               }							
			});
					
			$$('.lightboxPageRemoveLink').each(function(element,index)
            {
                element.onclick=function(){
                    
    				Lightbox.showDeleteWindow(selectedLightbox, 
    					function() 
    					{
    						Lightbox._delete(selectedLightbox,
    							function()
    							{	
    								Lightbox.closeDeleteWindow();
    								Lightbox.refreshManager();
    							}
    						);		
    					},
    					function()
    					{
    						Lightbox.closeDeleteWindow();
    						LP_resetActionSelector();
    					}
    				);
                }
			});
					
			$$('.lightboxPageDuplicateLink').each(function(element,index)
            {
                element.onclick=function(){
    				Lightbox.showDuplicateWindow(selectedLightbox,
    					function()
    					{
    						Lightbox.duplicate(selectedLightbox, $('lightboxDuplicateWindowInput').value,
    							function(lightbox)
    							{
    								Lightbox.closeDuplicateWindow();
                                    Lightbox.refreshManager();
    							}
    						);
    					},
    					function()
    					{			
    						Lightbox.closeDuplicateWindow();								
    						LP_resetActionSelector();
    					}
    				);
                }
			});
					
			$$('.lightboxPageAnnotateLink').each(function(element,index)
            {
                element.onclick=function(){
    				Lightbox.showLightboxNotesWindow(selectedLightbox,
    					function()
    					{
    						Lightbox.saveLightboxNotes(selectedLightbox, $('lightboxNotesWindowInput').value,
    							function()
    							{
    								Lightbox.closeLightboxNotesWindow();
    								Lightbox.refreshManager();
    							}
    						);
    					},
    					function()
    					{
    						Lightbox.closeLightboxNotesWindow();
    						LP_resetActionSelector();
    					}
    				);
                }
			});
							
			$$('.lightboxPageEmptyLink').each(function(element,index)
            {
				element.onclick=function(){
				    
                    // warn and return if not authorised
                    if(Lightbox.managerDeletePermission() == false)
                    {
                        Lightbox.showNoDeletePermissionWindow();
                        return;
                    }
                    
				    Lightbox.showEmptyWindow(selectedLightbox,
    					function() 
    					{
    						Lightbox.empty(selectedLightbox,
    							function()
    							{
    								Lightbox.closeEmptyWindow();
    								Lightbox.refreshManager();
    							}
    						);
    					},
    					function()
    					{
    						Lightbox.closeEmptyWindow();
    						LP_resetActionSelector();
    					}									
    				);
                }
			});
					
			$$('.lightboxPageEmailLink').each(function(element,index)
            {
                element.onclick=function(){
                    if(!Lightbox.managerEditPermission())
                    {
                        Lightbox.showNoEditPermissionWindow();
                        return;
                    }
                    Lightbox.showDefaultEmailWindow(Lightbox.getLightboxManagerId());
    				/*Lightbox.showEmailWindow(selectedLightbox,
    					function()
    					{
    						$('lightboxEmailFormErrors').innerHTML = "<span></span>";
    						Lightbox.email(selectedLightbox, 'email', $('lightboxEmailWindowEmail').value, $('lightboxEmailWindowSubject').value, $('lightboxEmailWindowDescription').value, 
    						function () {
    							alert(Lightbox.labels.emailSendMessage);
    							Lightbox.closeEmailWindow();
    						}, 
    						function () {
    							Lightbox.showEmailFormErrors(Lightbox.language);
    						});
    					},
    					function()
    					{
    						Lightbox.closeEmailWindow();
    					}
    				);*/
    				LP_resetActionSelector();
                }
			});

			$$('.lightboxPageShareLink').each(function(element,index)
            {
				element.onclick=function(){
				    if(!Lightbox.managerEditPermission())
                    {
                        Lightbox.showNoEditPermissionWindow();
                        return;
                    }
				    Lightbox.showEmailWindow(selectedLightbox,
    					function()
    					{
    						$('lightboxEmailFormErrors').innerHTML = "<span></span>";
    						Lightbox.email(selectedLightbox, 'share', $('lightboxEmailWindowEmail').value, $('lightboxEmailWindowSubject').value, $('lightboxEmailWindowDescription').value, 
    						function () {
    							alert(Lightbox.labels.emailSendMessage);
    							Lightbox.closeEmailWindow();
    						}, 
    						function () {
    							Lightbox.showEmailFormErrors(Lightbox.language);
    						});
    					},
    					function()
    					{
    						Lightbox.closeEmailWindow();
    					}
    				);
    				LP_resetActionSelector();
                }
			});

			$$('.lightboxPagePrintLink').each(function(element,index)
            {
				element.onclick=function(){
				    Lightbox.showPrintOptionsWindow(
    					function()
    					{		
    						Lightbox.initPrintOptionsWindow();
    					},
    					function()
    					{
    						var parameters = $('layout-selector').value.split('|');
    						
    						Lightbox.showPrintPage(selectedLightbox, parameters[0]);
    						Lightbox.closePrintOptionsWindow();
    						LP_resetActionSelector();
    
    					},
    					function()
    					{
    						Lightbox.closePrintOptionsWindow();
    						LP_resetActionSelector();
    					}
    				);
                }
            });

					   /* Select All Link */
				$$('.lightboxPageSelectAllLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox_content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'mainThumbImage'))
										{
											Element.addClassName(element, 'clicked');
										}
									}
								);
				    }
				});
				/* Select None Link */
				$$('.lightboxPageSelectNoneLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox_content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Lightbox.isImageSelected(element))
										{
											Lightbox.deselectImage(element);
										}
									}
								);
				}
				});
				/* Invert Selection */
				$$('.lightboxPageSelectInverseLink').each(function(el,index){
				el.onclick=function(){
					$A($('lightbox_content').getElementsByTagName('img')).each(
									function(element)
									{
										if (Element.hasClassName(element, 'mainThumbImage'))
										{
											if(Lightbox.isImageSelected(element)){
												Lightbox.deselectImage(element);
											}else{
												Element.addClassName(element, 'clicked');											
											}
											
										}
									}
								);
        				    }
        				});
			$$('.lightboxPageRemoveSelectedLink').each(function(element,index)
            {
				element.onclick=function(){
				    
                    if(Lightbox.managerDeletePermission() == false)
                    {
                        Lightbox.showNoDeletePermissionWindow();
                    }
                    
					var assets = [];
					$A($('lightbox_content').getElementsByTagName('img')).each(
						function(element)
						{
							if (Lightbox.isImageSelected(element))
							{
								assets[assets.length] = object.getObjectId(element);
							}
						}
					);
					Lightbox.removeAsset(Lightbox.getLightboxManagerId(), assets,
						function()
						{
							Lightbox.initPreviewPanel(Lightbox.getLightboxManagerId());
                            if ($('lightbox_name') != null)
        					{
        						$('lightbox_name').onchange();
        					}
						}
		           );
                }
			});
            
            $$('.lightboxPageAddSelectedToBasketLink').each(function(el,index){
				el.onclick=function(){	
					BasketId = Basket.getBasketId();
					if(BasketId >0){
								var assets = [];
								
								$A($('lightbox_content').getElementsByTagName('img')).each(
									function(element)
									{
									   if (Lightbox.isImageSelected(element) && !element.up(".pictureBox").down(".picturePanel .basketLink").hasClassName("inBasket"))
										{
											assets[assets.length] = object.getObjectId(element);
										}
									}
								);
                                for (var i=0;i<assets.length;i++) {
									Basket.addAsset(BasketId, assets[i], Basket.getSequence());
								}
								setTimeout(function(){ Basket.initPreviewPanel(Basket.getBasketId(),function()
                                {
                                    if(Basket.minimized) {
                                        Basket.minimize();
                                    }
                                    else
                                    {
                                        Basket.maximize();
                                    }

                                });},500);
								
					} else{
						Lightbox.showLoginWindow();
					}

				}
				});
                
                /* Multi Move link */
                
                $$('.lightboxPageMoveSelectedLink').each(function(el,index){
                    el.onclick = function(){
                        
                        if(Lightbox.managerDeletePermission() == false)
                        {
                            Lightbox.showNoDeletePermissionWindow();
                            return;
                        }
                        
                        var assets = [];
        				$A($('lightbox_content').getElementsByTagName('img')).each(
        					function(element)
        					{
        						if (Lightbox.isImageSelected(element))
        						{
        							assets[assets.length] = object.getObjectId(element);
        						}
        					}
        				);

        				Lightbox.showCopyMoveWindow(
        					function()
        					{
        					   var newLightbox = $('lightboxCopyMoveWindowSelector').value;
        						Lightbox.moveAssets(Lightbox.getLightboxManagerId(), newLightbox, assets,
        							function()
        							{					
        								Lightbox.initPreviewPanel(newLightbox);
        								Lightbox.closeCopyMoveWindow();
                                        $('lightbox_name').value = newLightbox;
                                        $('lightbox_name').onchange();
        							}
        						);
        					},
        					function()
        					{
        						Lightbox.closeCopyMoveWindow();
        						Lightbox.resetActionSeletor();
        					}
        				);
                    }
                });
													
				/* Multi Download */
				$$('.lightboxPageDownloadSelectedLink').each(function(el,index){
    				el.onclick=function(){	
    					var assets = [];	
    					$$('#lightbox_content img.clicked,#lightbox_content img.clicked2').each(function(element) {
				            assets.push(object.getObjectId(element));
   						});
                        
    					var tt ='';
    					for (var i=0;i<assets.length;i++) {
    						tt = tt + assets[i] + ',';	
    					}
                        
                        if(tt==''){
                            var title = 'Error';
    						var message = 'Please select at least one image to use this feature.';
                            var ok = 'OK';
                            Lightbox.cwAlert(title,message,ok);
    					}else{
    						Asset.downloadCompImage(tt,'1');
    					}
                    }
				});
                
                /* Image Notes link */
				$$('.imageNotesLink').each(function(el,index){
    				el.onclick=function(){
                    var id = Lightbox.getLightboxManagerId();
                    url = '?service=lightbox&action=show_notes_page&language=en&lightbox=' + id;             
                    var slideshow_width = 650;
                    var slideshow_height = 687;
                    var slideshow_scroll = 1;
                    var slideshow_resizeable = 1;
                    var win_left = (screen.width - slideshow_width) / 2;
                    var win_top = (screen.height - slideshow_height) / 2;
                    var winprops = 'address=no,menubar=no,toolbar=no,height='+slideshow_height+',width='+slideshow_width+',top='+win_top+',left='+win_left+',scrollbars='+slideshow_scroll+',resizable='+slideshow_resizeable;
                    win = window.open(url, 'imageNotes',winprops);
    				}
				});
                
                /* Image Notes of Selectedlink */
				$$('.lightboxPageImageNotesSelectedLink').each(function(el,index){
    				el.onclick=function(){
				    
                    var assets = '';
                    
                    $$('#wrapper img.clicked,#wrapper img.clicked2').each(function(el){
                       assets += Lightbox.getObjectId(el) + ','; 
                    });
                    var id = Lightbox.getLightboxManagerId();
                    url = '?service=lightbox&action=show_notes_page&language=en&lightbox=' + id;
                    
                    if(assets != '')
                    {
                        url += '&assets=' + assets.replace(/,$/,'');   
                    }
                                 
                    var slideshow_width = 650;
                    var slideshow_height = 687;
                    var slideshow_scroll = 1;
                    var slideshow_resizeable = 1;
                    var win_left = (screen.width - slideshow_width) / 2;
                    var win_top = (screen.height - slideshow_height) / 2;
                    var winprops = 'address=no,menubar=no,toolbar=no,height='+slideshow_height+',width='+slideshow_width+',top='+win_top+',left='+win_left+',scrollbars='+slideshow_scroll+',resizable='+slideshow_resizeable;
                    win = window.open(url, 'imageNotes',winprops);
    				}
				});
    
    
    // lightbox actions (select)
	if($('lightbox_action_selector')) $('lightbox_action_selector').onchange = 
		function() {
		  
            // lightbox list page or lightbox manager page?
            var pageName = 'manager';
            if($(document.body).hasClassName("lightbox-list-page"))
            {
                pageName = 'list';  
            }
            
            var selectedLightbox;
            var checkedArray;
            
            // determine lightbox ID to act upon
            if(document.selectionList)
            {
                // list: determine lightbox ID from checked item
    			checkedArray = LP_selectedItemArray();
    			if (checkedArray.length == 1) selectedLightbox = checkedArray[0];
            }
            else
            {
                // manager: determine lightbox ID from lightbox_name dropdown
                selectedLightbox = $('lightbox_name').value;
            }
            
			switch (this.value)
			{
				case 'display':
					Lightbox.showLightboxPage(selectedLightbox);
					break;
                    
                case 'arrange':									
					object.resetActionSeletor();
					url = '?service=lightbox&action=show_lightbox_arranger&lightbox=' + selectedLightbox + '&lightbox1=' + selectedLightbox;
					document.location = url;
					break;
                case 'gallery':
                	Lightbox.Gallery(selectedLightbox);
                	Lightbox.resetActionSeletor();
                break;    
                case 'addToBasket':
					if ($('basket-preview-panel')) {
						Lightbox.showAddToBasketWindow(this.language, selectedLightbox,
							function()
							{
								Lightbox.closeAddToBasketWindow();
								var assets = [];
								$$("#mainContent .secondaryContent img.mainThumbImage").each(
									function(imgEl)
									{
									   assets[assets.length] = object.getObjectId(imgEl);
									}
								);
							
								Lightbox.addAssetToBasket(selectedLightbox, assets,
									function()
									{
										Basket.initPreviewPanel(Basket.getBasketId(),
											function()
											{
                                                Lightbox.updateQuantities();
                                                Similars.updateQuantities();
                                                Basket.show();
                                                Lightbox.hide();
                                                Similars.hide();
											}
										);
									}
								);
							},
							function()
							{
								object.closeAddToBasketWindow();
								object.resetActionSeletor();
							}									
						);
					}
					else {
						url = this.language+'/user/show_login_page.html';
						document.location = url;
					}
                    Lightbox.resetActionSeletor();
				
				break;
                
                case 'd_download':
					Lightbox.resetActionSeletor();
					Lightbox.direct_download(selectedLightbox);
				break;
					
				case 'create':
					Lightbox.showCreateWindow(
						function()
						{
							Lightbox.create($('lightboxCreateWindowInput').value,
								function(lightbox)
								{
									Lightbox.closeCreateWindow();
									window.location = window.location;
								}
							);
						},
						function()
						{
							Lightbox.closeCreateWindow();
							LP_resetActionSelector();
						}
					);
					break;

				case 'rename':
                    if(!$('select_'+selectedLightbox).hasClassName("editPermission"))
                    {
                        Lightbox.showNoEditPermissionWindow();
                        LP_resetActionSelector();
                        return;
                    }
					Lightbox.showRenameWindow(selectedLightbox,
						function()
						{
							Lightbox.rename(selectedLightbox, $('lightboxRenameWindowInput').value,
								function()
								{
									Lightbox.closeRenameWindow();
                                    if(pageName == 'list')
                                    {
                                        window.location = '?service=lightbox&action=do_view_list&language='+Lightbox.language+'&lightbox=' + selectedLightbox;
                                    }
                                    else
                                    {
                                        window.location = '?service=lightbox&action=show_lightbox_page&language='+Lightbox.language+'&lightbox=' + selectedLightbox;
                                    }
									
								}
							);
						},
						function()
						{
							Lightbox.closeRenameWindow();
							LP_resetActionSelector();
						}
					);								
					break;
					
				case 'delete':          
					Lightbox.showDeleteWindow(selectedLightbox, 
						function() 
						{
							Lightbox._delete(selectedLightbox,
								function()
								{	
									Lightbox.closeDeleteWindow();
									window.location = window.location;
								}
							);		
						},
						function()
						{
							Lightbox.closeDeleteWindow();
							LP_resetActionSelector();
						}
					);
					break;
					
				case 'duplicate':
					Lightbox.showDuplicateWindow(selectedLightbox,
						function()
						{
							Lightbox.duplicate(selectedLightbox, $('lightboxDuplicateWindowInput').value,
								function(lightbox)
								{
									Lightbox.closeDuplicateWindow();
									window.location = window.location;
								}
							);
						},
						function()
						{			
							Lightbox.closeDuplicateWindow();								
							LP_resetActionSelector();
						}
					);
					break;
					
				case 'annotate':
					Lightbox.showLightboxNotesWindow(selectedLightbox,
						function()
						{
							Lightbox.saveLightboxNotes(selectedLightbox, $('lightboxNotesWindowInput').value,
								function()
								{
									Lightbox.closeLightboxNotesWindow();
									window.location = window.location;
								}
							);
						},
						function()
						{
							Lightbox.closeLightboxNotesWindow();
							LP_resetActionSelector();
						}
					);
					break;
							
				case 'empty':
                    if(!$('select_'+selectedLightbox).hasClassName("deletePermission"))
                    {
                        Lightbox.showNoDeletePermissionWindow();
                        return;
                    }
					Lightbox.showEmptyWindow(selectedLightbox,
						function() 
						{
							Lightbox.empty(selectedLightbox,
								function()
								{
									Lightbox.closeEmptyWindow();
									window.location = window.location;
								}
							);
						},
						function()
						{
							Lightbox.closeEmptyWindow();
							LP_resetActionSelector();
						}									
					);
					break;
					
				case 'email':
                    if(!$('select_'+selectedLightbox).hasClassName("editPermission"))
                    {
                        Lightbox.showNoEditPermissionWindow();
                        LP_resetActionSelector();
                        return;
                    }
                    Lightbox.showDefaultEmailWindow(selectedLightbox);
					/*Lightbox.showEmailWindow(selectedLightbox,
						function()
						{
							$('lightboxEmailFormErrors').innerHTML = "<span></span>";
							Lightbox.email(selectedLightbox, 'email', $('lightboxEmailWindowEmail').value, $('lightboxEmailWindowSubject').value, $('lightboxEmailWindowDescription').value, 
							function () {
								alert(Lightbox.labels.emailSendMessage);
								Lightbox.closeEmailWindow();
							}, 
							function () {
								Lightbox.showEmailFormErrors(Lightbox.language);
							});
						},
						function()
						{
							Lightbox.closeEmailWindow();
						}
					);*/
					LP_resetActionSelector();
					break;

				case 'share':
					Lightbox.showEmailWindow(selectedLightbox,
						function()
						{
							$('lightboxEmailFormErrors').innerHTML = "<span></span>";
							Lightbox.email(selectedLightbox, 'share', $('lightboxEmailWindowEmail').value, $('lightboxEmailWindowSubject').value, $('lightboxEmailWindowDescription').value, 
							function () {
								alert(Lightbox.labels.emailSendMessage);
								Lightbox.closeEmailWindow();
							}, 
							function () {
								Lightbox.showEmailFormErrors(Lightbox.language);
							});
						},
						function()
						{
							Lightbox.closeEmailWindow();
						}
					);
					LP_resetActionSelector();
					break;

				case 'print':
					Lightbox.showPrintOptionsWindow(
						function()
						{		
							Lightbox.initPrintOptionsWindow();
						},
						function()
						{
							var parameters = $('layout-selector').value.split('|');
							
							Lightbox.showPrintPage(selectedLightbox, parameters[0]);
							Lightbox.closePrintOptionsWindow();
							LP_resetActionSelector();

						},
						function()
						{
							Lightbox.closePrintOptionsWindow();
							LP_resetActionSelector();
						}
					);
					break;

				case 'select_all':
					LP_selectAll();
					break;

				case 'unselect_all':
					LP_unselectAll();
					break;

				case 'remove_selected':
					Lightbox.showDeleteWindow(0, 
						function() 
						{
							Lightbox.closeDeleteWindow();
							for(var i=0; i<(checkedArray.length-1); i++) {
								Lightbox._delete(checkedArray[i]);	
							}
							Lightbox._delete(checkedArray[i],
								function()
								{	
									Lightbox.closeDeleteWindow();
									window.location = window.location;
								}
							);		
						},
						function()
						{
							Lightbox.closeDeleteWindow();
							LP_resetActionSelector();
						}
					);
					break;
			}
		};
        
        
        
}

function LP_selectAllCheckbox(checked) {
	if (checked) {
		LP_selectAll();
	}
	else {
		LP_unselectAll();
	}
}

function LP_selectAll() {
	var selArray = document.selectionList.selectionListItem;
	for (var i=0;i<selArray.length;i++){
		selArray[i].checked = true;
	}
	document.getElementById('LP_select_all').checked = true;
	document.getElementById('lightbox_actions_optgroup').disabled = true;
	document.getElementById('lightbox_actions_remove_selected').disabled = false;
	LP_resetActionSelector();
}

function LP_unselectAll() {
	var selArray = document.selectionList.selectionListItem;
	for (var i=0;i<selArray.length;i++){
		selArray[i].checked = false;
	}
	document.getElementById('LP_select_all').checked = false;
	document.getElementById('lightbox_actions_optgroup').disabled = true;
	document.getElementById('lightbox_actions_remove_selected').disabled = true;
	LP_resetActionSelector();
}



function CookieHandler()
{
	this.setCookie = function(c_name,value,expiredays)
	{
		var exdate=new Date();
		exdate.setDate(exdate.getDate()+expiredays);
		document.cookie=c_name+ "=" +escape(value) + ";path=/" +
		((expiredays==null) ? "" : ";");
	}
	
	this.getCookie = function(c_name)
	{
		if (document.cookie.length!=0)
		  {
		  c_start=document.cookie.indexOf(c_name + "=");
		  if (c_start!=-1)
		    {
		    c_start=c_start + c_name.length+1;
		    c_end=document.cookie.indexOf(";",c_start);
		    if (c_end==-1) c_end=document.cookie.length;
		    return unescape(document.cookie.substring(c_start,c_end));
		    }
		  }
		return "";
	}

}	

var CookieHandler = new CookieHandler();

function handlebgcolor() {
	if(CookieHandler.getCookie('bgcolor') !='') {
		for (var i=0; i < document.bgcolorform.bgcolorselect.length; i++) {
			if (document.bgcolorform.bgcolorselect[i].value == CookieHandler.getCookie('bgcolor')) {
				document.bgcolorform.bgcolorselect[i].selected = true;
			}
		}							
	}
}

function setUsername(username){
    CookieHandler.setCookie('username',username,30);
}

function getUsername(){
    return CookieHandler.getCookie('username');
}

function recordStats()
{
    // record browser statistics
    var colord = window.screen.colorDepth;
    var res = window.screen.width + "x" + window.screen.height;
    
    if(!CookieHandler.getCookie("colorDepth") || !CookieHandler.getCookie("screenResolution",res,30))
    {
        CookieHandler.setCookie("colorDepth",colord,30);
        CookieHandler.setCookie("screenResolution",res,30);
    }
}
recordStats();



	
	//----- PREVIEW SCREEN
	
	function lightboxPreview_onSelect()
	{
		if ($('preview_selector'))
		{
			$('preview_selector').disabled = true;
		}
	
		Basket.hidePreviewPanel();
		Basket.hide();
	
		Lightbox.showPreview(Lightbox.getSelectedId(),
			function()
			{
				Lightbox.showPreviewPanel(Lightbox.getSelectedId());	
			}
		);
		
	}
	
	function lightboxSelectedEvent_onLoad(lightbox)
	{
		Lightbox.showPreview(lightbox,
			function()
			{
				Lightbox.showPreviewPanel(lightbox);
			}
		);		
	}
	
	function lightboxCollapseLink_onClick(label)
	{
		Lightbox.collapse(label);
		User.collapseContainer();
	}
	
	function lightboxExpandLink_onClick()
	{
		Lightbox.expand();
		User.expandContainer();
	}
	
	function showEmailedLightboxPage(service, action, language, page, grid_layout, lightbox, code)
	{
	    url = '?service=user&action=do_store_grid_layout&layout=' + grid_layout;  
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function()
			{ 
				document.location = '?service=' + service + '&action=' + action + '&language=' + language + '&page=' + page + '&grid_layout=' + grid_layout + '&lightbox=' + lightbox + '&code=' + code; 
			}
		});
	}	

	function lightboxMainScreenCreateButton_onClick(language)
	{
		Lightbox.showCreateWindow(
			function() 
			{
				
                Lightbox.create($('lightboxCreateWindowInput').value,
					function(id)
					{
						Lightbox.closeCreateWindow();
		
						Lightbox.showContent('en', id, '1', '1');
						
						if (Basket.isPreviewSelected())
						{
							Basket.showPreviewPanel();
						}								
						else
						{
							$('lightbox_name_selector').onchange();
						}	
					}
				);
                
                
			},
            function () {
              Lightbox.closeCreateWindow();  
            }
		);
	}
	
	function lightboxMainScreenRenameButton_onClick(language, lightbox)
	{
		Lightbox.showRenameWindow(lightbox, 
			function() 
			{
				Lightbox.rename(lightbox, $('lightboxRenameWindowInput').value,
					function()
					{
						Lightbox.closeRenameWindow();
						
						$('lightbox_name').onchange();
						
						if (Basket.isPreviewSelected())
						{
							Basket.showPreviewPanel();
						}
						else
						{
							$('lightbox_name_selector').onchange();
						}	
					}
				);
			},
			function()
			{
				Lightbox.closeRenameWindow();
				Lightbox.resetActionSeletor();
			}
		);		
	}	
	
	function lightboxMainScreenDeleteButton_onClick(language, lightbox)
	{
		Lightbox.showDeleteWindow(lightbox,
			function() 
			{
				Lightbox._delete(lightbox,
					function()
					{
						Lightbox.closeDeleteWindow();
						location.reload(true);
					}
				);
			},
			function(){
			 Lightbox.closeDeleteWindow(); 
            }
		);
	}
	
	function lightboxMainScreenEmptyButton_onClick(language, lightbox)
	{
        if(!Lightbox.managerDeletePermission())
        {
            Lightbox.showNoDeletePermissionWindow();
            return;
        }
		Lightbox.showEmptyWindow(lightbox, 
			function() 
			{
				Lightbox.empty(lightbox,
					function()
					{
						Lightbox.closeEmptyWindow();
				
						$('lightbox_name').onchange();
						
						if (Lightbox.isPreviewSelected())
						{
							$('lightbox_name_selector').onchange();
						}
					}
				);
			},
			function(){
			 Lightbox.closeEmptyWindow(); 
            }
			
		);	
	}
	
	function lightboxMainScreenAddToBasketButton_onClick(language, lightbox)
	{
		var addItemList = [];
		$A($('lightbox_content').getElementsByTagName('img')).each(
			function(imgEl)
			{
				if (Element.hasClassName(imgEl, 'imageDraggable'))
				{
					addItemList[addItemList.length] = Lightbox.getObjectId(imgEl);
				}
			}
		);
		Lightbox.showAddToBasketWindow(language, lightbox, 
			function() 
			{
				Lightbox.addAssetToBasket(lightbox, addItemList,
					function()
					{
						Lightbox.closeAddToBasketWindow();
						
						$('lightbox_name').onchange();
						
						Basket.initPreviewPanel(Basket.getBasketId(),
							function()
							{
								Basket.enableSlider();
								Basket.show();
								Lightbox.hide();
							}
						);
					}
				);
			} 
		);
	}
	
	function lightboxMainScreenEmailButton_onClick(lightbox, language)
	{
        if(!Lightbox.managerEditPermission())
        {
            Lightbox.showNoEditPermissionWindow();
            return;
        }
								Lightbox.showEmailWindow(Lightbox.getLightboxId(),
									function()
									{
										$('lightboxEmailFormErrors').innerHTML = "<span></span>";
										Lightbox.email(Lightbox.getLightboxId(), 'email', $('lightboxEmailWindowEmail').value, $('lightboxEmailWindowSubject').value, $('lightboxEmailWindowDescription').value, 
										function () {
                                            var sendMessage = 'The email has been successfully sent.';
											alert(sendMessage);
											Lightbox.closeEmailWindow();
										}, 
										function () {
											Lightbox.showEmailFormErrors(this.language);
										});
									},
									function()
									{
										Lightbox.closeEmailWindow();
									}
								);

	}
	
	function lightboxMainScreenDuplicateButton_onClick(language, lightbox)
	{
		Lightbox.showDuplicateWindow(lightbox,
			function() 
			{
				Lightbox.duplicate(lightbox, $('lightboxDuplicateWindowInput').value,
					function(id)
					{
						Lightbox.closeDuplicateWindow();
		
						Lightbox.showContent(id, '1', '1');
						
						if (Basket.isPreviewSelected())
						{
							Basket.showPreviewPanel();
						}								
						else
						{
							$('lightbox_name_selector').onchange();
						}	
					}
				);
			},
			function(){
			 Lightbox.closeDuplicateWindow(); 
            }
		);
	}
	
	function lightboxMainScreenItemRemoveButton_onClick(item, selected_lightbox_id, language)
	{
	   var isAllowed = Lightbox.managerDeletePermission();
	   if(isAllowed == true)
       {
            Lightbox.removeAsset(selected_lightbox_id, item,
    			function()
    			{
                    $('lightbox_name').onchange();
    		   		if (Lightbox.isPreviewSelected())
    				{
                    	Lightbox.initPreviewPanel(Lightbox.getLightboxId());
    				}
                    
    			}
    		);
        }
        else
        {
            Lightbox.showNoDeletePermissionWindow();   
        }
	}

	function lightboxPreviewScreenAddToBasketButton_onClick(language)
	{
		Lightbox.showAddToBasketWindow(language, Lightbox.getSelectedId(),
			function() 
			{
				Lightbox.addToBasket(lightbox,
					function()
					{
						Lightbox.closeAddToBasketWindow();
						
						if ($('lightbox_name') != null)
						{
							$('lightbox_name').onchange();
						}
					}
				);
			} 
		);
	}
	
	function lightboxShowNotesButton_onClick(language, lightbox, asset, permission)
	{	
		Lightbox.showNotesWindow(language, lightbox, asset, 
			function() 
			{
				Lightbox.saveNote(lightbox, $('lightboxNotesWindowInput').value, asset, 
					function()
					{					
						Lightbox.closeNotesWindow();
						
						if ($('lightbox_name') != null)
						{
							Lightbox.showContent($('lightbox_name').options[$('lightbox_name').selectedIndex].value,1,1);
							$('lightbox_name').onchange();
						}
						else
						{
						
						if(window.opener){
						 
							window.location=window.location;
						}
						
						Lightbox.initPreviewPanel(Lightbox.getLightboxId(),
												function()
												{
													Lightbox.enableSlider();
													Lightbox.show();
													Basket.hide();
												}
											);
							

						}
					}
				);		
			}
		);	
	}
	
	function lightboxGridIcon_onClick(asset, lightbox_name)
	{
		/*
		if (typeof in_lightbox == 'undefined' || typeof browser == 'undefined') 
		{ 
			return false;
		}
		
        sequence_element = document.getElementsByName('lb_sequence');
		
        for (i = 0; i < sequence_element.length; i++)
       	{
			if (sequence_element[i].checked) 
			{
				sequence = sequence_element[i].value;
			}
		}
		*/
		
			sequence = 1;
		
			Lightbox.addAsset(Lightbox.getLightboxId(), asset, sequence,
				function()
				{
					if (Lightbox.isPreviewSelected())
					{
						Lightbox.expand();
					  				
						Lightbox.showPreview(Lightbox.getBasketId(),
							function()
							{
								Lightbox.showPreviewPanel();
								
								/*	
								if (sequence == 1)
								{
									Lightbox.scrollPreviewBottom();
								}
								else
								{
									Lightbox.scrollPreviewTop();
								}
								*/
							}
						);
					}
					
					Lightbox.changeGridIcon(true, asset, 'images/lb_selected.gif');
				}
			);

		/*
		if (Lightbox.getSelectedId() != null && Lightbox.getSelectedId() != '')
		{
			Lightbox.addItem(Lightbox.getLightboxId(), asset, sequence,
				function()
				{
					if (Lightbox.isPreviewSelected())
					{
						Lightbox.expand();
					  				
						Lightbox.showPreview(Lightbox.getSelectedId(),
							function()
							{
								Lightbox.showPreviewPanel();
										
								if (sequence == 1)
								{
									Lightbox.scrollPreviewBottom();
								}
								else
								{
									Lightbox.scrollPreviewTop();
								}
							}
						);
					}
					
					Lightbox.changeGridIcon(true, asset, 'images/lb_selected.gif');
				}
			);
		}
		else
		{
			Lightbox.create(lightbox_name,
				function(id)
				{
					//Lightbox.select(id);

					$('preview_selector').value = 'lightbox';
					$('preview_selector').onchange();
			
			    	Lightbox.addItem(Lightbox.getSelectedId(), asset, sequence,
						function()
						{
							if (Lightbox.isPreviewSelected())
							{
								Lightbox.expand();
					  				
						   		Lightbox.showPreview(Lightbox.getSelectedId(),
						  			function()
						   			{
										Lightbox.showPreviewPanel();
										
										if (sequence == 1)
										{
											Lightbox.scrollPreviewBottom();
										}
										else
										{
											Lightbox.scrollPreviewTop();
										}
						   			}
						   		);
					   		}
					   		
							Lightbox.changeGridIcon(true, asset, 'images/lb_selected.gif');
					   	}
			    	);
				}
			)
		}
		*/
		
		Lightbox.initPreviewPanel(Lightbox.getLightboxId());
		
		//added arranger panel
		Lightbox.initArrangerPanel(Lightbox.getLightboxId());
				
		if (browser.isIE && browser.version == 6)
		{ 
			return false;
		}
	}

	function removeAssetFromLightboxLink_onClick(asset)
	{
       	Lightbox.removeItem(Lightbox.getSelectedId(), asset,
	   		function()
	   		{
	   			if (Lightbox.isPreviewSelected())
	   			{
		        	Lightbox.showPreview(Lightbox.getSelectedId(),
		    			function()
		    			{
							Lightbox.showPreviewPanel();
		    			}
		        	);
	   			}

	   			if ($('lightbox_name') != null)
				{
					$('lightbox_name').onchange();
				}
				
   		       	Lightbox.changeGridIcon(false, asset, 'images/icons/lb_add_front.gif');
		   	}
        );
	}
	
	function lightboxNotes_onChange()
	{
		var max_len = 500;
		
		$('lightboxNotesCharsLeft').value = max_len - $('lightboxNotesWindowInput').value.length;
		
		if ($('lightboxNotesCharsLeft').value < 0)
		{
			$('lightboxNotesWindowInput').value = $('lightboxNotesWindowInput').value.substr(0, max_len);
			$('lightboxNotesCharsLeft').value = 0;
		}
	}



	function showContentPage(service, action, language, qw, page, grid_layout)
	{
	 	url = '?service=user&action=do_store_grid_layout&layout=' + grid_layout;
		new Ajax.Request(url, {method: 'get', asynchronous:true, evalScripts:true,
			onSuccess: function()
			{
				document.location = '?service=' + service + '&action=' + action + '&language=' + language + '&qw=' + qw + '&page=' + page + '&grid_layout=' + grid_layout;
			}
		});
	}
	


function Gallery()
{
    this.language = 'en';
    
    var object = this;
	this.newPopupWindow = function(id,idType)
	{
        // Shows the gallery popup window.
   	    // id is either Set ID or Lightbox ID
        // idType is either 'set' or 'lightbox'
        
        var url = null;
        if(idType=='lightbox')
        {
            url = '?service=gallery&action=show_lightbox_slideshow_page&language=' + this.language + '&'+idType+'=' + id;
        }
        else
        {
            url = '?service=gallery&action=show_slideshow_page&language=' + this.language + '&gallery=1&'+idType+'=' + id;
        }
   	    
   	    var slideshow_width = 850;
		var slideshow_height = 687;
		var slideshow_scroll = 1;
		var slideshow_resizeable = 1;
		var win_left = (screen.width - slideshow_width) / 2;
		var win_top = (screen.height - slideshow_height) / 2;
		var winprops = 'address=no,menubar=no,toolbar=no,height='+slideshow_height+',width='+slideshow_width+',top='+win_top+',left='+win_left+',scrollbars='+slideshow_scroll+',resizable='+slideshow_resizeable;
		
   	    //commented working..
   	    browser=navigator.appName;
   		browserindex = browser.search(/Netscape/);
		if(browserindex >= '0')
		{
		
   	    	//window.open(url, 'viewSlideShow','width=550, height=480');
   	    	win = window.open(url, 'viewSlideShow',winprops);
   	    	if (parseInt(navigator.appVersion) >= 4) 
			{ 
				win.window.focus(); 
			}
   	    	
   	    }
   	    else
   	    {
   	    	window.open(url, 'viewSlideShow', winprops);
   	    	//win = window.open(url, 'viewSlideShow', winprops);
   	    	//if (parseInt(navigator.appVersion) >= 4) 
			//{ 
				//win.window.focus(); 
			//}
   	    	
   	    }
        return false;
   	   
  	}
	
	this.setNewGallery = function(setId)
	{
		gallery_id = setId.value;
		//alert('new gallery id is '+setId.value);
		url = '?service=gallery&action=show_slideshow_page&language=' + this.language + '&gallery=1&set=' + gallery_id;
   	    window.location = url;
	}
	this.setNewLightboxGallery = function(setId)
	{
		gallery_id = setId.value;
	 
		url = '?service=gallery&action=show_lightbox_slideshow_page&language=' + this.language + '&lightbox=' + gallery_id;
   	    window.location = url;
	}	
	this.share = function(setId,idType)
	{
        object.Modal.showEmailWindow(setId,function(){
            // OK action
            Gallery.Modal.email(setId,
                idType, 
                'email', $('lightboxEmailWindowEmail').value, 
                $('lightboxEmailWindowSubject').value, 
                $('lightboxEmailWindowDescription').value,
                function(){
                    object.Modal.closeEmailWindow();   
                });
        },
        function()
        {
            // Cancel action
            object.Modal.closeEmailWindow();
        });
	}
	
	this.searchImage = function(image)
	{
		url = "?service=search&action=do_quick_search&language=' + this.language + '&mime_type=all&q='"+image+"'";
		window.opener.location.href = url;
		window.opener.focus();
	}
    
    
    
    this.Modal =  {
        // A rewrite of some prototype Capture functions in Mootools
        // Can't run prototype and mootools together, so only use this on the slideshow page
        
        showEmailWindow:function(lightbox, on_OK_button_action, on_CANCEL_button_action)
    	{
            // get lightbox modal HTML and insert into page
    		var url = '?service=gallery&action=show_email_window&language=' + object.language + '&lightbox=' + lightbox;
    		var request = new Request.HTML(
            {
                "url":url,
                update: $('galleryEmailWindow'),
                method: 'get',
                evalScripts:true,
    			onSuccess: function()
    			{
    				object.Modal.showBox('galleryEmailWindow', on_OK_button_action, on_CANCEL_button_action); 
    			}
    		});
            request.send();
    	},
    
        showBox:function(window_name, button1_func, button2_func, button3_func, auto_position) {
            // attach events to the modal, style and show
            if(!auto_position) {
                if(document.getElementById('blackout')){
                    document.getElementById('blackout').style.display = 'block'; 
                } else {
                    var newdiv = document.createElement('div');
                    newdiv.setAttribute('id', 'blackout');
                    document.body.appendChild(newdiv);
                    document.getElementById('blackout').style.display = 'block';     
                }
            }
        	buttonFunc = [null, null, null];
        	buttonFunc[0] = button1_func;
        	buttonFunc[1] = button2_func;
        	buttonFunc[2] = button3_func;
        
        	object.Modal.show(window_name);
        
            var divWidth = 0;
            var divHeight = 0;
        
            var viewPortWidth = 0;
            var viewPortHeight = 0;
            var horizontalScroll = 0;
            var verticalScroll = 0;
        
            var hPos = 0;
            var vPos = 0;
        
            var divStyleRef = "";
            var positionMod = "";
        
            viewPortWidth = windowState.getWidth();
            viewPortHeight = windowState.getHeight();
            horizontalScroll = windowState.getScrollX();
            verticalScroll = windowState.getScrollY();
            
        	if($(window_name).hasClass('msgPopupNew')){
            	
                   divWidth = $(window_name).getElement(".msgPopupInside").getSize().x;
            	   divHeight = $(window_name).getElement(".msgPopupInside").getSize().y;
                
        	} else {
        	    divWidth = $(window_name).getSize().x;
        	    divHeight = $(window_name).getSize().y;
        	}
        
            hPos = Math.round((viewPortWidth-divWidth)/2);
            vPos = Math.round((viewPortHeight-divHeight)/2);
        	if($(window_name).hasClass('msgPopupNew')){
        		$(window_name).getElements(".msgPopupInside").setStyle('marginTop',vPos + 'px');
        	} else {
        	    divStyleRef = getStyleObj(window_name);
        	    positionMod = (typeof divStyleRef.top == 'string')?"px":0;
        	    divStyleRef.top = vPos + positionMod;
            	divStyleRef.left = hPos + positionMod;
        	} 
        },
        
        show:function()
        {
            // show given elements
        	for( var i = 0; i < arguments.length; i++ )
        	{
        		var element = ge(arguments[i]);
        
        		if (element && element.style)
        		{
        			element.style.display = '';
        		}
          	}
        
          	return false;
        },
        
        closeEmailWindow:function()
        {
            // hide email window
            hideBox('galleryEmailWindow');
        },
        
        email:function(lightbox, idType, type, email, subject, description, on_success_action, on_failure_action)
    	{
            // send request to email the gallery
    		params = 'type=' + escape(type) + '&email=' + escape(email) + '&subject=' + escape(subject.replace('?','%3F')) + '&description=' + escape(description.replace('?','%3F'));
    		url = '?service=gallery&action=do_email&'+idType+'=' + lightbox;
            var request = new Request.HTML({'url':url, method: 'post', data: params, evalScripts:true,  
    			onSuccess: function(responseTree,responseElements)
    			{
    			 
                    var xml = responseElements[0];
                    
    				var result = xml.getElementsByTagName("result")[0].firstChild.nodeValue;
    
    				if (result == "true")
    				{
    					on_success_action();
    				}
    				else if (result == "false")
    				{
    					on_failure_action();
    				}
    				else
    				{
    					document.location = '?service=error&action=show_db_error_page';
    				}
    				
    				return result;
    			}
    		});
            request.send();
    	}
    }
}




// *** OBJECT ***

var Gallery = new Gallery();


//



var links_visible=false;

function sendEmail(from_email, to_email, subject, name, body)
{

//    alert('sentEmail');
//    alert(from_email + to_email + name + body);

    var msg = '';
    var warning = true;
    var email_format = 1;
    var to_email_format = 0;
    var from_email_format = 0;
    
//    alert(checkemail(to_email));
    
    if(checkemail(to_email)){   
        to_email_format = 1;
    }else{
        warning = false;
        msg = msg + "Enter email address.<br>";
    }
    
    if(checkemail(from_email)){
        from_email_format = 1;
    }else{
        warning = false;
        msg = msg + "Enter email address.<br>";
    }
    
    if(name=='')
    {
        msg = msg + "Enter name.<br>";
        warning = false;
    }
    if(body=='')
    {
        msg = msg + "Enter message";
        warning = false;
    }
//    alert(warning);
    if(warning)
    {        
        $('ajax_response').update();
        new Ajax.Updater('', 'coo/app/integration.php?mode=sendSaticPageEmail&from_email='+from_email+'&to_email='+to_email+'&name='+name+'&subject='+subject+'&body='+body+'&email_format='+email_format, {asynchronous:true, evalScripts:true,onComplete:function(transport){
        alert(transport.responseText);
      } });
    }
    else
    {
        $('ajax_response').update('<font color=red>'+msg+'</font>');
    }  
    
/*
      
*/
        
}


function checkemail(str)
{

	var filter=/^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i
	if (str.length > 0)
	{
		if (filter.test(str))
			return true;
		else{
			return false;
		}
	}

}


function linksVisible(id) {
    var status;
    $$('.'+id).each(function(el){ status = el.getStyle('display')});
//    alert(status);
    if(status=='none')
    {
        $$('.'+id).each(function(el){el.setStyle({display:'block'});  });
    }
    else
    {
        $$('.'+id).each(function(el){el.setStyle({display:'none'});  });
    }
}

