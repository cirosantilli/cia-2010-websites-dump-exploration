var server = document.location.host;
var apDefUrl = "siteId=mobile&storeId=20000&langId=-1&catalogId=20000";
	function get_cookie_4_iPhone(Name) { 	
	var search = Name + "="
        var returnvalue = "";
        if (document.cookie.length > 0) 
        { 	offset = document.cookie.indexOf(search)
            // if cookie exists
            if (offset != -1) 
            {	offset += search.length
				// set index of beginning of value
				end = document.cookie.indexOf(";", offset);
				 // set index of end of cookie value
				if (end == -1) end = document.cookie.length;
				returnvalue = unescape(document.cookie.substring(offset, end))
			}
		}
		if(returnvalue == '7000000000000000999' ||  returnvalue == '7000000000000000998') return true;
		else return false;
	}
	function httpsBasket(isProd,ismobiletest){
	var nomeCookie = ' WCS_SESSION_ID';
	if(isProd) nomeCookie = 'WCS_SESSION_ID';
	var urlToGo;
		if (get_cookie_4_iPhone(nomeCookie)==unescape('%2d1%2c%2d1002%2c20000%2c%2c%2c%2c%2c%2c%2c%2c%2c')) {
			urlToGo = 'http://' + server + '/webapp/wcs/stores/servlet/OrderItemDisplaySecure?'+apDefUrl;
			if(ismobiletest) urlToGo += '&mobiletest=';
			document.location.href = urlToGo;
		} else {
			urlToGo = 'https://' + server + '/webapp/wcs/stores/servlet/OrderItemDisplay?'+apDefUrl+'&remerge=*&merge=*n&allocate=*n&backorder=*n&reverse=*&check=*n&orderId=*&orderItemId=*&quantity=*&lnkFrom=tophome';
			if(ismobiletest) urlToGo += '&mobiletest=';
			document.location.href = urlToGo;
		}
	}
	function logoff(server)	{
	var url = "http://" + server + "/webapp/wcs/stores/servlet/StoreCatalogDisplay?siteId=mobile&storeId=20000&langId=-1&catalogId=20000";
	var logoffUrl = "http://" + server + "/webapp/wcs/stores/servlet/CustomLogoffCmd?siteId=mobile&storeId=20000&URL=" + url;
	document.location.href = logoffUrl;
	}