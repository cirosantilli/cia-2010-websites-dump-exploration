jQuery.noConflict(); 
var GlobalRssMoreId="ass";
    function StartRssChannel(dropid)
    {
        var rssid = jQuery.cookie(dropid);
    
        if(rssid != null && rssid != "-1" && !isNaN(rssid))
        {
            var rid = parseInt(rssid);
            if(rid > 0)
                $(dropid).value = rid;
        }

        ShowRssChannel(dropid);
    }
   
    function ShowRssChannel(dropid)
    {
       
        var rssid = $(dropid).value;
        
        if(rssid == null || rssid == "-1")
            return;
            
        if(rssid == "0")
        {
            setYearCookie(dropid, -1);
            window.location.href = window.location.href;
            return;
        }   

        jQuery.cookie(dropid, rssid, {expires: 365});
       
        var boxid = "nbox" + dropid.substr(3);
        var moreid = "#more" + dropid.substr(3);
        GlobalRssMoreId+=moreid+";";
         var str1 = "News are loading ...";

        jQuery('#'+boxid).html(str1);
        jQuery(moreid).hide();
        var tt = "{rssid:'" + rssid + "',boxid:'" + boxid + "'}";
        
        //alert(tt);
   
       jQuery.ajax({
				type: "POST",
				data: tt,
				url: "/RssChannelService.asmx/GetRssChannel",
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				success: completeShowRssChannel,
				failure: errorShowRssChannel 
				}); 
    }
    

    function completeShowRssChannel(val)
    {
         var arr = val.split("|");
        jQuery('#'+arr[0]).html(arr[1]);
    }

    function errorShowRssChannel(error)
    {
        alert("Error !!!" + error);
    }

