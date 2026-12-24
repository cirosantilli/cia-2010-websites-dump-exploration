// rotate_banner.js 2008-08-27

var RotateBanner = function(banner){
	this.banner = banner;
	this.i = 0;
	this.bannerArrayIndex = new Array(banner.banner.length);
	for(var j = 0; j < this.bannerArrayIndex.length; j++){
		this.bannerArrayIndex[j] = 0;
	}

	this.rotate = function(){
		var me = this;
		var a = document.getElementById(me.banner.link_id);
		var img = document.getElementById(me.banner.img_id);
		var timeout;

		if(isArray(me.banner.banner[me.i])){
			if(me.banner.banner[me.i].length == 0) return;

			var counter = me.bannerArrayIndex[me.i];

			a.href = me.banner.banner[me.i][counter].link;
			img.src = me.banner.banner[me.i][counter].img;
			img.alt = me.banner.banner[me.i][counter].alt;
			timeout = me.banner.banner[me.i][counter].timeout;
		} else{
			a.href = me.banner.banner[me.i].link;
			img.src = me.banner.banner[me.i].img;
			img.alt = me.banner.banner[me.i].alt;
			timeout = me.banner.banner[me.i].timeout;
		}

		me.bannerArrayIndex[me.i] = me.bannerArrayIndex[me.i] == banner.banner[me.i].length - 1 ? 0 : me.bannerArrayIndex[me.i] + 1;

		me.i = me.i < me.banner.banner.length - 1 ? me.i + 1 : 0;
		setTimeout(function(){me.rotate()},timeout * 1000);
	}

	this.rotate();
}

function isArray(array){
	return !(!array || (!array.length || array.length == 0) ||
		typeof array !== 'object' || !array.constructor ||
		array.nodeType || array.item
	);
}
