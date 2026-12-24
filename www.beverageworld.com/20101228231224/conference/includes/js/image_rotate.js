$(document).ready(function() {
    $('#image_rotate').cycle({
		fx: 'fade'
	});
	$("#bofs_header").click(function(){
		window.location = $(this).parent().attr('href');
	});
	$('#gallery').galleriffic('#thumbs',{
		delay:                  2000,
		numThumbs:              15,
		preloadAhead:           10,
		enableTopPager:         false,
		enableBottomPager:      true,
		imageContainerSel:      '#slideshow',
		controlsContainerSel:   '#controls',
		captionContainerSel:    '#caption',
		loadingContainerSel:    '#loading',
		renderSSControls:       false,
		renderNavControls:      true,
		playLinkText:           'Play Slideshow',
		pauseLinkText:          'Pause Slideshow',
		prevLinkText:           '&lsaquo; Previous Photo',
		nextLinkText:           'Next Photo &rsaquo;',
		nextPageLinkText:       'Next &rsaquo;',
		prevPageLinkText:       '&lsaquo; Prev',
		enableHistory:          true,
		autoStart:              false	
	});
});