$(function(){
	input();
	document.oncontextmenu=function(){return false;}
});
//IsInteger函数限制输入为整数
function IsInteger(){
	//if(((event.keyCode >= 48) && (event.keyCode <= 57))||event.keyCode == 46||event.keyCode == 45){	
       if(((event.keyCode >= 48) && (event.keyCode <= 57))||event.keyCode == 45){
		event.returnValue = true;
	}else{
		alert("input value is must be a number");
		event.returnValue = false;
	}
}
//IsZInteger限制输入为正整数
function IsZInteger(){
	//if(((event.keyCode >= 48) && (event.keyCode <= 57))||event.keyCode == 46){	
        if(((event.keyCode >= 48) && (event.keyCode <= 57))){
		event.returnValue = true;
	}else{
		alert("input value is must be a number");
		event.returnValue = false;
	}
}

function input(){
	$("*").each(function(index,element){
		if($(this).is(":text")){//输入框不限制按键
			$(this).keydown(function(){
				if(event.keyCode == 116){ //限制[F5]
					event.keyCode = 0;
					event.returnValue = false;
				}
				event.cancelBubble = true;
			});
		}else if($(this).is("textarea")){//输入域不限制按键
			$(this).keydown(function(){
				if(event.keyCode == 116){ //限制[F5]
					event.keyCode = 0;
					event.returnValue = false;
				}				
				event.cancelBubble = true;
			});
		}else { //限制其他标签的操作
			
			$(this).keydown(function(){
				if(event.keyCode == 8){ //限制[BackSpace]
					event.returnValue = false;
				}
				if(event.keyCode == 116){ //限制[F5]
					event.keyCode = 0;
					event.returnValue = false;
				}
			});
		}
	});
}
