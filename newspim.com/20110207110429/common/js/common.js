$(document).ready(function() {
	// 탑배너 
//    $('#top_ads').jcarousel({
//		auto: 0,
//        wrap: 'circular',
//		scroll: 1,
//		offset: 1
//    });
    
//	$('.family').hover(function(){
//		$('.family a.nl').removeClass("family_close");
//		$('.family a.nl').addClass("family_open");
//		$('.family div.familysiteWrap').removeClass("close");
//		$('.family div.familysiteWrap').addClass("open");
//	}, function(){
//		$('.family a.nl').removeClass("family_open");
//		$('.family a.nl').addClass("family_close");
//		$('.family div.familysiteWrap').removeClass("open");
//		$('.family div.familysiteWrap').addClass("close");
//	});
	try{
		$('.firstMenuList').mouseover(function(){
			$(this).addClass("over");
		});
		$('.firstMenuList').mouseout(function(){
			$(this).removeClass("over");
		});
	}catch(e){}
});

function sendRequest(url,data,handler,async){	
	$.ajax({
		type: 'post'
		, dataType: 'json'
		, url: url
		, data: data
		, async: async
		, success: handler
		, complete: function(xhr,status) {}
		, error: function(xhr, status,error) {} 
	});
}

function viewQuickNews() {
	quicknews_win = window.open('/breakingnews/', 'quicknews_win', 'left='+(screen.availWidth-1024)/2+',top='+(screen.availHeight-600)/2+',width=1024,height=562');
	quicknews_win.focus();
}

function loadTopNews() {
    $('#top_news').jcarousel({
		auto: 12,
        wrap: 'circular',
		scroll: 4,
		offset: 1,
        initCallback: topNewsSlideCallback
    });
}

function topNewsSlideCallback(carousel) {
	carousel.clip.hover(function() {
        carousel.stopAuto();
    }, function() {
        carousel.startAuto();
    });
}

function loadQuickNews() {
    $('#quicknews').jcarousel({
		auto: 3,
        wrap: 'circular',
        vertical: true,
		animation: 'slow',
        scroll: 1,
        offset: 1,
        initCallback: quickNewsSlideCallback
    });
}

function quickNewsSlideCallback(carousel) {
	carousel.clip.hover(function() {
        carousel.stopAuto();
    }, function() {
        carousel.startAuto();
    });
}

function loadPhotoNews(delayTime) {
    $('#photo_thumbs').everyTime(delayTime * 1000, rotateThumbs);
    
    $('#photonews_area img').hover(function() {
    	$('#photo_thumbs').stopTime();
    }, function() {
	    $('#photo_thumbs').everyTime(delayTime * 1000, rotateThumbs);
    }); 
    
    $('#photo_thumbs a').mouseover(function() {
    	var pageUrl = $(this).attr('href');
		var photoUrl = $(this).children().attr('src').replace('_t', '_p');
    	var photoTitle = $(this).children().attr('alt');

		$('#photo_thumbs li').removeClass('on');
		$('#photonews a').attr({href: pageUrl});
		$('#photonews span').html(photoTitle);
    	$('#photonews img').attr({src: photoUrl, alt: photoTitle});
    });
}

function rotateThumbs(i) {
   	var offset = (i % 3) + 1;
   	var pageUrl = $('#photo_thumbs li[name=\'thumb0'+offset+'\'] a').attr('href');
	var photoUrl = $('#photo_thumbs li[name=\'thumb0'+offset+'\'] a').children().attr('src').replace('_t', '_p');
   	var photoTitle = $('#photo_thumbs li[name=\'thumb0'+offset+'\'] a').children().attr('alt');
   
	$('#photo_thumbs li').removeClass('on');
	$('#photo_thumbs li[name=\'thumb0'+offset+'\']').addClass('on');

	$('#photonews a').attr({href: pageUrl});
	$('#photonews span').html(photoTitle);
   	$('#photonews img').attr({src: photoUrl, alt: photoTitle});
}

function setNewsList(elName, data){
	var listData ='';
	$.each(data, function(entryIndex, entry){
		var shortNewsTitle = entry['headLineTitle'];
		var newsTitle = shortNewsTitle.replaceAll('"','&quot;');
		var titleCharacterCount = parseInt(entry['titleCharacterCount']);
		
		if(shortNewsTitle.length>titleCharacterCount)
			shortNewsTitle = shortNewsTitle.substring(0, titleCharacterCount-1)+'..';
		
		listData += '<li><a href="view.jsp?newsId='+entry['newsId']+'" title="'+newsTitle+'">'+shortNewsTitle+'</a></li>\n';
	});
	
	$(elName).html(listData);
}

function flashWrite(url,w,h,id,bg,win){

	// 플래시 코드 정의
	var flashStr=
	"<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=8,0,0,0' width='"+w+"' height='"+h+"' id='"+id+"' align='middle'>"+
	"<param name='movie' value='"+url+"' />"+
	"<param name='wmode' value='"+win+"' />"+
	"<param name='menu' value='false' />"+
	"<param name='quality' value='high' />"+
	"<param name='bgcolor' value='"+bg+"' />"+
	"<embed src='"+url+"' wmode='"+win+"' menu='false' quality='high' bgcolor='"+bg+"' width='"+w+"' height='"+h+"' name='"+id+"' align='middle' type='application/x-shockwave-flash' pluginspage='http://www.macromedia.com/go/getflashplayer' />"+
	"</object>";

	// 플래시 코드 출력
	document.write(flashStr);

}

String.prototype.trim = function(){
	return this.replace(/(^\s*)|(\s*$)/gi, "");
}

String.prototype.replaceAll = function(str1, str2){
	var temp_str = "";
	if (this.trim() != "" && str1 != str2){
		temp_str = this.trim();
		while (temp_str.indexOf(str1) > -1){
			temp_str = temp_str.replace(str1, str2);
		}
	}
	return temp_str;
}

String.prototype.startWith = function(pattern){
    return this.indexOf(pattern) === 0;
  }

String.prototype.endsWith = function(pattern){
    var d = this.length - pattern.length;
    return d >= 0 && this.lastIndexOf(pattern) === d;
}

// make string for json
function makeStringForJson(objectValue){
	var aaa = objectValue;
	objectValue = objectValue.replace(/"/g, "<=quot>") ;
	objectValue = objectValue.replace(/'/g, "<=singleQuot>") ;	
	objectValue = objectValue.replace(/\r\n/g, "<=/r/n>") ;
	objectValue = objectValue.replace(/\n/g, "<=/r/n>") ;
	objectValue = objectValue.replace(/\r/g, "<=/r/n>") ;	
	objectValue = objectValue.replace(/\\/g, "\\\\") ;	
	
	return encodeURIComponent(objectValue);
}

// make general string from jso, this funcion doesn't need when data is transfered from java bean
function makeStringFromJson(objectValue){
	try{	objectValue = decodeURIComponent(objectValue);	}catch(e){}

	objectValue = objectValue.replace(/<=quot>/g, "\"") ;
	objectValue = objectValue.replace(/<=singleQuot>/g, "'") ;	
	objectValue = objectValue.replace(/<=\/r\/n>/g, "\r\n") ;
	
	return objectValue;
}

function makeStringForHtml(objectValue){
	if(objectValue == null)
		return "";
		
	try{
		objectValue = objectValue.replace(/&/g, "&amp;") ;
		objectValue = objectValue.replace(/</g, "&lt;") ;	
		objectValue = objectValue.replace(/>/g, "&gt;") ;
	}catch(e){
	
	}	
	return objectValue;
}
