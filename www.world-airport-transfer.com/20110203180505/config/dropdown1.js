$(document).ready(function(){
	$(".main2").hover(function(){
		$("div.sub",this).show('fast');
		//$("div.sub",this).sildeDown('fast');
	}, function(){
		$("div.sub",this).hide('fast');
		//$("div.sub",this).slideUp('fast');
	});
});