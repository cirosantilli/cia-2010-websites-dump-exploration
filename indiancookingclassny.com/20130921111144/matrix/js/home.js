
var FADE_IN_TIME=500;
var TOOLTIP_WAIT_TIME=350;
var WAIT_ON_ROLLOUT=400;
var FADE_OUT_TIME=350;
var INITIAL_WAIT=2750;
var AUTO_DISPLAY_TIME=7400;
var SLEEP_TIME=6500;
var intent,autoCycle;
function displayTooltip(target){
	clearTimeout(intent);
	$(target).stop(true).css({opacity:1,'z-index':10});
	normalizeSizes();
	var targetImg=$(target).find('img')[0];
	$(targetImg).stop().animate({width:94,height:59,left:-10,top:-6},250).attr('expanded','true');
	$('#CS-tooltip').remove();
	$('.case_study-cta').each(function(){
		if($(this).attr('cta_num')!=$(target).attr('cta_num')&&$(this).css('opacity')>0.3){
			$(this).fadeTo(FADE_OUT_TIME,0.3);
		}
	});
	if($(target).attr('roll')!=''){
		intent=setTimeout(function(){
			var cst=document.createElement('div');
			var n=$(target).attr('roll').split("<br>");
			var commen=n[0];
			var commname=n[1];
			$(cst).html('<div class="nub"></div><div class="top"></div><div class="middle"><div class="content">'+commen+'</div><div class="contentname">'+commname+'</div></div><div class="bottom"></div>');
			$(cst).attr('id','CS-tooltip');
			var o=$(target).offset();
			if(parseInt($(target).attr('cta_num'))%9>4){
				$(cst).css({left:o.left-327,top:o.top-10});
				$(cst).addClass('right');
			}
			else{
				$(cst).css({left:o.left+75,top:o.top-10});
			}
			$('body').append(cst);
		}, TOOLTIP_WAIT_TIME);
	}
}
function rolloverCaseStudyCTA(){
	clearTimeout(autoCycle);
	displayTooltip($(this));
}
function normalizeSizes(){
	$('.case_study-cta img').each(function(){
		if($(this).attr('expanded')=='true'){
			$(this).stop().animate({width:74,height:47,left:0,top:0},100).attr('expanded','false');
		}
	});
}
function normalize(){
	clearTimeout(intent);
	$('#CS-tooltip').remove();
	normalizeSizes();
	$('.case_study-cta').css('z-index',5);
	intent=setTimeout(function(){
		$('.case_study-cta').stop(true).fadeTo(FADE_IN_TIME,1);
	},WAIT_ON_ROLLOUT);
}
function rolloutCaseStudyCTA(){
	normalize();
	autoCycle=setTimeout(displayRandomTooltip,SLEEP_TIME);
}
function displayRandomTooltip(){
	normalize();
	var rand=Math.round(Math.random()*71);
	$('.case_study-cta').each(function(){
		if($(this).attr('cta_num')==rand) displayTooltip($(this));
	});
	autoCycle=setTimeout(displayRandomTooltip,AUTO_DISPLAY_TIME);
}
$(document).ready(function(){
	$('.case_study-cta').hover(rolloverCaseStudyCTA,rolloutCaseStudyCTA);
	autoCycle=setTimeout(displayRandomTooltip,INITIAL_WAIT);
});
