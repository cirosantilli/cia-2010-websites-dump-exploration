jQuery.fn.dynamicSlideshow = function(args) {
	args = args || {};
	args.duration = args.duration || 3000;
	args.img = args.img || 'href';
	args.url = args.url || 'alt';
	
	var isLinkable = false;
	var img = args.data || [];
	var container = null;
	var curr = 1;
	function initSlider() {
		setInterval( function(){
			if (curr == img.length) {
				curr = 0;
			}
			var i = new Image();
			$(i).load(function(){
				$(container).append(this);
				$(container).find('img:first').css({'z-index': 1});
				$(this).css({opacity: 0.0, 'z-index': 2}).animate({opacity: 1.0}, 1000, function() {
						$(container).find('img:first').remove();
						if (isLinkable && img[curr-1][2]) $(container).attr('href',img[curr-1][2] + '');
						else $(container).removeAttr('href');
						if (args.title) $(args.title).html(img[curr-1][1] + '');
				});
			}).attr('src', img[curr++][0]).css({position:'absolute',top:0,left:0,'z-index':8});
		}, args.duration );
	};

	$(this).each(function(){
		$(this).find("img").each(function(){
			if ($(this).attr(args.url)) isLinkable = true;
			img.push([$(this).attr('src'), $(this).attr('alt'), $(this).attr(args.url)]);		
		});
		$(this).find("a").each(function(){
			if ($(this).attr(args.url)) isLinkable = true;
			img.push([$(this).attr(args.img), $(this).html(), $(this).attr(args.url)]);		
		});
		
		$(this).empty();
		if (isLinkable) {
			$(this).html('<a></a>');
			container = $(this).find('a');
		} else container = this;

		var j = new Image();
		$(j).load(function(){
			$(container).append(this);
			if (isLinkable) $(container).attr('href',img[0][2]);
			if (args.title) $(args.title).html(img[0][1] + '');
			initSlider();
		}).attr('src', img[0][0]).css({position:'absolute',top:0,left:0,'z-index':0});
	});
}
jQuery(function(){
	jQuery("#slideshow").dynamicSlideshow({duration:2500});
});
var slideArray = [
'100_3271.jpg',
'100_3272.jpg',
'100_3273.jpg',
'100_3274.jpg',
'100_3275.jpg',
'100_3277.jpg',
'100_3278.jpg',
'100_3279.jpg',
'100_3280.jpg',
'100_3281.jpg',
'100_3282.jpg',
'100_3283.jpg',
'100_3284.jpg',
'100_3285.jpg',
'100_3286.jpg',
'100_3287.jpg',
'100_3288.jpg',
'100_3289.jpg',
'100_3308.jpg',
'100_3309.jpg',
'100_3310.jpg',
'100_3311.jpg',
'100_3312.jpg',
'100_3313.jpg',
'100_3327.jpg',
'100_3328.jpg',
'100_3329.jpg',
'100_3330.jpg',
'100_3331.jpg',
'100_3332.jpg',
'100_3333.jpg',
'100_3336.jpg',
'100_3337.jpg',
'100_3338.jpg',
'100_3339.jpg',
'100_3340.jpg',
'100_3341.jpg',
'100_3342.jpg',
'100_3343.jpg',
'100_3344.jpg',
'100_3349.jpg',
'100_3350.jpg',
'100_3351.jpg',
'100_3352.jpg',
'100_3353.jpg',
'100_3354.jpg',
'100_3355.jpg',
'100_3356.jpg',
'100_3357.jpg',
'100_3358.jpg',
'100_3359.jpg',
'100_3360.jpg',
'100_3362.jpg',
'100_3363.jpg',
'100_3364.jpg',
'100_3365.jpg',
'100_3366.jpg',
'100_3367.jpg',
'100_3368.jpg',
'100_3369.jpg',
'100_3370.jpg',
'100_3371.jpg',
'100_3372.jpg',
'100_3373.jpg',
'100_3374.jpg',
'100_3375.jpg',
'100_3385.jpg',
'100_3392.jpg',
'100_3393.jpg',
'100_3394.jpg',
'100_3395.jpg',
'100_3396.jpg',
'100_3397.jpg',
'100_3398.jpg',
'100_3403.jpg',
'100_3404.jpg',
'100_3405.jpg',
'100_3406.jpg',
'100_3407.jpg',
'100_3408.jpg',
'100_3409.jpg',
'100_3410.jpg',
'100_3420.jpg',
'100_3421.jpg',
'100_3423.jpg',
'100_3424.jpg',
'100_3425.jpg',
'100_3429.jpg',
'100_3430.jpg',
'100_3431.jpg',
'100_3432.jpg',
'100_3433.jpg',
'100_3434.jpg',
'100_3435.jpg',
'100_3436.jpg',
'100_3437.jpg',
'100_3438.jpg',
'100_3439.jpg',
'100_3440.jpg',
'100_3441.jpg',
'100_3442.jpg',
'100_3443.jpg',
'100_3444.jpg',
'100_3445.jpg',
'100_3446.jpg',
'100_3447.jpg',
'100_3448.jpg',
'100_3449.jpg',
'100_3450.jpg',
'100_3451.jpg',
'100_3452.jpg',
'100_3453.jpg',
'100_3454.jpg',
'100_3455.jpg',
'100_3456.jpg',
'100_3457.jpg',
'100_3458.jpg',
'100_3459.jpg',
'100_3460.jpg',
'100_3461.jpg',
'100_3462.jpg',
'100_3463.jpg',
'100_3464.jpg',
'100_3467.jpg',
'100_3468.jpg',
'100_3469.jpg',
'100_3470.jpg',
'100_3471.jpg',
'100_3472.jpg',
'100_3473.jpg',
'100_3474.jpg',
'100_3476.jpg',
'100_3477.jpg',
'100_3478.jpg',
'100_3479.jpg',
'100_3480.jpg',
'100_3481.jpg',
'100_3482.jpg',
'100_3483.jpg',
'100_3484.jpg',
'100_3485.jpg',
'100_3486.jpg',
'100_3487.jpg',
'100_3488.jpg',
'100_3491.jpg',
'100_3492.jpg',
'100_3493.jpg',
'100_3494.jpg',
'100_3495.jpg',
'100_3496.jpg',
'100_3497.jpg',
'100_3498.jpg'
];
for(var x=0, y=slideArray.length; x < y; x++){
	$('#slideshow').append('<a href="http://www.conservationcorpsnorthbay.org/img/slideshow/'+slideArray[x]+'"></a><br />');
}
