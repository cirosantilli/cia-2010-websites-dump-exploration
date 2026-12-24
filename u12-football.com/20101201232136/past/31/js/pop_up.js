var subWin = new Array(1);

function openwindow(){
	subWin[0] = window.open('./shuttle.html','j','resizable=1,scrollbars=1,status=1,width=440,height=800,top=0,left=0,screenX=20,screenY=3');
	subWin[0].focus();
}
function openwindow_02(){
	subWin[1] = window.open('./nishigaoka.html','n','resizable=1,scrollbars=0,status=1,width=440,height=520,top=0,left=0,screenX=20,screenY=3');
	subWin[1].focus();
}
function openwindow_03(){
	subWin[2] = window.open('./j_village_2.html','j2','resizable=1,scrollbars=0,status=1,width=675,height=510,top=0,left=0,screenX=20,screenY=3');
	subWin[2].focus();
}
function openwindow_04(){
	subWin[3] = window.open('./viewing_area.html','v','resizable=1,scrollbars=0,status=1,width=437,height=425,top=0,left=0,screenX=20,screenY=3');
	subWin[3].focus();
}

//●親ウィンドウが閉じられた・移動したとき、ポップアップを閉じる
function closewindow(){
	var i;
	for(i=0;i<subWin.length;i++){
		if(subWin[i] && !subWin[i].closed) subWin[i].close();
	}
}
