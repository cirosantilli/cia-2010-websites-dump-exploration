navCorner = new Image();
navCorner.src = "images/corner.jpg";
navCornerOver = new Image();
navCornerOver.src = "images/cornerOver.jpg";
navBgOff = new Image();
navBgOff.src = "images/offBG.jpg";
navBgOn = new Image();
navBgOn.src = "images/onBG.jpg";
navBgOver = new Image();
navBgOver.src = "images/overBG.jpg";
function setHover() {
	this.setStyles({
		backgroundImage:'url(images/onBG.jpg)',
		cursor:'pointer'
	});
}
function unsetHover() {
	this.setStyles({
		backgroundImage:'url(images/offBG.jpg)'
	});
}
window.addEvent('domready', function() {
	$$('#horiz-menu li#parent').each(function(el){
		el.addEvent('mouseenter', setHover.bind(el));
		el.addEvent('mouseleave', unsetHover.bind(el));
		if ($$('#horiz-menu li#parent').indexOf(el) == 0) {
			el.addEvent('mouseenter', function(){$('cornerImg').setProperty('src','images/cornerOver.jpg');});
			el.addEvent('mouseleave', function(){$('cornerImg').setProperty('src','images/corner.jpg');});
		}
	});
	new Rokmoomenu($E('ul.nav'), {
		bgiframe: false,
		delay: 500,
		animate: {
			props: ['opacity', 'height'],
			opts: {
				duration:600,
				fps: 100,
				transition: Fx.Transitions.Expo.easeOut
			}
		}
	});
});