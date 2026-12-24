
var mygallery=new fadeSlideShow({
	wrapperid: "fadeshow1", //ID of blank DIV on page to house Slideshow
	dimensions: [673, 283], //width/height of gallery in pixels. Should reflect dimensions of largest image
	imagearray: [
		["images/1a.jpg","","","Palacio del Belles Artes, Mexico City, Mexico"],
		["images/1.jpg","","","Palacio del Belles Artes, Mexico City, Mexico"],
		["images/2a.jpg","","","Castle Hill, Central Budapest"],
		["images/2.jpg","","","Castle Hill, Central Budapest"],
		["images/3a.jpg","","","St Basil's Cathedral, Moscow, Russia"],
		["images/3.jpg","","","St Basil's Cathedral, Moscow, Russia"],
		["images/4a.jpg","","","Machu Picchu, Peru"],
		["images/4.jpg","","","Machu Picchu, Peru"],
		["images/5a.jpg","","","Green roof and gold domes of St Sophia Cathedral, Kiev Ukraine"],
		["images/5.jpg","","","Green roof and gold domes of St Sophia Cathedral, Kiev Ukraine"],
		["images/6a.jpg","","","Historical Center of Prague, Czech Republic, Eastern Europe"],
		["images/6.jpg","","","Historical Center of Prague, Czech Republic, Eastern Europe"],
		["images/7a.jpg","","","Iguazu Falls, Misiones, Argentina"],
		["images/7.jpg","","","Iguazu Falls, Misiones, Argentina"],
		["images/8a.jpg","","","Colombia, Bolivar, Cartagena De Indias, Plaza de la Paz, Statue"],
		["images/8.jpg","","","Colombia, Bolivar, Cartagena De Indias, Plaza de la Paz, Statue"],
		["images/9a.jpg","","","Congress building Statue, Buenos Aires, Argentina"],
		["images/9.jpg","","","Congress building Statue, Buenos Aires, Argentina"],
		["images/10a.jpg","","","Statue of St George the Dregon Killer on Gellert hill in Budapest capital Hungary"],
		["images/10.jpg","","","Statue of St George the Dregon Killer on Gellert hill in Budapest capital Hungary"],
		["images/11a.jpg","","","Rio de Janeiro, Brazil."],
		["images/11.jpg","","","Rio de Janeiro, Brazil."]
	],
	displaymode: {type:'auto', pause:3250, cycles:0, wraparound:false},
	persist: true, //remember last viewed slide and recall within same session?
	fadeduration: 1000, //transition duration (milliseconds)
	descreveal: "none",
	togglerid: ""
})