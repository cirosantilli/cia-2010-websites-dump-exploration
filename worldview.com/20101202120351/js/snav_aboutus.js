

function imgOn(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"on.src");}}

function imgOff(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"off.src");}}

if (document.images)
{
saboutuson=new Image(); saboutuson.src="../img/snav_l1_aboutus_over.gif";
saboutusoff=new Image(); saboutusoff.src="../img/snav_l1_aboutus_off.gif";

ourusteamon=new Image(); ourusteamon.src="../img/snav_l2_ourusteam_over.gif";
ourusteamoff=new Image(); ourusteamoff.src="../img/snav_l2_ourusteam_off.gif";

ourintlteamon=new Image(); ourintlteamon.src="../img/snav_l2_ourintlteam_over.gif";
ourintlteamoff=new Image(); ourintlteamoff.src="../img/snav_l2_ourintlteam_off.gif";

ourinvststraton=new Image(); ourinvststraton.src="../img/snav_l2_ourinvststrat_over.gif";
ourinvststratoff=new Image(); ourinvststratoff.src="../img/snav_l2_ourinvststrat_off.gif";

ourptnrson=new Image(); ourptnrson.src="../img/snav_l2_ourptnrs_over.gif";
ourptnrsoff=new Image(); ourptnrsoff.src="../img/snav_l2_ourptnrs_off.gif";

ourhiston=new Image(); ourhiston.src="../img/snav_l2_ourhist_over.gif";
ourhistoff=new Image(); ourhistoff.src="../img/snav_l2_ourhist_off.gif";

}

