$(document).ready(function() { 
	$('.rotator li:first').siblings('li').hide();
    $('.rotator li:first').show();
	init_rotator(); 
	});
function init_rotator() {
    if (!$('.rotator').length) { return; }
	var speed = 3000;

    function rotate(element) {
		$(element).removeClass('hiddenOnStart');
        var $next_li = $(element).next('li').length ? $(element).next('li') : $('.rotator li:first');

        $(element).fadeOut(speed, function() {
			$($next_li).removeClass('hiddenOnStart');
			$($next_li).fadeIn(speed, function() {
				setTimeout(doIt, speed);
			});
		});
		function doIt() { rotate($next_li); }
    }

    $(window).load(function() { rotate($('.rotator li:visible:first')); 
	});
}
