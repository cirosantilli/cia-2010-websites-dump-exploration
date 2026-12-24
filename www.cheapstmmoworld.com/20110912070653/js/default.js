$("#img_ad1").bind('click', function()
	{
		
		moveandshowdiv('div_ad',1);
		clearInterval(m_tAutoImgShow);
	});
	
	 $("#img_ad2").bind('click', function()
	{
			moveandshowdiv('div_ad',2);
			clearInterval(m_tAutoImgShow);
	});
	
		$("#img_ad3").bind('click', function()
	{
			moveandshowdiv('div_ad',3);
			clearInterval(m_tAutoImgShow);
	});
		

/*$(document).ready(function(){				   
	var nShowdivID = 1;
	var m_tAutodivShow;
	alert("aaa");
	$(document).ready(function(){
	
	$.extend({
	   show:function(){
			nShowdivID++;
			if ( nShowdivID > 2)
				nShowdivID = 1;
			divqiehuan(nShowdivID)
	   }
	});
	m_tAutodivShow = setInterval("$.show()",6000);
});
	




function divqiehuan(nShowdivID)
{
	$("#divbanner").css("background","url(../images/bannerbg".nShowdivID.".jpg) no-repeat");
}
*/



