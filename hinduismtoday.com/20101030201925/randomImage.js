(function($){	
	$.randomImage = {
		defaults: {			
			//you can change these defaults to your own preferences.
			path: 'http://www.himalayanacademy.com/donations/ddd/banners-ht/',
			myImages:['banners-web-size-high_1.png','banners-web-size-high_1.png','banners-web-size-high_1.png','banners-web-size-high_1.png','banners-web-size-high_10.png','banners-web-size-high_11.png','banners-web-size-high_12.png','banners-web-size-high_13.png','banners-web-size-high_14.png','banners-web-size-high_15.png','banners-web-size-high_16.png','banners-web-size-high_17.png','banners-web-size-high_18.png','banners-web-size-high_19.png','banners-web-size-high_2.png','banners-web-size-high_20.png','banners-web-size-high_21.png','banners-web-size-high_22.png','banners-web-size-high_23.png','banners-web-size-high_24.png','banners-web-size-high_25.png','banners-web-size-high_26.png','banners-web-size-high_27.png','banners-web-size-high_28.png','banners-web-size-high_29.png','banners-web-size-high_3.png','banners-web-size-high_30.png','banners-web-size-high_31.png','banners-web-size-high_32.png','banners-web-size-high_33.png','banners-web-size-high_34.png','banners-web-size-high_35.png','banners-web-size-high_36.png','banners-web-size-high_37.png','banners-web-size-high_38.png','banners-web-size-high_39.png','banners-web-size-high_4.png','banners-web-size-high_5.png','banners-web-size-high_6.png','banners-web-size-high_7.png','banners-web-size-high_8.png','banners-web-size-high_9.png']			
		}			
	}	
	$.fn.extend({
			randomImage:function(config) {			
				var config = $.extend({}, $.randomImage.defaults, config); 
				 return this.each(function() {
						var imageNames = config.myImages;
						
						//get size of array, randomize a number from this
						// use this number as the array index

						var imageNamesSize = imageNames.length;
						var lotteryNumber = Math.floor(Math.random()*imageNamesSize);
						var winnerImage = imageNames[lotteryNumber];
						var fullPath = config.path + winnerImage;												
						//put this image into DOM at class of randomImage
						// alt tag will be image filename.
						$(this).attr( {
										src: fullPath,
										//alt: winnerImage
									});									
				});	
			}			
	});			
})(jQuery);