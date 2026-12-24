<html>
<SCRIPT language=JavaScript>
<!--

function popUp_news(URL) {
  day = new Date();
  id = day.getTime();
  eval("page" + id + " = window.open(URL, '" + id + "', 'toolbar=0,scrollbars=1,location=0,status=1,menubar=0,resizable=0,width=550,height=300,left=12,top=12');");
}


function popUp_comm(URL) {
  day = new Date();
  id = day.getTime();
  eval("page" + id + " = window.open(URL, '" + id + "', 'toolbar=0,scrollbars=1,location=0,status=1,menubar=0,resizable=0,width=550,height=300,left=12,top=12');");
}

function popUp_print(URL) {
  day = new Date();
  id = day.getTime();
  eval("page" + id + " = window.open(URL, '" + id + "', 'toolbar=0,scrollbars=1,location=0,status=1,menubar=0,resizable=0,width=570,height=350,left=400,top=180');");
}

//-->
</script><head>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=windows-1256"> 
<meta name="keywords" content="رفح مدينة رفح غزة أخبار شبكة رفح الإخبارية حماس رفح نتائج الثانوية العامة شهداء رفح صور فيديو معبر مطار غزة فلسطين بوابة الجنوب مصر الحدود بئر السبع النجمة سوق سيناء"> 
<meta name="description" content="موقع إخباري خاص بمحافظة رفح جنوب غزة أخبار  - تقارير - صور - فيديو"> 
<link rel="stylesheet" type="text/css" href="style.css" />
<script type="text/javascript" src="js/jquery-1.2.6.min.js"></script>
<script type="text/javascript" src="js/jquery-easing-1.3.pack.js"></script>
<script type="text/javascript" src="js/jquery-easing-compatibility.1.2.pack.js"></script>
<script type="text/javascript" src="js/coda-slider.1.1.1.pack.js"></script>
<script type="text/javascript">
	
		var theInt = null;
		var $crosslink, $navthumb;
		var curclicked = 0;
		
		theInterval = function(cur){
			clearInterval(theInt);
			
			if( typeof cur != 'undefined' )
				curclicked = cur;
			
			$crosslink.removeClass("active-thumb");
			$navthumb.eq(curclicked).parent().addClass("active-thumb");
				$(".stripNav ul li a").eq(curclicked).trigger('click');
			
			theInt = setInterval(function(){
				$crosslink.removeClass("active-thumb");
				$navthumb.eq(curclicked).parent().addClass("active-thumb");
				$(".stripNav ul li a").eq(curclicked).trigger('click');
				curclicked++;
				if( 6 == curclicked )
					curclicked = 0;
				
			}, 3000);
		};
		
		$(function(){
			
			$("#main-photo-slider").codaSlider();
			
			$navthumb = $(".nav-thumb");
			$crosslink = $(".cross-link");
			
			$navthumb
			.click(function() {
				var $this = $(this);
				theInterval($this.parent().attr('href').slice(1) - 1);
				return false;
			});
			
			theInterval();
		});
	</script>
</head>

<body topmargin="0" leftmargin="0" rightmargin="0" bottommargin="0" marginwidth="0" marginheight="0">

<div class="slider-wrap" style="position: absolute; width:275px; height:172px" align="center">
	<div id="main-photo-slider" class="csw">
		<div class="panelContainer">
						<div class="panel" title="Panel 1">
				<div class="wrapper">
					<a href="../index.php?action=showalbum&aid=22" target=_parent>
					<img src="../images/album/2ACD1922B.jpg" alt="استشهاد صياد طاردته زوارق الاحتلال" width="275" height="185" border="0" /></a>
					<div class="photo-meta-data" style="font-family: Tahoma; color: #FFFFFF; font-size: 11px">
						استشهاد صياد طاردته زوارق الاحتلال</div>
				</div>
			</div>
						<div class="panel" title="Panel 1">
				<div class="wrapper">
					<a href="../index.php?action=showalbum&aid=21" target=_parent>
					<img src="../images/album/B5C7EA421.jpg" alt="مسيرة كشفية في ذكرى انطلاقة حماس الـ23" width="275" height="185" border="0" /></a>
					<div class="photo-meta-data" style="font-family: Tahoma; color: #FFFFFF; font-size: 11px">
						مسيرة كشفية في ذكرى انطلاقة حماس الـ23</div>
				</div>
			</div>
						<div class="panel" title="Panel 1">
				<div class="wrapper">
					<a href="../index.php?action=showalbum&aid=19" target=_parent>
					<img src="../images/album/38681699D.jpg" alt="حملة كرامة المواطن وهيبة الشرطي في محافظة رفح " width="275" height="185" border="0" /></a>
					<div class="photo-meta-data" style="font-family: Tahoma; color: #FFFFFF; font-size: 11px">
						حملة كرامة المواطن وهيبة الشرطي في محافظة رفح </div>
				</div>
			</div>
						<div class="panel" title="Panel 1">
				<div class="wrapper">
					<a href="../index.php?action=showalbum&aid=18" target=_parent>
					<img src="../images/album/238DD9100.jpg" alt="سفر الحجاج عبر معبر رفح" width="275" height="185" border="0" /></a>
					<div class="photo-meta-data" style="font-family: Tahoma; color: #FFFFFF; font-size: 11px">
						سفر الحجاج عبر معبر رفح</div>
				</div>
			</div>
					</div>
	</div>
	
	<div id="movers-row">
				<div>
			<a href="#1" class="cross-link active-thumb">
			<img src="../images/album/2ACD1922B.jpg" class="nav-thumb" alt="استشهاد صياد طاردته زوارق الاحتلال" width="60" height="40" /></a>
		</div>
				<div>
			<a href="#2" class="cross-link active-thumb">
			<img src="../images/album/B5C7EA421.jpg" class="nav-thumb" alt="مسيرة كشفية في ذكرى انطلاقة حماس الـ23" width="60" height="40" /></a>
		</div>
				<div>
			<a href="#3" class="cross-link active-thumb">
			<img src="../images/album/38681699D.jpg" class="nav-thumb" alt="حملة كرامة المواطن وهيبة الشرطي في محافظة رفح " width="60" height="40" /></a>
		</div>
				<div>
			<a href="#4" class="cross-link active-thumb">
			<img src="../images/album/238DD9100.jpg" class="nav-thumb" alt="سفر الحجاج عبر معبر رفح" width="60" height="40" /></a>
		</div>
				
	</div>
</div>

</body>

</html>