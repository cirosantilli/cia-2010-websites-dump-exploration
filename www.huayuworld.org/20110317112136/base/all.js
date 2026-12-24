function addHemidemiBookmark() {
	desc='';
	via='';
	if(document.referrer)via=document.referrer;
	if(typeof(_ref)!='undefined')via=_ref;
	if(window.getSelection)desc=window.getSelection();
	if(document.getSelection)desc=document.getSelection();
	if(document.selection)desc=document.selection.createRange().text;
	if(location.href.indexOf("http://udn.com/NEWS/") > -1 ){
	substart = location.href.lastIndexOf("/");
	subend = location.href.lastIndexOf(".");
	archiveUrl = 'http://forum.udn.com/forum/NewsLetter/NewsPreview?Encode=big5&NewsID='+location.href.substring(substart+1,subend);
	void(open('http://www.hemidemi.com/user_bookmark/new?url='+encodeURIComponent(archiveUrl)+'&title='+encodeURIComponent(document.title)));
        }else{
		void(open('http://www.hemidemi.com/user_bookmark/new?url='+encodeURIComponent(location.href)+'&title='+encodeURIComponent(document.title)));
		}
}

function addMyshareBookmark() {
	desc='';
	via='';
	if(document.referrer)via=document.referrer;
	if(typeof(_ref)!='undefined')via=_ref;
	if(window.getSelection)desc=window.getSelection();
	if(document.getSelection)desc=document.getSelection();
	if(document.selection)desc=document.selection.createRange().text;
	if(location.href.indexOf("http://udn.com/NEWS/") > -1 ){
	substart = location.href.lastIndexOf("/");
	subend = location.href.lastIndexOf(".");
	archiveUrl = 'http://forum.udn.com/forum/NewsLetter/NewsPreview?Encode=big5&NewsID='+location.href.substring(substart+1,subend);
	void(open('http://myshare.url.com.tw/index.php?func=newurl&from=mysharepop&NewsMaster=1&url='+encodeURIComponent(archiveUrl)+'&desc='+encodeURIComponent(document.title)));
        }else{
		void(open('http://myshare.url.com.tw/index.php?func=newurl&from=mysharepop&NewsMaster=1&url='+encodeURIComponent(location.href)+'&desc='+encodeURIComponent(document.title)));
		}
}

function addYahooBookmark() {
	desc='';
	via='';
	if(document.referrer)via=document.referrer;
	if(typeof(_ref)!='undefined')via=_ref;
	if(window.getSelection)desc=window.getSelection();
	if(document.getSelection)desc=document.getSelection();
	if(document.selection)desc=document.selection.createRange().text;
	if(location.href.indexOf("http://udn.com/NEWS/") > -1 ){
	substart = location.href.lastIndexOf("/");
	subend = location.href.lastIndexOf(".");
	archiveUrl = 'http://forum.udn.com/forum/NewsLetter/NewsPreview?Encode=big5&NewsID='+location.href.substring(substart+1,subend);
	void(open('http://tw.myweb2.search.yahoo.com/myresults/bookmarklet?u='+encodeURIComponent(archiveUrl)+'&ei=UTF-8&t='+encodeURIComponent(document.title)));
        }else{
		void(open('http://tw.myweb2.search.yahoo.com/myresults/bookmarklet?u='+encodeURIComponent(location.href)+'&ei=UTF-8&t='+encodeURIComponent(document.title)));
		}
}

function addDeliciousBookmark() {
	desc='';
	via='';
	if(document.referrer)via=document.referrer;
	if(typeof(_ref)!='undefined')via=_ref;
	if(window.getSelection)desc=window.getSelection();
	if(document.getSelection)desc=document.getSelection();
	if(document.selection)desc=document.selection.createRange().text;
	if(location.href.indexOf("http://udn.com/NEWS/") > -1 ){
	substart = location.href.lastIndexOf("/");
	subend = location.href.lastIndexOf(".");
	archiveUrl = 'http://forum.udn.com/forum/NewsLetter/NewsPreview?Encode=big5&NewsID='+location.href.substring(substart+1,subend);
	void(open('https://secure.del.icio.us/login?url='+encodeURIComponent(archiveUrl)+'&title='+encodeURIComponent(document.title)));
        }else{
		void(open('https://secure.del.icio.us/login?url='+encodeURIComponent(location.href)+'&title='+encodeURIComponent(document.title)));
		}
}

function addfURIBookmark() {
	desc='';
	via='';
	if(document.referrer)via=document.referrer;
	if(typeof(_ref)!='undefined')via=_ref;
	if(window.getSelection)desc=window.getSelection();
	if(document.getSelection)desc=document.getSelection();
	if(document.selection)desc=document.selection.createRange().text;
	if(location.href.indexOf("http://udn.com/NEWS/") > -1 ){
	substart = location.href.lastIndexOf("/");
	subend = location.href.lastIndexOf(".");
	archiveUrl = 'http://forum.udn.com/forum/NewsLetter/NewsPreview?Encode=big5&NewsID='+location.href.substring(substart+1,subend);
	void(open('http://www.furl.net/storeIt.jsp?u='+encodeURIComponent(archiveUrl)+'&t='+encodeURIComponent(document.title)));
        }else{
		void(open('http://www.furl.net/storeIt.jsp?u='+encodeURIComponent(location.href)+'&t='+encodeURIComponent(document.title)));
		}
}
function syn_search(value){
	try{
		document.searchform1.s.value=value;
		document.searchform3.q.value=value;
		document.searchform4.s.value=value;
		document.searchform5.q.value=value;
		document.searchform6.s.value=value;
		document.wpf_search_form.search_words.value=value;
	}catch(err){
		//Handle errors here
	}
}
function select_search(item,total){
var i=0;
for(i=1;i<=total;i++){
jQuery("#btn0"+i+"_con").hide();
}
jQuery("#btn0"+item+"_con").show();
}
function menu_m_out(){
//alert(this.id);
//slideopen=-1;
jQuery("#"+this.id+" img:even").show();
jQuery("#"+this.id+" img:odd").hide();
if(this.temp!=1&&this.temp!=2){this.temp=2;

jQuery("#"+this.id+"_content").slideUp("slow",function(){this.parentNode.temp=1;slideopen=1;});

}
//,function(){this.parentNode.temp=1;}
}
var slideopen=1;
function menu_m_on(){
//alert(this.id);
//slideopen=1;
//jQuery("#"+this.id+"a img:even").hide();
jQuery("#"+this.id+" img:even").hide();
jQuery("#"+this.id+" img:odd").show();
if(this.temp!=0&&this.temp!=-1&&slideopen==1&&this.temp!=2){
slideopen=0;

this.temp=0;
jQuery("#"+this.id+"_content").slideDown("slow",function(){this.parentNode.temp=-1;slideopen=1;});
//,function(){this.parentNode.temp=-1;}

	}
}
	function slideinout(obj){
	jQuery("#"+obj+"_content").hide();
	jQuery("#"+obj+" img:odd").hide();
	jQuery("#"+obj).hover(menu_m_on,menu_m_out);
	//jQuery("#"+obj).mouseover(function(){menu_m_out();});
	}


function ch_page(link,total){
var i=1;
for(i=1;i<=total;i++){
document.getElementById('page'+""+i).style.display='none';
document.getElementById("pagenavi").getElementsByTagName('a')[i-1].className='';
	}
	var cur=link.innerHTML;//alert('page'+""+cur);
document.getElementById('page'+""+cur).style.display="block";
link.className="hover";
}
function selectTag(selfObj){
if(!selfObj) return;
var prefix=selfObj.parentNode.parentNode.id;

	var tag = document.getElementById(prefix).getElementsByTagName("li");
	var taglength = tag.length;

	var target;//console.log("prefix:"+prefix+";target:"+taglength);
	for(i=0; i<taglength; i++){
		tag[i].className = "";
		//console.log(tag[i].innerHTML);
		if(tag[i].id==selfObj.parentNode.id) target= i+1;

	}//alert(target);
	selfObj.parentNode.className = "hover";
var j;
	for(i=0; i<tag.length; i++){
	 j=document.getElementById(prefix+(i+1)+'_con');
		// alert(prefix+(i+1)+'_con');
		//console.log(prefix+(i+1)+'_con');
		j.style.display = "none";
	}//console.log(prefix+target);
	document.getElementById(prefix+target+'_con').style.display = "block";


}

function initTable(){
	var tab=document.getElementsByTagName("table");
for(var j=0;j<tab.length;j++) {
    var Ptr=tab[j].getElementsByTagName("tr");

//table是要改的對象的table id
    for (i=0;i<Ptr.length;i++) {
    Ptr[i].className = (i%2>0)?"table_class1":"table_class2";

     Ptr[i].onmouseover=function(){
    this.tmpClass=this.className;
    this.className = "table_class3";
        } ;
    Ptr[i].onmouseout=function(){
    this.className=this.tmpClass;
        	};
    	}
    }

}

function showandhide(divid,l){
var target=document.getElementById(divid).style;

if(target.display=='none'){
target.display='block';
l.innerHTML='-';
}
else{
target.display='none';
l.innerHTML='+';
}

}

function ssologout(){
	window.go_url.location ='http://blog.huayuworld.org/admin.php?op=Logout';
	window.go_url2.location='http://school.huayuworld.org/moodle/login/logout.php';
	window.go_url3.location='http://school.huayuworld.org/moodle02/login/logout.php';
	window.go_url4.location='http://school.huayuworld.org/moodle03/login/logout.php';
	window.go_url5.location='http://school.huayuworld.org/moodle04/login/logout.php';
	window.location='wp-login.php?action=logout';
}

function submit_form(){
				var x=jQuery("#select_form").attr("value");

				if(x==1) {
					  document.searchform1.submit();
				}
	else			if(x==6) {
					  document.searchform6.submit();
				}else if(x==3) {
					  document.searchform3.submit();
				}else if(x==4) {
					  document.searchform4.submit();
				} else if(x==5) {
					  document.searchform5.submit();
				} else if(x==7) {
					  document.searchform7.submit();
				}else if(x==8) {
					  document.searchform8.submit();
				}else{
                    document.wpf_search_form.submit();
				}
}

function submit_form_for_header201005(){
                var x=jQuery('#select_form:select').val();

                if(x==1) {
                      document.searchform1.submit();
                }
                else if(x==6) {
                      document.searchform6.submit();
                }else if(x==3) {
                      document.searchform3.submit();
                }else if(x==4) {
                      document.searchform4.submit();
                } else if(x==5) {
                      document.searchform5.submit();
                } else if(x==7) {
                      document.searchform7.submit();
                }else if(x==8) {
                      document.searchform8.submit();
                }else{
document.wpf_search_form.submit();
                }
                }