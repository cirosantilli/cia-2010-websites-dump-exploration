$(document).ready(function() {

	var currentURI = location.pathname.split('/');
	currentController = currentURI[1];

	var isBlog = (currentController == 'blog') ? true : false;
	var isVideos = (currentController == 'videos') ? true : false;

/* GLOBAL --------------------------------------------- */

	// topnav: removes the last button divider (css:last-child)
	$('#topNavigation a:last-child').css('border-right', 'none');

	// global: make the site search work with url segments
	$('#siteSearch').submit(function(event){
		event.preventDefault();
		var formAction = $(this).attr('action');
		var searchTerm = $(':input#searchTerm').val();
		searchTerm = encodeURI(searchTerm.replace('/', '~s~')); //  slashes get replaced first
		window.location.href = formAction + '/' + searchTerm;
	});

	// global: these buttons, when clicked, act like simple links
	$('.gotoButton').click(function() {
		window.location.href = $(this).val();
	});

	// global: these links open in popup windows
	$('.popperWindow').click(function(event){
		event.preventDefault();
		window.open($(this).attr('href'), 'popperWindow', 'width=800,height=600,scrollbars=yes,status=yes,resizable=yes,screenx=0,screeny=0');
	});

	// auto-selects a field
	$('#autoFocus :input').focus();

/* HOMEPAGE -------------------------------------------- */

	function pagerFactory(idx, slide) {
		return '<li><a href="#">'+(idx+1)+'</a></li>';
	};

	// homepage: slideshow
	$('#slideStack').cycle({
		fx: 'fade',
		speed:  700,
		timeout: 7000,
		prev: '#slidePrev',
		next: '#slideNext',
		pager: '#slideNav',
		pagerAnchorBuilder: pagerFactory
	});

	// homepage: pauses/resumes slideshow animation
	$('#slideStack').hover(
		function () {
			$('#slideStack').cycle('pause');
		},
		function () {
			$('#slideStack').cycle('resume', true);
		}
	);

	// homepage: switches amongst bev news tabs
	$('#tfTabs li').click(function(){

		var clickedTab = $(this).attr('id');
		var clickedTabDetails = clickedTab.split('_');
		var clickedTabMatchingPanel = 'tfPanel_'+clickedTabDetails[1];

		// turn on/off tabs
		$('#tfTabs li').removeClass('selected');
		$('#'+clickedTab).addClass('selected');

		// hide/show panels
		$('div[id^="tfPanel_"]').addClass('hidden');
		$('#'+clickedTabMatchingPanel).removeClass('hidden');

		// hide/show subpanels
		$('#'+clickedTabMatchingPanel+' div[id^="tfSubPanel_"]').addClass('hidden');
		$('#'+clickedTabMatchingPanel+' div[id^="tfSubPanel_"]:first').removeClass('hidden');

		// unselect all subcategory links within all panels
		$('a[id^="tfSubTrigger_"]').removeClass('selected');

		// select first subcategory link in the current panel
		$('#'+clickedTabMatchingPanel+' a[id^="tfSubTrigger_"]:first').addClass('selected');

	});

	// homepage: switches amongst bev news subcategories
	$('.tfSubNav a').click(function(event){

		event.preventDefault();

		var clickedLink = $(this).attr('id');
		var clickedLinkDetails = clickedLink.split('_');
		var clickedLinkMatchingPanel = 'tfSubPanel_'+clickedLinkDetails[1];

		// hide/show subpanels
		$('div[id^="tfSubPanel_"]').addClass('hidden');
		$('#'+clickedLinkMatchingPanel).removeClass('hidden');

		// select/unselect subcategory links
		$('a[id^="tfSubTrigger_"]').removeClass('selected');
		$('#'+clickedLink).addClass('selected');

	});

	// homepage: switches between 'white papers' and 'webcasts' tabs
	$('#wpTabs li').click(function(){

		var clickedTab = $(this).attr('id');
		var clickedTabDetails = clickedTab.split('_');
		var clickedTabMatchingPanel = 'wpPanel_'+clickedTabDetails[1];

		// turn on/off tabs
		$('#wpTabs li').removeClass('selected');
		$('#'+clickedTab).addClass('selected');

		// hide/show panels
		$('div[id^="wpPanel_"]').addClass('hidden');
		$('#'+clickedTabMatchingPanel).removeClass('hidden');

	});

	// homepage: re-enables poll submit button
	$('#pollWidget :radio').click(function(){
		$('#btnPollSubmit').removeAttr('disabled');
	});

	// homepage: submits the poll vote, gets results chart
	$('#pollWidget form').submit(function(event){
		event.preventDefault();
		var form = $(this);
		var formAction = $(this).attr('action');
		var params = $(this).serialize();
		$.post(formAction, params, function(data){
			form.addClass('hidden');
			$('#pollResults').html(data);
		});
	});

	// homepage: scrolls the headlines
	$('#headlinesWidget .widgetContainer ul').totemticker({
		speed: 400,
		interval: 4000,
		max_items: 5,
		row_height: '40px',
		mousestop: true
	});

	// homepage: scrolls the headlines
	$('#classifiedsWidget .widgetContainer ul').totemticker({
		speed: 400,
		interval: 3000,
		max_items: 5,
		row_height: '20px',
		mousestop: true
	});

/* BLOG ------------------------------------------------ */

if (isBlog) {

	function getCommentForm(formAction, placeHolder){
		$.post(formAction, {}, function(data){
			placeHolder.html(data);
			placeHolder.removeClass('hidden');
		});
	}

	// blog: load the first comment form
	if ($('#commentForm0').length > 0) {
		var placeHolder = $('#commentForm0');
		var formAction = placeHolder.html();
		getCommentForm(formAction, placeHolder);
	}

	// blog: reveal a comment form (for replying to a comment)
	$('.replyToComment').click(function(){
		var id = $(this).attr('id').split('_');
		var placeHolder = $('#commentForm'+id[1]);
		var formAction = placeHolder.html();
		getCommentForm(formAction, placeHolder);
	});

	// blog: ajaxify the comment form(s)
	$('div[class^="commentForm"]').submit(function(event){

		event.preventDefault();

		var form = $(this).children('form');
		var formAction = form.attr('action');
		var params = form.serialize();
		var successMessage = form.children('.successMessage');
		var errorMessage = form.children('.errorMessage');

		$.post(formAction, params, function(data){
			switch(data) {
				case 'success':
					successMessage.removeClass('hidden');
					errorMessage.addClass('hidden');
					form.children('.formFields').addClass('hidden');
				break;
				case 'captchafail':
				case 'error':
					successMessage.addClass('hidden');
					errorMessage.removeClass('hidden');
				break;
				default:
			}
		});

	});

}

/* VIDEO ----------------------------------------------- */

if (isVideos) {

	// global: make the site search work with url segments
	$('#videoSearchForm').submit(function(event){
		event.preventDefault();
		var formAction = $(this).attr('action');
		var searchTerm = $(':input#videoSearchTerm').val();
		searchTerm = encodeURI(searchTerm.replace('/', '~s~')); //  slashes get replaced first
		window.location.href = formAction + '/' + searchTerm;
	});
}

});