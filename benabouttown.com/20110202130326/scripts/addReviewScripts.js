var sMax;	// Isthe maximum number of stars
var holder; // Is the holding pattern for clicked state
var score;
var rated;
var larray;


// Rollover for image Stars //
function rating(num){

	sMax = 0;	// Isthe maximum number of stars
	larray = new Array();
	for(n=0; n<num.parentNode.childNodes.length; n++){
		if(num.parentNode.childNodes[n].nodeName == "A"){
			sMax++;
			larray[larray.length] = num.parentNode.childNodes[n];
		}
		if(num.parentNode.childNodes[n].nodeName == "INPUT"){
					rated = num.parentNode.childNodes[n];
		}
	}

	if(rated.value == ''){
		s = num.id.replace("_", ''); // Get the selected star
		a = 0;
		for(i=0; i < larray.length ; i++){
			current_item = larray[i].id.replace("_", '')

			if (current_item == s){
				score = i;
			}

			if(current_item<=s){
				larray[i].className = "on";
				holder = a+1;
				a++;
			}else{
				larray[i].className = "";
			}
		}
	}
}

// For when you roll out of the the whole thing //
function off(me){
	if(rated.value == ''){
			for(i=0; i < larray.length ; i++){
				larray[i].className = "";

			}
		}else{
			rating(me);

		}

}


// When you actually rate something //
function rateIt(me){
	if(rated.value == ''){
		sendRate(me);
		rating(me);
	} else {
		rated.value = '';
		rating(me);
	}
}


// Send the rating information somewhere using Ajax or something like that.
function sendRate(sel){
	rated.value = score+1;
}



function activateControl(){

if($('handle1') && $('track1')){
	new Control.Slider('handle1' , 'track1',
				      {
				           range: $R(0,100),
				           values: [0,10,20,30,40,50,60,70,80,90,100],
				           sliderValue: 50,
				           onChange: function(v){
				           		var male = 100 - v;
				               $('height_value_1').innerHTML = male + ':' + v;
				           },
				           onSlide: function(v) {
				               $('ratio_value').value = v;
				          }
				 } );

	} else {
		debug('ERROR:The handlers for the slider control were not found !!!');
	}
}


//For Submitting the Review Form
function submitReviewForm(){
	if ($F('reviewComment').strip().length > 10){
		$('addReviewForm').request({onCreate: function(){$('addReviewFormSection').update('<img src="images/loading.gif" />') } , onComplete: function(request){ $('addReviewFormSection').update(request.responseText) }});
	 } else {
	 	Dialog.alert("You must enter a comment", 
	 	{className:"alphacube", width:300, height:100, okLabel: "Close", ok:function(win) {focus('reviewComment'); return true;}}); 
	 }
}




function commentBoxFunctions(){
	debug('adding comment functions .. starting');
	
	$$('.unExpandableTextarea').each(function(tb){ new ExpandableTextarea(tb); });
	
}
function adjustFrame(){
	
	var current;
	//current = parent.document.getElementById('_ddajaxtabsiframe-viewReviewsDiv').contentWindow.document.body.scrollHeight + 20;
	var oBody = document.body;
	current = oBody.scrollHeight + (oBody.offsetHeight - oBody.clientHeight) + 50;
	
	parent.document.getElementById('viewReviewsDiv').style.height = current + 'px';
}


//used for making textbox expand
	var ExpandableTextarea = Class.create({
	
		initialize: function(tb) {
			this.textbox = { element: tb, defaultheight: tb.getHeight() }
			this.textbox.element.update = this.setTextboxHeight;
			this.createHiddenElement();
			this.setTextboxHeight(false);
			this.animate = (typeof Scriptaculous == 'undefined')?false:true;
			this.textbox.element.setStyle({'overflow': 'hidden'});
			Event.observe(this.textbox.element, 'keyup', this.handleKeyUp.bind(this));
			Event.observe(this.textbox.element, 'focus', this.setTextboxHeight.bind(this));
		},
	
		createHiddenElement: function() {
			this.hiddenelement = new Element('div').show();
	
			// How do I get rid of this mess?
			this.hiddenelement.setStyle({
				'paddingTop': this.textbox.element.getStyle('paddingTop'),
				'paddingRight': this.textbox.element.getStyle('paddingRight'),
				'paddingBottom': this.textbox.element.getStyle('paddingBottom'),
				'paddingLeft': this.textbox.element.getStyle('paddingLeft'),
				'fontSize': this.textbox.element.getStyle('font-size'),
				'fontFamily': this.textbox.element.getStyle('font-family'),
				'width': this.textbox.element.getStyle('width'),
				'display': 'block',
				'visibility': 'hidden',
				'position': 'absolute',
				'top': '0',
				'left': '0'
			});
	
			this.textbox.element.parentNode.appendChild(this.hiddenelement);
		},
	
		handleKeyUp: function() {
			this.setTextboxHeight(this.animate);
		},
	
		setTextboxHeight: function(animate) {
			currenttextheight = this.hiddenelement.update(this.textbox.element.value.replace(/\n/g, '')).getHeight();
			goalheight = ((currenttextheight>this.textbox.defaultheight)?currenttextheight+40:this.textbox.defaultheight);
	
			if(animate)
				this.textbox.element.morph({ height: goalheight + 'px'}, { duration: 0.5 });
			else
				this.textbox.element.setStyle({ height: goalheight + 'px' });
	
		}
	
	});