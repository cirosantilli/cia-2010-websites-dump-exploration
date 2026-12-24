	var buttonImgs = new Array();
	var navImgsDir = 'images/main_navigation/';
	var normalDir = 'normal/';
	var overDir = 'over/';
	var downDir = 'down/';
	var imgFileSuffix = '.gif'
	
	function makeMainNavButton(imgNode)
	{
		// get the image object's name (id)
		var theID = imgNode.id;

		// create NORMAL image source object
		var normalPath = navImgsDir+normalDir+theID+imgFileSuffix;
		var normalImgObj = new Image();
		normalImgObj.src = normalPath;
		imgNode.normalImg = normalImgObj;

		// create OVER image source object
		var overPath = navImgsDir+overDir+theID+imgFileSuffix;
		var overImgObj = new Image();
		overImgObj.src = overPath;
		imgNode.overImg = overImgObj;

		// create DOWN image source object
		var downPath = navImgsDir+downDir+theID+imgFileSuffix;
		var downImgObj = new Image();
		downImgObj.src = downPath;
		imgNode.downImg = downImgObj;
		
		// define event handlers
		// but NOT for 'there' buttons - not of class 'main_nav'
		imgNode.onmouseover = function() {
					imgNode.src = imgNode.overImg.src;
				};
		imgNode.onmouseout = function() {
					imgNode.src = imgNode.normalImg.src;
				};
		imgNode.onmousedown = function() {
					imgNode.src = imgNode.downImg.src;
				};
		imgNode.onmouseup = function() {
					imgNode.src = imgNode.overImg.src;
				};
		
	}

	function getButtonImgs(theNode)
	{
		var nodelist;	// local scope variables
		var count;
		var i;
		if ( theNode.nodeType != 1 ) {
			return(0);
		} else {
			if  ( theNode.nodeName == 'IMG' && theNode.className == 'main_nav') {
				makeMainNavButton(theNode);
				buttonImgs[buttonImgs.length] = theNode;
			}
			if ( ! theNode.hasChildNodes() ) {
				return(0);
			} else {
				nodelist = theNode.childNodes;
				count = nodelist.length;
  				for (i = 0; i < count; i++) {
  					getButtonImgs(nodelist[i]);
  				}
  				return(0);
			}
		}
	}

	function initHeader() {
		
		var navbar = document.getElementById("r2c2");
		getButtonImgs(navbar);
			
		//animations
		var the = document.getElementById("the_cell");
		var youth = document.getElementById("youth_cell");
		var sports = document.getElementById("sports_cell");
		var photo = document.getElementById("photo_cell");
		var specialists = document.getElementById("specialists_cell");
		var since = document.getElementById("since_cell");
		var year = document.getElementById("year_cell");
			
		if ( document.all ) {
		
			the.filters.item("alpha").opacity =
			youth.filters.item("alpha").opacity =
			sports.filters.item("alpha").opacity =
			photo.filters.item("alpha").opacity =
			specialists.filters.item("alpha").opacity =
			since.filters.item("alpha").opacity =
			year.filters.item("alpha").opacity = 0;

		} else { //Not IE
		
			the.style.opacity =
			youth.style.opacity =
			sports.style.opacity =
			photo.style.opacity =
			specialists.style.opacity =
			since.style.opacity =
			year.style.opacity = "0.0";
		}

		var chain = new AnimationChain();
		var theFade = new Fader(the, "in", 0.5, 10);
		chain.add(theFade);
		var youthFade = new Fader(youth, "in", 0.5, 10);
		chain.add(youthFade);
		var sportsFade = new Fader(sports, "in", 0.5, 10);
		chain.add(sportsFade);
		var photoFade = new Fader(photo, "in", 0.5, 10);
		chain.add(photoFade);
		var specialistsFade = new Fader(specialists, "in", 0.5, 10);
		chain.add(specialistsFade);
		var sinceFade = new Fader(since, "in", 0.5, 10);
		chain.add(sinceFade);
		var yearFade = new Fader(year, "in", 0.5, 10);
		chain.add(yearFade);
			
		chain.run();

	}

	addLoadListener(initHeader);
