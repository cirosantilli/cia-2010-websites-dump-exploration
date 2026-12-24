
function toggleTextOut(e,txtval){if(e.value=="")e.value=txtval;}
function toggleTextIn(e,txtval){if(e.value==txtval)e.value="";else e.select();}
function searchboxValidate(e,val){var searchText=$("#"+e).attr("value");if(searchText==val||searchText==""){$("#"+e).focus();return false;}
return true;}
function spamFreeEmailLink(user,domain,tag){if(tag){document.write('<a  target="_blank" href="'+'mailto:'+user+'@'+domain+'">'+user+'@'+domain+'</a>');}else{document.write(user+'@'+domain);}}
function spamFreeEmailLinkWithTitle(user,domain){document.write('<a target="_blank" href="'+'mailto:'+user+'@'+domain+'" title="'+title+'" >'+user+'@'+domain+'</a>');}
function resetCareerForm(){$('label.error').hide();document.jobApplication.reset();}
function equalHeight(group){tallest=0;group.each(function(){thisHeight=$(this).height();if(thisHeight>tallest){tallest=thisHeight;}});group.height(tallest);}
$(document).ready(function(){$("div.nav-main").find("#nav-top-media li.current").find("a:first").find("img").removeAttr("onmouseout").trigger("mouseover");$(".inner-nav-media").hover(function(){$(this).parent("li").find("a:first").find("img").trigger("onmouseover");},function(){$(this).parent("li").find("a:first").find("img").trigger("onmouseout");})
$('#nav-top-media > li').each(function(i){var liCount=i+1;$(this).addClass("nav-item-"+liCount);});$('.nav-main li a').hover(function(){$(this).parent("li").find("div.inner-nav-media").show();$(this).parent("li").find(".menu-page").hide();$(this).parent("li").find(".nav-info").show();$(this).parent("li").addClass('on');$(this).parent("li").find("div.inner-nav-media ul li a").addClass('current');},function(){});$('.nav-main li').hover(function(){$(this).find("div.inner-nav-media").show();$(this).find(".menu-page").hide();$(this).find(".nav-info").show();$(this).addClass('on');$(this).find("div.inner-nav-media ul li a").addClass('current');$(this).find("div.inner-nav-media").show();$(this).find(".nav-info").show();},function(){$(this).removeClass('on');$(this).find("div.inner-nav-media").hide();$(this).find("div.inner-nav-media .nav-info .menu-page").show();$(this).removeClass('leftToright');});if($("div.container-outer").hasClass('contactus')||$("div.container-outer").hasClass('careers')){var currloc=window.location+'';var splitter=currloc.split("?");$(".global ul").find("a[href='"+splitter[0]+"']").parent("li").addClass("current");}
$(".breadcrumb").find("a").each(function(i){if(i!=0){$(".global > ul").find("a[href='"+this.href+"']").parents("li").addClass("current");}});$('.nav-main li li').hover(function(){$(this).parents("div.inner-nav-media").find('.menu-page').hide();$('#mega-'+$(this).find("a").attr('rel')).show();if($(this).parents("li").hasClass("nav-item-4")||$(this).parents("li").hasClass("nav-item-5")){$(this).parents("li").addClass("leftToright");}
$('#mega-'+$(this).find("a").attr('rel')).show();$(this).parents("div.inner-nav-media").find('.menu-page').hide();$('#mega-'+$(this).find("a").attr('rel')).show();},function(){$('#mega-'+$(this).find("a").attr('rel')).show();$(this).parents('li').find("div.inner-nav-media .nav-info").hide();})
$('.menu-page').hover(function(){var menuId=$(this).attr('id');var menuIdfinal=menuId.substring(5,menuId.length);$(this).parent('.inner-nav-media').find('ul li a').each(function(){if($(this).attr('rel')==menuIdfinal){$(this).find("img").trigger("onmouseover");}})},function(){$(this).parent('.inner-nav-media').find('ul li a img').trigger('onmouseout');})
$("img.prettyPhoto").parent("a").prettyPhoto();$(".emailtofriend").prettyPhoto({animationSpeed:"slow",theme:"email",slideshow:2000,autoplay_slideshow:false,show_title:false});$("ul.list-general li:last").addClass("last");$("div.related-links ul ul li:last").addClass("last");$("ul.list-contact li:first").addClass("first");$("table.list-table tr:last").addClass("last");equalHeight($("div.businesses div.block h2"));equalHeight($("ul.featured-project-list li"));$(".swap").hover(function(){if($(this).attr("src").indexOf("-on.")==-1){var newSrc=$(this).attr("src");newSrc=(newSrc.replace(/.jpg|.gif|.png/,'-on'+newSrc.substr(newSrc.length-4)));$(this).attr("src",newSrc);}},function(){if($(this).attr("src").indexOf("-on.")>0){var oldSrc=$(this).attr("src").replace('-on.','.');$(this).attr("src",oldSrc);}});$(".list-contact li h3").not(':first').removeClass('open');$("div.wid-contact").not(':first').hide();$("div.wid-contact:first").show();$(".list-contact li h3").not(':first').addClass('close');$(".list-contact li div.faq-answer").not(':first').hide();$(".list-contact li h3").click(function(){$(this).addClass('open');if($("#locationsList li h3.open").size()<=1){return false;}
$(".list-contact li h3").removeClass('open');$(".list-contact li h3").addClass('close');if($(this).next('div.wid-contact').is(':visible')){$(this).next('div.wid-contact').slideUp('fast');$(this).removeClass('open');$(this).addClass('close');return false;}else{$('.list-contact li h3').next('div.wid-contact').slideUp('fast');$(this).next('div').slideDown('fast');$(this).removeClass('close');$(this).addClass('open');return false;}});if($(".sidebar").find("div.related-links").length==0){$(".sidebar").addClass('tp-mar');}
$('div.related-links li.current').parents('li').addClass('open');$("div.related-links ul ul ul").hide();$("div.related-links").find("li.current ul").show();$("div.related-links").find("li.current").parent('ul').show();$("div.related-links").find("li.current ul").parent('li').addClass('open');$("div.related-links ul li ul li").hover(function(){$(this).find("ul:first:hidden").show('slow');},function(){if(!$(this).find("ul:first:visible").find("li.current").length){if(!$(this).hasClass("current")){$(this).find("ul:first:visible").hide();}}});});$(window).load(function(){equalHeight($("div.wrap-list ul li"));});var imageArray=new Array();$(".nav-main li a img").each(function(i){var regexp=/((ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?)/gi;var imgT=$(this).attr('onmouseover')+'';if(imgT){imgT=imgT.replace("\";",'');var url=imgT.match(regexp);if(url){imageArray[i]=url+'';}
var image=$('<img  />');$('<img src="'+url+'" />').load(function(){});}});function newsSearchValidate(Keyword,fromDate,toDate){var keyword=$("#newsForm_keyword").attr("value");var fromdate=$("#newsForm_fromDate").attr("value");var todate=$("#newsForm_toDate").attr("value");if((keyword==Keyword||keyword=="")&&(fromdate==fromDate||fromdate=="")&&(todate==toDate||todate=="")){$("#newsForm_keyword").focus();return false;}
return true;}
function AllowOnly(e,type,allow_space){if(allow_space==null)allow_space=false;else allow_space=true;if(e.charCode==0)return true;var unicode=e.charCode?e.charCode:e.keyCode;if(unicode==13)return true;if(allow_space&unicode==32)
return true;switch(type)
{case'NUM_ONLY':if(unicode<48||unicode>57)return false;else return true;case'MOBILE_NUM_ONLY':if(unicode<39||unicode>57)return false;else return true;case'ALPHA_ONLY':if(unicode<65||unicode>90)
if(!(unicode>=97&&unicode<=122))
return false;else
return true;case'ALPHA_NUM_ONLY':if(unicode>=65&&unicode<=90)
return true;if(unicode>=97&&unicode<=120)
return true;if(unicode>=48&&unicode<=57)
return true;else
return false;}}
var isIE=(navigator.appVersion.indexOf("MSIE")!=-1)?true:false;var isWin=(navigator.appVersion.toLowerCase().indexOf("win")!=-1)?true:false;var isOpera=(navigator.userAgent.indexOf("Opera")!=-1)?true:false;var requiredMajorVersion=10;var requiredMinorVersion=0;var requiredRevision=0;var hasReqestedVersion=DetectFlashVer(requiredMajorVersion,requiredMinorVersion,requiredRevision);function ControlVersion()
{var version;var axo;var e;try{axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash.7");version=axo.GetVariable("$version");}catch(e){}
if(!version)
{try{axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash.6");version="WIN 6,0,21,0";axo.AllowScriptAccess="always";version=axo.GetVariable("$version");}catch(e){}}
if(!version)
{try{axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash.3");version=axo.GetVariable("$version");}catch(e){}}
if(!version)
{try{axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash.3");version="WIN 3,0,18,0";}catch(e){}}
if(!version)
{try{axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash");version="WIN 2,0,0,11";}catch(e){version=-1;}}
return version;}
function GetSwfVer(){var flashVer=-1;if(navigator.plugins!=null&&navigator.plugins.length>0){if(navigator.plugins["Shockwave Flash 2.0"]||navigator.plugins["Shockwave Flash"]){var swVer2=navigator.plugins["Shockwave Flash 2.0"]?" 2.0":"";var flashDescription=navigator.plugins["Shockwave Flash"+swVer2].description;var descArray=flashDescription.split(" ");var tempArrayMajor=descArray[2].split(".");var versionMajor=tempArrayMajor[0];var versionMinor=tempArrayMajor[1];if(descArray[3]!=""){tempArrayMinor=descArray[3].split("r");}else{tempArrayMinor=descArray[4].split("r");}
var versionRevision=tempArrayMinor[1]>0?tempArrayMinor[1]:0;var flashVer=versionMajor+"."+versionMinor+"."+versionRevision;}}
else if(navigator.userAgent.toLowerCase().indexOf("webtv/2.6")!=-1)flashVer=4;else if(navigator.userAgent.toLowerCase().indexOf("webtv/2.5")!=-1)flashVer=3;else if(navigator.userAgent.toLowerCase().indexOf("webtv")!=-1)flashVer=2;else if(isIE&&isWin&&!isOpera){flashVer=ControlVersion();}
return flashVer;}
function DetectFlashVer(reqMajorVer,reqMinorVer,reqRevision)
{versionStr=GetSwfVer();if(versionStr==-1){return false;}else if(versionStr!=0){if(isIE&&isWin&&!isOpera){tempArray=versionStr.split(" ");tempString=tempArray[1];versionArray=tempString.split(",");}else{versionArray=versionStr.split(".");}
var versionMajor=versionArray[0];var versionMinor=versionArray[1];var versionRevision=versionArray[2];if(versionMajor>parseFloat(reqMajorVer)){return true;}else if(versionMajor==parseFloat(reqMajorVer)){if(versionMinor>parseFloat(reqMinorVer))
return true;else if(versionMinor==parseFloat(reqMinorVer)){if(versionRevision>=parseFloat(reqRevision))
return true;}}
return false;}}
function AC_AddExtension(src,ext)
{if(src.indexOf('?')!=-1)
return src.replace(/\?/,ext+'?');else
return src+ext;}
function AC_Generateobj(objAttrs,params,embedAttrs)
{var str='';if(isIE&&isWin&&!isOpera)
{str+='<object ';for(var i in objAttrs)
str+=i+'="'+objAttrs[i]+'" ';for(var i in params)
str+='><param name="'+i+'" value="'+params[i]+'" /> ';str+='></object>';}else{str+='<embed ';for(var i in embedAttrs)
str+=i+'="'+embedAttrs[i]+'" ';str+='> </embed>';}
document.write(str);}
function AC_FL_RunContent(){var ret=AC_GetArgs
(arguments,".swf","movie","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000","application/x-shockwave-flash");AC_Generateobj(ret.objAttrs,ret.params,ret.embedAttrs);}
function AC_GetArgs(args,ext,srcParamName,classid,mimeType){var ret=new Object();ret.embedAttrs=new Object();ret.params=new Object();ret.objAttrs=new Object();for(var i=0;i<args.length;i=i+2){var currArg=args[i].toLowerCase();switch(currArg){case"classid":break;case"pluginspage":ret.embedAttrs[args[i]]=args[i+1];break;case"src":case"movie":args[i+1]=AC_AddExtension(args[i+1],ext);ret.embedAttrs["src"]=args[i+1];ret.params[srcParamName]=args[i+1];break;case"onafterupdate":case"onbeforeupdate":case"onblur":case"oncellchange":case"onclick":case"ondblClick":case"ondrag":case"ondragend":case"ondragenter":case"ondragleave":case"ondragover":case"ondrop":case"onfinish":case"onfocus":case"onhelp":case"onmousedown":case"onmouseup":case"onmouseover":case"onmousemove":case"onmouseout":case"onkeypress":case"onkeydown":case"onkeyup":case"onload":case"onlosecapture":case"onpropertychange":case"onreadystatechange":case"onrowsdelete":case"onrowenter":case"onrowexit":case"onrowsinserted":case"onstart":case"onscroll":case"onbeforeeditfocus":case"onactivate":case"onbeforedeactivate":case"ondeactivate":case"type":case"codebase":case"id":ret.objAttrs[args[i]]=args[i+1];break;case"width":case"height":case"align":case"vspace":case"hspace":case"class":case"title":case"accesskey":case"name":case"tabindex":ret.embedAttrs[args[i]]=ret.objAttrs[args[i]]=args[i+1];break;default:ret.embedAttrs[args[i]]=ret.params[args[i]]=args[i+1];}}
ret.objAttrs["classid"]=classid;if(mimeType)ret.embedAttrs["type"]=mimeType;return ret;}
if(typeof deconcept=="undefined"){var deconcept=new Object();}
if(typeof deconcept.util=="undefined"){deconcept.util=new Object();}
if(typeof deconcept.SWFObjectUtil=="undefined"){deconcept.SWFObjectUtil=new Object();}
deconcept.SWFObject=function(_1,id,w,h,_5,c,_7,_8,_9,_a,_b){if(!document.createElement||!document.getElementById){return;}
this.DETECT_KEY=_b?_b:"detectflash";this.skipDetect=deconcept.util.getRequestParameter(this.DETECT_KEY);this.params=new Object();this.variables=new Object();this.attributes=new Array();if(_1){this.setAttribute("swf",_1);}
if(id){this.setAttribute("id",id);}
if(w){this.setAttribute("width",w);}
if(h){this.setAttribute("height",h);}
if(_5){this.setAttribute("version",new deconcept.PlayerVersion(_5.toString().split(".")));}
this.installedVer=deconcept.SWFObjectUtil.getPlayerVersion(this.getAttribute("version"),_7);if(c){this.addParam("bgcolor",c);}
var q=_8?_8:"high";this.addParam("quality",q);this.setAttribute("useExpressInstall",_7);this.setAttribute("doExpressInstall",false);var _d=(_9)?_9:window.location;this.setAttribute("xiRedirectUrl",_d);this.setAttribute("redirectUrl","");if(_a){this.setAttribute("redirectUrl",_a);}};deconcept.SWFObject.prototype={setAttribute:function(_e,_f){this.attributes[_e]=_f;},getAttribute:function(_10){return this.attributes[_10];},addParam:function(_11,_12){this.params[_11]=_12;},getParams:function(){return this.params;},addVariable:function(_13,_14){this.variables[_13]=_14;},getVariable:function(_15){return this.variables[_15];},getVariables:function(){return this.variables;},getVariablePairs:function(){var _16=new Array();var key;var _18=this.getVariables();for(key in _18){_16.push(key+"="+_18[key]);}
return _16;},getSWFHTML:function(){var _19="";if(navigator.plugins&&navigator.mimeTypes&&navigator.mimeTypes.length){if(this.getAttribute("doExpressInstall")){this.addVariable("MMplayerType","PlugIn");}
_19="<embed type=\"application/x-shockwave-flash\" src=\""+this.getAttribute("swf")+"\" width=\""+this.getAttribute("width")+"\" height=\""+this.getAttribute("height")+"\"";_19+=" id=\""+this.getAttribute("id")+"\" name=\""+this.getAttribute("id")+"\" ";var _1a=this.getParams();for(var key in _1a){_19+=[key]+"=\""+_1a[key]+"\" ";}
var _1c=this.getVariablePairs().join("&");if(_1c.length>0){_19+="flashvars=\""+_1c+"\"";}
_19+="/>";}else{if(this.getAttribute("doExpressInstall")){this.addVariable("MMplayerType","ActiveX");}
_19="<object id=\""+this.getAttribute("id")+"\" classid=\"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000\" width=\""+this.getAttribute("width")+"\" height=\""+this.getAttribute("height")+"\">";_19+="<param name=\"movie\" value=\""+this.getAttribute("swf")+"\" />";var _1d=this.getParams();for(var key in _1d){_19+="<param name=\""+key+"\" value=\""+_1d[key]+"\" />";}
var _1f=this.getVariablePairs().join("&");if(_1f.length>0){_19+="<param name=\"flashvars\" value=\""+_1f+"\" />";}
_19+="</object>";}
return _19;},write:function(_20){if(this.getAttribute("useExpressInstall")){var _21=new deconcept.PlayerVersion([6,0,65]);if(this.installedVer.versionIsValid(_21)&&!this.installedVer.versionIsValid(this.getAttribute("version"))){this.setAttribute("doExpressInstall",true);this.addVariable("MMredirectURL",escape(this.getAttribute("xiRedirectUrl")));document.title=document.title.slice(0,47)+" - Flash Player Installation";this.addVariable("MMdoctitle",document.title);}}
if(this.skipDetect||this.getAttribute("doExpressInstall")||this.installedVer.versionIsValid(this.getAttribute("version"))){var n=(typeof _20=="string")?document.getElementById(_20):_20;n.innerHTML=this.getSWFHTML();return true;}else{if(this.getAttribute("redirectUrl")!=""){document.location.replace(this.getAttribute("redirectUrl"));}}
return false;}};deconcept.SWFObjectUtil.getPlayerVersion=function(_23,_24){var _25=new deconcept.PlayerVersion([0,0,0]);if(navigator.plugins&&navigator.mimeTypes.length){var x=navigator.plugins["Shockwave Flash"];if(x&&x.description){_25=new deconcept.PlayerVersion(x.description.replace(/([a-z]|[A-Z]|\s)+/,"").replace(/(\s+r|\s+b[0-9]+)/,".").split("."));}}else{try{var axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash");for(var i=3;axo!=null;i++){axo=new ActiveXObject("ShockwaveFlash.ShockwaveFlash."+i);_25=new deconcept.PlayerVersion([i,0,0]);}}
catch(e){}
if(_23&&_25.major>_23.major){return _25;}
if(!_23||((_23.minor!=0||_23.rev!=0)&&_25.major==_23.major)||_25.major!=6||_24){try{_25=new deconcept.PlayerVersion(axo.GetVariable("$version").split(" ")[1].split(","));}
catch(e){}}}
return _25;};deconcept.PlayerVersion=function(_29){this.major=parseInt(_29[0])!=null?parseInt(_29[0]):0;this.minor=parseInt(_29[1])||0;this.rev=parseInt(_29[2])||0;};deconcept.PlayerVersion.prototype.versionIsValid=function(fv){if(this.major<fv.major){return false;}
if(this.major>fv.major){return true;}
if(this.minor<fv.minor){return false;}
if(this.minor>fv.minor){return true;}
if(this.rev<fv.rev){return false;}return true;};deconcept.util={getRequestParameter:function(_2b){var q=document.location.search||document.location.hash;if(q){var _2d=q.indexOf(_2b+"=");var _2e=(q.indexOf("&",_2d)>-1)?q.indexOf("&",_2d):q.length;if(q.length>1&&_2d>-1){return q.substring(q.indexOf("=",_2d)+1,_2e);}}return"";}};if(Array.prototype.push==null){Array.prototype.push=function(_2f){this[this.length]=_2f;return this.length;};}
var getQueryParamValue=deconcept.util.getRequestParameter;var FlashObject=deconcept.SWFObject;var SWFObject=deconcept.SWFObject;var css_browser_selector=function(){var ua=navigator.userAgent.toLowerCase(),is=function(t){return ua.indexOf(t)!=-1;},h=document.getElementsByTagName('html')[0],b=(!(/opera|webtv/i.test(ua))&&/msie (\d)/.test(ua))?('ie ie'+RegExp.$1):is('firefox/2')?'gecko ff2':is('firefox/3')?'gecko ff3':is('gecko/')?'gecko':is('opera/9')?'opera opera9':/opera (\d)/.test(ua)?'opera opera'+RegExp.$1:is('konqueror')?'konqueror':is('applewebkit/')?'webkit safari':is('mozilla/')?'gecko':'',os=(is('x11')||is('linux'))?' linux':is('mac')?' mac':is('win')?' win':'';var c=b+os+' js';h.className+=h.className?' '+c:c;}();