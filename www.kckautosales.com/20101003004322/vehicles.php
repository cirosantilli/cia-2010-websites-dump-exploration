<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<META HTTP-EQUIV="CACHE-CONTROL" CONTENT="NO-CACHE">
<META HTTP-EQUIV="Pragma" CONTENT="no-cache">
<META HTTP-EQUIV="Expires" CONTENT="-1">
<title>Welcome to KCK Auto Sales!</title>
    <script type="text/javascript" src="/admin/Javascript/jquery-1.3.2.min.js"></script>
    <script type="text/javascript" src="/admin/Javascript/tablesorter.js"></script>
    <script type="text/javascript" src="/admin/Javascript/jquery.tablesorter.pager.js"></script>
    <script type="text/javascript" src="/admin/Javascript/tablesorter_filter.js"></script>
    <script type="text/javascript" src="/admin/Javascript/CookieManipulation.js"></script>
    <script type="text/javascript" src="/admin/Javascript/scripts-pack.js"></script>
    <script type="text/javascript" src="http://ajax.googleapis.com/ajax/libs/swfobject/2.2/swfobject.js"></script>
    
	<!-- Debug (source)
	<script type="text/javascript" src="/admin/Javascript/jquery.cookie.js"></script>    	
    <script type="text/javascript" src="/admin/Javascript/picnet.jquery.tablefilter.js"></script>	
	-->
<style type="text/css">
th.headerSortUp {
    background-image: url(PagingImages/asc.gif);
    /*background-color: #3399FF;*/
}
th.headerSortDown {
    background-image: url(PagingImages/desc.gif);
   /* background-color: #3399FF;*/
}
th.header {
    /*background-image: url(../img/small.gif);*/
    cursor: pointer;
    font-weight: bold;
    background-repeat: no-repeat;
    background-position: center left;
    padding-left: 20px;
    /*border-right: 1px solid #dad9c7;
    margin-left: -1px;*/
}
</style>
<link href="kck_style.css" rel="stylesheet" type="text/css"/>
</head>
<body id="vehicles">
	<div id="header">
		<div id="menu">
			<h1 class="menu">
            	<ul class="cssMenu cssMenum">
					<li class="cssMenui" id="nav_home"><a href="index.php" class="cssMenui">Home</a></li>
					<li class="nav_div"></li>
					<li class="cssMenui" id="nav_vehicles"><a href="vehicles.php" class="cssMenui">Vehicles</a></li>
					<li class="nav_div"></li>
					<li class="cssMenui" id="nav_warranty"><a href="warranty.php" class="cssMenui">Warranty & Policies</a></li>
					<li class="nav_div"></li>
					<li class="cssMenui" id="nav_financing"><a href="financing.php" class="cssMenui">Financing</a></li>
					<li class="nav_div"></li>
					<li class="cssMenui" id="nav_contact"><a href="contact.php" class="cssMenui">Contact Us</a></li>
					<li class="nav_div"></li>
				</ul>
		</div>
	</div>	</div>
	<div id="content">
<h1 class="kck">
Current Inventory
</h1>
            Quick Find: 
        <input type="text" id="quickfind"/>
        <input type="button" id="clear_quickfind" value="Clear"/>
        <br/>
        <br/>
<script language="Javascript">
		var flashvars = {};
		var params = {};
		var tableName="dataTable_kckinventory";    //has to be unique and same to the sorting table below
        var cookieKeepDays = 365;
        $(document).ready(function() {
            //debugger;
            var previousSortList;
            var sPreviousSortList=readCookie(tableName + "_Sorting")

            if (!sPreviousSortList){
                previousSortList = [[2,1],[3,0]];     //default value

            }else{
                var ay=sPreviousSortList.split(",");

                previousSortList=[[parseInt(ay[0]),parseInt(ay[1])]];

            }

            var pageSize;
            var sPageSize=readCookie(tableName + "_Paging_Size");

            if (!sPageSize){
                pageSize = 5;       //default value
            }else{
                pageSize=parseInt(sPageSize);
            }

            var pageNumber;
            var sPageNumber=readCookie(tableName + "_Paging_Number");

            if (!sPageNumber){
                pageNumber = 0;     //default first page
            }else{
                pageNumber=parseInt(sPageNumber);
            }
            
            $("#" + tableName).tablesorter({
                        widthFixed: true,
                        widgets: ['zebra'],
                        headers: {
                        8: { sorter: false }
                        },
                        sortList: previousSortList
                        //sortList: [[0,1]]
                       

                }).bind("mysortStart",function(e,sortObject) {
                    //debugger;
                    var sortValue=  sortObject.i + ',' + sortObject.thisOrder ;
                        createCookie(sortObject.id + '_Sorting',sortValue,cookieKeepDays);
                      
                }).bind("mySetPageSize",function(e,pageObject) {
                        //debugger;
                        
                        createCookie(pageObject.id + '_Paging_Size',pageObject.size,cookieKeepDays);


                }).bind("mySetPageNumber",function(e,pageObject) {
                        //debugger;

                        createCookie(pageObject.id + '_Paging_Number',pageObject.pageNumber,cookieKeepDays);


                }).tablesorterPager({
                        container: $("#pager"),
                        size: pageSize,
                        page: pageNumber
						
                }).tablesorterFilter({filterContainer: "#cb_onlyactive",
                            	filterClearContainer: "#clear_onlyactive",
								filterColumns: [0]},
								{filterContainer: "#quickfind",
                            	filterClearContainer: "#clear_quickfind",
                            	filterColumns: [2,3,4,5,6]
				});
			

                $("#pageSizeSelector").val(pageSize);
            
        });
		function clear_allfilters() {
			$("#cb_onlyactive").click();
			$("#clear_onlyactive").click();
			$("#clear_quickfind").click();
		}
		clear_allfilters();
    </script>
        <table id="dataTable_kckinventory" border="0" cellspacing="0" cellpadding="0" width="100%">
            <thead>
                <tr class="table_header primary">
                    <th width="4%">&nbsp;
                    </th>
                    <th width="15%">&nbsp;</th>
                    <th width="15%">Make
                    </th>
                    <th width="15%">Model
                    </th>
                    <th width="10%">Year
                    </th>
                    <th width="18%">Exterior Color
                    </th>
                    <th width="13%">Price
                    </th>
                    <th width="10%">
                    </th>
                </tr>
            </thead>
            <tbody>
                
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["Chevy_colorado_2004_2"] = {};
flashvars["Chevy_colorado_2004_2"].baseURL="gallery/Chevy_colorado_2004_2/"; 
flashvars["Chevy_colorado_2004_2"].galleryURL = "minigallery.xml";
params["Chevy_colorado_2004_2"] = {};
params["Chevy_colorado_2004_2"].bgcolor = "transparent";
params["Chevy_colorado_2004_2"].wmode = "transparent";
params["Chevy_colorado_2004_2"].allowfullscreen = true;
params["Chevy_colorado_2004_2"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_Chevy_colorado_2004_2", "200", "175", "9.0.124", false, flashvars["Chevy_colorado_2004_2"], params["Chevy_colorado_2004_2"]);
</script><div id="gal_Chevy_colorado_2004_2">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Colorado
							</td>
							<td>2004
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=1">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["jeep"] = {};
flashvars["jeep"].baseURL="gallery/jeep/"; 
flashvars["jeep"].galleryURL = "minigallery.xml";
params["jeep"] = {};
params["jeep"].bgcolor = "transparent";
params["jeep"].wmode = "transparent";
params["jeep"].allowfullscreen = true;
params["jeep"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_jeep", "200", "175", "9.0.124", false, flashvars["jeep"], params["jeep"]);
</script><div id="gal_jeep">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Jeep
							</td>
							<td>Grand Cherokee
							</td>
							<td>2005
							</td>
							<td>White Pearl
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=2">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["f150_2004"] = {};
flashvars["f150_2004"].baseURL="gallery/f150_2004/"; 
flashvars["f150_2004"].galleryURL = "minigallery.xml";
params["f150_2004"] = {};
params["f150_2004"].bgcolor = "transparent";
params["f150_2004"].wmode = "transparent";
params["f150_2004"].allowfullscreen = true;
params["f150_2004"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_f150_2004", "200", "175", "9.0.124", false, flashvars["f150_2004"], params["f150_2004"]);
</script><div id="gal_f150_2004">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>F-150
							</td>
							<td>2004
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=3">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["infiniti"] = {};
flashvars["infiniti"].baseURL="gallery/infiniti/"; 
flashvars["infiniti"].galleryURL = "minigallery.xml";
params["infiniti"] = {};
params["infiniti"].bgcolor = "transparent";
params["infiniti"].wmode = "transparent";
params["infiniti"].allowfullscreen = true;
params["infiniti"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_infiniti", "200", "175", "9.0.124", false, flashvars["infiniti"], params["infiniti"]);
</script><div id="gal_infiniti">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Infiniti
							</td>
							<td>Qx56
							</td>
							<td>2004
							</td>
							<td>Dark Grey
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=4">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["01-explorer"] = {};
flashvars["01-explorer"].baseURL="gallery/01-explorer/"; 
flashvars["01-explorer"].galleryURL = "minigallery.xml";
params["01-explorer"] = {};
params["01-explorer"].bgcolor = "transparent";
params["01-explorer"].wmode = "transparent";
params["01-explorer"].allowfullscreen = true;
params["01-explorer"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_01-explorer", "200", "175", "9.0.124", false, flashvars["01-explorer"], params["01-explorer"]);
</script><div id="gal_01-explorer">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>Explorer Sport trac 
							</td>
							<td>2001
							</td>
							<td>Burgundy 
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=5">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["sporttrac-02"] = {};
flashvars["sporttrac-02"].baseURL="gallery/sporttrac-02/"; 
flashvars["sporttrac-02"].galleryURL = "minigallery.xml";
params["sporttrac-02"] = {};
params["sporttrac-02"].bgcolor = "transparent";
params["sporttrac-02"].wmode = "transparent";
params["sporttrac-02"].allowfullscreen = true;
params["sporttrac-02"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_sporttrac-02", "200", "175", "9.0.124", false, flashvars["sporttrac-02"], params["sporttrac-02"]);
</script><div id="gal_sporttrac-02">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>Explorer Sport trac
							</td>
							<td>2002
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=6">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["03-hondavan"] = {};
flashvars["03-hondavan"].baseURL="gallery/03-hondavan/"; 
flashvars["03-hondavan"].galleryURL = "minigallery.xml";
params["03-hondavan"] = {};
params["03-hondavan"].bgcolor = "transparent";
params["03-hondavan"].wmode = "transparent";
params["03-hondavan"].allowfullscreen = true;
params["03-hondavan"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_03-hondavan", "200", "175", "9.0.124", false, flashvars["03-hondavan"], params["03-hondavan"]);
</script><div id="gal_03-hondavan">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Honda
							</td>
							<td>Odyssey
							</td>
							<td>2003
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=7">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["04-highlinder"] = {};
flashvars["04-highlinder"].baseURL="gallery/04-highlinder/"; 
flashvars["04-highlinder"].galleryURL = "minigallery.xml";
params["04-highlinder"] = {};
params["04-highlinder"].bgcolor = "transparent";
params["04-highlinder"].wmode = "transparent";
params["04-highlinder"].allowfullscreen = true;
params["04-highlinder"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_04-highlinder", "200", "175", "9.0.124", false, flashvars["04-highlinder"], params["04-highlinder"]);
</script><div id="gal_04-highlinder">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Toyota
							</td>
							<td>Highlander 
							</td>
							<td>2004
							</td>
							<td>White Pearl
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=9">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["exterra-03"] = {};
flashvars["exterra-03"].baseURL="gallery/exterra-03/"; 
flashvars["exterra-03"].galleryURL = "minigallery.xml";
params["exterra-03"] = {};
params["exterra-03"].bgcolor = "transparent";
params["exterra-03"].wmode = "transparent";
params["exterra-03"].allowfullscreen = true;
params["exterra-03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_exterra-03", "200", "175", "9.0.124", false, flashvars["exterra-03"], params["exterra-03"]);
</script><div id="gal_exterra-03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Xterra
							</td>
							<td>2003
							</td>
							<td>Silver
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=10">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["altima_03"] = {};
flashvars["altima_03"].baseURL="gallery/altima_03/"; 
flashvars["altima_03"].galleryURL = "minigallery.xml";
params["altima_03"] = {};
params["altima_03"].bgcolor = "transparent";
params["altima_03"].wmode = "transparent";
params["altima_03"].allowfullscreen = true;
params["altima_03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_altima_03", "200", "175", "9.0.124", false, flashvars["altima_03"], params["altima_03"]);
</script><div id="gal_altima_03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Altima
							</td>
							<td>2004
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=11">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["malibu-04"] = {};
flashvars["malibu-04"].baseURL="gallery/malibu-04/"; 
flashvars["malibu-04"].galleryURL = "minigallery.xml";
params["malibu-04"] = {};
params["malibu-04"].bgcolor = "transparent";
params["malibu-04"].wmode = "transparent";
params["malibu-04"].allowfullscreen = true;
params["malibu-04"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_malibu-04", "200", "175", "9.0.124", false, flashvars["malibu-04"], params["malibu-04"]);
</script><div id="gal_malibu-04">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Malibu
							</td>
							<td>2004
							</td>
							<td>Tan
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=12">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["civic-05"] = {};
flashvars["civic-05"].baseURL="gallery/civic-05/"; 
flashvars["civic-05"].galleryURL = "minigallery.xml";
params["civic-05"] = {};
params["civic-05"].bgcolor = "transparent";
params["civic-05"].wmode = "transparent";
params["civic-05"].allowfullscreen = true;
params["civic-05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_civic-05", "200", "175", "9.0.124", false, flashvars["civic-05"], params["civic-05"]);
</script><div id="gal_civic-05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Honda
							</td>
							<td>Civic
							</td>
							<td>2005
							</td>
							<td>Dark Grey
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=13">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["07-tahoe"] = {};
flashvars["07-tahoe"].baseURL="gallery/07-tahoe/"; 
flashvars["07-tahoe"].galleryURL = "minigallery.xml";
params["07-tahoe"] = {};
params["07-tahoe"].bgcolor = "transparent";
params["07-tahoe"].wmode = "transparent";
params["07-tahoe"].allowfullscreen = true;
params["07-tahoe"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_07-tahoe", "200", "175", "9.0.124", false, flashvars["07-tahoe"], params["07-tahoe"]);
</script><div id="gal_07-tahoe">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Tahoe
							</td>
							<td>2007
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=14">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["pacifica-05blk"] = {};
flashvars["pacifica-05blk"].baseURL="gallery/pacifica-05blk/"; 
flashvars["pacifica-05blk"].galleryURL = "minigallery.xml";
params["pacifica-05blk"] = {};
params["pacifica-05blk"].bgcolor = "transparent";
params["pacifica-05blk"].wmode = "transparent";
params["pacifica-05blk"].allowfullscreen = true;
params["pacifica-05blk"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_pacifica-05blk", "200", "175", "9.0.124", false, flashvars["pacifica-05blk"], params["pacifica-05blk"]);
</script><div id="gal_pacifica-05blk">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chrysler
							</td>
							<td>Pacifica
							</td>
							<td>2004
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=15">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["02-CR"] = {};
flashvars["02-CR"].baseURL="gallery/02-CR/"; 
flashvars["02-CR"].galleryURL = "minigallery.xml";
params["02-CR"] = {};
params["02-CR"].bgcolor = "transparent";
params["02-CR"].wmode = "transparent";
params["02-CR"].allowfullscreen = true;
params["02-CR"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_02-CR", "200", "175", "9.0.124", false, flashvars["02-CR"], params["02-CR"]);
</script><div id="gal_02-CR">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Honda
							</td>
							<td>Cr-v
							</td>
							<td>2002
							</td>
							<td>Blue
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=16">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["tahoe_04wht"] = {};
flashvars["tahoe_04wht"].baseURL="gallery/tahoe_04wht/"; 
flashvars["tahoe_04wht"].galleryURL = "minigallery.xml";
params["tahoe_04wht"] = {};
params["tahoe_04wht"].bgcolor = "transparent";
params["tahoe_04wht"].wmode = "transparent";
params["tahoe_04wht"].allowfullscreen = true;
params["tahoe_04wht"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_tahoe_04wht", "200", "175", "9.0.124", false, flashvars["tahoe_04wht"], params["tahoe_04wht"]);
</script><div id="gal_tahoe_04wht">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Tahoe
							</td>
							<td>2003
							</td>
							<td>White Pearl
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=17">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["altima_03red"] = {};
flashvars["altima_03red"].baseURL="gallery/altima_03red/"; 
flashvars["altima_03red"].galleryURL = "minigallery.xml";
params["altima_03red"] = {};
params["altima_03red"].bgcolor = "transparent";
params["altima_03red"].wmode = "transparent";
params["altima_03red"].allowfullscreen = true;
params["altima_03red"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_altima_03red", "200", "175", "9.0.124", false, flashvars["altima_03red"], params["altima_03red"]);
</script><div id="gal_altima_03red">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Altima
							</td>
							<td>2004
							</td>
							<td>Burgundy 
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=18">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["02maxima"] = {};
flashvars["02maxima"].baseURL="gallery/02maxima/"; 
flashvars["02maxima"].galleryURL = "minigallery.xml";
params["02maxima"] = {};
params["02maxima"].bgcolor = "transparent";
params["02maxima"].wmode = "transparent";
params["02maxima"].allowfullscreen = true;
params["02maxima"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_02maxima", "200", "175", "9.0.124", false, flashvars["02maxima"], params["02maxima"]);
</script><div id="gal_02maxima">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Maxima
							</td>
							<td>2003
							</td>
							<td>Maroon
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=19">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["avalanche-04"] = {};
flashvars["avalanche-04"].baseURL="gallery/avalanche-04/"; 
flashvars["avalanche-04"].galleryURL = "minigallery.xml";
params["avalanche-04"] = {};
params["avalanche-04"].bgcolor = "transparent";
params["avalanche-04"].wmode = "transparent";
params["avalanche-04"].allowfullscreen = true;
params["avalanche-04"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_avalanche-04", "200", "175", "9.0.124", false, flashvars["avalanche-04"], params["avalanche-04"]);
</script><div id="gal_avalanche-04">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Avalanche
							</td>
							<td>2004
							</td>
							<td>Dark Grey
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=20">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["acura3.2tl"] = {};
flashvars["acura3.2tl"].baseURL="gallery/acura3.2tl/"; 
flashvars["acura3.2tl"].galleryURL = "minigallery.xml";
params["acura3.2tl"] = {};
params["acura3.2tl"].bgcolor = "transparent";
params["acura3.2tl"].wmode = "transparent";
params["acura3.2tl"].allowfullscreen = true;
params["acura3.2tl"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_acura3.2tl", "200", "175", "9.0.124", false, flashvars["acura3.2tl"], params["acura3.2tl"]);
</script><div id="gal_acura3.2tl">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Acura
							</td>
							<td>3.2tl
							</td>
							<td>2002
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=21">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["nissan murano 07"] = {};
flashvars["nissan murano 07"].baseURL="gallery/nissan murano 07/"; 
flashvars["nissan murano 07"].galleryURL = "minigallery.xml";
params["nissan murano 07"] = {};
params["nissan murano 07"].bgcolor = "transparent";
params["nissan murano 07"].wmode = "transparent";
params["nissan murano 07"].allowfullscreen = true;
params["nissan murano 07"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_nissan murano 07", "200", "175", "9.0.124", false, flashvars["nissan murano 07"], params["nissan murano 07"]);
</script><div id="gal_nissan murano 07">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Murano
							</td>
							<td>2007
							</td>
							<td>Maroon
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=22">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["trailblazer 05"] = {};
flashvars["trailblazer 05"].baseURL="gallery/trailblazer 05/"; 
flashvars["trailblazer 05"].galleryURL = "minigallery.xml";
params["trailblazer 05"] = {};
params["trailblazer 05"].bgcolor = "transparent";
params["trailblazer 05"].wmode = "transparent";
params["trailblazer 05"].allowfullscreen = true;
params["trailblazer 05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_trailblazer 05", "200", "175", "9.0.124", false, flashvars["trailblazer 05"], params["trailblazer 05"]);
</script><div id="gal_trailblazer 05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>TrailBlazer
							</td>
							<td>2005
							</td>
							<td>Grey
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=23">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["rangerover 03"] = {};
flashvars["rangerover 03"].baseURL="gallery/rangerover 03/"; 
flashvars["rangerover 03"].galleryURL = "minigallery.xml";
params["rangerover 03"] = {};
params["rangerover 03"].bgcolor = "transparent";
params["rangerover 03"].wmode = "transparent";
params["rangerover 03"].allowfullscreen = true;
params["rangerover 03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_rangerover 03", "200", "175", "9.0.124", false, flashvars["rangerover 03"], params["rangerover 03"]);
</script><div id="gal_rangerover 03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Land Rover
							</td>
							<td>Range Rover
							</td>
							<td>2003
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=24">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["explorer 03"] = {};
flashvars["explorer 03"].baseURL="gallery/explorer 03/"; 
flashvars["explorer 03"].galleryURL = "minigallery.xml";
params["explorer 03"] = {};
params["explorer 03"].bgcolor = "transparent";
params["explorer 03"].wmode = "transparent";
params["explorer 03"].allowfullscreen = true;
params["explorer 03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_explorer 03", "200", "175", "9.0.124", false, flashvars["explorer 03"], params["explorer 03"]);
</script><div id="gal_explorer 03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>Explorer
							</td>
							<td>2003
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=25">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["accord-03"] = {};
flashvars["accord-03"].baseURL="gallery/accord-03/"; 
flashvars["accord-03"].galleryURL = "minigallery.xml";
params["accord-03"] = {};
params["accord-03"].bgcolor = "transparent";
params["accord-03"].wmode = "transparent";
params["accord-03"].allowfullscreen = true;
params["accord-03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_accord-03", "200", "175", "9.0.124", false, flashvars["accord-03"], params["accord-03"]);
</script><div id="gal_accord-03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Honda
							</td>
							<td>Accord
							</td>
							<td>2003
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=26">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["camry-04"] = {};
flashvars["camry-04"].baseURL="gallery/camry-04/"; 
flashvars["camry-04"].galleryURL = "minigallery.xml";
params["camry-04"] = {};
params["camry-04"].bgcolor = "transparent";
params["camry-04"].wmode = "transparent";
params["camry-04"].allowfullscreen = true;
params["camry-04"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_camry-04", "200", "175", "9.0.124", false, flashvars["camry-04"], params["camry-04"]);
</script><div id="gal_camry-04">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Toyota
							</td>
							<td>Camry
							</td>
							<td>2004
							</td>
							<td>Silver
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=27">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["altima-08"] = {};
flashvars["altima-08"].baseURL="gallery/altima-08/"; 
flashvars["altima-08"].galleryURL = "minigallery.xml";
params["altima-08"] = {};
params["altima-08"].bgcolor = "transparent";
params["altima-08"].wmode = "transparent";
params["altima-08"].allowfullscreen = true;
params["altima-08"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_altima-08", "200", "175", "9.0.124", false, flashvars["altima-08"], params["altima-08"]);
</script><div id="gal_altima-08">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Altima
							</td>
							<td>2008
							</td>
							<td>White Pearl
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=28">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["impala-08"] = {};
flashvars["impala-08"].baseURL="gallery/impala-08/"; 
flashvars["impala-08"].galleryURL = "minigallery.xml";
params["impala-08"] = {};
params["impala-08"].bgcolor = "transparent";
params["impala-08"].wmode = "transparent";
params["impala-08"].allowfullscreen = true;
params["impala-08"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_impala-08", "200", "175", "9.0.124", false, flashvars["impala-08"], params["impala-08"]);
</script><div id="gal_impala-08">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Impala
							</td>
							<td>2008
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=29">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["civic hid-03"] = {};
flashvars["civic hid-03"].baseURL="gallery/civic hid-03/"; 
flashvars["civic hid-03"].galleryURL = "minigallery.xml";
params["civic hid-03"] = {};
params["civic hid-03"].bgcolor = "transparent";
params["civic hid-03"].wmode = "transparent";
params["civic hid-03"].allowfullscreen = true;
params["civic hid-03"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_civic hid-03", "200", "175", "9.0.124", false, flashvars["civic hid-03"], params["civic hid-03"]);
</script><div id="gal_civic hid-03">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Honda
							</td>
							<td>Civic-Hibrid
							</td>
							<td>2003
							</td>
							<td>Light Blue
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=30">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["nis max 05"] = {};
flashvars["nis max 05"].baseURL="gallery/nis max 05/"; 
flashvars["nis max 05"].galleryURL = "minigallery.xml";
params["nis max 05"] = {};
params["nis max 05"].bgcolor = "transparent";
params["nis max 05"].wmode = "transparent";
params["nis max 05"].allowfullscreen = true;
params["nis max 05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_nis max 05", "200", "175", "9.0.124", false, flashvars["nis max 05"], params["nis max 05"]);
</script><div id="gal_nis max 05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Maxima
							</td>
							<td>2005
							</td>
							<td>Silver
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=31">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["camry 98"] = {};
flashvars["camry 98"].baseURL="gallery/camry 98/"; 
flashvars["camry 98"].galleryURL = "minigallery.xml";
params["camry 98"] = {};
params["camry 98"].bgcolor = "transparent";
params["camry 98"].wmode = "transparent";
params["camry 98"].allowfullscreen = true;
params["camry 98"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_camry 98", "200", "175", "9.0.124", false, flashvars["camry 98"], params["camry 98"]);
</script><div id="gal_camry 98">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Toyota
							</td>
							<td>Camry
							</td>
							<td>1998
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=32">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["f-150-04"] = {};
flashvars["f-150-04"].baseURL="gallery/f-150-04/"; 
flashvars["f-150-04"].galleryURL = "minigallery.xml";
params["f-150-04"] = {};
params["f-150-04"].bgcolor = "transparent";
params["f-150-04"].wmode = "transparent";
params["f-150-04"].allowfullscreen = true;
params["f-150-04"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_f-150-04", "200", "175", "9.0.124", false, flashvars["f-150-04"], params["f-150-04"]);
</script><div id="gal_f-150-04">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>F-150
							</td>
							<td>2004
							</td>
							<td>White
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=33">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["04-f150"] = {};
flashvars["04-f150"].baseURL="gallery/04-f150/"; 
flashvars["04-f150"].galleryURL = "minigallery.xml";
params["04-f150"] = {};
params["04-f150"].bgcolor = "transparent";
params["04-f150"].wmode = "transparent";
params["04-f150"].allowfullscreen = true;
params["04-f150"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_04-f150", "200", "175", "9.0.124", false, flashvars["04-f150"], params["04-f150"]);
</script><div id="gal_04-f150">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>F-150
							</td>
							<td>2004
							</td>
							<td>Black
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=34">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["freestar-05"] = {};
flashvars["freestar-05"].baseURL="gallery/freestar-05/"; 
flashvars["freestar-05"].galleryURL = "minigallery.xml";
params["freestar-05"] = {};
params["freestar-05"].bgcolor = "transparent";
params["freestar-05"].wmode = "transparent";
params["freestar-05"].allowfullscreen = true;
params["freestar-05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_freestar-05", "200", "175", "9.0.124", false, flashvars["freestar-05"], params["freestar-05"]);
</script><div id="gal_freestar-05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Ford
							</td>
							<td>Freestar Passenger
							</td>
							<td>2005
							</td>
							<td>Burgundy 
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=35">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["trailblazer-06"] = {};
flashvars["trailblazer-06"].baseURL="gallery/trailblazer-06/"; 
flashvars["trailblazer-06"].galleryURL = "minigallery.xml";
params["trailblazer-06"] = {};
params["trailblazer-06"].bgcolor = "transparent";
params["trailblazer-06"].wmode = "transparent";
params["trailblazer-06"].allowfullscreen = true;
params["trailblazer-06"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_trailblazer-06", "200", "175", "9.0.124", false, flashvars["trailblazer-06"], params["trailblazer-06"]);
</script><div id="gal_trailblazer-06">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>TrailBlazer
							</td>
							<td>2006
							</td>
							<td>Gold
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=36">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["pathfinder-05"] = {};
flashvars["pathfinder-05"].baseURL="gallery/pathfinder-05/"; 
flashvars["pathfinder-05"].galleryURL = "minigallery.xml";
params["pathfinder-05"] = {};
params["pathfinder-05"].bgcolor = "transparent";
params["pathfinder-05"].wmode = "transparent";
params["pathfinder-05"].allowfullscreen = true;
params["pathfinder-05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_pathfinder-05", "200", "175", "9.0.124", false, flashvars["pathfinder-05"], params["pathfinder-05"]);
</script><div id="gal_pathfinder-05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Nissan
							</td>
							<td>Pathfinder
							</td>
							<td>2005
							</td>
							<td>Green
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=37">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["blazer-99"] = {};
flashvars["blazer-99"].baseURL="gallery/blazer-99/"; 
flashvars["blazer-99"].galleryURL = "minigallery.xml";
params["blazer-99"] = {};
params["blazer-99"].bgcolor = "transparent";
params["blazer-99"].wmode = "transparent";
params["blazer-99"].allowfullscreen = true;
params["blazer-99"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_blazer-99", "200", "175", "9.0.124", false, flashvars["blazer-99"], params["blazer-99"]);
</script><div id="gal_blazer-99">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Chevrolet
							</td>
							<td>Blazer
							</td>
							<td>1999
							</td>
							<td>Burgundy
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=38">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["4runner-05"] = {};
flashvars["4runner-05"].baseURL="gallery/4runner-05/"; 
flashvars["4runner-05"].galleryURL = "minigallery.xml";
params["4runner-05"] = {};
params["4runner-05"].bgcolor = "transparent";
params["4runner-05"].wmode = "transparent";
params["4runner-05"].allowfullscreen = true;
params["4runner-05"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_4runner-05", "200", "175", "9.0.124", false, flashvars["4runner-05"], params["4runner-05"]);
</script><div id="gal_4runner-05">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Toyota
							</td>
							<td>4Runner
							</td>
							<td>2005
							</td>
							<td>Silver
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=39">Details</a>
							</td>
						</tr>
						<tr align="center">
							<td>
							</td>
							<td>
<script type="text/javascript">
flashvars["07navi"] = {};
flashvars["07navi"].baseURL="gallery/07navi/"; 
flashvars["07navi"].galleryURL = "minigallery.xml";
params["07navi"] = {};
params["07navi"].bgcolor = "transparent";
params["07navi"].wmode = "transparent";
params["07navi"].allowfullscreen = true;
params["07navi"].allowscriptaccess = "always";
swfobject.embedSWF("gallery/simpleviewer.swf", "gal_07navi", "200", "175", "9.0.124", false, flashvars["07navi"], params["07navi"]);
</script><div id="gal_07navi">SimpleViewer requires JavaScript and the Flash Player. <a href="http://get.adobe.com/flashplayer/">Get Flash</a></div>
							</td>
							<td>Lincoln
							</td>
							<td>Navigator
							</td>
							<td>2007
							</td>
							<td>Chochlate
							</td>
							<td align="right">$0.00
							</td>
							<td><a href="inventory_details.php?vehicle=40">Details</a>
							</td>
						</tr>
            </tbody>
                    </table>
        <br />
<div id="pager" align="center" class="pager">
	<form>
      <table width="100%">
        <tr width="20%">
          <td>&nbsp;</td>
          <td align="center" width="60%"> 
            <img src="/admin/PagingImages/first.png" class="first"/>
            <img src="/admin/PagingImages/prev.png" class="prev"/>
            <input type="text" class="pagedisplay" size="4" readonly="readonly" style="line-height:20px; border:none; background:none; text-align:center; font-size:14pt; font-weight:bold;" />
            <img src="/admin/PagingImages/next.png" class="next"/>
            <img src="/admin/PagingImages/last.png" class="last"/>
           </td>
           <td width="20%" align="left">
            <select id="pageSizeSelector" class="pagesize" style="line-height:20px;">
                
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
            </select>
          </td>
        </tr>
      </table>
	</form>
</div></div>
<body id="home">
<div id=footer>
&copy; 2010 KCK Automotive Inc  &middot;  716 Kansas Avenue, Kansas City, KS 66105 &middot; (913) 940-0903
</div></body>
</html>