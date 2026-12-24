///////////////////////////////////////////////////////////////////////////////////
//
$(document).ready(function() {
	// 뉴스핌 최신기사
	loadTopNews()

	// 핌속보
	loadQuickNews();

	$('#poll_result').click(function() {
		alert('설문조사 투표 및 결과보기');
	});

	// 포토뉴스
	loadPhotoNews(4);
	
	popupWindow();
});

function popupWindow() { 
	try{
//		var popupCookie = getCookie("Openflag"); 
//		if (popupCookie != "NO") { 
//			
//			popup_20101115= window.open('/popup/20101115/popup.jsp','popup_20101115', 'scrollbars=0,left=0 ,top=0,width=430,height=575');
//			popup_20101115.focus();
//		}
	}catch(e){}
} 

function getCookie(name) { 
	var Found = false ; 
	var start, end; 
	var i = 0; 
	while(i <= document.cookie.length){ 
		start = i ; 
		end = start + name.length ; 
		if(document.cookie.substring(start, end) == name){ 
			Found = true ; 
			break ;} 
		i++;
	} 
	if(Found == true){ 
		start = end + 1 ; 
		end = document.cookie.indexOf(";", start); 
		if(end < start) { 
			end = document.cookie.length;
		} 
		return document.cookie.substring(start, end) ;
	} 
	return "";
}