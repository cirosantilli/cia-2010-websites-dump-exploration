/*---------------------------------------------------------------------------------------------
                                      JAVASCRIPT CODE                                          
  ---------------------------------------------------------------------------------------------
	function name						| description				| use process
  ---------------------------------------------------------------------------------------------
	viewFlash()							| 플래시 출력					| 플래시 출력
  ---------------------------------------------------------------------------------------------*/



// 플래시 출력
function viewFlash(src, width, height)
{
	document.write("<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='https://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0' width='"+width+"' height='"+height+"' id='FLVPlayer' align='top'><param name='allowScriptAccess' value='always' /><param name='allowFullScreen' value='true' /><param name='wmode' value='transparent' /><param name='movie' value='"+src+"' /><param name='quality' value='high' /><embed src='" + src + "' quality='high' pluginspage='https://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash' type='application/x-shockwave-flash' width='" + width + "' height='" + height + "' wmode = 'transparent'></embed></object>");
}


function viewFlash_tv(src, width, height)
{
	document.write("<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='https://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0' width='"+width+"' height='"+height+"' id='FLVPlayer' align='top'><param name='allowScriptAccess' value='always' /><param name='allowFullScreen' value='true' /><param name='wmode' value='transparent' /><param name='movie' value='"+src+"' /><param name='quality' value='high' /><embed src='" + src + "' quality='high' pluginspage='https://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash' type='application/x-shockwave-flash' width='" + width + "' height='" + height + "' wmode = 'transparent'></embed></object>");
}

// 프리에그 동영상
function viewFlashVod(src, width, height)
{
	document.write("<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='https://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0' width='"+width+"' height='"+height+"' id='FLVPlayer' align='top'><param name='allowScriptAccess' value='always' /><param name='allowFullScreen' value='true' /><param name='wmode' value='transparent' /><param name='movie' value='"+src+"' /><param name='quality' value='high' /><embed src='" + src + "' quality='high' pluginspage='https://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash' type='application/x-shockwave-flash' width='" + width + "' height='" + height + "' wmode = 'transparent'></embed></object>");
}


// 플래시 출력
function viewFlash_ad(src, width, height)
{
	document.write ("<object classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' codebase='https://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0' width='" + width + "' height='" + height + "'><param name='movie' value='" + src + "'><param name='play' value='true'><param name='loop' value='true'><param name='quality' value='high'><param name='wmode' value='transparent'><embed width='" + width + "' height='" + height + "' src='" + src + "' play='true' loop='true' quality='high' pluginspage='https://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash' wmode='transparent'></embed></object>");
}



//점선제거
function bluring()
{ 
	if(event.srcElement.tagName=="A"||event.srcElement.tagName=="IMG") document.body.focus(); 
} 
document.onfocusin=bluring;



// 동영상보기 - 테두리 안나오게
function vodView(url, width, height, autostart, showcontrols, showstatusbar) {
    var width_val = 480
    var height_val = 370;
    if(width) width_val = width;
    if(height) height_val = height;

	str="<embed animationatstart=\"0\" autostart=\"true\" displaybackcolor=\"black\" showcontrols=\""+showcontrols+"\" showstatusbar=\""+showstatusbar+"\" showtracker=\"1\" showpositioncontrols=\"0\" pluginspage=\"http://www.microsoft.com/korea/windows/windowsmedia/\" src=\""+url+"\" type=\"video/x-ms-asf-plugin\" height="+height_val+" width="+width_val+"></embed>";
	document.write(str);
}



//새로고침 할때마다 랜덤으로 바뀌는 배너(플래쉬, 이미지 가능)
function Rand_Banner(Banner)
{	

	var cnt = eval(Banner+".length");;
	var newImg = new Image(); 	
	var ran = Math.round(Math.random()*(cnt-1));



	for(i=0; i<cnt; i++){

		if(ran==i){

			src = eval(Banner+"["+i+"][0]");
			width = eval(Banner+"["+i+"][1]");
			height = eval(Banner+"["+i+"][2]");
			gubn = eval(Banner+"["+i+"][3]");


			if(gubn=="IMG"){


				newImg.src = src; 			
				width = newImg.width;
				height = newImg.height;
				document.write('<img src=\"' + src + '\" width=') 
				document.write(width + ' height=' + height + ' '); 
				document.write('border=0><br>'); 


			}else{				

  				viewFlash(src,width,height);

			}


		}		
	}



}




//랜덤하게 초지정대로 출력되어지는 배너 (플래쉬, 이미지 가능)

var aImsi=new Array();
var aRand=new Array();

function uniqueNum(cnt){ //숫자 중복 안되게 랜덤으로 뽑기

	for(i=0;i<=cnt-1;i++){
		aImsi[i]=Math.random()+'-'+i;
	}
	aImsi = aImsi.sort();
	for(i=0;i<cnt;i++){
		tmp=aImsi[i].split("-");
		aRand[i]=tmp[1];
	}
}


function hide_layer(lname){
	document.getElementById(lname).style.visibility='hidden';
}

function show_layer(lname){
	document.getElementById(lname).style.visibility='visible';
}




var newImg = new Image(); 	
var viewFlag = 0;
var delaytime = 0;
var cnt = 0;
var Banner;
var ii = 0; 
function BannerTime(Bn)
{
	
	Banner = Bn;
	cnt = eval(Banner+".length");
	uniqueNum(cnt);
	var su = 0;	
	//alert(aRand);
	for(i=0; i<cnt; i++)
	{
		idx = aRand[i];
		src = eval(Banner+"["+idx+"][0]");
		width = eval(Banner+"["+idx+"][1]");
		height = eval(Banner+"["+idx+"][2]");
		url = eval(Banner+"["+idx+"][4]");
		target = eval(Banner+"["+idx+"][5]");
		su++;
		document.write("<div id='ad"+su+"' style='position:absolute; z-index:1;  visibility:hidden;'>"); //width:390px; height:300px; 


		if(url == ""){
			viewFlash_ad(src, width, height);
		} else {
			newImg.src = src; 			
			width = newImg.width;
			height = newImg.height;
			document.write('<a href=\"'+url+'\" target=\"'+target+'\"><img src=\"' + src + '\" width=');
			document.write(width + ' height=' + height + ' '); 
			document.write('border=0></a><br>'); 
		}

		document.write("</div>");		
	}

	Timerand();
	

}




function Timerand(){


	for(i=1; i<=cnt; i++){
		if(viewFlag == i-1){
			show_layer('ad'+i);
			for(j=1; j<=cnt; j++){
				if(j == i) continue;
				hide_layer('ad'+j);
			}//j


			delaytime = eval(Banner+"["+aRand[ii]+"][3]");
			
			if(cnt-1 == ii) ii = 0;
			else			ii++;

		}
	}//i

	
	viewFlag++;

	if(viewFlag == cnt) viewFlag = 0;

	setTimeout('Timerand()',delaytime);



/*
	if(viewFlag == 0){			
		show_layer('ad1');
		hide_layer('ad2');
		hide_layer('ad3');
		delaytime = eval("Banner5[0][3]");

	}else if(viewFlag == 1){
		show_layer('ad2');
		hide_layer('ad1');
		hide_layer('ad3');
		delaytime = eval("Banner5[1][3]");

	}else if(viewFlag == 2){
		show_layer('ad3');
		hide_layer('ad1');
		hide_layer('ad2');
		delaytime = eval("Banner5[2][3]");
	}

	 viewFlag++;

	 if(viewFlag == cnt) viewFlag = 0;
	 setTimeout('Timerand()',delaytime);
*/

}
