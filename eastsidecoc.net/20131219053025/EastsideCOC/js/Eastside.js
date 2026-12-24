/* Location for miscellaneous functions */
var isMobileDevice = {
    Android: function() {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function() {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function() {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function() {
        return navigator.userAgent.match(/IEMobile/i);
    },
    any: function() {
        return (isMobileDevice.Android() || isMobileDevice.BlackBerry() || isMobileDevice.iOS() || isMobileDevice.Opera() || isMobileDevice.Windows());
    }
};

function openBibleGateway(passage, version, features)
{
	var mobile = isMobileDevice.any() ? "mobile." : "";

	var url  = "http://" + mobile + "biblegateway.com/passage/?search=" + escape(passage) + "&version=" + version;
	var feat = features == "undefined" || features == null ? "" : features;
	var name = "bgWin";
	window.open(url, name, feat);
}

function setCookie(c_name,value,exdays)
{
	var exdate=new Date();
	exdate.setDate(exdate.getDate() + exdays);
	var c_value=escape(value) + ((exdays==null) ? "" : "; expires="+exdate.toUTCString());
	document.cookie=c_name + "=" + c_value;
}

function getCookie(c_name)
{
	var i,x,y,arrCookies=document.cookie.split(";");
	for (i=0;i<arrCookies.length;i++)
	{
		x=arrCookies[i].substr(0,arrCookies[i].indexOf("="));
		y=arrCookies[i].substr(arrCookies[i].indexOf("=")+1);
		x=x.replace(/^\s+|\s+$/g,"");
		if (x==c_name)
		{
			return unescape(y);
		}
	}
}

function getYearOptions(selObj, startYear, sort)
{
	selObj.options.length = 0;
		
	var dt = new Date();
	var year = dt.getFullYear();
	
	var opts = new Array();
	for (var idx=startYear; idx < year + 1; idx++)
	{
		opts.push(idx);
	}
	opts.sort();
	
	if (sort == "desc")
	{
		opts.reverse();
	}
	
	var len = opts.length;
	for (var i = 0; i < len; i++)
	{
		selObj.options[i] = new Option(opts[i], opts[i]);
	}
	
}