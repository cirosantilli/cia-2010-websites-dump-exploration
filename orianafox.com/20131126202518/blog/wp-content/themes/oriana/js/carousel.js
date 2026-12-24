//** STEP Carousel viewer, original source http://www.dynamicdrive.com/dynamicindex4/stepcarousel.htm
//** Modified to clean up excess features that are not required.
//** Modified how the Nav is injected into the page
var stepcarousel = {
	currentlocation: 0,
	totalLength: 0,
	gallHeight:0,
	getCookie:function(Name){ 
			var re=new RegExp(Name+"=[^;]+", "i"); //construct RE to search for target name/value pair
			if (document.cookie.match(re)) //if cookie found
				return document.cookie.match(re)[0].split("=")[1] //return its value
				return null
	},
	setCookie:function(name, value){
			document.cookie = name+"="+value
	},
	stepBy:function(config,direction) {
		beltwidth = $("#"+config.galleryid + " ." + config.beltclass).width();
		if(direction==="next") {
			//backwards
			var forwardBy = stepcarousel.currentlocation-((config.panelWidth+20)*config.defaultbuttons.moveby);
			if(forwardBy>-beltwidth) {
				stepcarousel.currentlocation = forwardBy;
				$('.miniGnav a.previous').removeClass("pDisabled");
				$("."+config.beltclass).animate({
				
					left: forwardBy+"px"
				}, config.panelbehavior.speed, function() {
					
				});
			 }
			if((forwardBy-((config.panelWidth+20)*config.defaultbuttons.moveby))<=-beltwidth) {
				//tests the future
				$('.miniGnav a.previous').removeClass("pDisabled");
				$('.miniGnav a.next').addClass("nDisabled");
			}
		} else {
			//forwards
			var backwardBy = stepcarousel.currentlocation+((config.panelWidth+20)*config.defaultbuttons.moveby)
			if(backwardBy<=0) {
				
			stepcarousel.currentlocation = backwardBy;
			$('.miniGnav a.next').removeClass("nDisabled");
			$("."+config.beltclass).animate({
				left: backwardBy+"px"
			  }, config.panelbehavior.speed, function() {
				// Animation complete.
			  });
			} 
			if(backwardBy===0) {
				$('.miniGnav a.previous').addClass("pDisabled");
				$('.miniGnav a.next').removeClass("nDisabled");
			}	
		}
	},
	addNavigation:function(config) {
		if((config.width-(config.margin*2))<$("#"+config.galleryid +" ." + config.beltclass).width()) {
		$('#'+config.galleryid).after('<ul class="miniGnav"></ul>')
	
			$(".miniGnav").append('<li class="prev"><a href="" title="previous" class="previous pDisabled"><span>previous</span></a></li>');
			$(".miniGnav").append('<li class="next"><a href="" title="next" class="next"><span>next</span></a></li>');
		
		$(".miniGnav").css({"top":-stepcarousel.gallHeight+"px"});
		$(".miniGnav a").css({"height":stepcarousel.gallHeight+"px"});
		$(".miniGnav a").click(function(e) {
			stepcarousel.stepBy(config,$(this).attr("class"));
			e.preventDefault();
		})
		}
	},
	resizeImg:function(config) {
		alignpos = (config.showCaption)?"top":"middle";
		//console.log(alignpos + ": "+ config.showCaption)
		$("#"+config.galleryid + " img").wrap("<span class='imgWrap'></span>")
		$("#"+config.galleryid + " span.imgWrap").css({
			"height":config.height + "px",
			"display":"table-cell",
			"vertical-align":alignpos,
			"width":config.panelWidth,
			"text-align":"center"
		});
		$("#"+config.galleryid + " img").css({"margin":"0px 0px 0px 0px"})
		border = Number($("#"+config.galleryid + " img").css("border-left-width").replace("px",""));
		
		$("#"+config.galleryid + " img").each(function(i) {
			var $this = $(this);
			
			if($this.width() > $this.height()) {
				// landscape
				if($this.width()>=config.panelWidth) {
					
					$this.width(config.panelWidth-(border*2));
					$this.height("auto");
				}
				//console.log(Math.floor(3*config.panelWidth/4));
			} else {
				//aspect 4:3 could add switch statement for 16:9
				if($this.height()>config.height) {
					$this.height(config.height-border*2);
					$this.width("auto");
				}
			}
			var caption = $this.parents().next("p").detach();
			caption.width($this.width()-20);
			caption.css({"display":"inline-block","background-color":"#fff","padding":"10px"});
			if(config.showCaption) {
				$this.parent().append(caption);
			}
			if($this.parentsUntil(".panel").attr("title")!=="") {
				$this.parentsUntil(".panel").attr("title",caption.text());
			}
			$this.wrap("<div></div>")
			
		//console.log("image: "+ i + " dimensions: w: " + $this.width() + " x h: " + $this.css("height"))
		});
		var largestHeight = 0;
		$("#"+config.galleryid + " ."+config.panelclass + " span.imgWrap").each(function() {
			if($(this).height()>largestHeight) {
				largestHeight = $(this).height();
			}	
		
		})
		stepcarousel.gallHeight = largestHeight;
		//console.log(stepcarousel.gallHeight)
		$("#"+config.galleryid).height(stepcarousel.gallHeight);
		//console.log($("#"+config.galleryid + " img").width())
		
		
	},	
	alignPanels:function(config) {
		var offsetleft = 0;
				
		$("#"+config.galleryid +" ." + config.panelclass).each(function() {
			if(offsetleft != 0) {
				offsetleft+=20;
			}
			$(this).css({"left":offsetleft +"px"});
			offsetleft+=config.panelWidth;
		})
		$("#"+config.galleryid +" ." + config.beltclass).width(offsetleft);
		stepcarousel.addNavigation(config);
	},
	applyCSS:function(config) {
		//apply CSS to handle carousel
		$("#"+config.galleryid).css({"background":config.bgcolor,"border-right":"solid "+config.bgcolor+" "+config.margin+"px","border-left":"solid "+config.bgcolor+" "+config.margin+"px","height" : stepcarousel.gallHeight+"px", "overflow" : "hidden","position" : "relative", "width" : config.width-(config.margin*2) + "px"});
		$("#"+config.galleryid +" ." + config.beltclass).css({"position": "absolute", "left": 0, "top": 0, "background-color":config.bgcolor});
		$("#"+config.galleryid +" ." + config.panelclass).css({
			"float": "none", 
			"overflow": "hidden",
			"position":"absolute",
			"width": config.panelWidth+"px",
			"background-color":config.panelbg
		});
		$("#"+config.galleryid +" ." + config.panelclass);
		stepcarousel.totalLength = $("#"+config.galleryid +" ." + config.panelclass).width();
		stepcarousel.resizeImg(config);
		stepcarousel.alignPanels(config);
	},
	setup:function(config) {
		stepcarousel.applyCSS(config);
		//console.log(config.galleryid)
	},
	initialize:function(config) {
		var stepDefault=4,
			config;
		stepcarousel.setup({
			galleryid: config["id"],
			beltclass: config["belt"], 
			panelclass: config["panel"], 
			panelbehavior: {speed:300, wraparound:false, persist:true},
			defaultbuttons: {enable: true, moveby: config["step"]},
			width: config["width"],
			panelWidth :config["panelWidth"],
			height:config["height"],
			bgcolor:config["bgcolor"],
			panelbg:config["panelbg"],
			margin:config["margin"],
			imgborder:config["imgborder"],
			showCaption:config["showCaption"]
		})
		
	}


}
