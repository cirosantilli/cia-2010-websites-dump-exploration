jQuery.noConflict();
    function FillLeaguesFiltr()
    {
        var str = "<select id=\"drpLeagueFiltr\" name=\"drpLeagueFiltr\" style=\"width:140px;\" >"
        str +="<option value=\"0\">Loading ...</option>";
        str += "</select>";
        jQuery('#plhLeagueFiltr').html(str);
        
        var tt = "{}";
       
       jQuery.ajax({
				type: "POST",
				data: tt,
				url: "/SurveyDropsService.asmx/LeaguesForQNav",
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				success: completeLeaguesDropFiltr,
				failure: errorLeaguesDropFiltr 
				});
  }

    function completeLeaguesDropFiltr(val)
    {
        var arr = val.d.split(",");
        var selstr = "";
        var str = "";
       
        str = "<select id=\"drpLeagueFiltr\" name=\"drpLeagueFiltr\" onchange=\"GlobalSelClubForFiltr=0; GlobalSelPlayerForFiltr=0;  FillClubsFiltr(this.value);\" style=\"width:140px;\">"
            str +="<option value=\"0\">Leagues</option>";
          
            for(var i=0; i<arr.length; i=i+2)
            {
            
                if(GlobalSelLeagueForFiltr != "0" && GlobalSelLeagueForFiltr == arr[i])
       
                    selstr = " selected ";  
                else    
                    selstr = "";

                str +="<option value=\"" + arr[i] + "\" " + selstr + " >" + arr[i+1] + "</option>";
            }
        
        str += "</select>";
        
        jQuery('#plhLeagueFiltr').html(str);
    
    }

    function errorLeaguesDropFiltr(error)
    {
        alert("Error !!!" + error);
        var val = error;
        jQuery('#plhLeagueFiltr').html(val);

    }


   
   //------------------------------------------------------------------------------------------

    function FillClubsFiltr(lid)
    {
        if(lid == 0)
            return;

        var str1 = "Loading ...";  

        if(lid == 0)
            str1 = "Team";
            
        var str = "<select id=\"drpClubFiltr\" name=\"drpClubFiltr\" style=\"width:140px;\">"
        str +="<option value=\"0\">" + str1 + "</option>";
        str += "</select>";
        
        jQuery('#plhClubFiltr').html(str);
      
        if(lid == 0)
            return;

        var tt = "{leagueid:'" + lid + "'}";

           jQuery.ajax({
				type: "POST",
				data: tt,
				url: "/SurveyDropsService.asmx/ClubsListForFiltr",
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				success: completeClubsDropFiltr,
				failure: errorClubsDropFiltr
				});  
    }

    function completeClubsDropFiltr(val)
    {
        var arr = val.d.split(",");
        
        var selstr = "";
        var str = "<select id=\"drpClub\" name=\"drpClubFiltr\" style=\"width:140px;\" onchange=\"GlobalSelPlayerForFiltr=0; FillPlayerFiltr(this.value);\" >";
        str +="<option value=\"0\">Team</option>";
       
       // alert(val);
        for(var i=0; i<arr.length; i=i+2)
        {
            if(GlobalSelClubForFiltr != "0" && GlobalSelClubForFiltr == arr[i])
                selstr = " selected ";
            else    
                selstr = "";
                
            str +="<option value=\"" + arr[i] + "\" " + selstr + " >" + arr[i+1] + "</option>";
        }
        
        str += "</select>";
        jQuery('#plhClubFiltr').html(str);
        
        if(GlobalSelPlayerForFiltr == "0")
        {
            var str10 = "<select id=\"drpPlayerFiltr\" name=\"drpPlayerFiltr\" style=\"width:140px;\">"
            str10 +="<option value=\"0\">Player</option>";
            str10 += "</select>";

            jQuery('#plhPlayerFiltr').html(str10);
        }
        
    }

    function errorClubsDropFiltr(error)
    {
        var val = error;
        jQuery('#plhClubFiltr').html(val);
        
    }
 //------------------------------------------------------------------------------------------

    function FillPlayerFiltr(cid)
    {
        var str1 = "Loading";
        
        if(cid == 0)
            str1 = "Player";

        var str = "<select id=\"drpPlayerFiltr\" name=\"drpPlayerFiltr\" style=\"width:140px;\">"
        str +="<option value=\"0\">" + str1 + "</option>";
        str += "</select>";

        jQuery('#plhPlayerFiltr').html(str);
      
        if(cid == 0)
            return;

        var tt = "{clubid:'" + cid + "'}";
        
           jQuery.ajax({
				type: "POST",
				data: tt,
				url: "/SurveyDropsService.asmx/PlayersListForFiltr",
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				success: completePlayerDropFiltr,
				failure: errorPlayerDropFiltr
				});  
    }

    function completePlayerDropFiltr(val)
    {
        var arr = val.d.split(",");
        
        var selstr = "";
        var str = "<select id=\"drpPlayerFiltr\" name=\"drpPlayerFiltr\" style=\"width:140px;\"  >";
        str +="<option value=\"0\">Player</option>";
       
        for(var i=0; i<arr.length; i=i+2)
        {
            if(GlobalSelPlayerForFiltr != "0" && GlobalSelPlayerForFiltr == arr[i])
                selstr = " selected ";
            else    
                selstr = "";
            str +="<option value=\"" + arr[i] + "\" " + selstr + " >" + arr[i+1] + "</option>";
        }
        
        str += "</select>";
        jQuery('#plhPlayerFiltr').html(str);
    }

    function errorPlayerDropFiltr(error)
    {
        var val = error;
        jQuery('#plhPlayerFiltr').html(val);
    }
    