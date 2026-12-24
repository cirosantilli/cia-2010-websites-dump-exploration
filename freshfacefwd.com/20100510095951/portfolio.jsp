<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>Portfolio</title>
<link rel="stylesheet" href="css/style_imageGallery.css" />
</head>
<body bgcolor="#300F01">
<div id="header" style="display:block">
	<table width="65%" border="0" cellpadding="0" cellspacing="0" align="center">
		<tr><td align="center"><img border="0" src="images/WebsiteHeader.gif"/></td></tr>
	</table>
</div>
<table width="80%" border="0" cellpadding="0" cellspacing="0" align="center">
	<tr>
		<td width="17%" valign="top" align="right">&nbsp;
			<div id="hideMenu" style="display:block">
				<table width="100%" border="0" cellpadding="0" cellspacing="0"> 
					<tr><td>&nbsp;</td></tr>
					<tr><td><a href="index.jsp"><img border="0" src="images/Home.gif"/></a></td></tr>
					<tr><td><a href="portfolio.jsp"><img border="0" src="images/Portfolio.gif"/></a></td></tr>
					<tr><td><a href="pricing.jsp"><img border="0" src="images/Pricing.gif"/></a></td></tr>
					<tr><td><a href="contactUs.jsp"><img border="0" src="images/Contact-Us.gif"/></a></td></tr>
				</table>
		</div>
		</td>
	<td>
		<table width="80%" border="0" cellpadding="0" cellspacing="0" bgcolor="#300F01">
		<tr>
			<td>
				<ul id="slideshow">
							<li>
								<h3>Bonnie</h3>
								<span>images/fullSize/Bonnie.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Bonnie-thumb.jpg" alt="" /></a>
							</li>
							<li>
								<h3>Theresa</h3>
								<span>images/fullSize/Theresa-Large.gif</span>
								<p></p>
								<img src="images/thumbs/Theresa-thumbnail.gif" alt="Theresa" />
							</li>
							<li>
								<h3>Tana</h3>
								<span>images/fullSize/Tana-Large.jpg</span>
								<p></p>
								<img src="images/thumbs/Tana-humbnail.jpg" alt="Tana" />
							</li>
							<li>
								<h3>Tamara</h3>
								<span>images/fullSize/Tamara-large.jpg</span>
								<p></p>
								<img src="images/thumbs/Tamara-thumbnail.jpg" alt="Tamara" />
							</li>
							<li>
								<h3>Laurie</h3>
								<span>images/fullSize/Laurie-Large.jpg</span>
								<p></p>
								<img src="images/thumbs/Laurie-Thumbnail.jpg" alt="Laurie" />
							</li>
							
							<li>
								<h3>Kyla</h3>
								<span>images/fullSize/Kyla Large.jpg</span>
								<p></p>
								<img src="images/thumbs/Kyla Thumbnail.jpg" alt="Kyla" />
							</li>
							<li>
								<h3>Kyla 2</h3>
								<span>images/fullSize/Kyla2 Large.jpg</span>
								<p></p>
								<img src="images/thumbs/Kyla2 Thumbnail.jpg" alt="Kyla2" />
							</li>
							<li>
								<h3>Carrie</h3>
								<span>images/fullSize/Cari Large.jpg</span>
								<p></p>
								<img src="images/thumbs/Cari Thumbnail.jpg" alt="Cari" />
							</li>
							<li>
								<h3>Carrie</h3>
								<span>images/fullSize/Carrie.gif</span>
								<p></p>
								<img src="images/thumbs/Carrie-thumb.gif" alt="Carrie" />
							</li>
							<li>
								<h3>Donna</h3>
								<span>images/fullSize/Donna.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Donna-thumb.jpg" alt="Donna" /></a>
							</li>
							<li>
								<h3>Jessie</h3>
								<span>images/fullSize/Jessie.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Jessie-thumb.gif" alt="Jessie" /></a>
							</li>
							<li>
								<h3>Kim</h3>
								<span>images/fullSize/Kim.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Kim-thumb.gif" alt="Kim" /></a>
							</li>
							<li>
								<h3>Melissa</h3>
								<span>images/fullSize/Melissa.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Melissa-thumb.gif" alt="Melissa" /></a>
							</li>
							<li>
								<h3>MelissaBW</h3>
								<span>images/fullSize/MelissaBW.gif</span>
								<p></p>
								<a href="#"><img src="images/thumbs/Melissa-thumbBW.gif" alt="Melissa BW" /></a>
							</li>
							<li>
								<h3>Yesi</h3>
								<span>images/fullSize/Yesi.gif</span>
								<p></p>
								<img src="images/thumbs/Yesi-thumb.jpg" alt="Yesi" />
							</li>
			
						</ul>
						<div id="wrapper">
							<div id="fullsize">
								<div id="imgprev" class="imgnav" title="Previous Image"></div>
								<div id="imglink"></div>
								<div id="imgnext" class="imgnav" title="Next Image"></div>
								<div id="image"></div>
								<div id="information">
									<h3></h3>
									<p></p>
								</div>
							</div>
							<div id="thumbnails">
								<div id="slideleft" title="Slide Left"></div>
								<div id="slidearea">
									<div id="slider"></div>
								</div>
								<div id="slideright" title="Slide Right"></div>
							</div>
						</div>
					<script type="text/javascript" src="js/compressed.js"></script>
					<script type="text/javascript">
						$('slideshow').style.display='none';
						$('wrapper').style.display='block';
						var slideshow=new TINY.slideshow("slideshow");
						window.onload=function(){
							slideshow.auto=true;
							slideshow.speed=5;
							slideshow.link="linkhover";
							slideshow.info="information";
							slideshow.thumbs="slider";
							slideshow.left="slideleft";
							slideshow.right="slideright";
							slideshow.scrollSpeed=4;
							slideshow.spacing=5;
							slideshow.active="#fff";
							slideshow.init("slideshow","image","imgprev","imgnext","imglink");
						}
					</script>
			</td>
		</tr>
	</table>
</td>
</tr>
</table>

</body>
</html>