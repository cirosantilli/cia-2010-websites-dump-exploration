// ie fix for dropdown

sfHover = function() {
var sfEls = document.getElementById("mainlevel-mainnav")
.getElementsByTagName("LI");
for (var i=0; i<sfEls.length; i++) {
sfEls[i].onmouseover=function() {
this.className+=" sfhover";
}
sfEls[i].onmouseout=function() {
this.className=this.className.replace(new RegExp(" sfhover\\b"), "");
}
}
}
if (window.attachEvent) window.attachEvent("onload", sfHover);

//--

//MooTools, My Object Oriented Javascript Tools. Copyright (c) 2006-2007 Valerio Proietti, <http://mad4milk.net>, MIT Style License.

var MooTools={version:"1.11"};function $defined(A){return(A!=undefined);}function $type(B){if(!$defined(B)){return false;}if(B.htmlElement){return"element";
}var A=typeof B;if(A=="object"&&B.nodeName){switch(B.nodeType){case 1:return"element";case 3:return(/\S/).test(B.nodeValue)?"textnode":"whitespace";}}if(A=="object"||A=="function"){switch(B.constructor){case Array:return"array";
case RegExp:return"regexp";case Class:return"class";}if(typeof B.length=="number"){if(B.item){return"collection";}if(B.callee){return"arguments";}}}return A;
}function $merge(){var C={};for(var B=0;B<arguments.length;B++){for(var E in arguments[B]){var A=arguments[B][E];var D=C[E];if(D&&$type(A)=="object"&&$type(D)=="object"){C[E]=$merge(D,A);
}else{C[E]=A;}}}return C;}var $extend=function(){var A=arguments;if(!A[1]){A=[this,A[0]];}for(var B in A[1]){A[0][B]=A[1][B];}return A[0];};var $native=function(){for(var B=0,A=arguments.length;
B<A;B++){arguments[B].extend=function(C){for(var D in C){if(!this.prototype[D]){this.prototype[D]=C[D];}if(!this[D]){this[D]=$native.generic(D);}}};}};
$native.generic=function(A){return function(B){return this.prototype[A].apply(B,Array.prototype.slice.call(arguments,1));};};$native(Function,Array,String,Number);
function $chk(A){return !!(A||A===0);}function $pick(B,A){return $defined(B)?B:A;}function $random(B,A){return Math.floor(Math.random()*(A-B+1)+B);}function $time(){return new Date().getTime();
}function $clear(A){clearTimeout(A);clearInterval(A);return null;}var Abstract=function(A){A=A||{};A.extend=$extend;return A;};var Window=new Abstract(window);
var Document=new Abstract(document);document.head=document.getElementsByTagName("head")[0];window.xpath=!!(document.evaluate);if(window.ActiveXObject){window.ie=window[window.XMLHttpRequest?"ie7":"ie6"]=true;
}else{if(document.childNodes&&!document.all&&!navigator.taintEnabled){window.webkit=window[window.xpath?"webkit420":"webkit419"]=true;}else{if(document.getBoxObjectFor!=null){window.gecko=true;
}}}window.khtml=window.webkit;Object.extend=$extend;if(typeof HTMLElement=="undefined"){var HTMLElement=function(){};if(window.webkit){document.createElement("iframe");
}HTMLElement.prototype=(window.webkit)?window["[[DOMElement.prototype]]"]:{};}HTMLElement.prototype.htmlElement=function(){};if(window.ie6){try{document.execCommand("BackgroundImageCache",false,true);
}catch(e){}}var Class=function(B){var A=function(){return(arguments[0]!==null&&this.initialize&&$type(this.initialize)=="function")?this.initialize.apply(this,arguments):this;
};$extend(A,this);A.prototype=B;A.constructor=Class;return A;};Class.empty=function(){};Class.prototype={extend:function(B){var C=new this(null);for(var D in B){var A=C[D];
C[D]=Class.Merge(A,B[D]);}return new Class(C);},implement:function(){for(var B=0,A=arguments.length;B<A;B++){$extend(this.prototype,arguments[B]);}}};Class.Merge=function(C,D){if(C&&C!=D){var B=$type(D);
if(B!=$type(C)){return D;}switch(B){case"function":var A=function(){this.parent=arguments.callee.parent;return D.apply(this,arguments);};A.parent=C;return A;
case"object":return $merge(C,D);}}return D;};var Chain=new Class({chain:function(A){this.chains=this.chains||[];this.chains.push(A);return this;},callChain:function(){if(this.chains&&this.chains.length){this.chains.shift().delay(10,this);
}},clearChain:function(){this.chains=[];}});var Events=new Class({addEvent:function(B,A){if(A!=Class.empty){this.$events=this.$events||{};this.$events[B]=this.$events[B]||[];
this.$events[B].include(A);}return this;},fireEvent:function(C,B,A){if(this.$events&&this.$events[C]){this.$events[C].each(function(D){D.create({bind:this,delay:A,"arguments":B})();
},this);}return this;},removeEvent:function(B,A){if(this.$events&&this.$events[B]){this.$events[B].remove(A);}return this;}});var Options=new Class({setOptions:function(){this.options=$merge.apply(null,[this.options].extend(arguments));
if(this.addEvent){for(var A in this.options){if($type(this.options[A]=="function")&&(/^on[A-Z]/).test(A)){this.addEvent(A,this.options[A]);}}}return this;
}});Array.extend({forEach:function(C,D){for(var B=0,A=this.length;B<A;B++){C.call(D,this[B],B,this);}},filter:function(D,E){var C=[];for(var B=0,A=this.length;
B<A;B++){if(D.call(E,this[B],B,this)){C.push(this[B]);}}return C;},map:function(D,E){var C=[];for(var B=0,A=this.length;B<A;B++){C[B]=D.call(E,this[B],B,this);
}return C;},every:function(C,D){for(var B=0,A=this.length;B<A;B++){if(!C.call(D,this[B],B,this)){return false;}}return true;},some:function(C,D){for(var B=0,A=this.length;
B<A;B++){if(C.call(D,this[B],B,this)){return true;}}return false;},indexOf:function(C,D){var A=this.length;for(var B=(D<0)?Math.max(0,A+D):D||0;B<A;B++){if(this[B]===C){return B;
}}return -1;},copy:function(D,C){D=D||0;if(D<0){D=this.length+D;}C=C||(this.length-D);var A=[];for(var B=0;B<C;B++){A[B]=this[D++];}return A;},remove:function(C){var B=0;
var A=this.length;while(B<A){if(this[B]===C){this.splice(B,1);A--;}else{B++;}}return this;},contains:function(A,B){return this.indexOf(A,B)!=-1;},associate:function(C){var D={},B=Math.min(this.length,C.length);
for(var A=0;A<B;A++){D[C[A]]=this[A];}return D;},extend:function(C){for(var B=0,A=C.length;B<A;B++){this.push(C[B]);}return this;},merge:function(C){for(var B=0,A=C.length;
B<A;B++){this.include(C[B]);}return this;},include:function(A){if(!this.contains(A)){this.push(A);}return this;},getRandom:function(){return this[$random(0,this.length-1)]||null;
},getLast:function(){return this[this.length-1]||null;}});Array.prototype.each=Array.prototype.forEach;Array.each=Array.forEach;function $A(A){return Array.copy(A);
}function $each(C,B,D){if(C&&typeof C.length=="number"&&$type(C)!="object"){Array.forEach(C,B,D);}else{for(var A in C){B.call(D||C,C[A],A);}}}Array.prototype.test=Array.prototype.contains;
String.extend({test:function(A,B){return(($type(A)=="string")?new RegExp(A,B):A).test(this);},toInt:function(){return parseInt(this,10);},toFloat:function(){return parseFloat(this);
},camelCase:function(){return this.replace(/-\D/g,function(A){return A.charAt(1).toUpperCase();});},hyphenate:function(){return this.replace(/\w[A-Z]/g,function(A){return(A.charAt(0)+"-"+A.charAt(1).toLowerCase());
});},capitalize:function(){return this.replace(/\b[a-z]/g,function(A){return A.toUpperCase();});},trim:function(){return this.replace(/^\s+|\s+$/g,"");
},clean:function(){return this.replace(/\s{2,}/g," ").trim();},rgbToHex:function(B){var A=this.match(/\d{1,3}/g);return(A)?A.rgbToHex(B):false;},hexToRgb:function(B){var A=this.match(/^#?(\w{1,2})(\w{1,2})(\w{1,2})$/);
return(A)?A.slice(1).hexToRgb(B):false;},contains:function(A,B){return(B)?(B+this+B).indexOf(B+A+B)>-1:this.indexOf(A)>-1;},escapeRegExp:function(){return this.replace(/([.*+?^${}()|[\]\/\\])/g,"\\$1");
}});Array.extend({rgbToHex:function(D){if(this.length<3){return false;}if(this.length==4&&this[3]==0&&!D){return"transparent";}var B=[];for(var A=0;A<3;
A++){var C=(this[A]-0).toString(16);B.push((C.length==1)?"0"+C:C);}return D?B:"#"+B.join("");},hexToRgb:function(C){if(this.length!=3){return false;}var A=[];
for(var B=0;B<3;B++){A.push(parseInt((this[B].length==1)?this[B]+this[B]:this[B],16));}return C?A:"rgb("+A.join(",")+")";}});Function.extend({create:function(A){var B=this;
A=$merge({bind:B,event:false,"arguments":null,delay:false,periodical:false,attempt:false},A);if($chk(A.arguments)&&$type(A.arguments)!="array"){A.arguments=[A.arguments];
}return function(E){var C;if(A.event){E=E||window.event;C=[(A.event===true)?E:new A.event(E)];if(A.arguments){C.extend(A.arguments);}}else{C=A.arguments||arguments;
}var F=function(){return B.apply($pick(A.bind,B),C);};if(A.delay){return setTimeout(F,A.delay);}if(A.periodical){return setInterval(F,A.periodical);}if(A.attempt){try{return F();
}catch(D){return false;}}return F();};},pass:function(A,B){return this.create({"arguments":A,bind:B});},attempt:function(A,B){return this.create({"arguments":A,bind:B,attempt:true})();
},bind:function(B,A){return this.create({bind:B,"arguments":A});},bindAsEventListener:function(B,A){return this.create({bind:B,event:true,"arguments":A});
},delay:function(B,C,A){return this.create({delay:B,bind:C,"arguments":A})();},periodical:function(A,C,B){return this.create({periodical:A,bind:C,"arguments":B})();
}});Number.extend({toInt:function(){return parseInt(this);},toFloat:function(){return parseFloat(this);},limit:function(B,A){return Math.min(A,Math.max(B,this));
},round:function(A){A=Math.pow(10,A||0);return Math.round(this*A)/A;},times:function(B){for(var A=0;A<this;A++){B(A);}}});var Element=new Class({initialize:function(D,C){if($type(D)=="string"){if(window.ie&&C&&(C.name||C.type)){var A=(C.name)?' name="'+C.name+'"':"";
var B=(C.type)?' type="'+C.type+'"':"";delete C.name;delete C.type;D="<"+D+A+B+">";}D=document.createElement(D);}D=$(D);return(!C||!D)?D:D.set(C);}});var Elements=new Class({initialize:function(A){return(A)?$extend(A,this):this;
}});Elements.extend=function(A){for(var B in A){this.prototype[B]=A[B];this[B]=$native.generic(B);}};function $(B){if(!B){return null;}if(B.htmlElement){return Garbage.collect(B);
}if([window,document].contains(B)){return B;}var A=$type(B);if(A=="string"){B=document.getElementById(B);A=(B)?"element":false;}if(A!="element"){return null;
}if(B.htmlElement){return Garbage.collect(B);}if(["object","embed"].contains(B.tagName.toLowerCase())){return B;}$extend(B,Element.prototype);B.htmlElement=function(){};
return Garbage.collect(B);}document.getElementsBySelector=document.getElementsByTagName;function $$(){var D=[];for(var C=0,B=arguments.length;C<B;C++){var A=arguments[C];
switch($type(A)){case"element":D.push(A);case"boolean":break;case false:break;case"string":A=document.getElementsBySelector(A,true);default:D.extend(A);
}}return $$.unique(D);}$$.unique=function(G){var D=[];for(var C=0,A=G.length;C<A;C++){if(G[C].$included){continue;}var B=$(G[C]);if(B&&!B.$included){B.$included=true;
D.push(B);}}for(var F=0,E=D.length;F<E;F++){D[F].$included=null;}return new Elements(D);};Elements.Multi=function(A){return function(){var D=arguments;
var B=[];var G=true;for(var E=0,C=this.length,F;E<C;E++){F=this[E][A].apply(this[E],D);if($type(F)!="element"){G=false;}B.push(F);}return(G)?$$.unique(B):B;
};};Element.extend=function(A){for(var B in A){HTMLElement.prototype[B]=A[B];Element.prototype[B]=A[B];Element[B]=$native.generic(B);var C=(Array.prototype[B])?B+"Elements":B;
Elements.prototype[C]=Elements.Multi(B);}};Element.extend({set:function(A){for(var C in A){var B=A[C];switch(C){case"styles":this.setStyles(B);break;case"events":if(this.addEvents){this.addEvents(B);
}break;case"properties":this.setProperties(B);break;default:this.setProperty(C,B);}}return this;},inject:function(C,A){C=$(C);switch(A){case"before":C.parentNode.insertBefore(this,C);
break;case"after":var B=C.getNext();if(!B){C.parentNode.appendChild(this);}else{C.parentNode.insertBefore(this,B);}break;case"top":var D=C.firstChild;if(D){C.insertBefore(this,D);
break;}default:C.appendChild(this);}return this;},injectBefore:function(A){return this.inject(A,"before");},injectAfter:function(A){return this.inject(A,"after");
},injectInside:function(A){return this.inject(A,"bottom");},injectTop:function(A){return this.inject(A,"top");},adopt:function(){var A=[];$each(arguments,function(B){A=A.concat(B);
});$$(A).inject(this);return this;},remove:function(){return this.parentNode.removeChild(this);},clone:function(C){var B=$(this.cloneNode(C!==false));if(!B.$events){return B;
}B.$events={};for(var A in this.$events){B.$events[A]={keys:$A(this.$events[A].keys),values:$A(this.$events[A].values)};}return B.removeEvents();},replaceWith:function(A){A=$(A);
this.parentNode.replaceChild(A,this);return A;},appendText:function(A){this.appendChild(document.createTextNode(A));return this;},hasClass:function(A){return this.className.contains(A," ");
},addClass:function(A){if(!this.hasClass(A)){this.className=(this.className+" "+A).clean();}return this;},removeClass:function(A){this.className=this.className.replace(new RegExp("(^|\\s)"+A+"(?:\\s|$)"),"$1").clean();
return this;},toggleClass:function(A){return this.hasClass(A)?this.removeClass(A):this.addClass(A);},setStyle:function(B,A){switch(B){case"opacity":return this.setOpacity(parseFloat(A));
case"float":B=(window.ie)?"styleFloat":"cssFloat";}B=B.camelCase();switch($type(A)){case"number":if(!["zIndex","zoom"].contains(B)){A+="px";}break;case"array":A="rgb("+A.join(",")+")";
}this.style[B]=A;return this;},setStyles:function(A){switch($type(A)){case"object":Element.setMany(this,"setStyle",A);break;case"string":this.style.cssText=A;
}return this;},setOpacity:function(A){if(A==0){if(this.style.visibility!="hidden"){this.style.visibility="hidden";}}else{if(this.style.visibility!="visible"){this.style.visibility="visible";
}}if(!this.currentStyle||!this.currentStyle.hasLayout){this.style.zoom=1;}if(window.ie){this.style.filter=(A==1)?"":"alpha(opacity="+A*100+")";}this.style.opacity=this.$tmp.opacity=A;
return this;},getStyle:function(C){C=C.camelCase();var A=this.style[C];if(!$chk(A)){if(C=="opacity"){return this.$tmp.opacity;}A=[];for(var B in Element.Styles){if(C==B){Element.Styles[B].each(function(F){var E=this.getStyle(F);
A.push(parseInt(E)?E:"0px");},this);if(C=="border"){var D=A.every(function(E){return(E==A[0]);});return(D)?A[0]:false;}return A.join(" ");}}if(C.contains("border")){if(Element.Styles.border.contains(C)){return["Width","Style","Color"].map(function(E){return this.getStyle(C+E);
},this).join(" ");}else{if(Element.borderShort.contains(C)){return["Top","Right","Bottom","Left"].map(function(E){return this.getStyle("border"+E+C.replace("border",""));
},this).join(" ");}}}if(document.defaultView){A=document.defaultView.getComputedStyle(this,null).getPropertyValue(C.hyphenate());}else{if(this.currentStyle){A=this.currentStyle[C];
}}}if(window.ie){A=Element.fixStyle(C,A,this);}if(A&&C.test(/color/i)&&A.contains("rgb")){return A.split("rgb").splice(1,4).map(function(E){return E.rgbToHex();
}).join(" ");}return A;},getStyles:function(){return Element.getMany(this,"getStyle",arguments);},walk:function(A,C){A+="Sibling";var B=(C)?this[C]:this[A];
while(B&&$type(B)!="element"){B=B[A];}return $(B);},getPrevious:function(){return this.walk("previous");},getNext:function(){return this.walk("next");},getFirst:function(){return this.walk("next","firstChild");
},getLast:function(){return this.walk("previous","lastChild");},getParent:function(){return $(this.parentNode);},getChildren:function(){return $$(this.childNodes);
},hasChild:function(A){return !!$A(this.getElementsByTagName("*")).contains(A);},getProperty:function(D){var B=Element.Properties[D];if(B){return this[B];
}var A=Element.PropertiesIFlag[D]||0;if(!window.ie||A){return this.getAttribute(D,A);}var C=this.attributes[D];return(C)?C.nodeValue:null;},removeProperty:function(B){var A=Element.Properties[B];
if(A){this[A]="";}else{this.removeAttribute(B);}return this;},getProperties:function(){return Element.getMany(this,"getProperty",arguments);},setProperty:function(C,B){var A=Element.Properties[C];
if(A){this[A]=B;}else{this.setAttribute(C,B);}return this;},setProperties:function(A){return Element.setMany(this,"setProperty",A);},setHTML:function(){this.innerHTML=$A(arguments).join("");
return this;},setText:function(B){var A=this.getTag();if(["style","script"].contains(A)){if(window.ie){if(A=="style"){this.styleSheet.cssText=B;}else{if(A=="script"){this.setProperty("text",B);
}}return this;}else{this.removeChild(this.firstChild);return this.appendText(B);}}this[$defined(this.innerText)?"innerText":"textContent"]=B;return this;
},getText:function(){var A=this.getTag();if(["style","script"].contains(A)){if(window.ie){if(A=="style"){return this.styleSheet.cssText;}else{if(A=="script"){return this.getProperty("text");
}}}else{return this.innerHTML;}}return($pick(this.innerText,this.textContent));},getTag:function(){return this.tagName.toLowerCase();},empty:function(){Garbage.trash(this.getElementsByTagName("*"));
return this.setHTML("");}});Element.fixStyle=function(E,A,D){if($chk(parseInt(A))){return A;}if(["height","width"].contains(E)){var B=(E=="width")?["left","right"]:["top","bottom"];
var C=0;B.each(function(F){C+=D.getStyle("border-"+F+"-width").toInt()+D.getStyle("padding-"+F).toInt();});return D["offset"+E.capitalize()]-C+"px";}else{if(E.test(/border(.+)Width|margin|padding/)){return"0px";
}}return A;};Element.Styles={border:[],padding:[],margin:[]};["Top","Right","Bottom","Left"].each(function(B){for(var A in Element.Styles){Element.Styles[A].push(A+B);
}});Element.borderShort=["borderWidth","borderStyle","borderColor"];Element.getMany=function(B,D,C){var A={};$each(C,function(E){A[E]=B[D](E);});return A;
};Element.setMany=function(B,D,C){for(var A in C){B[D](A,C[A]);}return B;};Element.Properties=new Abstract({"class":"className","for":"htmlFor",colspan:"colSpan",rowspan:"rowSpan",accesskey:"accessKey",tabindex:"tabIndex",maxlength:"maxLength",readonly:"readOnly",frameborder:"frameBorder",value:"value",disabled:"disabled",checked:"checked",multiple:"multiple",selected:"selected"});
Element.PropertiesIFlag={href:2,src:2};Element.Methods={Listeners:{addListener:function(B,A){if(this.addEventListener){this.addEventListener(B,A,false);
}else{this.attachEvent("on"+B,A);}return this;},removeListener:function(B,A){if(this.removeEventListener){this.removeEventListener(B,A,false);}else{this.detachEvent("on"+B,A);
}return this;}}};window.extend(Element.Methods.Listeners);document.extend(Element.Methods.Listeners);Element.extend(Element.Methods.Listeners);var Garbage={elements:[],collect:function(A){if(!A.$tmp){Garbage.elements.push(A);
A.$tmp={opacity:1};}return A;},trash:function(D){for(var B=0,A=D.length,C;B<A;B++){if(!(C=D[B])||!C.$tmp){continue;}if(C.$events){C.fireEvent("trash").removeEvents();
}for(var E in C.$tmp){C.$tmp[E]=null;}for(var F in Element.prototype){C[F]=null;}Garbage.elements[Garbage.elements.indexOf(C)]=null;C.htmlElement=C.$tmp=C=null;
}Garbage.elements.remove(null);},empty:function(){Garbage.collect(window);Garbage.collect(document);Garbage.trash(Garbage.elements);}};window.addListener("beforeunload",function(){window.addListener("unload",Garbage.empty);
if(window.ie){window.addListener("unload",CollectGarbage);}});var Event=new Class({initialize:function(C){if(C&&C.$extended){return C;}this.$extended=true;
C=C||window.event;this.event=C;this.type=C.type;this.target=C.target||C.srcElement;if(this.target.nodeType==3){this.target=this.target.parentNode;}this.shift=C.shiftKey;
this.control=C.ctrlKey;this.alt=C.altKey;this.meta=C.metaKey;if(["DOMMouseScroll","mousewheel"].contains(this.type)){this.wheel=(C.wheelDelta)?C.wheelDelta/120:-(C.detail||0)/3;
}else{if(this.type.contains("key")){this.code=C.which||C.keyCode;for(var B in Event.keys){if(Event.keys[B]==this.code){this.key=B;break;}}if(this.type=="keydown"){var A=this.code-111;
if(A>0&&A<13){this.key="f"+A;}}this.key=this.key||String.fromCharCode(this.code).toLowerCase();}else{if(this.type.test(/(click|mouse|menu)/)){this.page={x:C.pageX||C.clientX+document.documentElement.scrollLeft,y:C.pageY||C.clientY+document.documentElement.scrollTop};
this.client={x:C.pageX?C.pageX-window.pageXOffset:C.clientX,y:C.pageY?C.pageY-window.pageYOffset:C.clientY};this.rightClick=(C.which==3)||(C.button==2);
switch(this.type){case"mouseover":this.relatedTarget=C.relatedTarget||C.fromElement;break;case"mouseout":this.relatedTarget=C.relatedTarget||C.toElement;
}this.fixRelatedTarget();}}}return this;},stop:function(){return this.stopPropagation().preventDefault();},stopPropagation:function(){if(this.event.stopPropagation){this.event.stopPropagation();
}else{this.event.cancelBubble=true;}return this;},preventDefault:function(){if(this.event.preventDefault){this.event.preventDefault();}else{this.event.returnValue=false;
}return this;}});Event.fix={relatedTarget:function(){if(this.relatedTarget&&this.relatedTarget.nodeType==3){this.relatedTarget=this.relatedTarget.parentNode;
}},relatedTargetGecko:function(){try{Event.fix.relatedTarget.call(this);}catch(A){this.relatedTarget=this.target;}}};Event.prototype.fixRelatedTarget=(window.gecko)?Event.fix.relatedTargetGecko:Event.fix.relatedTarget;
Event.keys=new Abstract({enter:13,up:38,down:40,left:37,right:39,esc:27,space:32,backspace:8,tab:9,"delete":46});Element.Methods.Events={addEvent:function(C,B){this.$events=this.$events||{};
this.$events[C]=this.$events[C]||{keys:[],values:[]};if(this.$events[C].keys.contains(B)){return this;}this.$events[C].keys.push(B);var A=C;var D=Element.Events[C];
if(D){if(D.add){D.add.call(this,B);}if(D.map){B=D.map;}if(D.type){A=D.type;}}if(!this.addEventListener){B=B.create({bind:this,event:true});}this.$events[C].values.push(B);
return(Element.NativeEvents.contains(A))?this.addListener(A,B):this;},removeEvent:function(C,B){if(!this.$events||!this.$events[C]){return this;}var F=this.$events[C].keys.indexOf(B);
if(F==-1){return this;}var A=this.$events[C].keys.splice(F,1)[0];var E=this.$events[C].values.splice(F,1)[0];var D=Element.Events[C];if(D){if(D.remove){D.remove.call(this,B);
}if(D.type){C=D.type;}}return(Element.NativeEvents.contains(C))?this.removeListener(C,E):this;},addEvents:function(A){return Element.setMany(this,"addEvent",A);
},removeEvents:function(A){if(!this.$events){return this;}if(!A){for(var B in this.$events){this.removeEvents(B);}this.$events=null;}else{if(this.$events[A]){this.$events[A].keys.each(function(C){this.removeEvent(A,C);
},this);this.$events[A]=null;}}return this;},fireEvent:function(C,B,A){if(this.$events&&this.$events[C]){this.$events[C].keys.each(function(D){D.create({bind:this,delay:A,"arguments":B})();
},this);}return this;},cloneEvents:function(C,A){if(!C.$events){return this;}if(!A){for(var B in C.$events){this.cloneEvents(C,B);}}else{if(C.$events[A]){C.$events[A].keys.each(function(D){this.addEvent(A,D);
},this);}}return this;}};window.extend(Element.Methods.Events);document.extend(Element.Methods.Events);Element.extend(Element.Methods.Events);Element.Events=new Abstract({mouseenter:{type:"mouseover",map:function(A){A=new Event(A);
if(A.relatedTarget!=this&&!this.hasChild(A.relatedTarget)){this.fireEvent("mouseenter",A);}}},mouseleave:{type:"mouseout",map:function(A){A=new Event(A);
if(A.relatedTarget!=this&&!this.hasChild(A.relatedTarget)){this.fireEvent("mouseleave",A);}}},mousewheel:{type:(window.gecko)?"DOMMouseScroll":"mousewheel"}});
Element.NativeEvents=["click","dblclick","mouseup","mousedown","mousewheel","DOMMouseScroll","mouseover","mouseout","mousemove","keydown","keypress","keyup","load","unload","beforeunload","resize","move","focus","blur","change","submit","reset","select","error","abort","contextmenu","scroll"];
Function.extend({bindWithEvent:function(B,A){return this.create({bind:B,"arguments":A,event:Event});}});Elements.extend({filterByTag:function(A){return new Elements(this.filter(function(B){return(Element.getTag(B)==A);
}));},filterByClass:function(A,C){var B=this.filter(function(D){return(D.className&&D.className.contains(A," "));});return(C)?B:new Elements(B);},filterById:function(C,B){var A=this.filter(function(D){return(D.id==C);
});return(B)?A:new Elements(A);},filterByAttribute:function(B,A,D,E){var C=this.filter(function(F){var G=Element.getProperty(F,B);if(!G){return false;}if(!A){return true;
}switch(A){case"=":return(G==D);case"*=":return(G.contains(D));case"^=":return(G.substr(0,D.length)==D);case"$=":return(G.substr(G.length-D.length)==D);
case"!=":return(G!=D);case"~=":return G.contains(D," ");}return false;});return(E)?C:new Elements(C);}});function $E(A,B){return($(B)||document).getElement(A);
}function $ES(A,B){return($(B)||document).getElementsBySelector(A);}$$.shared={regexp:/^(\w*|\*)(?:#([\w-]+)|\.([\w-]+))?(?:\[(\w+)(?:([!*^$]?=)["']?([^"'\]]*)["']?)?])?$/,xpath:{getParam:function(B,D,E,C){var A=[D.namespaceURI?"xhtml:":"",E[1]];
if(E[2]){A.push('[@id="',E[2],'"]');}if(E[3]){A.push('[contains(concat(" ", @class, " "), " ',E[3],' ")]');}if(E[4]){if(E[5]&&E[6]){switch(E[5]){case"*=":A.push("[contains(@",E[4],', "',E[6],'")]');
break;case"^=":A.push("[starts-with(@",E[4],', "',E[6],'")]');break;case"$=":A.push("[substring(@",E[4],", string-length(@",E[4],") - ",E[6].length,' + 1) = "',E[6],'"]');
break;case"=":A.push("[@",E[4],'="',E[6],'"]');break;case"!=":A.push("[@",E[4],'!="',E[6],'"]');}}else{A.push("[@",E[4],"]");}}B.push(A.join(""));return B;
},getItems:function(B,E,G){var F=[];var A=document.evaluate(".//"+B.join("//"),E,$$.shared.resolver,XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,null);for(var D=0,C=A.snapshotLength;
D<C;D++){F.push(A.snapshotItem(D));}return(G)?F:new Elements(F.map($));}},normal:{getParam:function(A,C,E,B){if(B==0){if(E[2]){var D=C.getElementById(E[2]);
if(!D||((E[1]!="*")&&(Element.getTag(D)!=E[1]))){return false;}A=[D];}else{A=$A(C.getElementsByTagName(E[1]));}}else{A=$$.shared.getElementsByTagName(A,E[1]);
if(E[2]){A=Elements.filterById(A,E[2],true);}}if(E[3]){A=Elements.filterByClass(A,E[3],true);}if(E[4]){A=Elements.filterByAttribute(A,E[4],E[5],E[6],true);
}return A;},getItems:function(A,B,C){return(C)?A:$$.unique(A);}},resolver:function(A){return(A=="xhtml")?"http://www.w3.org/1999/xhtml":false;},getElementsByTagName:function(D,C){var E=[];
for(var B=0,A=D.length;B<A;B++){E.extend(D[B].getElementsByTagName(C));}return E;}};$$.shared.method=(window.xpath)?"xpath":"normal";Element.Methods.Dom={getElements:function(A,H){var C=[];
A=A.trim().split(" ");for(var E=0,D=A.length;E<D;E++){var F=A[E];var G=F.match($$.shared.regexp);if(!G){break;}G[1]=G[1]||"*";var B=$$.shared[$$.shared.method].getParam(C,this,G,E);
if(!B){break;}C=B;}return $$.shared[$$.shared.method].getItems(C,this,H);},getElement:function(A){return $(this.getElements(A,true)[0]||false);},getElementsBySelector:function(A,E){var D=[];
A=A.split(",");for(var C=0,B=A.length;C<B;C++){D=D.concat(this.getElements(A[C],true));}return(E)?D:$$.unique(D);}};Element.extend({getElementById:function(C){var B=document.getElementById(C);
if(!B){return false;}for(var A=B.parentNode;A!=this;A=A.parentNode){if(!A){return false;}}return B;},getElementsByClassName:function(A){return this.getElements("."+A);
}});document.extend(Element.Methods.Dom);Element.extend(Element.Methods.Dom);Element.extend({getValue:function(){switch(this.getTag()){case"select":var A=[];
$each(this.options,function(B){if(B.selected){A.push($pick(B.value,B.text));}});return(this.multiple)?A:A[0];case"input":if(!(this.checked&&["checkbox","radio"].contains(this.type))&&!["hidden","text","password"].contains(this.type)){break;
}case"textarea":return this.value;}return false;},getFormElements:function(){return $$(this.getElementsByTagName("input"),this.getElementsByTagName("select"),this.getElementsByTagName("textarea"));
},toQueryString:function(){var A=[];this.getFormElements().each(function(D){var C=D.name;var E=D.getValue();if(E===false||!C||D.disabled){return ;}var B=function(F){A.push(C+"="+encodeURIComponent(F));
};if($type(E)=="array"){E.each(B);}else{B(E);}});return A.join("&");}});Element.extend({scrollTo:function(A,B){this.scrollLeft=A;this.scrollTop=B;},getSize:function(){return{scroll:{x:this.scrollLeft,y:this.scrollTop},size:{x:this.offsetWidth,y:this.offsetHeight},scrollSize:{x:this.scrollWidth,y:this.scrollHeight}};
},getPosition:function(A){A=A||[];var B=this,D=0,C=0;do{D+=B.offsetLeft||0;C+=B.offsetTop||0;B=B.offsetParent;}while(B);A.each(function(E){D-=E.scrollLeft||0;
C-=E.scrollTop||0;});return{x:D,y:C};},getTop:function(A){return this.getPosition(A).y;},getLeft:function(A){return this.getPosition(A).x;},getCoordinates:function(B){var A=this.getPosition(B);
var C={width:this.offsetWidth,height:this.offsetHeight,left:A.x,top:A.y};C.right=C.left+C.width;C.bottom=C.top+C.height;return C;}});Element.Events.domready={add:function(B){if(window.loaded){B.call(this);
return ;}var A=function(){if(window.loaded){return ;}window.loaded=true;window.timer=$clear(window.timer);this.fireEvent("domready");}.bind(this);if(document.readyState&&window.webkit){window.timer=function(){if(["loaded","complete"].contains(document.readyState)){A();
}}.periodical(50);}else{if(document.readyState&&window.ie){if(!$("ie_ready")){var C=(window.location.protocol=="https:")?"://0":"javascript:void(0)";document.write('<script id="ie_ready" defer src="'+C+'"><\/script>');
$("ie_ready").onreadystatechange=function(){if(this.readyState=="complete"){A();}};}}else{window.addListener("load",A);document.addListener("DOMContentLoaded",A);
}}}};window.onDomReady=function(A){return this.addEvent("domready",A);};window.extend({getWidth:function(){if(this.webkit419){return this.innerWidth;}if(this.opera){return document.body.clientWidth;
}return document.documentElement.clientWidth;},getHeight:function(){if(this.webkit419){return this.innerHeight;}if(this.opera){return document.body.clientHeight;
}return document.documentElement.clientHeight;},getScrollWidth:function(){if(this.ie){return Math.max(document.documentElement.offsetWidth,document.documentElement.scrollWidth);
}if(this.webkit){return document.body.scrollWidth;}return document.documentElement.scrollWidth;},getScrollHeight:function(){if(this.ie){return Math.max(document.documentElement.offsetHeight,document.documentElement.scrollHeight);
}if(this.webkit){return document.body.scrollHeight;}return document.documentElement.scrollHeight;},getScrollLeft:function(){return this.pageXOffset||document.documentElement.scrollLeft;
},getScrollTop:function(){return this.pageYOffset||document.documentElement.scrollTop;},getSize:function(){return{size:{x:this.getWidth(),y:this.getHeight()},scrollSize:{x:this.getScrollWidth(),y:this.getScrollHeight()},scroll:{x:this.getScrollLeft(),y:this.getScrollTop()}};
},getPosition:function(){return{x:0,y:0};}});var Fx={};Fx.Base=new Class({options:{onStart:Class.empty,onComplete:Class.empty,onCancel:Class.empty,transition:function(A){return -(Math.cos(Math.PI*A)-1)/2;
},duration:500,unit:"px",wait:true,fps:50},initialize:function(A){this.element=this.element||null;this.setOptions(A);if(this.options.initialize){this.options.initialize.call(this);
}},step:function(){var A=$time();if(A<this.time+this.options.duration){this.delta=this.options.transition((A-this.time)/this.options.duration);this.setNow();
this.increase();}else{this.stop(true);this.set(this.to);this.fireEvent("onComplete",this.element,10);this.callChain();}},set:function(A){this.now=A;this.increase();
return this;},setNow:function(){this.now=this.compute(this.from,this.to);},compute:function(B,A){return(A-B)*this.delta+B;},start:function(B,A){if(!this.options.wait){this.stop();
}else{if(this.timer){return this;}}this.from=B;this.to=A;this.change=this.to-this.from;this.time=$time();this.timer=this.step.periodical(Math.round(1000/this.options.fps),this);
this.fireEvent("onStart",this.element);return this;},stop:function(A){if(!this.timer){return this;}this.timer=$clear(this.timer);if(!A){this.fireEvent("onCancel",this.element);
}return this;},custom:function(B,A){return this.start(B,A);},clearTimer:function(A){return this.stop(A);}});Fx.Base.implement(new Chain,new Events,new Options);
Fx.CSS={select:function(B,C){if(B.test(/color/i)){return this.Color;}var A=$type(C);if((A=="array")||(A=="string"&&C.contains(" "))){return this.Multi;
}return this.Single;},parse:function(C,D,A){if(!A.push){A=[A];}var F=A[0],E=A[1];if(!$chk(E)){E=F;F=C.getStyle(D);}var B=this.select(D,E);return{from:B.parse(F),to:B.parse(E),css:B};
}};Fx.CSS.Single={parse:function(A){return parseFloat(A);},getNow:function(C,B,A){return A.compute(C,B);},getValue:function(C,A,B){if(A=="px"&&B!="opacity"){C=Math.round(C);
}return C+A;}};Fx.CSS.Multi={parse:function(A){return A.push?A:A.split(" ").map(function(B){return parseFloat(B);});},getNow:function(E,D,C){var A=[];for(var B=0;
B<E.length;B++){A[B]=C.compute(E[B],D[B]);}return A;},getValue:function(C,A,B){if(A=="px"&&B!="opacity"){C=C.map(Math.round);}return C.join(A+" ")+A;}};
Fx.CSS.Color={parse:function(A){return A.push?A:A.hexToRgb(true);},getNow:function(E,D,C){var A=[];for(var B=0;B<E.length;B++){A[B]=Math.round(C.compute(E[B],D[B]));
}return A;},getValue:function(A){return"rgb("+A.join(",")+")";}};Fx.Style=Fx.Base.extend({initialize:function(B,C,A){this.element=$(B);this.property=C;
this.parent(A);},hide:function(){return this.set(0);},setNow:function(){this.now=this.css.getNow(this.from,this.to,this);},set:function(A){this.css=Fx.CSS.select(this.property,A);
return this.parent(this.css.parse(A));},start:function(C,B){if(this.timer&&this.options.wait){return this;}var A=Fx.CSS.parse(this.element,this.property,[C,B]);
this.css=A.css;return this.parent(A.from,A.to);},increase:function(){this.element.setStyle(this.property,this.css.getValue(this.now,this.options.unit,this.property));
}});Element.extend({effect:function(B,A){return new Fx.Style(this,B,A);}});Fx.Styles=Fx.Base.extend({initialize:function(B,A){this.element=$(B);this.parent(A);
},setNow:function(){for(var A in this.from){this.now[A]=this.css[A].getNow(this.from[A],this.to[A],this);}},set:function(C){var A={};this.css={};for(var B in C){this.css[B]=Fx.CSS.select(B,C[B]);
A[B]=this.css[B].parse(C[B]);}return this.parent(A);},start:function(C){if(this.timer&&this.options.wait){return this;}this.now={};this.css={};var E={},D={};
for(var B in C){var A=Fx.CSS.parse(this.element,B,C[B]);E[B]=A.from;D[B]=A.to;this.css[B]=A.css;}return this.parent(E,D);},increase:function(){for(var A in this.now){this.element.setStyle(A,this.css[A].getValue(this.now[A],this.options.unit,A));
}}});Element.extend({effects:function(A){return new Fx.Styles(this,A);}});Fx.Elements=Fx.Base.extend({initialize:function(B,A){this.elements=$$(B);this.parent(A);
},setNow:function(){for(var C in this.from){var F=this.from[C],E=this.to[C],B=this.css[C],A=this.now[C]={};for(var D in F){A[D]=B[D].getNow(F[D],E[D],this);
}}},set:function(G){var B={};this.css={};for(var D in G){var F=G[D],C=this.css[D]={},A=B[D]={};for(var E in F){C[E]=Fx.CSS.select(E,F[E]);A[E]=C[E].parse(F[E]);
}}return this.parent(B);},start:function(D){if(this.timer&&this.options.wait){return this;}this.now={};this.css={};var I={},J={};for(var E in D){var G=D[E],A=I[E]={},H=J[E]={},C=this.css[E]={};
for(var B in G){var F=Fx.CSS.parse(this.elements[E],B,G[B]);A[B]=F.from;H[B]=F.to;C[B]=F.css;}}return this.parent(I,J);},increase:function(){for(var C in this.now){var A=this.now[C],B=this.css[C];
for(var D in A){this.elements[C].setStyle(D,B[D].getValue(A[D],this.options.unit,D));}}}});Fx.Scroll=Fx.Base.extend({options:{overflown:[],offset:{x:0,y:0},wheelStops:true},initialize:function(B,A){this.now=[];
this.element=$(B);this.bound={stop:this.stop.bind(this,false)};this.parent(A);if(this.options.wheelStops){this.addEvent("onStart",function(){document.addEvent("mousewheel",this.bound.stop);
}.bind(this));this.addEvent("onComplete",function(){document.removeEvent("mousewheel",this.bound.stop);}.bind(this));}},setNow:function(){for(var A=0;A<2;
A++){this.now[A]=this.compute(this.from[A],this.to[A]);}},scrollTo:function(B,F){if(this.timer&&this.options.wait){return this;}var D=this.element.getSize();
var C={x:B,y:F};for(var E in D.size){var A=D.scrollSize[E]-D.size[E];if($chk(C[E])){C[E]=($type(C[E])=="number")?C[E].limit(0,A):A;}else{C[E]=D.scroll[E];
}C[E]+=this.options.offset[E];}return this.start([D.scroll.x,D.scroll.y],[C.x,C.y]);},toTop:function(){return this.scrollTo(false,0);},toBottom:function(){return this.scrollTo(false,"full");
},toLeft:function(){return this.scrollTo(0,false);},toRight:function(){return this.scrollTo("full",false);},toElement:function(B){var A=this.element.getPosition(this.options.overflown);
var C=$(B).getPosition(this.options.overflown);return this.scrollTo(C.x-A.x,C.y-A.y);},increase:function(){this.element.scrollTo(this.now[0],this.now[1]);
}});Fx.Slide=Fx.Base.extend({options:{mode:"vertical"},initialize:function(B,A){this.element=$(B);this.wrapper=new Element("div",{styles:$extend(this.element.getStyles("margin"),{overflow:"hidden"})}).injectAfter(this.element).adopt(this.element);
this.element.setStyle("margin",0);this.setOptions(A);this.now=[];this.parent(this.options);this.open=true;this.addEvent("onComplete",function(){this.open=(this.now[0]===0);
});if(window.webkit419){this.addEvent("onComplete",function(){if(this.open){this.element.remove().inject(this.wrapper);}});}},setNow:function(){for(var A=0;
A<2;A++){this.now[A]=this.compute(this.from[A],this.to[A]);}},vertical:function(){this.margin="margin-top";this.layout="height";this.offset=this.element.offsetHeight;
},horizontal:function(){this.margin="margin-left";this.layout="width";this.offset=this.element.offsetWidth;},slideIn:function(A){this[A||this.options.mode]();
return this.start([this.element.getStyle(this.margin).toInt(),this.wrapper.getStyle(this.layout).toInt()],[0,this.offset]);},slideOut:function(A){this[A||this.options.mode]();
return this.start([this.element.getStyle(this.margin).toInt(),this.wrapper.getStyle(this.layout).toInt()],[-this.offset,0]);},hide:function(A){this[A||this.options.mode]();
this.open=false;return this.set([-this.offset,0]);},show:function(A){this[A||this.options.mode]();this.open=true;return this.set([0,this.offset]);},toggle:function(A){if(this.wrapper.offsetHeight==0||this.wrapper.offsetWidth==0){return this.slideIn(A);
}return this.slideOut(A);},increase:function(){this.element.setStyle(this.margin,this.now[0]+this.options.unit);this.wrapper.setStyle(this.layout,this.now[1]+this.options.unit);
}});Fx.Transition=function(B,A){A=A||[];if($type(A)!="array"){A=[A];}return $extend(B,{easeIn:function(C){return B(C,A);},easeOut:function(C){return 1-B(1-C,A);
},easeInOut:function(C){return(C<=0.5)?B(2*C,A)/2:(2-B(2*(1-C),A))/2;}});};Fx.Transitions=new Abstract({linear:function(A){return A;}});Fx.Transitions.extend=function(A){for(var B in A){Fx.Transitions[B]=new Fx.Transition(A[B]);
Fx.Transitions.compat(B);}};Fx.Transitions.compat=function(A){["In","Out","InOut"].each(function(B){Fx.Transitions[A.toLowerCase()+B]=Fx.Transitions[A]["ease"+B];
});};Fx.Transitions.extend({Pow:function(B,A){return Math.pow(B,A[0]||6);},Expo:function(A){return Math.pow(2,8*(A-1));},Circ:function(A){return 1-Math.sin(Math.acos(A));
},Sine:function(A){return 1-Math.sin((1-A)*Math.PI/2);},Back:function(B,A){A=A[0]||1.618;return Math.pow(B,2)*((A+1)*B-A);},Bounce:function(D){var C;for(var B=0,A=1;
1;B+=A,A/=2){if(D>=(7-4*B)/11){C=-Math.pow((11-6*B-11*D)/4,2)+A*A;break;}}return C;},Elastic:function(B,A){return Math.pow(2,10*--B)*Math.cos(20*B*Math.PI*(A[0]||1)/3);
}});["Quad","Cubic","Quart","Quint"].each(function(B,A){Fx.Transitions[B]=new Fx.Transition(function(C){return Math.pow(C,[A+2]);});Fx.Transitions.compat(B);
});var Drag={};Drag.Base=new Class({options:{handle:false,unit:"px",onStart:Class.empty,onBeforeStart:Class.empty,onComplete:Class.empty,onSnap:Class.empty,onDrag:Class.empty,limit:false,modifiers:{x:"left",y:"top"},grid:false,snap:6},initialize:function(B,A){this.setOptions(A);
this.element=$(B);this.handle=$(this.options.handle)||this.element;this.mouse={now:{},pos:{}};this.value={start:{},now:{}};this.bound={start:this.start.bindWithEvent(this),check:this.check.bindWithEvent(this),drag:this.drag.bindWithEvent(this),stop:this.stop.bind(this)};
this.attach();if(this.options.initialize){this.options.initialize.call(this);}},attach:function(){this.handle.addEvent("mousedown",this.bound.start);return this;
},detach:function(){this.handle.removeEvent("mousedown",this.bound.start);return this;},start:function(C){this.fireEvent("onBeforeStart",this.element);
this.mouse.start=C.page;var A=this.options.limit;this.limit={x:[],y:[]};for(var D in this.options.modifiers){if(!this.options.modifiers[D]){continue;}this.value.now[D]=this.element.getStyle(this.options.modifiers[D]).toInt();
this.mouse.pos[D]=C.page[D]-this.value.now[D];if(A&&A[D]){for(var B=0;B<2;B++){if($chk(A[D][B])){this.limit[D][B]=($type(A[D][B])=="function")?A[D][B]():A[D][B];
}}}}if($type(this.options.grid)=="number"){this.options.grid={x:this.options.grid,y:this.options.grid};}document.addListener("mousemove",this.bound.check);
document.addListener("mouseup",this.bound.stop);this.fireEvent("onStart",this.element);C.stop();},check:function(A){var B=Math.round(Math.sqrt(Math.pow(A.page.x-this.mouse.start.x,2)+Math.pow(A.page.y-this.mouse.start.y,2)));
if(B>this.options.snap){document.removeListener("mousemove",this.bound.check);document.addListener("mousemove",this.bound.drag);this.drag(A);this.fireEvent("onSnap",this.element);
}A.stop();},drag:function(A){this.out=false;this.mouse.now=A.page;for(var B in this.options.modifiers){if(!this.options.modifiers[B]){continue;}this.value.now[B]=this.mouse.now[B]-this.mouse.pos[B];
if(this.limit[B]){if($chk(this.limit[B][1])&&(this.value.now[B]>this.limit[B][1])){this.value.now[B]=this.limit[B][1];this.out=true;}else{if($chk(this.limit[B][0])&&(this.value.now[B]<this.limit[B][0])){this.value.now[B]=this.limit[B][0];
this.out=true;}}}if(this.options.grid[B]){this.value.now[B]-=(this.value.now[B]%this.options.grid[B]);}this.element.setStyle(this.options.modifiers[B],this.value.now[B]+this.options.unit);
}this.fireEvent("onDrag",this.element);A.stop();},stop:function(){document.removeListener("mousemove",this.bound.check);document.removeListener("mousemove",this.bound.drag);
document.removeListener("mouseup",this.bound.stop);this.fireEvent("onComplete",this.element);}});Drag.Base.implement(new Events,new Options);Element.extend({makeResizable:function(A){return new Drag.Base(this,$merge({modifiers:{x:"width",y:"height"}},A));
}});Drag.Move=Drag.Base.extend({options:{droppables:[],container:false,overflown:[]},initialize:function(B,A){this.setOptions(A);this.element=$(B);this.droppables=$$(this.options.droppables);
this.container=$(this.options.container);this.position={element:this.element.getStyle("position"),container:false};if(this.container){this.position.container=this.container.getStyle("position");
}if(!["relative","absolute","fixed"].contains(this.position.element)){this.position.element="absolute";}var D=this.element.getStyle("top").toInt();var C=this.element.getStyle("left").toInt();
if(this.position.element=="absolute"&&!["relative","absolute","fixed"].contains(this.position.container)){D=$chk(D)?D:this.element.getTop(this.options.overflown);
C=$chk(C)?C:this.element.getLeft(this.options.overflown);}else{D=$chk(D)?D:0;C=$chk(C)?C:0;}this.element.setStyles({top:D,left:C,position:this.position.element});
this.parent(this.element);},start:function(C){this.overed=null;if(this.container){var A=this.container.getCoordinates();var B=this.element.getCoordinates();
if(this.position.element=="absolute"&&!["relative","absolute","fixed"].contains(this.position.container)){this.options.limit={x:[A.left,A.right-B.width],y:[A.top,A.bottom-B.height]};
}else{this.options.limit={y:[0,A.height-B.height],x:[0,A.width-B.width]};}}this.parent(C);},drag:function(A){this.parent(A);var B=this.out?false:this.droppables.filter(this.checkAgainst,this).getLast();
if(this.overed!=B){if(this.overed){this.overed.fireEvent("leave",[this.element,this]);}this.overed=B?B.fireEvent("over",[this.element,this]):null;}return this;
},checkAgainst:function(B){B=B.getCoordinates(this.options.overflown);var A=this.mouse.now;return(A.x>B.left&&A.x<B.right&&A.y<B.bottom&&A.y>B.top);},stop:function(){if(this.overed&&!this.out){this.overed.fireEvent("drop",[this.element,this]);
}else{this.element.fireEvent("emptydrop",this);}this.parent();return this;}});Element.extend({makeDraggable:function(A){return new Drag.Move(this,A);}});
var XHR=new Class({options:{method:"post",async:true,onRequest:Class.empty,onSuccess:Class.empty,onFailure:Class.empty,urlEncoded:true,encoding:"utf-8",autoCancel:false,headers:{}},setTransport:function(){this.transport=(window.XMLHttpRequest)?new XMLHttpRequest():(window.ie?new ActiveXObject("Microsoft.XMLHTTP"):false);
return this;},initialize:function(A){this.setTransport().setOptions(A);this.options.isSuccess=this.options.isSuccess||this.isSuccess;this.headers={};if(this.options.urlEncoded&&this.options.method=="post"){var B=(this.options.encoding)?"; charset="+this.options.encoding:"";
this.setHeader("Content-type","application/x-www-form-urlencoded"+B);}if(this.options.initialize){this.options.initialize.call(this);}},onStateChange:function(){if(this.transport.readyState!=4||!this.running){return ;
}this.running=false;var A=0;try{A=this.transport.status;}catch(B){}if(this.options.isSuccess.call(this,A)){this.onSuccess();}else{this.onFailure();}this.transport.onreadystatechange=Class.empty;
},isSuccess:function(A){return((A>=200)&&(A<300));},onSuccess:function(){this.response={text:this.transport.responseText,xml:this.transport.responseXML};
this.fireEvent("onSuccess",[this.response.text,this.response.xml]);this.callChain();},onFailure:function(){this.fireEvent("onFailure",this.transport);},setHeader:function(A,B){this.headers[A]=B;
return this;},send:function(A,C){if(this.options.autoCancel){this.cancel();}else{if(this.running){return this;}}this.running=true;if(C&&this.options.method=="get"){A=A+(A.contains("?")?"&":"?")+C;
C=null;}this.transport.open(this.options.method.toUpperCase(),A,this.options.async);this.transport.onreadystatechange=this.onStateChange.bind(this);if((this.options.method=="post")&&this.transport.overrideMimeType){this.setHeader("Connection","close");
}$extend(this.headers,this.options.headers);for(var B in this.headers){try{this.transport.setRequestHeader(B,this.headers[B]);}catch(D){}}this.fireEvent("onRequest");
this.transport.send($pick(C,null));return this;},cancel:function(){if(!this.running){return this;}this.running=false;this.transport.abort();this.transport.onreadystatechange=Class.empty;
this.setTransport();this.fireEvent("onCancel");return this;}});XHR.implement(new Chain,new Events,new Options);var Ajax=XHR.extend({options:{data:null,update:null,onComplete:Class.empty,evalScripts:false,evalResponse:false},initialize:function(B,A){this.addEvent("onSuccess",this.onComplete);
this.setOptions(A);this.options.data=this.options.data||this.options.postBody;if(!["post","get"].contains(this.options.method)){this._method="_method="+this.options.method;
this.options.method="post";}this.parent();this.setHeader("X-Requested-With","XMLHttpRequest");this.setHeader("Accept","text/javascript, text/html, application/xml, text/xml, */*");
this.url=B;},onComplete:function(){if(this.options.update){$(this.options.update).empty().setHTML(this.response.text);}if(this.options.evalScripts||this.options.evalResponse){this.evalScripts();
}this.fireEvent("onComplete",[this.response.text,this.response.xml],20);},request:function(A){A=A||this.options.data;switch($type(A)){case"element":A=$(A).toQueryString();
break;case"object":A=Object.toQueryString(A);}if(this._method){A=(A)?[this._method,A].join("&"):this._method;}return this.send(this.url,A);},evalScripts:function(){var B,A;
if(this.options.evalResponse||(/(ecma|java)script/).test(this.getHeader("Content-type"))){A=this.response.text;}else{A=[];var C=/<script[^>]*>([\s\S]*?)<\/script>/gi;
while((B=C.exec(this.response.text))){A.push(B[1]);}A=A.join("\n");}if(A){(window.execScript)?window.execScript(A):window.setTimeout(A,0);}},getHeader:function(A){try{return this.transport.getResponseHeader(A);
}catch(B){}return null;}});Object.toQueryString=function(B){var C=[];for(var A in B){C.push(encodeURIComponent(A)+"="+encodeURIComponent(B[A]));}return C.join("&");
};Element.extend({send:function(A){return new Ajax(this.getProperty("action"),$merge({data:this.toQueryString()},A,{method:"post"})).request();}});var Cookie=new Abstract({options:{domain:false,path:false,duration:false,secure:false},set:function(C,D,B){B=$merge(this.options,B);
D=encodeURIComponent(D);if(B.domain){D+="; domain="+B.domain;}if(B.path){D+="; path="+B.path;}if(B.duration){var A=new Date();A.setTime(A.getTime()+B.duration*24*60*60*1000);
D+="; expires="+A.toGMTString();}if(B.secure){D+="; secure";}document.cookie=C+"="+D;return $extend(B,{key:C,value:D});},get:function(A){var B=document.cookie.match("(?:^|;)\\s*"+A.escapeRegExp()+"=([^;]*)");
return B?decodeURIComponent(B[1]):false;},remove:function(B,A){if($type(B)=="object"){this.set(B.key,"",$merge(B,{duration:-1}));}else{this.set(B,"",$merge(A,{duration:-1}));
}}});var Json={toString:function(C){switch($type(C)){case"string":return'"'+C.replace(/(["\\])/g,"\\$1")+'"';case"array":return"["+C.map(Json.toString).join(",")+"]";
case"object":var A=[];for(var B in C){A.push(Json.toString(B)+":"+Json.toString(C[B]));}return"{"+A.join(",")+"}";case"number":if(isFinite(C)){break;}case false:return"null";
}return String(C);},evaluate:function(str,secure){return(($type(str)!="string")||(secure&&!str.test(/^("(\\.|[^"\\\n\r])*?"|[,:{}\[\]0-9.\-+Eaeflnr-u \n\r\t])+?$/)))?null:eval("("+str+")");
}};Json.Remote=XHR.extend({initialize:function(B,A){this.url=B;this.addEvent("onSuccess",this.onComplete);this.parent(A);this.setHeader("X-Request","JSON");
},send:function(A){return this.parent(this.url,"json="+Json.toString(A));},onComplete:function(){this.fireEvent("onComplete",[Json.evaluate(this.response.text,this.options.secure)]);
}});var Asset=new Abstract({javascript:function(C,B){B=$merge({onload:Class.empty},B);var A=new Element("script",{src:C}).addEvents({load:B.onload,readystatechange:function(){if(this.readyState=="complete"){this.fireEvent("load");
}}});delete B.onload;return A.setProperties(B).inject(document.head);},css:function(B,A){return new Element("link",$merge({rel:"stylesheet",media:"screen",type:"text/css",href:B},A)).inject(document.head);
},image:function(C,B){B=$merge({onload:Class.empty,onabort:Class.empty,onerror:Class.empty},B);var D=new Image();D.src=C;var A=new Element("img",{src:C});
["load","abort","error"].each(function(E){var F=B["on"+E];delete B["on"+E];A.addEvent(E,function(){this.removeEvent(E,arguments.callee);F.call(this);});
});if(D.width&&D.height){A.fireEvent("load",A,1);}return A.setProperties(B);},images:function(D,C){C=$merge({onComplete:Class.empty,onProgress:Class.empty},C);
if(!D.push){D=[D];}var A=[];var B=0;D.each(function(F){var E=new Asset.image(F,{onload:function(){C.onProgress.call(this,B);B++;if(B==D.length){C.onComplete();
}}});A.push(E);});return new Elements(A);}});var Hash=new Class({length:0,initialize:function(A){this.obj=A||{};this.setLength();},get:function(A){return(this.hasKey(A))?this.obj[A]:null;
},hasKey:function(A){return(A in this.obj);},set:function(A,B){if(!this.hasKey(A)){this.length++;}this.obj[A]=B;return this;},setLength:function(){this.length=0;
for(var A in this.obj){this.length++;}return this;},remove:function(A){if(this.hasKey(A)){delete this.obj[A];this.length--;}return this;},each:function(A,B){$each(this.obj,A,B);
},extend:function(A){$extend(this.obj,A);return this.setLength();},merge:function(){this.obj=$merge.apply(null,[this.obj].extend(arguments));return this.setLength();
},empty:function(){this.obj={};this.length=0;return this;},keys:function(){var A=[];for(var B in this.obj){A.push(B);}return A;},values:function(){var A=[];
for(var B in this.obj){A.push(this.obj[B]);}return A;}});function $H(A){return new Hash(A);}Hash.Cookie=Hash.extend({initialize:function(B,A){this.name=B;
this.options=$extend({autoSave:true},A||{});this.load();},save:function(){if(this.length==0){Cookie.remove(this.name,this.options);return true;}var A=Json.toString(this.obj);
if(A.length>4096){return false;}Cookie.set(this.name,A,this.options);return true;},load:function(){this.obj=Json.evaluate(Cookie.get(this.name),true)||{};
this.setLength();}});Hash.Cookie.Methods={};["extend","set","merge","empty","remove"].each(function(A){Hash.Cookie.Methods[A]=function(){Hash.prototype[A].apply(this,arguments);
if(this.options.autoSave){this.save();}return this;};});Hash.Cookie.implement(Hash.Cookie.Methods);var Color=new Class({initialize:function(B,D){D=D||(B.push?"rgb":"hex");
var C,A;switch(D){case"rgb":C=B;A=C.rgbToHsb();break;case"hsb":C=B.hsbToRgb();A=B;break;default:C=B.hexToRgb(true);A=C.rgbToHsb();}C.hsb=A;C.hex=C.rgbToHex();
return $extend(C,Color.prototype);},mix:function(){var A=$A(arguments);var C=($type(A[A.length-1])=="number")?A.pop():50;var B=this.copy();A.each(function(D){D=new Color(D);
for(var E=0;E<3;E++){B[E]=Math.round((B[E]/100*(100-C))+(D[E]/100*C));}});return new Color(B,"rgb");},invert:function(){return new Color(this.map(function(A){return 255-A;
}));},setHue:function(A){return new Color([A,this.hsb[1],this.hsb[2]],"hsb");},setSaturation:function(A){return new Color([this.hsb[0],A,this.hsb[2]],"hsb");
},setBrightness:function(A){return new Color([this.hsb[0],this.hsb[1],A],"hsb");}});function $RGB(C,B,A){return new Color([C,B,A],"rgb");}function $HSB(C,B,A){return new Color([C,B,A],"hsb");
}Array.extend({rgbToHsb:function(){var B=this[0],C=this[1],J=this[2];var G,F,H;var I=Math.max(B,C,J),E=Math.min(B,C,J);var K=I-E;H=I/255;F=(I!=0)?K/I:0;
if(F==0){G=0;}else{var D=(I-B)/K;var A=(I-C)/K;var L=(I-J)/K;if(B==I){G=L-A;}else{if(C==I){G=2+D-L;}else{G=4+A-D;}}G/=6;if(G<0){G++;}}return[Math.round(G*360),Math.round(F*100),Math.round(H*100)];
},hsbToRgb:function(){var C=Math.round(this[2]/100*255);if(this[1]==0){return[C,C,C];}else{var A=this[0]%360;var E=A%60;var F=Math.round((this[2]*(100-this[1]))/10000*255);
var D=Math.round((this[2]*(6000-this[1]*E))/600000*255);var B=Math.round((this[2]*(6000-this[1]*(60-E)))/600000*255);switch(Math.floor(A/60)){case 0:return[C,B,F];
case 1:return[D,C,F];case 2:return[F,C,B];case 3:return[F,D,C];case 4:return[B,F,C];case 5:return[C,F,D];}}return false;}});var Scroller=new Class({options:{area:20,velocity:1,onChange:function(A,B){this.element.scrollTo(A,B);
}},initialize:function(B,A){this.setOptions(A);this.element=$(B);this.mousemover=([window,document].contains(B))?$(document.body):this.element;},start:function(){this.coord=this.getCoords.bindWithEvent(this);
this.mousemover.addListener("mousemove",this.coord);},stop:function(){this.mousemover.removeListener("mousemove",this.coord);this.timer=$clear(this.timer);
},getCoords:function(A){this.page=(this.element==window)?A.client:A.page;if(!this.timer){this.timer=this.scroll.periodical(50,this);}},scroll:function(){var A=this.element.getSize();
var D=this.element.getPosition();var C={x:0,y:0};for(var B in this.page){if(this.page[B]<(this.options.area+D[B])&&A.scroll[B]!=0){C[B]=(this.page[B]-this.options.area-D[B])*this.options.velocity;
}else{if(this.page[B]+this.options.area>(A.size[B]+D[B])&&A.scroll[B]+A.size[B]!=A.scrollSize[B]){C[B]=(this.page[B]-A.size[B]+this.options.area-D[B])*this.options.velocity;
}}}if(C.y||C.x){this.fireEvent("onChange",[A.scroll.x+C.x,A.scroll.y+C.y]);}}});Scroller.implement(new Events,new Options);var Slider=new Class({options:{onChange:Class.empty,onComplete:Class.empty,onTick:function(A){this.knob.setStyle(this.p,A);
},mode:"horizontal",steps:100,offset:0},initialize:function(D,A,B){this.element=$(D);this.knob=$(A);this.setOptions(B);this.previousChange=-1;this.previousEnd=-1;
this.step=-1;this.element.addEvent("mousedown",this.clickedElement.bindWithEvent(this));var C,F;switch(this.options.mode){case"horizontal":this.z="x";this.p="left";
C={x:"left",y:false};F="offsetWidth";break;case"vertical":this.z="y";this.p="top";C={x:false,y:"top"};F="offsetHeight";}this.max=this.element[F]-this.knob[F]+(this.options.offset*2);
this.half=this.knob[F]/2;this.getPos=this.element["get"+this.p.capitalize()].bind(this.element);this.knob.setStyle("position","relative").setStyle(this.p,-this.options.offset);
var E={};E[this.z]=[-this.options.offset,this.max-this.options.offset];this.drag=new Drag.Base(this.knob,{limit:E,modifiers:C,snap:0,onStart:function(){this.draggedKnob();
}.bind(this),onDrag:function(){this.draggedKnob();}.bind(this),onComplete:function(){this.draggedKnob();this.end();}.bind(this)});if(this.options.initialize){this.options.initialize.call(this);
}},set:function(A){this.step=A.limit(0,this.options.steps);this.checkStep();this.end();this.fireEvent("onTick",this.toPosition(this.step));return this;
},clickedElement:function(B){var A=B.page[this.z]-this.getPos()-this.half;A=A.limit(-this.options.offset,this.max-this.options.offset);this.step=this.toStep(A);
this.checkStep();this.end();this.fireEvent("onTick",A);},draggedKnob:function(){this.step=this.toStep(this.drag.value.now[this.z]);this.checkStep();},checkStep:function(){if(this.previousChange!=this.step){this.previousChange=this.step;
this.fireEvent("onChange",this.step);}},end:function(){if(this.previousEnd!==this.step){this.previousEnd=this.step;this.fireEvent("onComplete",this.step+"");
}},toStep:function(A){return Math.round((A+this.options.offset)/this.max*this.options.steps);},toPosition:function(A){return this.max*A/this.options.steps;
}});Slider.implement(new Events);Slider.implement(new Options);var SmoothScroll=Fx.Scroll.extend({initialize:function(B){this.parent(window,B);this.links=(this.options.links)?$$(this.options.links):$$(document.links);
var A=window.location.href.match(/^[^#]*/)[0]+"#";this.links.each(function(D){if(D.href.indexOf(A)!=0){return ;}var C=D.href.substr(A.length);if(C&&$(C)){this.useLink(D,C);
}},this);if(!window.webkit419){this.addEvent("onComplete",function(){window.location.hash=this.anchor;});}},useLink:function(B,A){B.addEvent("click",function(C){this.anchor=A;
this.toElement(A);C.stop();}.bindWithEvent(this));}});var Sortables=new Class({options:{handles:false,onStart:Class.empty,onComplete:Class.empty,ghost:true,snap:3,onDragStart:function(A,B){B.setStyle("opacity",0.7);
A.setStyle("opacity",0.7);},onDragComplete:function(A,B){A.setStyle("opacity",1);B.remove();this.trash.remove();}},initialize:function(D,B){this.setOptions(B);
this.list=$(D);this.elements=this.list.getChildren();this.handles=(this.options.handles)?$$(this.options.handles):this.elements;this.bound={start:[],moveGhost:this.moveGhost.bindWithEvent(this)};
for(var C=0,A=this.handles.length;C<A;C++){this.bound.start[C]=this.start.bindWithEvent(this,this.elements[C]);}this.attach();if(this.options.initialize){this.options.initialize.call(this);
}this.bound.move=this.move.bindWithEvent(this);this.bound.end=this.end.bind(this);},attach:function(){this.handles.each(function(B,A){B.addEvent("mousedown",this.bound.start[A]);
},this);},detach:function(){this.handles.each(function(B,A){B.removeEvent("mousedown",this.bound.start[A]);},this);},start:function(C,B){this.active=B;
this.coordinates=this.list.getCoordinates();if(this.options.ghost){var A=B.getPosition();this.offset=C.page.y-A.y;this.trash=new Element("div").inject(document.body);
this.ghost=B.clone().inject(this.trash).setStyles({position:"absolute",left:A.x,top:C.page.y-this.offset});document.addListener("mousemove",this.bound.moveGhost);
this.fireEvent("onDragStart",[B,this.ghost]);}document.addListener("mousemove",this.bound.move);document.addListener("mouseup",this.bound.end);this.fireEvent("onStart",B);
C.stop();},moveGhost:function(A){var B=A.page.y-this.offset;B=B.limit(this.coordinates.top,this.coordinates.bottom-this.ghost.offsetHeight);this.ghost.setStyle("top",B);
A.stop();},move:function(E){var B=E.page.y;this.previous=this.previous||B;var A=((this.previous-B)>0);var D=this.active.getPrevious();var C=this.active.getNext();
if(D&&A&&B<D.getCoordinates().bottom){this.active.injectBefore(D);}if(C&&!A&&B>C.getCoordinates().top){this.active.injectAfter(C);}this.previous=B;},serialize:function(A){return this.list.getChildren().map(A||function(B){return this.elements.indexOf(B);
},this);},end:function(){this.previous=null;document.removeListener("mousemove",this.bound.move);document.removeListener("mouseup",this.bound.end);if(this.options.ghost){document.removeListener("mousemove",this.bound.moveGhost);
this.fireEvent("onDragComplete",[this.active,this.ghost]);}this.fireEvent("onComplete",this.active);}});Sortables.implement(new Events,new Options);var Tips=new Class({options:{onShow:function(A){A.setStyle("visibility","visible");
},onHide:function(A){A.setStyle("visibility","hidden");},maxTitleChars:30,showDelay:100,hideDelay:100,className:"tool",offsets:{x:16,y:16},fixed:false},initialize:function(B,A){this.setOptions(A);
this.toolTip=new Element("div",{"class":this.options.className+"-tip",styles:{position:"absolute",top:"0",left:"0",visibility:"hidden"}}).inject(document.body);
this.wrapper=new Element("div").inject(this.toolTip);$$(B).each(this.build,this);if(this.options.initialize){this.options.initialize.call(this);}},build:function(B){B.$tmp.myTitle=(B.href&&B.getTag()=="a")?B.href.replace("http://",""):(B.rel||false);
if(B.title){var C=B.title.split("::");if(C.length>1){B.$tmp.myTitle=C[0].trim();B.$tmp.myText=C[1].trim();}else{B.$tmp.myText=B.title;}B.removeAttribute("title");
}else{B.$tmp.myText=false;}if(B.$tmp.myTitle&&B.$tmp.myTitle.length>this.options.maxTitleChars){B.$tmp.myTitle=B.$tmp.myTitle.substr(0,this.options.maxTitleChars-1)+"&hellip;";
}B.addEvent("mouseenter",function(D){this.start(B);if(!this.options.fixed){this.locate(D);}else{this.position(B);}}.bind(this));if(!this.options.fixed){B.addEvent("mousemove",this.locate.bindWithEvent(this));
}var A=this.end.bind(this);B.addEvent("mouseleave",A);B.addEvent("trash",A);},start:function(A){this.wrapper.empty();if(A.$tmp.myTitle){this.title=new Element("span").inject(new Element("div",{"class":this.options.className+"-title"}).inject(this.wrapper)).setHTML(A.$tmp.myTitle);
}if(A.$tmp.myText){this.text=new Element("span").inject(new Element("div",{"class":this.options.className+"-text"}).inject(this.wrapper)).setHTML(A.$tmp.myText);
}$clear(this.timer);this.timer=this.show.delay(this.options.showDelay,this);},end:function(A){$clear(this.timer);this.timer=this.hide.delay(this.options.hideDelay,this);
},position:function(A){var B=A.getPosition();this.toolTip.setStyles({left:B.x+this.options.offsets.x,top:B.y+this.options.offsets.y});},locate:function(B){var D={x:window.getWidth(),y:window.getHeight()};
var A={x:window.getScrollLeft(),y:window.getScrollTop()};var C={x:this.toolTip.offsetWidth,y:this.toolTip.offsetHeight};var G={x:"left",y:"top"};for(var E in G){var F=B.page[E]+this.options.offsets[E];
if((F+C[E]-A[E])>D[E]){F=B.page[E]-this.options.offsets[E]-C[E];}this.toolTip.setStyle(G[E],F);}},show:function(){if(this.options.timeout){this.timer=this.hide.delay(this.options.timeout,this);
}this.fireEvent("onShow",[this.toolTip]);},hide:function(){this.fireEvent("onHide",[this.toolTip]);}});Tips.implement(new Events,new Options);var Group=new Class({initialize:function(){this.instances=$A(arguments);
this.events={};this.checker={};},addEvent:function(B,A){this.checker[B]=this.checker[B]||{};this.events[B]=this.events[B]||[];if(this.events[B].contains(A)){return false;
}else{this.events[B].push(A);}this.instances.each(function(C,D){C.addEvent(B,this.check.bind(this,[B,C,D]));},this);return this;},check:function(C,A,B){this.checker[C][B]=true;
var D=this.instances.every(function(F,E){return this.checker[C][E]||false;},this);if(!D){return ;}this.checker[C]={};this.events[C].each(function(E){E.call(this,this.instances,A);
},this);}});var Accordion=Fx.Elements.extend({options:{onActive:Class.empty,onBackground:Class.empty,display:0,show:false,height:true,width:false,opacity:true,fixedHeight:false,fixedWidth:false,wait:false,alwaysHide:false},initialize:function(){var C,E,F,B;
$each(arguments,function(I,H){switch($type(I)){case"object":C=I;break;case"element":B=$(I);break;default:var G=$$(I);if(!E){E=G;}else{F=G;}}});this.togglers=E||[];
this.elements=F||[];this.container=$(B);this.setOptions(C);this.previous=-1;if(this.options.alwaysHide){this.options.wait=true;}if($chk(this.options.show)){this.options.display=false;
this.previous=this.options.show;}if(this.options.start){this.options.display=false;this.options.show=false;}this.effects={};if(this.options.opacity){this.effects.opacity="fullOpacity";
}if(this.options.width){this.effects.width=this.options.fixedWidth?"fullWidth":"offsetWidth";}if(this.options.height){this.effects.height=this.options.fixedHeight?"fullHeight":"scrollHeight";
}for(var D=0,A=this.togglers.length;D<A;D++){this.addSection(this.togglers[D],this.elements[D]);}this.elements.each(function(H,G){if(this.options.show===G){this.fireEvent("onActive",[this.togglers[G],H]);
}else{for(var I in this.effects){H.setStyle(I,0);}}},this);this.parent(this.elements);if($chk(this.options.display)){this.display(this.options.display);
}},addSection:function(E,C,G){E=$(E);C=$(C);var F=this.togglers.contains(E);var B=this.togglers.length;this.togglers.include(E);this.elements.include(C);
if(B&&(!F||G)){G=$pick(G,B-1);E.injectBefore(this.togglers[G]);C.injectAfter(E);}else{if(this.container&&!F){E.inject(this.container);C.inject(this.container);
}}var A=this.togglers.indexOf(E);E.addEvent("click",this.display.bind(this,A));if(this.options.height){C.setStyles({"padding-top":0,"border-top":"none","padding-bottom":0,"border-bottom":"none"});
}if(this.options.width){C.setStyles({"padding-left":0,"border-left":"none","padding-right":0,"border-right":"none"});}C.fullOpacity=1;if(this.options.fixedWidth){C.fullWidth=this.options.fixedWidth;
}if(this.options.fixedHeight){C.fullHeight=this.options.fixedHeight;}C.setStyle("overflow","hidden");if(!F){for(var D in this.effects){C.setStyle(D,0);
}}return this;},display:function(A){A=($type(A)=="element")?this.elements.indexOf(A):A;if((this.timer&&this.options.wait)||(A===this.previous&&!this.options.alwaysHide)){return this;
}this.previous=A;var B={};this.elements.each(function(E,D){B[D]={};var C=(D!=A)||(this.options.alwaysHide&&(E.offsetHeight>0));this.fireEvent(C?"onBackground":"onActive",[this.togglers[D],E]);
for(var F in this.effects){B[D][F]=C?0:E[this.effects[F]];}},this);return this.start(B);},showThisHideOpen:function(A){return this.display(A);}});Fx.Accordion=Accordion;




// reserve req calendar



function popUp(URL) {

day = new Date();

id = day.getTime();

eval("page" + id + " = window.open(URL, '" + id + "', 'toolbar=0,scrollbars=0,location=0,statusbar=0,menubar=0,resizable=0,width=175,height=125');");

}



var weekend = [0,6];

var weekendColor = "#ffff99";

var fontface = "Verdana";

var fontsize = 2;



var gNow = new Date();

var ggWinCal;

isNav = (navigator.appName.indexOf("Netscape") != -1) ? true : false;

isIE = (navigator.appName.indexOf("Microsoft") != -1) ? true : false;



Calendar.Months = ["January", "February", "March", "April", "May", "June",

"July", "August", "September", "October", "November", "December"];



// Non-Leap year Month days..

Calendar.DOMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// Leap year Month days..

Calendar.lDOMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];



function Calendar(p_item, p_WinCal, p_month, p_year, p_format) {

	if ((p_month == null) && (p_year == null))	return;



	if (p_WinCal == null)

		this.gWinCal = ggWinCal;

	else

		this.gWinCal = p_WinCal;

	

	if (p_month == null) {

		this.gMonthName = null;

		this.gMonth = null;

		this.gYearly = true;

	} else {

		this.gMonthName = Calendar.get_month(p_month);

		this.gMonth = new Number(p_month);

		this.gYearly = false;

	}



	this.gYear = p_year;

	this.gFormat = p_format;

	this.gBGColor = "#ffff66";

	this.gFGColor = "#850000";

	this.gTextColor = "#850000";

	this.gHeaderColor = "#850000";

	this.gReturnItem = p_item;

}



Calendar.get_month = Calendar_get_month;

Calendar.get_daysofmonth = Calendar_get_daysofmonth;

Calendar.calc_month_year = Calendar_calc_month_year;

Calendar.print = Calendar_print;



function Calendar_get_month(monthNo) {

	return Calendar.Months[monthNo];

}



function Calendar_get_daysofmonth(monthNo, p_year) {

	/* 

	Check for leap year ..

	1.Years evenly divisible by four are normally leap years, except for... 

	2.Years also evenly divisible by 100 are not leap years, except for... 

	3.Years also evenly divisible by 400 are leap years. 

	*/

	if ((p_year % 4) == 0) {

		if ((p_year % 100) == 0 && (p_year % 400) != 0)

			return Calendar.DOMonth[monthNo];

	

		return Calendar.lDOMonth[monthNo];

	} else

		return Calendar.DOMonth[monthNo];

}



function Calendar_calc_month_year(p_Month, p_Year, incr) {

	/* 

	Will return an 1-D array with 1st element being the calculated month 

	and second being the calculated year 

	after applying the month increment/decrement as specified by 'incr' parameter.

	'incr' will normally have 1/-1 to navigate thru the months.

	*/

	var ret_arr = new Array();

	

	if (incr == -1) {

		// B A C K W A R D

		if (p_Month == 0) {

			ret_arr[0] = 11;

			ret_arr[1] = parseInt(p_Year) - 1;

		}

		else {

			ret_arr[0] = parseInt(p_Month) - 1;

			ret_arr[1] = parseInt(p_Year);

		}

	} else if (incr == 1) {

		// F O R W A R D

		if (p_Month == 11) {

			ret_arr[0] = 0;

			ret_arr[1] = parseInt(p_Year) + 1;

		}

		else {

			ret_arr[0] = parseInt(p_Month) + 1;

			ret_arr[1] = parseInt(p_Year);

		}

	}

	

	return ret_arr;

}



function Calendar_print() {

	ggWinCal.print();

}



function Calendar_calc_month_year(p_Month, p_Year, incr) {

	/* 

	Will return an 1-D array with 1st element being the calculated month 

	and second being the calculated year 

	after applying the month increment/decrement as specified by 'incr' parameter.

	'incr' will normally have 1/-1 to navigate thru the months.

	*/

	var ret_arr = new Array();

	

	if (incr == -1) {

		// B A C K W A R D

		if (p_Month == 0) {

			ret_arr[0] = 11;

			ret_arr[1] = parseInt(p_Year) - 1;

		}

		else {

			ret_arr[0] = parseInt(p_Month) - 1;

			ret_arr[1] = parseInt(p_Year);

		}

	} else if (incr == 1) {

		// F O R W A R D

		if (p_Month == 11) {

			ret_arr[0] = 0;

			ret_arr[1] = parseInt(p_Year) + 1;

		}

		else {

			ret_arr[0] = parseInt(p_Month) + 1;

			ret_arr[1] = parseInt(p_Year);

		}

	}

	

	return ret_arr;

}



// This is for compatibility with Navigator 3, we have to create and discard one object before the prototype object exists.

new Calendar();



Calendar.prototype.getMonthlyCalendarCode = function() {

	var vCode = "";

	var vHeader_Code = "";

	var vData_Code = "";

	

	// Begin Table Drawing code here..

	vCode = vCode + "<TABLE BORDER=0 BGCOLOR=\"" + this.gBGColor + "\">";

	

	vHeader_Code = this.cal_header();

	vData_Code = this.cal_data();

	vCode = vCode + vHeader_Code + vData_Code;

	

	vCode = vCode + "</TABLE>";

	

	return vCode;

}



Calendar.prototype.show = function() {

	var vCode = "";

	

	this.gWinCal.document.open();



	// Setup the page...

	this.wwrite("<html>");

	this.wwrite("<head><title>Calendar</title>");

	this.wwrite("</head>");



	this.wwrite("<body background='../images/calBg.gif'" + 

		"link=\"" + this.gLinkColor + "\" " + 

		"vlink=\"" + this.gLinkColor + "\" " +

		"alink=\"" + this.gLinkColor + "\" " +

		"text=\"" + this.gTextColor + "\">");

	this.wwriteA("<FONT FACE='" + fontface + "' SIZE=4><B>");

	this.wwriteA(this.gMonthName + " " + this.gYear);

	this.wwriteA("</B><BR>");



	// Show navigation buttons

	var prevMMYYYY = Calendar.calc_month_year(this.gMonth, this.gYear, -1);

	var prevMM = prevMMYYYY[0];

	var prevYYYY = prevMMYYYY[1];



	var nextMMYYYY = Calendar.calc_month_year(this.gMonth, this.gYear, 1);

	var nextMM = nextMMYYYY[0];

	var nextYYYY = nextMMYYYY[1];

	

	this.wwrite("<TABLE WIDTH='100%' BORDER=0 CELLSPACING=0 CELLPADDING=0 BGCOLOR='#ffffcc'><TR Height='25'><TD ALIGN=center>");

	this.wwrite("<font size='1'>[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', '" + this.gMonth + "', '" + (parseInt(this.gYear)-1) + "', '" + this.gFormat + "'" +

		");" +

		"\"><<<\/A>]</font></TD><TD ALIGN=center>");

	this.wwrite("<font size='1'>[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', '" + prevMM + "', '" + prevYYYY + "', '" + this.gFormat + "'" +

		");" +

		"\"><<\/A>]</font></TD><TD ALIGN=center>");

	this.wwrite("<font size='1'>[<A HREF=\"javascript:window.print();\">Print</A>]</font></TD><TD ALIGN=center>");

	this.wwrite("<font size='1'>[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', '" + nextMM + "', '" + nextYYYY + "', '" + this.gFormat + "'" +

		");" +

		"\">><\/A>]</TD><TD ALIGN=center>");

	this.wwrite("<font size='1'>[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', '" + this.gMonth + "', '" + (parseInt(this.gYear)+1) + "', '" + this.gFormat + "'" +

		");" +

		"\">>><\/A>]</font></TD></TR></TABLE>");



	// Get the complete calendar code for the month..

	vCode = this.getMonthlyCalendarCode();

	this.wwrite(vCode);



	this.wwrite("</font></body></html>");

	this.gWinCal.document.close();

}



Calendar.prototype.showY = function() {

	var vCode = "";

	var i;

	var vr, vc, vx, vy;		// Row, Column, X-coord, Y-coord

	var vxf = 285;			// X-Factor

	var vyf = 200;			// Y-Factor

	var vxm = 10;			// X-margin

	var vym;				// Y-margin

	if (isIE)	vym = 75;

	else if (isNav)	vym = 25;

	

	this.gWinCal.document.open();



	this.wwrite("<html>");

	this.wwrite("<head><title>Calendar</title>");

	this.wwrite("<style type='text/css'>\n<!--");

	for (i=0; i<12; i++) {

		vc = i % 3;

		if (i>=0 && i<= 2)	vr = 0;

		if (i>=3 && i<= 5)	vr = 1;

		if (i>=6 && i<= 8)	vr = 2;

		if (i>=9 && i<= 11)	vr = 3;

		

		vx = parseInt(vxf * vc) + vxm;

		vy = parseInt(vyf * vr) + vym;



		this.wwrite(".lclass" + i + " {position:absolute;top:" + vy + ";left:" + vx + ";}");

	}

	this.wwrite("-->\n</style>");

	this.wwrite("</head>");



	this.wwrite("<body " + 

		"link=\"" + this.gLinkColor + "\" " + 

		"vlink=\"" + this.gLinkColor + "\" " +

		"alink=\"" + this.gLinkColor + "\" " +

		"text=\"" + this.gTextColor + "\">");

	this.wwrite("<FONT FACE='" + fontface + "' SIZE=1><B>");

	this.wwrite("Year : " + this.gYear);

	this.wwrite("</B><BR>");



	// Show navigation buttons

	var prevYYYY = parseInt(this.gYear) - 1;

	var nextYYYY = parseInt(this.gYear) + 1;

	

	this.wwrite("<TABLE WIDTH='100%' BORDER=1 CELLSPACING=0 CELLPADDING=0 BGCOLOR='#ffffcc'><TR><TD ALIGN=center>");

	this.wwrite("[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', null, '" + prevYYYY + "', '" + this.gFormat + "'" +

		");" +

		"\" alt='Prev Year'><<<\/A>]</TD><TD ALIGN=center>");

	this.wwrite("[<A HREF=\"javascript:window.print();\">Print</A>]</TD><TD ALIGN=center>");

	this.wwrite("[<A HREF=\"" +

		"javascript:window.opener.Build(" + 

		"'" + this.gReturnItem + "', null, '" + nextYYYY + "', '" + this.gFormat + "'" +

		");" +

		"\">>><\/A>]</TD></TR></TABLE><BR>");



	// Get the complete calendar code for each month..

	var j;

	for (i=11; i>=0; i--) {

		if (isIE)

			this.wwrite("<DIV ID=\"layer" + i + "\" CLASS=\"lclass" + i + "\">");

		else if (isNav)

			this.wwrite("<LAYER ID=\"layer" + i + "\" CLASS=\"lclass" + i + "\">");



		this.gMonth = i;

		this.gMonthName = Calendar.get_month(this.gMonth);

		vCode = this.getMonthlyCalendarCode();

		this.wwrite(this.gMonthName + "/" + this.gYear + "<BR>");

		this.wwrite(vCode);



		if (isIE)

			this.wwrite("</DIV>");

		else if (isNav)

			this.wwrite("</LAYER>");

	}



	this.wwrite("</font><BR></body></html>");

	this.gWinCal.document.close();

}



Calendar.prototype.wwrite = function(wtext) {

	this.gWinCal.document.writeln(wtext);

}



Calendar.prototype.wwriteA = function(wtext) {

	this.gWinCal.document.write(wtext);

}



Calendar.prototype.cal_header = function() {

	var vCode = "";

	

	vCode = vCode + "<TR>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Sun</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Mon</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Tue</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Wed</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Thu</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='14%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Fri</B></FONT></TD>";

	vCode = vCode + "<TD WIDTH='16%' bgcolor='#850000'><FONT SIZE='2' FACE='" + fontface + "' COLOR='#ffffcc'" + this.gHeaderColor + "'><B>Sat</B></FONT></TD>";

	vCode = vCode + "</TR>";

	

	return vCode;

}



Calendar.prototype.cal_data = function() {

	var vDate = new Date();

	vDate.setDate(1);

	vDate.setMonth(this.gMonth);

	vDate.setFullYear(this.gYear);



	var vFirstDay=vDate.getDay();

	var vDay=1;

	var vLastDay=Calendar.get_daysofmonth(this.gMonth, this.gYear);

	var vOnLastDay=0;

	var vCode = "";



	/*

	Get day for the 1st of the requested month/year..

	Place as many blank cells before the 1st day of the month as necessary. 

	*/



	vCode = vCode + "<TR>";

	for (i=0; i<vFirstDay; i++) {

		vCode = vCode + "<TD WIDTH='14%'" + this.write_weekend_string(i) + "><FONT SIZE='2' FACE='" + fontface + "'> </FONT></TD>";

	}



	// Write rest of the 1st week

	for (j=vFirstDay; j<7; j++) {

		vCode = vCode + "<TD WIDTH='14%'" + this.write_weekend_string(j) + "><FONT SIZE='2' FACE='" + fontface + "'>" + 

			"<A HREF='#' " + 

				"onClick=\"self.opener.document." + this.gReturnItem + ".value='" + 

				this.format_data(vDay) + 

				"';window.close();\">" + 

				this.format_day(vDay) + 

			"</A>" + 

			"</FONT></TD>";

		vDay=vDay + 1;

	}

	vCode = vCode + "</TR>";



	// Write the rest of the weeks

	for (k=2; k<7; k++) {

		vCode = vCode + "<TR>";



		for (j=0; j<7; j++) {

			vCode = vCode + "<TD WIDTH='14%'" + this.write_weekend_string(j) + "><FONT SIZE='2' FACE='" + fontface + "'>" + 

				"<A HREF='#' " + 

					"onClick=\"self.opener.document." + this.gReturnItem + ".value='" + 

					this.format_data(vDay) + 

					"';window.close();\">" + 

				this.format_day(vDay) + 

				"</A>" + 

				"</FONT></TD>";

			vDay=vDay + 1;



			if (vDay > vLastDay) {

				vOnLastDay = 1;

				break;

			}

		}



		if (j == 6)

			vCode = vCode + "</TR>";

		if (vOnLastDay == 1)

			break;

	}

	

	// Fill up the rest of last week with proper blanks, so that we get proper square blocks

	for (m=1; m<(7-j); m++) {

		if (this.gYearly)

			vCode = vCode + "<TD WIDTH='14%'" + this.write_weekend_string(j+m) + 

			"><FONT SIZE='2' FACE='" + fontface + "' COLOR='#850000'> </FONT></TD>";

		else

			vCode = vCode + "<TD WIDTH='14%'" + this.write_weekend_string(j+m) + 

			"><FONT SIZE='2' FACE='" + fontface + "' COLOR='#850000'>" + m + "</FONT></TD>";

	}

	

	return vCode;

}



Calendar.prototype.format_day = function(vday) {

	var vNowDay = gNow.getDate();

	var vNowMonth = gNow.getMonth();

	var vNowYear = gNow.getFullYear();



	if (vday == vNowDay && this.gMonth == vNowMonth && this.gYear == vNowYear)

		return ("<FONT COLOR=\"#850000\"><B>" + vday + "</B></FONT>");

	else

		return (vday);

}



Calendar.prototype.write_weekend_string = function(vday) {

	var i;



	// Return special formatting for the weekend day.

	for (i=0; i<weekend.length; i++) {

		if (vday == weekend[i])

			return (" BGCOLOR=\"" + weekendColor + "\"");

	}

	

	return "";

}



Calendar.prototype.format_data = function(p_day) {

	var vData;

	var vMonth = 1 + this.gMonth;

	vMonth = (vMonth.toString().length < 2) ? "0" + vMonth : vMonth;

	var vMon = Calendar.get_month(this.gMonth).substr(0,3).toUpperCase();

	var vFMon = Calendar.get_month(this.gMonth).toUpperCase();

	var vY4 = new String(this.gYear);

	var vY2 = new String(this.gYear.substr(2,2));

	var vDD = (p_day.toString().length < 2) ? "0" + p_day : p_day;



	switch (this.gFormat) {

		case "MM\/DD\/YYYY" :

			vData = vMonth + "\/" + vDD + "\/" + vY4;

			break;

		case "MM\/DD\/YY" :

			vData = vMonth + "\/" + vDD + "\/" + vY2;

			break;

		case "MM-DD-YYYY" :

			vData = vMonth + "-" + vDD + "-" + vY4;

			break;

		case "MM-DD-YY" :

			vData = vMonth + "-" + vDD + "-" + vY2;

			break;



		case "DD\/MON\/YYYY" :

			vData = vDD + "\/" + vMon + "\/" + vY4;

			break;

		case "DD\/MON\/YY" :

			vData = vDD + "\/" + vMon + "\/" + vY2;

			break;

		case "DD-MON-YYYY" :

			vData = vDD + "-" + vMon + "-" + vY4;

			break;

		case "DD-MON-YY" :

			vData = vDD + "-" + vMon + "-" + vY2;

			break;



		case "DD\/MONTH\/YYYY" :

			vData = vDD + "\/" + vFMon + "\/" + vY4;

			break;

		case "DD\/MONTH\/YY" :

			vData = vDD + "\/" + vFMon + "\/" + vY2;

			break;

		case "DD-MONTH-YYYY" :

			vData = vDD + "-" + vFMon + "-" + vY4;

			break;

		case "DD-MONTH-YY" :

			vData = vDD + "-" + vFMon + "-" + vY2;

			break;



		case "DD\/MM\/YYYY" :

			vData = vDD + "\/" + vMonth + "\/" + vY4;

			break;

		case "DD\/MM\/YY" :

			vData = vDD + "\/" + vMonth + "\/" + vY2;

			break;

		case "DD-MM-YYYY" :

			vData = vDD + "-" + vMonth + "-" + vY4;

			break;

		case "DD-MM-YY" :

			vData = vDD + "-" + vMonth + "-" + vY2;

			break;



		default :

			vData = vMonth + "\/" + vDD + "\/" + vY4;

	}



	return vData;

}



function Build(p_item, p_month, p_year, p_format) {

	var p_WinCal = ggWinCal;

	gCal = new Calendar(p_item, p_WinCal, p_month, p_year, p_format);



	// Customize your Calendar here..

	gCal.gBGColor="#ffffcc";

	gCal.gLinkColor="#850000";

	gCal.gTextColor="#850000";

	gCal.gHeaderColor="#850000";



	// Choose appropriate show function

	if (gCal.gYearly)	gCal.showY();

	else	gCal.show();

}



function show_calendar() {

	/* 

		p_month : 0-11 for Jan-Dec; 12 for All Months.

		p_year	: 4-digit year

		p_format: Date format (mm/dd/yyyy, dd/mm/yy, ...)

		p_item	: Return Item.

	*/



	p_item = arguments[0];

	if (arguments[1] == null)

		p_month = new String(gNow.getMonth());

	else

		p_month = arguments[1];

	if (arguments[2] == "" || arguments[2] == null)

		p_year = new String(gNow.getFullYear().toString());

	else

		p_year = arguments[2];

	if (arguments[3] == null)

		p_format = "MM/DD/YYYY";

	else

		p_format = arguments[3];



	vWinCal = window.open("", "Calendar", 

		"width=250,height=200,status=no,resizable=no,top=200,left=200");

	vWinCal.opener = self;

	ggWinCal = vWinCal;



	Build(p_item, p_month, p_year, p_format);

}

/*

Yearly Calendar Code Starts here

*/

function show_yearly_calendar(p_item, p_year, p_format) {

	// Load the defaults..

	if (p_year == null || p_year == "")

		p_year = new String(gNow.getFullYear().toString());

	if (p_format == null || p_format == "")

		p_format = "MM/DD/YYYY";



	var vWinCal = window.open("", "Calendar", "scrollbars=yes");

	vWinCal.opener = self;

	ggWinCal = vWinCal;



	Build(p_item, null, p_year, p_format);

}









// image swaps 





function MM_findObj(n, d) { //v4.01

  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {

    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}

  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];

  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);

  if(!x && d.getElementById) x=d.getElementById(n); return x;

}

function MM_swapImage() { //v3.0

  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)

   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}

}

function MM_swapImgRestore() { //v3.0

  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;

}



function MM_preloadImages() { //v3.0

  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();

    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)

    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}

}





// drop down menu 





var mmOpenContainer = null;

var mmOpenMenus = null;

var mmHideMenuTimer = null;



function MM_menuStartTimeout(hideTimeout) {

	mmHideMenuTimer = setTimeout("MM_menuHideMenus()", hideTimeout);	

}



function MM_menuHideMenus() {

	MM_menuResetTimeout();

	if(mmOpenContainer) {

		var c = document.getElementById(mmOpenContainer);

		c.style.visibility = "inherit";

		mmOpenContainer = null;

	}

	if( mmOpenMenus ) {

		for(var i in mmOpenMenus) {

			var m = document.getElementById(mmOpenMenus[i]);

			m.style.visibility = "hidden";			

		}

		mmOpenMenus = null;

	}

}



function MM_menuHideSubmenus(menuName) {

	if( mmOpenMenus ) {

		var h = false;

		var c = 0;

		for(var i in mmOpenMenus) {

			if( h ) {

				var m = document.getElementById(mmOpenMenus[i]);

				m.style.visibility = "hidden";

			} else if( mmOpenMenus[i] == menuName ) {

				h = true;

			} else {

				c++;

			}

		}

		mmOpenMenus.length = c+1;

	}

}



function MM_menuOverMenuItem(menuName, subMenuSuffix) {

	MM_menuResetTimeout();

	MM_menuHideSubmenus(menuName);

	if( subMenuSuffix ) {

		var subMenuName = "" + menuName + "_" + subMenuSuffix;

		MM_menuShowSubMenu(subMenuName);

	}

}



function MM_menuShowSubMenu(subMenuName) {

	MM_menuResetTimeout();

	var e = document.getElementById(subMenuName);

	e.style.visibility = "inherit";

	if( !mmOpenMenus ) {

		mmOpenMenus = new Array;

	}

	mmOpenMenus[mmOpenMenus.length] = "" + subMenuName;

}



function MM_menuResetTimeout() {

	if (mmHideMenuTimer) clearTimeout(mmHideMenuTimer);

	mmHideMenuTimer = null;

}



function MM_menuShowMenu(containName, menuName, xOffset, yOffset, triggerName) {

	MM_menuHideMenus();

	MM_menuResetTimeout();

	MM_menuShowMenuContainer(containName, xOffset, yOffset, triggerName);

	MM_menuShowSubMenu(menuName);

}



function MM_menuShowMenuContainer(containName, x, y, triggerName) {	

	var c = document.getElementById(containName);

	var s = c.style;

	s.visibility = "inherit";

	

	mmOpenContainer = "" + containName;

}















// overlib



//\/////

//\  overLIB 4.21 - You may not remove or change this notice.

//\  Copyright Erik Bosrup 1998-2004. All rights reserved.

//\

//\  Contributors are listed on the homepage.

//\  This file might be old, always check for the latest version at:

//\  http://www.bosrup.com/web/overlib/

//\

//\  Please read the license agreement (available through the link above)

//\  before using overLIB. Direct any licensing questions to erik@bosrup.com.

//\

//\  Do not sell this as your own work or remove this copyright notice. 

//\  For full details on copying or changing this script please read the

//\  license agreement at the link above. Please give credit on sites that

//\  use overLIB and submit changes of the script so other people can use

//\  them as well.

//   $Revision: 1.119 $                $Date: 2005/07/02 23:41:44 $

//\/////

//\mini



////////

// PRE-INIT

// Ignore these lines, configuration is below.

////////

var olLoaded = 0;var pmStart = 10000000; var pmUpper = 10001000; var pmCount = pmStart+1; var pmt=''; var pms = new Array(); var olInfo = new Info('4.21', 1);

var FREPLACE = 0; var FBEFORE = 1; var FAFTER = 2; var FALTERNATE = 3; var FCHAIN=4;

var olHideForm=0;  // parameter for hiding SELECT and ActiveX elements in IE5.5+ 

var olHautoFlag = 0;  // flags for over-riding VAUTO and HAUTO if corresponding

var olVautoFlag = 0;  // positioning commands are used on the command line

var hookPts = new Array(), postParse = new Array(), cmdLine = new Array(), runTime = new Array();

// for plugins

registerCommands('donothing,inarray,caparray,sticky,background,noclose,caption,left,right,center,offsetx,offsety,fgcolor,bgcolor,textcolor,capcolor,closecolor,width,border,cellpad,status,autostatus,autostatuscap,height,closetext,snapx,snapy,fixx,fixy,relx,rely,fgbackground,bgbackground,padx,pady,fullhtml,above,below,capicon,textfont,captionfont,closefont,textsize,captionsize,closesize,timeout,function,delay,hauto,vauto,closeclick,wrap,followmouse,mouseoff,closetitle,cssoff,compatmode,cssclass,fgclass,bgclass,textfontclass,captionfontclass,closefontclass');



////////

// DEFAULT CONFIGURATION

// Settings you want everywhere are set here. All of this can also be

// changed on your html page or through an overLIB call.

////////

if (typeof ol_fgcolor=='undefined') var ol_fgcolor="#CCCCFF";

if (typeof ol_bgcolor=='undefined') var ol_bgcolor="#333399";

if (typeof ol_textcolor=='undefined') var ol_textcolor="#000000";

if (typeof ol_capcolor=='undefined') var ol_capcolor="#FFFFFF";

if (typeof ol_closecolor=='undefined') var ol_closecolor="#9999FF";

if (typeof ol_textfont=='undefined') var ol_textfont="Verdana,Arial,Helvetica";

if (typeof ol_captionfont=='undefined') var ol_captionfont="Verdana,Arial,Helvetica";

if (typeof ol_closefont=='undefined') var ol_closefont="Verdana,Arial,Helvetica";

if (typeof ol_textsize=='undefined') var ol_textsize="1";

if (typeof ol_captionsize=='undefined') var ol_captionsize="1";

if (typeof ol_closesize=='undefined') var ol_closesize="1";

if (typeof ol_width=='undefined') var ol_width="200";

if (typeof ol_border=='undefined') var ol_border="1";

if (typeof ol_cellpad=='undefined') var ol_cellpad=2;

if (typeof ol_offsetx=='undefined') var ol_offsetx=10;

if (typeof ol_offsety=='undefined') var ol_offsety=10;

if (typeof ol_text=='undefined') var ol_text="Default Text";

if (typeof ol_cap=='undefined') var ol_cap="";

if (typeof ol_sticky=='undefined') var ol_sticky=0;

if (typeof ol_background=='undefined') var ol_background="";

if (typeof ol_close=='undefined') var ol_close="Close";

if (typeof ol_hpos=='undefined') var ol_hpos=RIGHT;

if (typeof ol_status=='undefined') var ol_status="";

if (typeof ol_autostatus=='undefined') var ol_autostatus=0;

if (typeof ol_height=='undefined') var ol_height=-1;

if (typeof ol_snapx=='undefined') var ol_snapx=0;

if (typeof ol_snapy=='undefined') var ol_snapy=0;

if (typeof ol_fixx=='undefined') var ol_fixx=-1;

if (typeof ol_fixy=='undefined') var ol_fixy=-1;

if (typeof ol_relx=='undefined') var ol_relx=null;

if (typeof ol_rely=='undefined') var ol_rely=null;

if (typeof ol_fgbackground=='undefined') var ol_fgbackground="";

if (typeof ol_bgbackground=='undefined') var ol_bgbackground="";

if (typeof ol_padxl=='undefined') var ol_padxl=1;

if (typeof ol_padxr=='undefined') var ol_padxr=1;

if (typeof ol_padyt=='undefined') var ol_padyt=1;

if (typeof ol_padyb=='undefined') var ol_padyb=1;

if (typeof ol_fullhtml=='undefined') var ol_fullhtml=0;

if (typeof ol_vpos=='undefined') var ol_vpos=BELOW;

if (typeof ol_aboveheight=='undefined') var ol_aboveheight=0;

if (typeof ol_capicon=='undefined') var ol_capicon="";

if (typeof ol_frame=='undefined') var ol_frame=self;

if (typeof ol_timeout=='undefined') var ol_timeout=0;

if (typeof ol_function=='undefined') var ol_function=null;

if (typeof ol_delay=='undefined') var ol_delay=0;

if (typeof ol_hauto=='undefined') var ol_hauto=0;

if (typeof ol_vauto=='undefined') var ol_vauto=0;

if (typeof ol_closeclick=='undefined') var ol_closeclick=0;

if (typeof ol_wrap=='undefined') var ol_wrap=0;

if (typeof ol_followmouse=='undefined') var ol_followmouse=1;

if (typeof ol_mouseoff=='undefined') var ol_mouseoff=0;

if (typeof ol_closetitle=='undefined') var ol_closetitle='Close';

if (typeof ol_compatmode=='undefined') var ol_compatmode=0;

if (typeof ol_css=='undefined') var ol_css=CSSOFF;

if (typeof ol_fgclass=='undefined') var ol_fgclass="";

if (typeof ol_bgclass=='undefined') var ol_bgclass="";

if (typeof ol_textfontclass=='undefined') var ol_textfontclass="";

if (typeof ol_captionfontclass=='undefined') var ol_captionfontclass="";

if (typeof ol_closefontclass=='undefined') var ol_closefontclass="";



////////

// ARRAY CONFIGURATION

////////



// You can use these arrays to store popup text here instead of in the html.

if (typeof ol_texts=='undefined') var ol_texts = new Array("Text 0", "Text 1");

if (typeof ol_caps=='undefined') var ol_caps = new Array("Caption 0", "Caption 1");



////////

// END OF CONFIGURATION

// Don't change anything below this line, all configuration is above.

////////











////////

// INIT

////////

// Runtime variables init. Don't change for config!

var o3_text="";

var o3_cap="";

var o3_sticky=0;

var o3_background="";

var o3_close="Close";

var o3_hpos=RIGHT;

var o3_offsetx=2;

var o3_offsety=2;

var o3_fgcolor="";

var o3_bgcolor="";

var o3_textcolor="";

var o3_capcolor="";

var o3_closecolor="";

var o3_width=100;

var o3_border=1;

var o3_cellpad=2;

var o3_status="";

var o3_autostatus=0;

var o3_height=-1;

var o3_snapx=0;

var o3_snapy=0;

var o3_fixx=-1;

var o3_fixy=-1;

var o3_relx=null;

var o3_rely=null;

var o3_fgbackground="";

var o3_bgbackground="";

var o3_padxl=0;

var o3_padxr=0;

var o3_padyt=0;

var o3_padyb=0;

var o3_fullhtml=0;

var o3_vpos=BELOW;

var o3_aboveheight=0;

var o3_capicon="";

var o3_textfont="Verdana,Arial,Helvetica";

var o3_captionfont="Verdana,Arial,Helvetica";

var o3_closefont="Verdana,Arial,Helvetica";

var o3_textsize="1";

var o3_captionsize="1";

var o3_closesize="1";

var o3_frame=self;

var o3_timeout=0;

var o3_timerid=0;

var o3_allowmove=0;

var o3_function=null; 

var o3_delay=0;

var o3_delayid=0;

var o3_hauto=0;

var o3_vauto=0;

var o3_closeclick=0;

var o3_wrap=0;

var o3_followmouse=1;

var o3_mouseoff=0;

var o3_closetitle='';

var o3_compatmode=0;

var o3_css=CSSOFF;

var o3_fgclass="";

var o3_bgclass="";

var o3_textfontclass="";

var o3_captionfontclass="";

var o3_closefontclass="";



// Display state variables

var o3_x = 0;

var o3_y = 0;

var o3_showingsticky = 0;

var o3_removecounter = 0;



// Our layer

var over = null;

var fnRef, hoveringSwitch = false;

var olHideDelay;



// Decide browser version

var isMac = (navigator.userAgent.indexOf("Mac") != -1);

var olOp = (navigator.userAgent.toLowerCase().indexOf('opera') > -1 && document.createTextNode);  // Opera 7

var olNs4 = (navigator.appName=='Netscape' && parseInt(navigator.appVersion) == 4);

var olNs6 = (document.getElementById) ? true : false;

var olKq = (olNs6 && /konqueror/i.test(navigator.userAgent));

var olIe4 = (document.all) ? true : false;

var olIe5 = false; 

var olIe55 = false; // Added additional variable to identify IE5.5+

var docRoot = 'document.body';



// Resize fix for NS4.x to keep track of layer

if (olNs4) {

	var oW = window.innerWidth;

	var oH = window.innerHeight;

	window.onresize = function() { if (oW != window.innerWidth || oH != window.innerHeight) location.reload(); }

}



// Microsoft Stupidity Check(tm).

if (olIe4) {

	var agent = navigator.userAgent;

	if (/MSIE/.test(agent)) {

		var versNum = parseFloat(agent.match(/MSIE[ ](\d\.\d+)\.*/i)[1]);

		if (versNum >= 5){

			olIe5=true;

			olIe55=(versNum>=5.5&&!olOp) ? true : false;

			if (olNs6) olNs6=false;

		}

	}

	if (olNs6) olIe4 = false;

}



// Check for compatability mode.

if (document.compatMode && document.compatMode == 'CSS1Compat') {

	docRoot= ((olIe4 && !olOp) ? 'document.documentElement' : docRoot);

}



// Add window onload handlers to indicate when all modules have been loaded

// For Netscape 6+ and Mozilla, uses addEventListener method on the window object

// For IE it uses the attachEvent method of the window object and for Netscape 4.x

// it sets the window.onload handler to the OLonload_handler function for Bubbling

if(window.addEventListener) window.addEventListener("load",OLonLoad_handler,false);

else if (window.attachEvent) window.attachEvent("onload",OLonLoad_handler);



var capExtent;



////////

// PUBLIC FUNCTIONS

////////



// overlib(arg0,...,argN)

// Loads parameters into global runtime variables.

function overlib() {

	if (!olLoaded || isExclusive(overlib.arguments)) return true;

	if (olCheckMouseCapture) olMouseCapture();

	if (over) {

		over = (typeof over.id != 'string') ? o3_frame.document.all['overDiv'] : over;

		cClick();

	}



	// Load defaults to runtime.

  olHideDelay=0;

	o3_text=ol_text;

	o3_cap=ol_cap;

	o3_sticky=ol_sticky;

	o3_background=ol_background;

	o3_close=ol_close;

	o3_hpos=ol_hpos;

	o3_offsetx=ol_offsetx;

	o3_offsety=ol_offsety;

	o3_fgcolor=ol_fgcolor;

	o3_bgcolor=ol_bgcolor;

	o3_textcolor=ol_textcolor;

	o3_capcolor=ol_capcolor;

	o3_closecolor=ol_closecolor;

	o3_width=ol_width;

	o3_border=ol_border;

	o3_cellpad=ol_cellpad;

	o3_status=ol_status;

	o3_autostatus=ol_autostatus;

	o3_height=ol_height;

	o3_snapx=ol_snapx;

	o3_snapy=ol_snapy;

	o3_fixx=ol_fixx;

	o3_fixy=ol_fixy;

	o3_relx=ol_relx;

	o3_rely=ol_rely;

	o3_fgbackground=ol_fgbackground;

	o3_bgbackground=ol_bgbackground;

	o3_padxl=ol_padxl;

	o3_padxr=ol_padxr;

	o3_padyt=ol_padyt;

	o3_padyb=ol_padyb;

	o3_fullhtml=ol_fullhtml;

	o3_vpos=ol_vpos;

	o3_aboveheight=ol_aboveheight;

	o3_capicon=ol_capicon;

	o3_textfont=ol_textfont;

	o3_captionfont=ol_captionfont;

	o3_closefont=ol_closefont;

	o3_textsize=ol_textsize;

	o3_captionsize=ol_captionsize;

	o3_closesize=ol_closesize;

	o3_timeout=ol_timeout;

	o3_function=ol_function;

	o3_delay=ol_delay;

	o3_hauto=ol_hauto;

	o3_vauto=ol_vauto;

	o3_closeclick=ol_closeclick;

	o3_wrap=ol_wrap;	

	o3_followmouse=ol_followmouse;

	o3_mouseoff=ol_mouseoff;

	o3_closetitle=ol_closetitle;

	o3_css=ol_css;

	o3_compatmode=ol_compatmode;

	o3_fgclass=ol_fgclass;

	o3_bgclass=ol_bgclass;

	o3_textfontclass=ol_textfontclass;

	o3_captionfontclass=ol_captionfontclass;

	o3_closefontclass=ol_closefontclass;

	

	setRunTimeVariables();

	

	fnRef = '';

	

	// Special for frame support, over must be reset...

	o3_frame = ol_frame;

	

	if(!(over=createDivContainer())) return false;



	parseTokens('o3_', overlib.arguments);

	if (!postParseChecks()) return false;



	if (o3_delay == 0) {

		return runHook("olMain", FREPLACE);

 	} else {

		o3_delayid = setTimeout("runHook('olMain', FREPLACE)", o3_delay);

		return false;

	}

}



// Clears popups if appropriate

function nd(time) {

	if (olLoaded && !isExclusive()) {

		hideDelay(time);  // delay popup close if time specified



		if (o3_removecounter >= 1) { o3_showingsticky = 0 };

		

		if (o3_showingsticky == 0) {

			o3_allowmove = 0;

			if (over != null && o3_timerid == 0) runHook("hideObject", FREPLACE, over);

		} else {

			o3_removecounter++;

		}

	}

	

	return true;

}



// The Close onMouseOver function for stickies

function cClick() {

	if (olLoaded) {

		runHook("hideObject", FREPLACE, over);

		o3_showingsticky = 0;	

	}	

	return false;

}



// Method for setting page specific defaults.

function overlib_pagedefaults() {

	parseTokens('ol_', overlib_pagedefaults.arguments);

}





////////

// OVERLIB MAIN FUNCTION

////////



// This function decides what it is we want to display and how we want it done.

function olMain() {

	var layerhtml, styleType;

 	runHook("olMain", FBEFORE);

 	

	if (o3_background!="" || o3_fullhtml) {

		// Use background instead of box.

		layerhtml = runHook('ol_content_background', FALTERNATE, o3_css, o3_text, o3_background, o3_fullhtml);

	} else {

		// They want a popup box.

		styleType = (pms[o3_css-1-pmStart] == "cssoff" || pms[o3_css-1-pmStart] == "cssclass");



		// Prepare popup background

		if (o3_fgbackground != "") o3_fgbackground = "background=\""+o3_fgbackground+"\"";

		if (o3_bgbackground != "") o3_bgbackground = (styleType ? "background=\""+o3_bgbackground+"\"" : o3_bgbackground);



		// Prepare popup colors

		if (o3_fgcolor != "") o3_fgcolor = (styleType ? "bgcolor=\""+o3_fgcolor+"\"" : o3_fgcolor);

		if (o3_bgcolor != "") o3_bgcolor = (styleType ? "bgcolor=\""+o3_bgcolor+"\"" : o3_bgcolor);



		// Prepare popup height

		if (o3_height > 0) o3_height = (styleType ? "height=\""+o3_height+"\"" : o3_height);

		else o3_height = "";



		// Decide which kinda box.

		if (o3_cap=="") {

			// Plain

			layerhtml = runHook('ol_content_simple', FALTERNATE, o3_css, o3_text);

		} else {

			// With caption

			if (o3_sticky) {

				// Show close text

				layerhtml = runHook('ol_content_caption', FALTERNATE, o3_css, o3_text, o3_cap, o3_close);

			} else {

				// No close text

				layerhtml = runHook('ol_content_caption', FALTERNATE, o3_css, o3_text, o3_cap, "");

			}

		}

	}	



	// We want it to stick!

	if (o3_sticky) {

		if (o3_timerid > 0) {

			clearTimeout(o3_timerid);

			o3_timerid = 0;

		}

		o3_showingsticky = 1;

		o3_removecounter = 0;

	}



	// Created a separate routine to generate the popup to make it easier

	// to implement a plugin capability

	if (!runHook("createPopup", FREPLACE, layerhtml)) return false;



	// Prepare status bar

	if (o3_autostatus > 0) {

		o3_status = o3_text;

		if (o3_autostatus > 1) o3_status = o3_cap;

	}



	// When placing the layer the first time, even stickies may be moved.

	o3_allowmove = 0;



	// Initiate a timer for timeout

	if (o3_timeout > 0) {          

		if (o3_timerid > 0) clearTimeout(o3_timerid);

		o3_timerid = setTimeout("cClick()", o3_timeout);

	}



	// Show layer

	runHook("disp", FREPLACE, o3_status);

	runHook("olMain", FAFTER);



	return (olOp && event && event.type == 'mouseover' && !o3_status) ? '' : (o3_status != '');

}



////////

// LAYER GENERATION FUNCTIONS

////////

// These functions just handle popup content with tags that should adhere to the W3C standards specification.



// Makes simple table without caption

function ol_content_simple(text) {

	var cpIsMultiple = /,/.test(o3_cellpad);

	var txt = '<table width="'+o3_width+ '" border="0" cellpadding="'+o3_border+'" cellspacing="0" '+(o3_bgclass ? 'class="'+o3_bgclass+'"' : o3_bgcolor+' '+o3_height)+'><tr><td><table width="100%" border="0" '+((olNs4||!cpIsMultiple) ? 'cellpadding="'+o3_cellpad+'" ' : '')+'cellspacing="0" '+(o3_fgclass ? 'class="'+o3_fgclass+'"' : o3_fgcolor+' '+o3_fgbackground+' '+o3_height)+'><tr><td valign="TOP"'+(o3_textfontclass ? ' class="'+o3_textfontclass+'">' : ((!olNs4&&cpIsMultiple) ? ' style="'+setCellPadStr(o3_cellpad)+'">' : '>'))+(o3_textfontclass ? '' : wrapStr(0,o3_textsize,'text'))+text+(o3_textfontclass ? '' : wrapStr(1,o3_textsize))+'</td></tr></table></td></tr></table>';



	set_background("");

	return txt;

}



// Makes table with caption and optional close link

function ol_content_caption(text,title,close) {

	var nameId, txt, cpIsMultiple = /,/.test(o3_cellpad);

	var closing, closeevent;



	closing = "";

	closeevent = "onmouseover";

	if (o3_closeclick == 1) closeevent = (o3_closetitle ? "title='" + o3_closetitle +"'" : "") + " onclick";

	if (o3_capicon != "") {

	  nameId = ' hspace = \"5\"'+' align = \"middle\" alt = \"\"';

	  if (typeof o3_dragimg != 'undefined' && o3_dragimg) nameId =' hspace=\"5\"'+' name=\"'+o3_dragimg+'\" id=\"'+o3_dragimg+'\" align=\"middle\" alt=\"Drag Enabled\" title=\"Drag Enabled\"';

	  o3_capicon = '<img src=\"'+o3_capicon+'\"'+nameId+' />';

	}



	if (close != "")

		closing = '<td '+(!o3_compatmode && o3_closefontclass ? 'class="'+o3_closefontclass : 'align="RIGHT')+'"><a href="javascript:return '+fnRef+'cClick();"'+((o3_compatmode && o3_closefontclass) ? ' class="' + o3_closefontclass + '" ' : ' ')+closeevent+'="return '+fnRef+'cClick();">'+(o3_closefontclass ? '' : wrapStr(0,o3_closesize,'close'))+close+(o3_closefontclass ? '' : wrapStr(1,o3_closesize,'close'))+'</a></td>';

	txt = '<table width="'+o3_width+ '" border="0" cellpadding="'+o3_border+'" cellspacing="0" '+(o3_bgclass ? 'class="'+o3_bgclass+'"' : o3_bgcolor+' '+o3_bgbackground+' '+o3_height)+'><tr><td><table width="100%" border="0" cellpadding="2" cellspacing="0"><tr><td'+(o3_captionfontclass ? ' class="'+o3_captionfontclass+'">' : '>')+(o3_captionfontclass ? '' : '<b>'+wrapStr(0,o3_captionsize,'caption'))+o3_capicon+title+(o3_captionfontclass ? '' : wrapStr(1,o3_captionsize)+'</b>')+'</td>'+closing+'</tr></table><table width="100%" border="0" '+((olNs4||!cpIsMultiple) ? 'cellpadding="'+o3_cellpad+'" ' : '')+'cellspacing="0" '+(o3_fgclass ? 'class="'+o3_fgclass+'"' : o3_fgcolor+' '+o3_fgbackground+' '+o3_height)+'><tr><td valign="TOP"'+(o3_textfontclass ? ' class="'+o3_textfontclass+'">' :((!olNs4&&cpIsMultiple) ? ' style="'+setCellPadStr(o3_cellpad)+'">' : '>'))+(o3_textfontclass ? '' : wrapStr(0,o3_textsize,'text'))+text+(o3_textfontclass ? '' : wrapStr(1,o3_textsize)) + '</td></tr></table></td></tr></table>';



	set_background("");

	return txt;

}



// Sets the background picture,padding and lots more. :)

function ol_content_background(text,picture,hasfullhtml) {

	if (hasfullhtml) {

		txt=text;

	} else {

		txt='<table width="'+o3_width+'" border="0" cellpadding="0" cellspacing="0" height="'+o3_height+'"><tr><td colspan="3" height="'+o3_padyt+'"></td></tr><tr><td width="'+o3_padxl+'"></td><td valign="TOP" width="'+(o3_width-o3_padxl-o3_padxr)+(o3_textfontclass ? '" class="'+o3_textfontclass : '')+'">'+(o3_textfontclass ? '' : wrapStr(0,o3_textsize,'text'))+text+(o3_textfontclass ? '' : wrapStr(1,o3_textsize))+'</td><td width="'+o3_padxr+'"></td></tr><tr><td colspan="3" height="'+o3_padyb+'"></td></tr></table>';

	}



	set_background(picture);

	return txt;

}



// Loads a picture into the div.

function set_background(pic) {

	if (pic == "") {

		if (olNs4) {

			over.background.src = null; 

		} else if (over.style) {

			over.style.backgroundImage = "none";

		}

	} else {

		if (olNs4) {

			over.background.src = pic;

		} else if (over.style) {

			over.style.width=o3_width + 'px';

			over.style.backgroundImage = "url("+pic+")";

		}

	}

}



////////

// HANDLING FUNCTIONS

////////

var olShowId=-1;



// Displays the popup

function disp(statustext) {

	runHook("disp", FBEFORE);

	

	if (o3_allowmove == 0) {

		runHook("placeLayer", FREPLACE);

		(olNs6&&olShowId<0) ? olShowId=setTimeout("runHook('showObject', FREPLACE, over)", 1) : runHook("showObject", FREPLACE, over);

		o3_allowmove = (o3_sticky || o3_followmouse==0) ? 0 : 1;

	}

	

	runHook("disp", FAFTER);



	if (statustext != "") self.status = statustext;

}



// Creates the actual popup structure

function createPopup(lyrContent){

	runHook("createPopup", FBEFORE);

	

	if (o3_wrap) {

		var wd,ww,theObj = (olNs4 ? over : over.style);

		theObj.top = theObj.left = ((olIe4&&!olOp) ? 0 : -10000) + (!olNs4 ? 'px' : 0);

		layerWrite(lyrContent);

		wd = (olNs4 ? over.clip.width : over.offsetWidth);

		if (wd > (ww=windowWidth())) {

			lyrContent=lyrContent.replace(/\&nbsp;/g, ' ');

			o3_width=ww;

			o3_wrap=0;

		} 

	}



	layerWrite(lyrContent);

	

	// Have to set o3_width for placeLayer() routine if o3_wrap is turned on

	if (o3_wrap) o3_width=(olNs4 ? over.clip.width : over.offsetWidth);

	

	runHook("createPopup", FAFTER, lyrContent);



	return true;

}



// Decides where we want the popup.

function placeLayer() {

	var placeX, placeY, widthFix = 0;

	

	// HORIZONTAL PLACEMENT, re-arranged to work in Safari

	if (o3_frame.innerWidth) widthFix=18; 

	iwidth = windowWidth();



	// Horizontal scroll offset

	winoffset=(olIe4) ? eval('o3_frame.'+docRoot+'.scrollLeft') : o3_frame.pageXOffset;



	placeX = runHook('horizontalPlacement',FCHAIN,iwidth,winoffset,widthFix);



	// VERTICAL PLACEMENT, re-arranged to work in Safari

	if (o3_frame.innerHeight) {

		iheight=o3_frame.innerHeight;

	} else if (eval('o3_frame.'+docRoot)&&eval("typeof o3_frame."+docRoot+".clientHeight=='number'")&&eval('o3_frame.'+docRoot+'.clientHeight')) { 

		iheight=eval('o3_frame.'+docRoot+'.clientHeight');

	}			



	// Vertical scroll offset

	scrolloffset=(olIe4) ? eval('o3_frame.'+docRoot+'.scrollTop') : o3_frame.pageYOffset;

	placeY = runHook('verticalPlacement',FCHAIN,iheight,scrolloffset);



	// Actually move the object.

	repositionTo(over, placeX, placeY);

}



// Moves the layer

function olMouseMove(e) {

	var e = (e) ? e : event;



	if (e.pageX) {

		o3_x = e.pageX;

		o3_y = e.pageY;

	} else if (e.clientX) {

		o3_x = eval('e.clientX+o3_frame.'+docRoot+'.scrollLeft');

		o3_y = eval('e.clientY+o3_frame.'+docRoot+'.scrollTop');

	}

	

	if (o3_allowmove == 1) runHook("placeLayer", FREPLACE);



	// MouseOut handler

	if (hoveringSwitch && !olNs4 && runHook("cursorOff", FREPLACE)) {

		(olHideDelay ? hideDelay(olHideDelay) : cClick());

		hoveringSwitch = !hoveringSwitch;

	}

}



// Fake function for 3.0 users.

function no_overlib() { return ver3fix; }



// Capture the mouse and chain other scripts.

function olMouseCapture() {

	capExtent = document;

	var fN, str = '', l, k, f, wMv, sS, mseHandler = olMouseMove;

	var re = /function[ ]*(\w*)\(/;

	

	wMv = (!olIe4 && window.onmousemove);

	if (document.onmousemove || wMv) {

		if (wMv) capExtent = window;

		f = capExtent.onmousemove.toString();

		fN = f.match(re);

		if (fN == null) {

			str = f+'(e); ';

		} else if (fN[1] == 'anonymous' || fN[1] == 'olMouseMove' || (wMv && fN[1] == 'onmousemove')) {

			if (!olOp && wMv) {

				l = f.indexOf('{')+1;

				k = f.lastIndexOf('}');

				sS = f.substring(l,k);

				if ((l = sS.indexOf('(')) != -1) {

					sS = sS.substring(0,l).replace(/^\s+/,'').replace(/\s+$/,'');

					if (eval("typeof " + sS + " == 'undefined'")) window.onmousemove = null;

					else str = sS + '(e);';

				}

			}

			if (!str) {

				olCheckMouseCapture = false;

				return;

			}

		} else {

			if (fN[1]) str = fN[1]+'(e); ';

			else {

				l = f.indexOf('{')+1;

				k = f.lastIndexOf('}');

				str = f.substring(l,k) + '\n';

			}

		}

		str += 'olMouseMove(e); ';

		mseHandler = new Function('e', str);

	}



	capExtent.onmousemove = mseHandler;

	if (olNs4) capExtent.captureEvents(Event.MOUSEMOVE);

}



////////

// PARSING FUNCTIONS

////////



// Does the actual command parsing.

function parseTokens(pf, ar) {

	// What the next argument is expected to be.

	var v, i, mode=-1, par = (pf != 'ol_');	

	var fnMark = (par && !ar.length ? 1 : 0);



	for (i = 0; i < ar.length; i++) {

		if (mode < 0) {

			// Arg is maintext,unless its a number between pmStart and pmUpper

			// then its a command.

			if (typeof ar[i] == 'number' && ar[i] > pmStart && ar[i] < pmUpper) {

				fnMark = (par ? 1 : 0);

				i--;   // backup one so that the next block can parse it

			} else {

				switch(pf) {

					case 'ol_':

						ol_text = ar[i].toString();

						break;

					default:

						o3_text=ar[i].toString();  

				}

			}

			mode = 0;

		} else {

			// Note: NS4 doesn't like switch cases with vars.

			if (ar[i] >= pmCount || ar[i]==DONOTHING) { continue; }

			if (ar[i]==INARRAY) { fnMark = 0; eval(pf+'text=ol_texts['+ar[++i]+'].toString()'); continue; }

			if (ar[i]==CAPARRAY) { eval(pf+'cap=ol_caps['+ar[++i]+'].toString()'); continue; }

			if (ar[i]==STICKY) { if (pf!='ol_') eval(pf+'sticky=1'); continue; }

			if (ar[i]==BACKGROUND) { eval(pf+'background="'+ar[++i]+'"'); continue; }

			if (ar[i]==NOCLOSE) { if (pf!='ol_') opt_NOCLOSE(); continue; }

			if (ar[i]==CAPTION) { eval(pf+"cap='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==CENTER || ar[i]==LEFT || ar[i]==RIGHT) { eval(pf+'hpos='+ar[i]); if(pf!='ol_') olHautoFlag=1; continue; }

			if (ar[i]==OFFSETX) { eval(pf+'offsetx='+ar[++i]); continue; }

			if (ar[i]==OFFSETY) { eval(pf+'offsety='+ar[++i]); continue; }

			if (ar[i]==FGCOLOR) { eval(pf+'fgcolor="'+ar[++i]+'"'); continue; }

			if (ar[i]==BGCOLOR) { eval(pf+'bgcolor="'+ar[++i]+'"'); continue; }

			if (ar[i]==TEXTCOLOR) { eval(pf+'textcolor="'+ar[++i]+'"'); continue; }

			if (ar[i]==CAPCOLOR) { eval(pf+'capcolor="'+ar[++i]+'"'); continue; }

			if (ar[i]==CLOSECOLOR) { eval(pf+'closecolor="'+ar[++i]+'"'); continue; }

			if (ar[i]==WIDTH) { eval(pf+'width='+ar[++i]); continue; }

			if (ar[i]==BORDER) { eval(pf+'border='+ar[++i]); continue; }

			if (ar[i]==CELLPAD) { i=opt_MULTIPLEARGS(++i,ar,(pf+'cellpad')); continue; }

			if (ar[i]==STATUS) { eval(pf+"status='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==AUTOSTATUS) { eval(pf +'autostatus=('+pf+'autostatus == 1) ? 0 : 1'); continue; }

			if (ar[i]==AUTOSTATUSCAP) { eval(pf +'autostatus=('+pf+'autostatus == 2) ? 0 : 2'); continue; }

			if (ar[i]==HEIGHT) { eval(pf+'height='+pf+'aboveheight='+ar[++i]); continue; } // Same param again.

			if (ar[i]==CLOSETEXT) { eval(pf+"close='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==SNAPX) { eval(pf+'snapx='+ar[++i]); continue; }

			if (ar[i]==SNAPY) { eval(pf+'snapy='+ar[++i]); continue; }

			if (ar[i]==FIXX) { eval(pf+'fixx='+ar[++i]); continue; }

			if (ar[i]==FIXY) { eval(pf+'fixy='+ar[++i]); continue; }

			if (ar[i]==RELX) { eval(pf+'relx='+ar[++i]); continue; }

			if (ar[i]==RELY) { eval(pf+'rely='+ar[++i]); continue; }

			if (ar[i]==FGBACKGROUND) { eval(pf+'fgbackground="'+ar[++i]+'"'); continue; }

			if (ar[i]==BGBACKGROUND) { eval(pf+'bgbackground="'+ar[++i]+'"'); continue; }

			if (ar[i]==PADX) { eval(pf+'padxl='+ar[++i]); eval(pf+'padxr='+ar[++i]); continue; }

			if (ar[i]==PADY) { eval(pf+'padyt='+ar[++i]); eval(pf+'padyb='+ar[++i]); continue; }

			if (ar[i]==FULLHTML) { if (pf!='ol_') eval(pf+'fullhtml=1'); continue; }

			if (ar[i]==BELOW || ar[i]==ABOVE) { eval(pf+'vpos='+ar[i]); if (pf!='ol_') olVautoFlag=1; continue; }

			if (ar[i]==CAPICON) { eval(pf+'capicon="'+ar[++i]+'"'); continue; }

			if (ar[i]==TEXTFONT) { eval(pf+"textfont='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==CAPTIONFONT) { eval(pf+"captionfont='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==CLOSEFONT) { eval(pf+"closefont='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==TEXTSIZE) { eval(pf+'textsize="'+ar[++i]+'"'); continue; }

			if (ar[i]==CAPTIONSIZE) { eval(pf+'captionsize="'+ar[++i]+'"'); continue; }

			if (ar[i]==CLOSESIZE) { eval(pf+'closesize="'+ar[++i]+'"'); continue; }

			if (ar[i]==TIMEOUT) { eval(pf+'timeout='+ar[++i]); continue; }

			if (ar[i]==FUNCTION) { if (pf=='ol_') { if (typeof ar[i+1]!='number') { v=ar[++i]; ol_function=(typeof v=='function' ? v : null); }} else {fnMark = 0; v = null; if (typeof ar[i+1]!='number') v = ar[++i];  opt_FUNCTION(v); } continue; }

			if (ar[i]==DELAY) { eval(pf+'delay='+ar[++i]); continue; }

			if (ar[i]==HAUTO) { eval(pf+'hauto=('+pf+'hauto == 0) ? 1 : 0'); continue; }

			if (ar[i]==VAUTO) { eval(pf+'vauto=('+pf+'vauto == 0) ? 1 : 0'); continue; }

			if (ar[i]==CLOSECLICK) { eval(pf +'closeclick=('+pf+'closeclick == 0) ? 1 : 0'); continue; }

			if (ar[i]==WRAP) { eval(pf +'wrap=('+pf+'wrap == 0) ? 1 : 0'); continue; }

			if (ar[i]==FOLLOWMOUSE) { eval(pf +'followmouse=('+pf+'followmouse == 1) ? 0 : 1'); continue; }

			if (ar[i]==MOUSEOFF) { eval(pf +'mouseoff=('+pf+'mouseoff==0) ? 1 : 0'); v=ar[i+1]; if (pf != 'ol_' && eval(pf+'mouseoff') && typeof v == 'number' && (v < pmStart || v > pmUpper)) olHideDelay=ar[++i]; continue; }

			if (ar[i]==CLOSETITLE) { eval(pf+"closetitle='"+escSglQuote(ar[++i])+"'"); continue; }

			if (ar[i]==CSSOFF||ar[i]==CSSCLASS) { eval(pf+'css='+ar[i]); continue; }

			if (ar[i]==COMPATMODE) { eval(pf+'compatmode=('+pf+'compatmode==0) ? 1 : 0'); continue; }

			if (ar[i]==FGCLASS) { eval(pf+'fgclass="'+ar[++i]+'"'); continue; }

			if (ar[i]==BGCLASS) { eval(pf+'bgclass="'+ar[++i]+'"'); continue; }

			if (ar[i]==TEXTFONTCLASS) { eval(pf+'textfontclass="'+ar[++i]+'"'); continue; }

			if (ar[i]==CAPTIONFONTCLASS) { eval(pf+'captionfontclass="'+ar[++i]+'"'); continue; }

			if (ar[i]==CLOSEFONTCLASS) { eval(pf+'closefontclass="'+ar[++i]+'"'); continue; }

			i = parseCmdLine(pf, i, ar);

		}

	}



	if (fnMark && o3_function) o3_text = o3_function();

	

	if ((pf == 'o3_') && o3_wrap) {

		o3_width = 0;

		

		var tReg=/<.*\n*>/ig;

		if (!tReg.test(o3_text)) o3_text = o3_text.replace(/[ ]+/g, '&nbsp;');

		if (!tReg.test(o3_cap))o3_cap = o3_cap.replace(/[ ]+/g, '&nbsp;');

	}

	if ((pf == 'o3_') && o3_sticky) {

		if (!o3_close && (o3_frame != ol_frame)) o3_close = ol_close;

		if (o3_mouseoff && (o3_frame == ol_frame)) opt_NOCLOSE(' ');

	}

}





////////

// LAYER FUNCTIONS

////////



// Writes to a layer

function layerWrite(txt) {

	txt += "\n";

	if (olNs4) {

		var lyr = o3_frame.document.layers['overDiv'].document

		lyr.write(txt)

		lyr.close()

	} else if (typeof over.innerHTML != 'undefined') {

		if (olIe5 && isMac) over.innerHTML = '';

		over.innerHTML = txt;

	} else {

		range = o3_frame.document.createRange();

		range.setStartAfter(over);

		domfrag = range.createContextualFragment(txt);

		

		while (over.hasChildNodes()) {

			over.removeChild(over.lastChild);

		}

		

		over.appendChild(domfrag);

	}

}



// Make an object visible

function showObject(obj) {

	runHook("showObject", FBEFORE);



	var theObj=(olNs4 ? obj : obj.style);

	theObj.visibility = 'visible';



	runHook("showObject", FAFTER);

}



// Hides an object

function hideObject(obj) {

	runHook("hideObject", FBEFORE);



	var theObj=(olNs4 ? obj : obj.style);

	if (olNs6 && olShowId>0) { clearTimeout(olShowId); olShowId=0; }

	theObj.visibility = 'hidden';

	theObj.top = theObj.left = ((olIe4&&!olOp) ? 0 : -10000) + (!olNs4 ? 'px' : 0);



	if (o3_timerid > 0) clearTimeout(o3_timerid);

	if (o3_delayid > 0) clearTimeout(o3_delayid);



	o3_timerid = 0;

	o3_delayid = 0;

	self.status = "";



	if (obj.onmouseout||obj.onmouseover) {

		if (olNs4) obj.releaseEvents(Event.MOUSEOUT || Event.MOUSEOVER);

		obj.onmouseout = obj.onmouseover = null;

	}



	runHook("hideObject", FAFTER);

}



// Move a layer

function repositionTo(obj, xL, yL) {

	var theObj=(olNs4 ? obj : obj.style);

	theObj.left = xL + (!olNs4 ? 'px' : 0);

	theObj.top = yL + (!olNs4 ? 'px' : 0);

}



// Check position of cursor relative to overDiv DIVision; mouseOut function

function cursorOff() {

	var left = parseInt(over.style.left);

	var top = parseInt(over.style.top);

	var right = left + (over.offsetWidth >= parseInt(o3_width) ? over.offsetWidth : parseInt(o3_width));

	var bottom = top + (over.offsetHeight >= o3_aboveheight ? over.offsetHeight : o3_aboveheight);



	if (o3_x < left || o3_x > right || o3_y < top || o3_y > bottom) return true;



	return false;

}





////////

// COMMAND FUNCTIONS

////////



// Calls callme or the default function.

function opt_FUNCTION(callme) {

	o3_text = (callme ? (typeof callme=='string' ? (/.+\(.*\)/.test(callme) ? eval(callme) : callme) : callme()) : (o3_function ? o3_function() : 'No Function'));



	return 0;

}



// Handle hovering

function opt_NOCLOSE(unused) {

	if (!unused) o3_close = "";



	if (olNs4) {

		over.captureEvents(Event.MOUSEOUT || Event.MOUSEOVER);

		over.onmouseover = function () { if (o3_timerid > 0) { clearTimeout(o3_timerid); o3_timerid = 0; } }

		over.onmouseout = function (e) { if (olHideDelay) hideDelay(olHideDelay); else cClick(e); }

	} else {

		over.onmouseover = function () {hoveringSwitch = true; if (o3_timerid > 0) { clearTimeout(o3_timerid); o3_timerid =0; } }

	}



	return 0;

}



// Function to scan command line arguments for multiples

function opt_MULTIPLEARGS(i, args, parameter) {

  var k=i, re, pV, str='';



  for(k=i; k<args.length; k++) {

		if(typeof args[k] == 'number' && args[k]>pmStart) break;

		str += args[k] + ',';

	}

	if (str) str = str.substring(0,--str.length);



	k--;  // reduce by one so the for loop this is in works correctly

	pV=(olNs4 && /cellpad/i.test(parameter)) ? str.split(',')[0] : str;

	eval(parameter + '="' + pV + '"');



	return k;

}



// Remove &nbsp; in texts when done.

function nbspCleanup() {

	if (o3_wrap) {

		o3_text = o3_text.replace(/\&nbsp;/g, ' ');

		o3_cap = o3_cap.replace(/\&nbsp;/g, ' ');

	}

}



// Escape embedded single quotes in text strings

function escSglQuote(str) {

  return str.toString().replace(/'/g,"\\'");

}



// Onload handler for window onload event

function OLonLoad_handler(e) {

	var re = /\w+\(.*\)[;\s]+/g, olre = /overlib\(|nd\(|cClick\(/, fn, l, i;



	if(!olLoaded) olLoaded=1;



  // Remove it for Gecko based browsers

	if(window.removeEventListener && e.eventPhase == 3) window.removeEventListener("load",OLonLoad_handler,false);

	else if(window.detachEvent) { // and for IE and Opera 4.x but execute calls to overlib, nd, or cClick()

		window.detachEvent("onload",OLonLoad_handler);

		var fN = document.body.getAttribute('onload');

		if (fN) {

			fN=fN.toString().match(re);

			if (fN && fN.length) {

				for (i=0; i<fN.length; i++) {

					if (/anonymous/.test(fN[i])) continue;

					while((l=fN[i].search(/\)[;\s]+/)) != -1) {

						fn=fN[i].substring(0,l+1);

						fN[i] = fN[i].substring(l+2);

						if (olre.test(fn)) eval(fn);

					}

				}

			}

		}

	}

}



// Wraps strings in Layer Generation Functions with the correct tags

//    endWrap true(if end tag) or false if start tag

//    fontSizeStr - font size string such as '1' or '10px'

//    whichString is being wrapped -- 'text', 'caption', or 'close'

function wrapStr(endWrap,fontSizeStr,whichString) {

	var fontStr, fontColor, isClose=((whichString=='close') ? 1 : 0), hasDims=/[%\-a-z]+$/.test(fontSizeStr);

	fontSizeStr = (olNs4) ? (!hasDims ? fontSizeStr : '1') : fontSizeStr;

	if (endWrap) return (hasDims&&!olNs4) ? (isClose ? '</span>' : '</div>') : '</font>';

	else {

		fontStr='o3_'+whichString+'font';

		fontColor='o3_'+((whichString=='caption')? 'cap' : whichString)+'color';

		return (hasDims&&!olNs4) ? (isClose ? '<span style="font-family: '+quoteMultiNameFonts(eval(fontStr))+'; color: '+eval(fontColor)+'; font-size: '+fontSizeStr+';">' : '<div style="font-family: '+quoteMultiNameFonts(eval(fontStr))+'; color: '+eval(fontColor)+'; font-size: '+fontSizeStr+';">') : '<font face="'+eval(fontStr)+'" color="'+eval(fontColor)+'" size="'+(parseInt(fontSizeStr)>7 ? '7' : fontSizeStr)+'">';

	}

}



// Quotes Multi word font names; needed for CSS Standards adherence in font-family

function quoteMultiNameFonts(theFont) {

	var v, pM=theFont.split(',');

	for (var i=0; i<pM.length; i++) {

		v=pM[i];

		v=v.replace(/^\s+/,'').replace(/\s+$/,'');

		if(/\s/.test(v) && !/['"]/.test(v)) {

			v="\'"+v+"\'";

			pM[i]=v;

		}

	}

	return pM.join();

}



// dummy function which will be overridden 

function isExclusive(args) {

	return false;

}



// Sets cellpadding style string value

function setCellPadStr(parameter) {

	var Str='', j=0, ary = new Array(), top, bottom, left, right;



	Str+='padding: ';

	ary=parameter.replace(/\s+/g,'').split(',');



	switch(ary.length) {

		case 2:

			top=bottom=ary[j];

			left=right=ary[++j];

			break;

		case 3:

			top=ary[j];

			left=right=ary[++j];

			bottom=ary[++j];

			break;

		case 4:

			top=ary[j];

			right=ary[++j];

			bottom=ary[++j];

			left=ary[++j];

			break;

	}



	Str+= ((ary.length==1) ? ary[0] + 'px;' : top + 'px ' + right + 'px ' + bottom + 'px ' + left + 'px;');



	return Str;

}



// function will delay close by time milliseconds

function hideDelay(time) {

	if (time&&!o3_delay) {

		if (o3_timerid > 0) clearTimeout(o3_timerid);



		o3_timerid=setTimeout("cClick()",(o3_timeout=time));

	}

}



// Was originally in the placeLayer() routine; separated out for future ease

function horizontalPlacement(browserWidth, horizontalScrollAmount, widthFix) {

	var placeX, iwidth=browserWidth, winoffset=horizontalScrollAmount;

	var parsedWidth = parseInt(o3_width);



	if (o3_fixx > -1 || o3_relx != null) {

		// Fixed position

		placeX=(o3_relx != null ? ( o3_relx < 0 ? winoffset +o3_relx+ iwidth - parsedWidth - widthFix : winoffset+o3_relx) : o3_fixx);

	} else {  

		// If HAUTO, decide what to use.

		if (o3_hauto == 1) {

			if ((o3_x - winoffset) > (iwidth / 2)) {

				o3_hpos = LEFT;

			} else {

				o3_hpos = RIGHT;

			}

		}  		



		// From mouse

		if (o3_hpos == CENTER) { // Center

			placeX = o3_x+o3_offsetx-(parsedWidth/2);



			if (placeX < winoffset) placeX = winoffset;

		}



		if (o3_hpos == RIGHT) { // Right

			placeX = o3_x+o3_offsetx;



			if ((placeX+parsedWidth) > (winoffset+iwidth - widthFix)) {

				placeX = iwidth+winoffset - parsedWidth - widthFix;

				if (placeX < 0) placeX = 0;

			}

		}

		if (o3_hpos == LEFT) { // Left

			placeX = o3_x-o3_offsetx-parsedWidth;

			if (placeX < winoffset) placeX = winoffset;

		}  	



		// Snapping!

		if (o3_snapx > 1) {

			var snapping = placeX % o3_snapx;



			if (o3_hpos == LEFT) {

				placeX = placeX - (o3_snapx+snapping);

			} else {

				// CENTER and RIGHT

				placeX = placeX+(o3_snapx - snapping);

			}



			if (placeX < winoffset) placeX = winoffset;

		}

	}	



	return placeX;

}



// was originally in the placeLayer() routine; separated out for future ease

function verticalPlacement(browserHeight,verticalScrollAmount) {

	var placeY, iheight=browserHeight, scrolloffset=verticalScrollAmount;

	var parsedHeight=(o3_aboveheight ? parseInt(o3_aboveheight) : (olNs4 ? over.clip.height : over.offsetHeight));



	if (o3_fixy > -1 || o3_rely != null) {

		// Fixed position

		placeY=(o3_rely != null ? (o3_rely < 0 ? scrolloffset+o3_rely+iheight - parsedHeight : scrolloffset+o3_rely) : o3_fixy);

	} else {

		// If VAUTO, decide what to use.

		if (o3_vauto == 1) {

			if ((o3_y - scrolloffset) > (iheight / 2) && o3_vpos == BELOW && (o3_y + parsedHeight + o3_offsety - (scrolloffset + iheight) > 0)) {

				o3_vpos = ABOVE;

			} else if (o3_vpos == ABOVE && (o3_y - (parsedHeight + o3_offsety) - scrolloffset < 0)) {

				o3_vpos = BELOW;

			}

		}



		// From mouse

		if (o3_vpos == ABOVE) {

			if (o3_aboveheight == 0) o3_aboveheight = parsedHeight; 



			placeY = o3_y - (o3_aboveheight+o3_offsety);

			if (placeY < scrolloffset) placeY = scrolloffset;

		} else {

			// BELOW

			placeY = o3_y+o3_offsety;

		} 



		// Snapping!

		if (o3_snapy > 1) {

			var snapping = placeY % o3_snapy;  			



			if (o3_aboveheight > 0 && o3_vpos == ABOVE) {

				placeY = placeY - (o3_snapy+snapping);

			} else {

				placeY = placeY+(o3_snapy - snapping);

			} 			



			if (placeY < scrolloffset) placeY = scrolloffset;

		}

	}



	return placeY;

}



// checks positioning flags

function checkPositionFlags() {

	if (olHautoFlag) olHautoFlag = o3_hauto=0;

	if (olVautoFlag) olVautoFlag = o3_vauto=0;

	return true;

}



// get Browser window width

function windowWidth() {

	var w;

	if (o3_frame.innerWidth) w=o3_frame.innerWidth;

	else if (eval('o3_frame.'+docRoot)&&eval("typeof o3_frame."+docRoot+".clientWidth=='number'")&&eval('o3_frame.'+docRoot+'.clientWidth')) 

		w=eval('o3_frame.'+docRoot+'.clientWidth');

	return w;			

}



// create the div container for popup content if it doesn't exist

function createDivContainer(id,frm,zValue) {

	id = (id || 'overDiv'), frm = (frm || o3_frame), zValue = (zValue || 1000);

	var objRef, divContainer = layerReference(id);



	if (divContainer == null) {

		if (olNs4) {

			divContainer = frm.document.layers[id] = new Layer(window.innerWidth, frm);

			objRef = divContainer;

		} else {

			var body = (olIe4 ? frm.document.all.tags('BODY')[0] : frm.document.getElementsByTagName("BODY")[0]);

			if (olIe4&&!document.getElementById) {

				body.insertAdjacentHTML("beforeEnd",'<div id="'+id+'"></div>');

				divContainer=layerReference(id);

			} else {

				divContainer = frm.document.createElement("DIV");

				divContainer.id = id;

				body.appendChild(divContainer);

			}

			objRef = divContainer.style;

		}



		objRef.position = 'absolute';

		objRef.visibility = 'hidden';

		objRef.zIndex = zValue;

		if (olIe4&&!olOp) objRef.left = objRef.top = '0px';

		else objRef.left = objRef.top =  -10000 + (!olNs4 ? 'px' : 0);

	}



	return divContainer;

}




// get reference to a layer with ID=id

function layerReference(id) {

	return (olNs4 ? o3_frame.document.layers[id] : (document.all ? o3_frame.document.all[id] : o3_frame.document.getElementById(id)));

}

////////

//  UTILITY FUNCTIONS

////////



// Checks if something is a function.

function isFunction(fnRef) {

	var rtn = true;



	if (typeof fnRef == 'object') {

		for (var i = 0; i < fnRef.length; i++) {

			if (typeof fnRef[i]=='function') continue;

			rtn = false;

			break;

		}

	} else if (typeof fnRef != 'function') {

		rtn = false;

	}

	

	return rtn;

}



// Converts an array into an argument string for use in eval.

function argToString(array, strtInd, argName) {

	var jS = strtInd, aS = '', ar = array;

	argName=(argName ? argName : 'ar');

	

	if (ar.length > jS) {

		for (var k = jS; k < ar.length; k++) aS += argName+'['+k+'], ';

		aS = aS.substring(0, aS.length-2);

	}

	

	return aS;

}



// Places a hook in the correct position in a hook point.

function reOrder(hookPt, fnRef, order) {

	var newPt = new Array(), match, i, j;



	if (!order || typeof order == 'undefined' || typeof order == 'number') return hookPt;

	

	if (typeof order=='function') {

		if (typeof fnRef=='object') {

			newPt = newPt.concat(fnRef);

		} else {

			newPt[newPt.length++]=fnRef;

		}

		

		for (i = 0; i < hookPt.length; i++) {

			match = false;

			if (typeof fnRef == 'function' && hookPt[i] == fnRef) {

				continue;

			} else {

				for(j = 0; j < fnRef.length; j++) if (hookPt[i] == fnRef[j]) {

					match = true;

					break;

				}

			}

			if (!match) newPt[newPt.length++] = hookPt[i];

		}



		newPt[newPt.length++] = order;



	} else if (typeof order == 'object') {

		if (typeof fnRef == 'object') {

			newPt = newPt.concat(fnRef);

		} else {

			newPt[newPt.length++] = fnRef;

		}

		

		for (j = 0; j < hookPt.length; j++) {

			match = false;

			if (typeof fnRef == 'function' && hookPt[j] == fnRef) {

				continue;

			} else {

				for (i = 0; i < fnRef.length; i++) if (hookPt[j] == fnRef[i]) {

					match = true;

					break;

				}

			}

			if (!match) newPt[newPt.length++]=hookPt[j];

		}



		for (i = 0; i < newPt.length; i++) hookPt[i] = newPt[i];

		newPt.length = 0;

		

		for (j = 0; j < hookPt.length; j++) {

			match = false;

			for (i = 0; i < order.length; i++) {

				if (hookPt[j] == order[i]) {

					match = true;

					break;

				}

			}

			if (!match) newPt[newPt.length++] = hookPt[j];

		}

		newPt = newPt.concat(order);

	}



	hookPt = newPt;



	return hookPt;

}



////////

//  PLUGIN ACTIVATION FUNCTIONS

////////



// Runs plugin functions to set runtime variables.

function setRunTimeVariables(){

	if (typeof runTime != 'undefined' && runTime.length) {

		for (var k = 0; k < runTime.length; k++) {

			runTime[k]();

		}

	}

}



// Runs plugin functions to parse commands.

function parseCmdLine(pf, i, args) {

	if (typeof cmdLine != 'undefined' && cmdLine.length) { 

		for (var k = 0; k < cmdLine.length; k++) { 

			var j = cmdLine[k](pf, i, args);

			if (j >- 1) {

				i = j;

				break;

			}

		}

	}



	return i;

}



// Runs plugin functions to do things after parse.

function postParseChecks(pf,args){

	if (typeof postParse != 'undefined' && postParse.length) {

		for (var k = 0; k < postParse.length; k++) {

			if (postParse[k](pf,args)) continue;

			return false;  // end now since have an error

		}

	}

	return true;

}





////////

//  PLUGIN REGISTRATION FUNCTIONS

////////



// Registers commands and creates constants.

function registerCommands(cmdStr) {

	if (typeof cmdStr!='string') return;



	var pM = cmdStr.split(',');

	pms = pms.concat(pM);



	for (var i = 0; i< pM.length; i++) {

		eval(pM[i].toUpperCase()+'='+pmCount++);

	}

}



// Registers no-parameter commands

function registerNoParameterCommands(cmdStr) {

	if (!cmdStr && typeof cmdStr != 'string') return;

	pmt=(!pmt) ? cmdStr : pmt + ',' + cmdStr;

}



// Register a function to hook at a certain point.

function registerHook(fnHookTo, fnRef, hookType, optPm) {

	var hookPt, last = typeof optPm;

	

	if (fnHookTo == 'plgIn'||fnHookTo == 'postParse') return;

	if (typeof hookPts[fnHookTo] == 'undefined') hookPts[fnHookTo] = new FunctionReference();



	hookPt = hookPts[fnHookTo];



	if (hookType != null) {

		if (hookType == FREPLACE) {

			hookPt.ovload = fnRef;  // replace normal overlib routine

			if (fnHookTo.indexOf('ol_content_') > -1) hookPt.alt[pms[CSSOFF-1-pmStart]]=fnRef; 



		} else if (hookType == FBEFORE || hookType == FAFTER) {

			var hookPt=(hookType == 1 ? hookPt.before : hookPt.after);



			if (typeof fnRef == 'object') {

				hookPt = hookPt.concat(fnRef);

			} else {

				hookPt[hookPt.length++] = fnRef;

			}



			if (optPm) hookPt = reOrder(hookPt, fnRef, optPm);



		} else if (hookType == FALTERNATE) {

			if (last=='number') hookPt.alt[pms[optPm-1-pmStart]] = fnRef;

		} else if (hookType == FCHAIN) {

			hookPt = hookPt.chain; 

			if (typeof fnRef=='object') hookPt=hookPt.concat(fnRef); // add other functions 

			else hookPt[hookPt.length++]=fnRef;

		}



		return;

	}

}



// Register a function that will set runtime variables.

function registerRunTimeFunction(fn) {

	if (isFunction(fn)) {

		if (typeof fn == 'object') {

			runTime = runTime.concat(fn);

		} else {

			runTime[runTime.length++] = fn;

		}

	}

}



// Register a function that will handle command parsing.

function registerCmdLineFunction(fn){

	if (isFunction(fn)) {

		if (typeof fn == 'object') {

			cmdLine = cmdLine.concat(fn);

		} else {

			cmdLine[cmdLine.length++] = fn;

		}

	}

}



// Register a function that does things after command parsing. 

function registerPostParseFunction(fn){

	if (isFunction(fn)) {

		if (typeof fn == 'object') {

			postParse = postParse.concat(fn);

		} else {

			postParse[postParse.length++] = fn;

		}

	}

}



////////

//  PLUGIN REGISTRATION FUNCTIONS

////////



// Runs any hooks registered.

function runHook(fnHookTo, hookType) {

	var l = hookPts[fnHookTo], k, rtnVal = null, optPm, arS, ar = runHook.arguments;



	if (hookType == FREPLACE) {

		arS = argToString(ar, 2);



		if (typeof l == 'undefined' || !(l = l.ovload)) rtnVal = eval(fnHookTo+'('+arS+')');

		else rtnVal = eval('l('+arS+')');



	} else if (hookType == FBEFORE || hookType == FAFTER) {

		if (typeof l != 'undefined') {

			l=(hookType == 1 ? l.before : l.after);

	

			if (l.length) {

				arS = argToString(ar, 2);

				for (var k = 0; k < l.length; k++) eval('l[k]('+arS+')');

			}

		}

	} else if (hookType == FALTERNATE) {

		optPm = ar[2];

		arS = argToString(ar, 3);



		if (typeof l == 'undefined' || (l = l.alt[pms[optPm-1-pmStart]]) == 'undefined') {

			rtnVal = eval(fnHookTo+'('+arS+')');

		} else {

			rtnVal = eval('l('+arS+')');

		}

	} else if (hookType == FCHAIN) {

		arS=argToString(ar,2);

		l=l.chain;



		for (k=l.length; k > 0; k--) if((rtnVal=eval('l[k-1]('+arS+')'))!=void(0)) break;

	}



	return rtnVal;

}



////////

// OBJECT CONSTRUCTORS

////////



// Object for handling hooks.

function FunctionReference() {

	this.ovload = null;

	this.before = new Array();

	this.after = new Array();

	this.alt = new Array();

	this.chain = new Array();

}



// Object for simple access to the overLIB version used.

// Examples: simpleversion:351 major:3 minor:5 revision:1

function Info(version, prerelease) {

	this.version = version;

	this.prerelease = prerelease;



	this.simpleversion = Math.round(this.version*100);

	this.major = parseInt(this.simpleversion / 100);

	this.minor = parseInt(this.simpleversion / 10) - this.major * 10;

	this.revision = parseInt(this.simpleversion) - this.major * 100 - this.minor * 10;

	this.meets = meets;

}



// checks for Core Version required

function meets(reqdVersion) {

	return (!reqdVersion) ? false : this.simpleversion >= Math.round(100*parseFloat(reqdVersion));

}





////////

// STANDARD REGISTRATIONS

////////

registerHook("ol_content_simple", ol_content_simple, FALTERNATE, CSSOFF);

registerHook("ol_content_caption", ol_content_caption, FALTERNATE, CSSOFF);

registerHook("ol_content_background", ol_content_background, FALTERNATE, CSSOFF);

registerHook("ol_content_simple", ol_content_simple, FALTERNATE, CSSCLASS);

registerHook("ol_content_caption", ol_content_caption, FALTERNATE, CSSCLASS);

registerHook("ol_content_background", ol_content_background, FALTERNATE, CSSCLASS);

registerPostParseFunction(checkPositionFlags);

registerHook("hideObject", nbspCleanup, FAFTER);

registerHook("horizontalPlacement", horizontalPlacement, FCHAIN);

registerHook("verticalPlacement", verticalPlacement, FCHAIN);

if (olNs4||(olIe5&&isMac)||olKq) olLoaded=1;

registerNoParameterCommands('sticky,autostatus,autostatuscap,fullhtml,hauto,vauto,closeclick,wrap,followmouse,mouseoff,compatmode');

///////

// ESTABLISH MOUSECAPTURING

///////



// Capture events, alt. diffuses the overlib function.

var olCheckMouseCapture=true;

if ((olNs4 || olNs6 || olIe4)) {

	olMouseCapture();

} else {

	overlib = no_overlib;

	nd = no_overlib;

	ver3fix = true;

}