function closeWindow() {
window.close();}

/* Copyright 1997-2004 Omniture, Inc. */

/* s.pageName="" */

/*s.prop1="<SW_ISSUE>"*/

var url=location.href;
s.prop5=document.title
s.pageName=document.title
s.channel="news"

s.campaign=""

s.events="event5"

s.products=""


/* s.pageName="" */

/*s.prop1="<SW_ISSUE>"*/

s.prop5=document.title

s.channel="news"

s.campaign=""

s.events="event5"

s.products=""

s.prop1=""
//alert (s.channel+"\n"+s.prop1+"\n"+s.prop2+"\n"+s.prop3+"\n"+s.prop4+"\n"+s.prop5+"\n"+s.prop6+"\n"+s.prop11+"\n"+s.prop12+"\n"+s.pageName);

if (

url.indexOf("calendar") != -1 || url.indexOf("indy/charles") != -1 || url.indexOf("/religion") != -1 || url.indexOf("/senior") != -1 || url.indexOf("/community") != -1

)

{

s.channel="calendar";

}



if (

url.indexOf("/anniversaries") != -1

)

{

s.channel="anniversaries";

}



if (

url.indexOf("/births") != -1

)

{

s.channel="births";

}



if (

url.indexOf("/sports") != -1

)

{

s.channel="sports";

}



if (

url.indexOf("/engagements") != -1 || url.indexOf("indyeng") != -1 || url.indexOf("/enteeng") != -1 || url.indexOf("/receng") != -1

)

{

s.channel="engagements";

}



if (

url.indexOf("/weddings") != -1

)

{

s.channel="weddings";

}



if (

url.indexOf("/milestones") != -1

)

{

s.channel="milestones";

}



if (

url.indexOf("/marriage") != -1

)

{

s.channel="marriage licenses";

}



if (

url.indexOf("schools") != -1 || url.indexOf("indysch") != -1 || url.indexOf("recsch") != -1 || url.indexOf("entesch") != -1

)

{

s.channel="schools";

}



if (

url.indexOf("/colleges") != -1

)

{

s.channel="college news";

}



if (

url.indexOf("/reunions") != -1

)

{

s.channel="reunions";

}



if (

url.indexOf("/military") != -1

)

{

s.channel="military news";

}



if (

url.indexOf("/people") != -1

)

{

s.channel="people";

}



if (

url.indexOf("/library") != -1 || url.indexOf("/indylib") != -1 || url.indexOf("/reclib") != -1 || url.indexOf("/entelib") != -1

)

{

s.channel="library";

}



if (

url.indexOf("/obits") != -1 || url.indexOf("/indyobits") != -1 || url.indexOf("/recobits") != -1 || url.indexOf("/enteobits") != -1

)

{

s.channel="obituaries";

}



if (

url.indexOf("/letters") != -1 || url.indexOf("/indylet") != -1 || url.indexOf("/reclet") != -1 || url.indexOf("/entelet") != -1

)

{

s.channel="letters";

}



if (

url.indexOf("/honor") != -1

)

{

s.channel="honor rolls";

}



if (

url.indexOf("/search") != -1

)

{

s.channel="in search of";

}



if (

url.indexOf("/morefeatures") != -1

)

{

s.channel="more features";

}



if (

url.indexOf("/week") != -1

)

{

s.channel="weekend";

}



if (

url.indexOf("/edits") != -1

)

{

s.channel="editorials";

}



/*Begin prop1 (Issue in SW)*/

if (

url.indexOf("/indy") != -1 || url.indexOf("independent") != -1

)

{

s.prop1="Independent";

}



if (

url.indexOf("/rec") != -1 || url.indexOf("recorder") != -1

)

{

s.prop1="Recorder";

}



if (

url.indexOf("/ente") != -1 || url.indexOf("enterprise") != -1

)

{

s.prop1="Enterprise";

}



if (

url.indexOf("classifieds") != -1

)

{

s.prop1="Classifieds";

s.channel="Classifieds";

}



if (

url.indexOf("jobsource") != -1 || url.indexOf("classification=employment") != -1

)

{

s.prop1="Jobs";

s.channel="Classifieds";

}



if (

url.indexOf("autosource") != -1 || url.indexOf("classification=transportation") != -1

)

{

s.prop1="Autos";

s.channel="Classifieds";

}



if (

url.toLowerCase().indexOf("homes") != -1 || url.indexOf("classification=real+estate") != -1

)

{

s.prop1="Homes";

s.channel="Classifieds";

}



if (

url.indexOf("merchandise") != -1

)

{

s.prop1="Merchandise";

s.channel="Classifieds";

}



if (

url.indexOf("directories") != -1 || url.indexOf("class1=services") != -1

)

{

s.prop1="Directories";

s.channel="Classifieds";

}



if (

url.indexOf("legal-links") != -1 || url.indexOf("classification=LEGALS") != -1

)

{

s.prop1="Legals";

s.channel="Classifieds";

}



if (

url.indexOf("apartments") != -1 || url.indexOf("classification=real+estate+for+rent") != -1

)

{

s.prop1="Apartments";

s.channel="Classifieds";

}



if (

url.indexOf("announcements") != -1

)

{

s.prop1="Announcements";

s.channel="Classifieds";

}



/*Begin prop1 (Issue in SW)*/



/*End prop1 (Issue in SW)*/



/*Begin channel (Story Type in SW)*/



//FOR PAGES THAT HAVE MYPAGE VARIABLE, WHICH IS MORE RELIABLE THAN USING THE URL. OLD PAGES DON'T HAVE IT SO WE TEST FOR IT FIRST*********************************************

if (typeof(window['myPage']) != "undefined") {
	
	if (myPage.toLowerCase().indexOf("videopage") != -1) {s.channel="Videos";}
	
	if (myPage.toLowerCase().indexOf("neighborhood") != -1) {s.channel="Neighborhoods"; if (typeof(window['mainNeighborhood']) != "undefined") {s.prop1=mainNeighborhood;}}
	
	if (myPage=="MLS") {s.channel="MLS"; if (s.getQueryParam('COUNTY')) {s.prop1="MLS_" + s.getQueryParam('COUNTY');} else {if (url.indexOf("header_") != -1) {var whatCounty1=url.split("header_"); var whatCounty2=whatCounty1[1].split("."); s.prop1="MLS_" + whatCounty2[0];}} if (s.prop1=="MLS_") {s.prop1="MLS";}}

}

	//alert (s.channel);

//alert (s.channel+"\n"+s.prop1+"\n"+s.prop2+"\n"+s.prop3+"\n"+s.prop4+"\n"+s.prop5+"\n"+s.prop6+"\n"+s.prop11+"\n"+s.prop12+"\n"+s.pageName);

/* s.eVar1="" */

/************* DO NOT ALTER ANYTHING BELOW THIS LINE ! **************/

var s_code=s.t();if(s_code)document.write(s_code)

