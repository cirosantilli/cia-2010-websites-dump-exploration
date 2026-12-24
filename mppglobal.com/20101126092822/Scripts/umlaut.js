$(document).ready(function() {

	/*  -- Blog Archive  -- */

	$('.archive .yearHeader').click(function() {
		var yearClicked = $(this).parent().get(0).id;
		if($('#'+yearClicked).hasClass('yearOpen')) {
			$('#'+yearClicked+' .yearList').slideUp('fast');
			$('#'+yearClicked).toggleClass('yearOpen');
		}
		else {
			$('#'+yearClicked+' .yearList').slideDown('fast');
			$('#'+yearClicked).toggleClass('yearOpen');
		}

		return false;
	});

	$('.archive .monthHeader').click(function() {
		var monthClicked = $(this).parent().get(0).id;
		if($('#'+monthClicked).hasClass('monthOpen')) {
			$('#'+monthClicked+' ul').slideUp('fast');
			$('#'+monthClicked).toggleClass('monthOpen');
		}
		else {
			$('#'+monthClicked+' ul').slideDown('fast');
			$('#'+monthClicked).toggleClass('monthOpen');
		}

		return false;
	});

	$('.archive .yearList .monthOpen ul').show();
	$('.archive .yearOpen .yearList').show();


});
