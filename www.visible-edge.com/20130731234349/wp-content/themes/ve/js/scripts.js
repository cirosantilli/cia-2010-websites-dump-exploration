$(document).ready(function() {
	
	// Dealing with bg/other issues from last nav
	$('li:last-child').addClass('last-child');

	// Search input
	$('.navigation form input').focus(function() {
		if($(this).val() == 'Search') { $(this).val(''); }
		$(this).css('color','#000');
	});
	$('.navigation form input').blur(function() {
		if($(this).val() == '') { $(this).val('Search'); }
		$(this).css('color','#89939b');
	});
	
	// Cycle
	$('.mast-wrap').cycle({
		fx: "scrollHorz", 
		pager: "#mast-nav ul",
		pagerAnchorBuilder: paginate,
		pauseOnPagerHover: true,
		cssBefore: {width: '100% !important'},
		cssAfter: {width: '100% !important'},
		speed: 1000,
		timeout: 5000
	});
	
	function paginate(ind, el) {
		var i = ind+1;
		var txt = $('.mast-wrap #mast'+i+' .nav-txt').html();
		return '<li class="mast-li-'+i+'"><a href="#">'+txt+'</a></li>';
	}

	// jQuery datepicker
	$(".custom-date").datepicker({
		dateFormat : 'yy-mm-dd',
		minDate : 0,
		beforeShowDay: $.datepicker.noWeekends,
		firstDay: 1
	});

	// Navigation slidedown
	$('.navigation ul li').hover(function() {
		$('> .children', this).slideDown();
	}, function() {
		$('> .children', this).hide();
	});

	// Sidebar slider
//	$('.side-box .textwidget').hide();
	$('.side-box .textwidget').each(function() {

	//	console.log($(this).find('img').length);

		if ($(this).find('img').length > 1) {
			$(this).cycle();
		}

	});
	
	$('#ilt').click(function() {
		return false;
	});
	
	$('.validate-form').validate();
	
//	$('.side-box .textwidget').show;

});
