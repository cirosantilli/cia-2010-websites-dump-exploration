(function($)
{
	$.fn.customSelect = function(options)
	{
		var defaults = {
			wrapWithSpan: true,
			wrapperClass: 'select-box',
			displayFieldClass: 'select-box-display',
			caretClass: 'select-box-caret',
			enableInOldIE: false
		};
		
		var settings = $.extend({}, defaults, options);
		
		if(settings.wrapWithSpan)
		{
			this.wrap('<span class="'+settings.wrapperClass+'">');
		}
		
		$('.'+settings.wrapperClass).each(function()
		{
			if(settings.enableInOldIE || !($.browser.msie && $.browser.version < 9))
			{
				$(this).children('select').css({opacity:0});
				$(this).prepend('<span class="'+settings.caretClass+'">').prepend('<span class="'+settings.displayFieldClass+'">');
				var text = $(this).find('select option:selected').text();
				$(this).children('.'+settings.displayFieldClass).html(text);
			}
		});
		
		$('.'+settings.wrapperClass+' select')
		.keypress(function()
		{
			var text = $(this).find('option:selected').text();
			$(this).siblings('.'+settings.displayFieldClass).html(text);
		})
		.change(function()
		{
			var text = $(this).find('option:selected').text();
			$(this).siblings('.'+settings.displayFieldClass).html(text);
		});
		
		return this;
	}
})(jQuery);