/*팝업   */
function popsn(url,trgt,w,h) { 
			window.open(url,trgt,'width='+w+',height='+h+',scrollbars=no,resizable=no,copyhistory=no,toolbar=no'); 
		}		
		
function popsy(url,trgt,w,h) { 
			window.open(url,trgt,'width='+w+',height='+h+',scrollbars=yes,resizable=no,copyhistory=no,toolbar=no'); 
		}
	
		
// image roll : : 되는거(모질라에서도)
function menuOver() {
	this.src = this.src.replace("_on.gif", "_off.gif");
}
function menuOut() {
	this.src = this.src.replace("_off.gif", "_on.gif");
}

function imageOver(imgEl) {
	imgEl.src = imgEl.src.replace("_off.gif", "_on.gif");
}
function imageOut(imgEl) {
	imgEl.src = imgEl.src.replace("_on.gif", "_off.gif");
}

function funcSelfList(num,num1,plusNum){
	var startNum = 1;

	for(var i=startNum;i<=num1;i++){        
		var obj = document.getElementById("SelfList_Ti_"+plusNum+"_"+i);
		var obj1 = document.getElementById("SelfList_Co_"+plusNum+"_"+i);		
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}

function funcSelfList02(num,num1){  //  0519 추가
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList02_Ti_"+i);
		var obj1 = document.getElementById("SelfList02_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}

// 0315수요일 추가 (TabMenu 한페이지에 ...)
function funcTabList(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("TabList_Ti_"+i);
		var obj1 = document.getElementById("TabList_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}

function funcSelfList02(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList02_Ti_"+i);
		var obj1 = document.getElementById("SelfList02_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}
function funcSelfList03(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList03_Ti_"+i);
		var obj1 = document.getElementById("SelfList03_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}
function funcSelfList04(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList04_Ti_"+i);
		var obj1 = document.getElementById("SelfList04_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}
function funcSelfList05(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList05_Ti_"+i);
		var obj1 = document.getElementById("SelfList05_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}

function funcSelfList06(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList06_Ti_"+i);
		var obj1 = document.getElementById("SelfList06_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}
function funcSelfList07(num,num1){
	for(var i=1;i<=num1;i++){        
		var obj = document.getElementById("SelfList07_Ti_"+i);
		var obj1 = document.getElementById("SelfList07_Co_"+i);
		if(i==num) {
			obj.style.display = "";
			obj1.style.display = "";
		}	else	{
			obj.style.display = "none";
			obj1.style.display = "none";
		}
	}
}