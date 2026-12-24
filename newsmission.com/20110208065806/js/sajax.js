function Sajax(){
this.update=function(dom_id,aurl, params) {
	var postvar='';	
	var ajaxopt={};
	ajaxopt.onSuccess=function(){	};
 	ajaxopt.asynchronous=true;
	ajaxopt.evalScripts=true;
	if(params){
		for( key in params) {		postvar += '&'+key +'='+ encodeURIComponent(params[key]);	}
 		ajaxopt.method='post';
 		ajaxopt.postBody=postvar;		
	
	}
 	new Ajax.Updater(dom_id, aurl, ajaxopt);
}
this.request=function(aurl,params) {
	var postvar='';
	for( key in params) {		postvar += '&'+key +'='+ params[key];	}
	new Ajax.Request(aurl, {method:'post', postBody:postvar, asynchronous:true });
}
this.update_exec=function(dom_id,aurl, params,func) {
	var postvar='';	
	var ajaxopt={};
	ajaxopt.onComplete=func;
 	ajaxopt.asynchronous=true;
	ajaxopt.evalScripts=true;
	if(params){
		for( key in params) {		postvar += '&'+key +'='+encodeURIComponent(params[key]);	}
 		ajaxopt.method='post';
 		ajaxopt.postBody=postvar; 		
	}	
 	new Ajax.Updater(dom_id, aurl, ajaxopt);
}
}
var sajax=new Sajax;
var tabfaces={};
function addtabface(fid,q_tab,delay){
	tabfaces[fid]={'q_tab':q_tab,'delay':delay,'on':true,'i':1};
}
function switchontab(fid){	
	if(tabfaces[fid].on){
		ti=tabfaces[fid].i;
		showTab(fid,ti);
		tabfaces[fid].i=(ti==tabfaces[fid].q_tab) ? 1 : ti+1;		
		setTimeout("switchontab("+fid+");", tabfaces[fid].delay);
	}
}
function showTab(fid,id){
	for(i=1;i<=tabfaces[fid].q_tab;i++){
		$('f'+fid+'tab'+i).style.display = (id==i)?'inline':'none';
	}
	tabfaces[fid].i=id;
}
function clicktab(fid,id){tabfaces[fid].on=false; 	if(tabfaces[fid].i==id) return; showTab(fid,id); }

var NMsnb={lock:false, cur:0, buf:{}};
NMsnb.open = function(tid) {
	if (NMsnb.cur == tid) return false;
    if(!NMsnb.lock) NMsnb.cur=tid;   
    if( typeof(NMsnb.buf['f'+NMsnb.cur]) == 'undefined' ) 
	{ 
        NMsnb.lock=true;
        sajax.update_exec('snb_div','/site/partial.php',{cl:1,cb:'F',id:NMsnb.cur},NMsnb.store); 
    }
	else
	{
        $('snb_div').innerHTML = NMsnb.buf['f'+NMsnb.cur];
    }  
}

NMsnb.store = function() 
{
	NMsnb.buf['f'+NMsnb.cur] = $('snb_div').innerHTML; 
	NMsnb.lock=false;
}

// ============================ Font 관련함수=============================
		
//	var article_fontSize = parseInt(getCookie("article_fontSize")); 		
	var article_fontSize = 11; 		

	function initFont() { 
		if ( (article_fontSize < 12) || (article_fontSize > 18) || (isNaN(article_fontSize) == true)) {
			article_fontSize = 11;	
		}

		setFont(article_fontSize);
	}
	
	function setFont(article_fontSize) { 		
		document.getElementById("articleBody").style.fontSize = article_fontSize+"pt";
	}	
	
	function fontPlus() {		
		if (article_fontSize < 17) {
			article_fontSize = article_fontSize + 1; 
			setFont(article_fontSize); 
		}
	}

	function fontMinus() {
		if (article_fontSize > 8) {
			article_fontSize = article_fontSize - 1; 
			setFont(article_fontSize); 
		}
	}
// ============================ /Font 관련 함수============================

function preprint(cid, aid){
	//window.open("/news/print.php/?category_id="+cid+"&article_id="+aid,'print','left=0, top=0, width=666,height=700, scrollbars=1, resizable=1');
	window.open('/news/print.php','print','left=0, top=0, width=666,height=700, scrollbars=1, resizable=1');
	//fprint.target='print';
	//fprint.action='http://www.newsmission.com/news/print.php';
	//fprint.submit()
}

function new_vodplay(aid) {
	window.open("/news/pop_vod.php?a_id="+aid,'vodplay','left=0, top=0, width=620,height=700, scrollbars=1, resizable=0');
}

function sendmail(){
	window.open('/news/sendmail.php?did='+param.did+'&cid='+param.cid,'sendmail','left=0, top=0, width=500,height=490, scrollbars=0, resizable=0');
}

function mogaha_check(){
	window.open('/news/mogaha_check.php', 'NameCheckWindow', 'width=270, height=140, resizable=0, scrollbars=no, status=0, titlebar=0, toolbar=0, left=500, top=400' );
}