<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html lang="true">
  <head>
    <title>Humber UBF - Photo archives </title>
		<META name="keywords" content="ubf, university bible fellowship, humber bible study, university, bible, Humber, campus, mission, world, evangelical,student,UBF, Daily Bread, World Mission, University Bible Fellowship" />
		<META NAME="description" content="The University Bible Fellowship(UBF) is an international evangelical student organization with emphasis on world mission. " />

    <link rel="stylesheet" type="text/css" href="/css/ubf.css" />
    <script type="text/javascript" src="/js/ubf_core.js"></script>
		<script type="text/javascript" src="/js/over/ajaxcontentmws.js"></script>
		<script type="text/javascript" src="/js/over/overlibmws.js"></script>
		<script type="text/javascript" src="/js/over/overlibmws_shadow.js"></script>
		<script type="text/javascript" src="/js/over/overlibmws_draggable.js"></script>    

    <script type="text/javascript">
    	function showLargePic(imgUrl, capStr, isFix)
    	{
    		var capStr = (capStr == null) ? '&nbsp;' : capStr
    		var html = '<img src="/files/phot'+imgUrl+'" />';
    		var _isFix = (isFix) ? isFix : false;
    		var posStr;
    		
    		if(_isFix)
    			posStr = 'FIXX, 230, FIXY, 200,';
    		else
    			posStr = "";
    		
				eval('overlib(html, TEXTPADDING, 0,' +
					'STICKY, CLOSETEXT, \'Close\', DRAGGABLE,' + 
					'CAPTION, capStr, CAPTIONSIZE, \'11px\', DELAY,0, TEXTPADDING, \'1\', TEXTSIZE, \'12px\',' +
				  'BGCOLOR,\'#999999\', FGCOLOR,\'#FFFFFF\',' + posStr + 
				  'VAUTO, OFFSETY,20, SHADOW, SHADOWX,10, SHADOWY,10, STATUS, \'\')'); 
    	}

    	function getLatestPic() 
    	{
    		showLargePic('/08/03/L/chantel_5.jpg', ' ', true);
    	}

			var highlightIndex = "";
			var selectedIndex = "";
			var isClicked = false;

			function showPics(index)
			{
				isClicked = true;
				if(selectedIndex != "" && selectedIndex != index) closePics(selectedIndex);

				document.getElementById(index).style.display = 'block';
				document.getElementById(index.replace(/p/,'c')).style.backgroundColor = '#FFCC00';

				selectedIndex = index.replace(/p/,'c');
				highlightIndex = "";
			}

			function closePics(index)
		 	{
		 		document.getElementById(index).style.backgroundColor = '#FFFFFF';
		 		document.getElementById(index.replace(/c/,'p')).style.display = 'none';
		 	}

			function highlight(index) {
				if(selectedIndex != index) {
					if(highlightIndex != "" && highlightIndex != index)	unhighlight(highlightIndex);
				
					var bx = document.getElementById(index);
					bx.style.backgroundColor='#FFFF00';
					highlightIndex = index;
				}
			}

			function unhighlight(index) {
				if(selectedIndex != index) {
					if(!isClicked) {
						var bx = document.getElementById(index);
						bx.style.backgroundColor='#FFFFFF';
						highlightIndex = "";
					}
					else
						isClicked = false;
   			}
   		}

    </script>
  </head>
  
  <body onLoad="getLatestPic()">
  	<div id="container">
			<table border="0" cellpadding="0" cellspacing="0" width="100%">
				<tr>
					<td >
						<div id="logo" >
			<a href="/"><img src="/images/logo.jpg" /></a>
		</div>
		<!-- 
		<div id="login" class="loginForm">
			<label class="font_s">ID: </label><input type="text" id="loginId" class="input_text_m" name="loginId" />
			<label class="font_s">Password: </label><input type="password" id="loginPwd" class="input_text_s" name="loginPwd" />
			<input type="button" name="loginBtn" value="Login" class="input_button" /> <br/>
			<div id="loginSupport">
				<label><a href="#" >Sign Up</a></label> <br/> 
				<label><a href="#">Forgot password?</a></label>
			</div>
		</div>
		 -->
</td>
				</tr> <!-- header: logo login -->
				
				<tr>
					<td ><div id="topMenu">
			<div id="menulist">
				<ul>
					<li><a href="/">Home</a> &nbsp; | </li>
					<li><a href="/aboutubf.jsp">About UBF</a> &nbsp; | </li>
					<li><a href="http://www.ubf.org/daily_bread.php" target="_new">Daily Bread</a> &nbsp; | </li>
					<li><a href="/archives.jsp">Bible Study</a> &nbsp; | </li>
					<li><a href="/contactus.jsp">Contact Us</a> &nbsp; | </li>
					<li><a href="/prayertopics.jsp">Prayer Topics</a> &nbsp; </li>
				</ul>
			</div>

		</div></td>
				</tr> <!-- top menu -->

				<tr>
					<td>
						<div id="mainConents">
							<!-- processing by program
							<div id="archiveSideBar">
							</div>
							 -->
							<div class="archives" >
								<div id="titleBanner11">
									<img src="/images/hb_new_bld.jpg" width="580px" height="90px" />
									<div style="position:relative;top:-40px; left:5px;z-index:100;">
									<!--  <span id="subtitleBanner">Sunday Worship Messages</span> -->
									<span style="color:#FFFFFF;font-size:18px;font-weight:bold;font-family:Verdana, Arial;">
										Archives - Photo</span>
									</div>
								</div>

								<div class="item photos">
									<table width="100%">
										<tr>
											<td colspan="2"><div id="photoIntro">In order to see photos, please click categories in left.</div></td>
										</tr>
										<tr valign="top">
											<td width="35%">
												<div id="photoCategory">
													<div>
														<span class="root">2008</span>
														<div id="c0803" class="firstLevel" onmouseover="javascript:highlight('c0803')" onmouseout="javascript:unhighlight('c0803')" onclick="javascript:showPics('p0803')">Chantel's graduation</div>														
														<div id="c0802" class="firstLevel" onmouseover="javascript:highlight('c0802')" onmouseout="javascript:unhighlight('c0802')" onclick="javascript:showPics('p0802')">Easter Worship Service</div>
														<div id="c0801" class="firstLevel" onmouseover="javascript:highlight('c0801')" onmouseout="javascript:unhighlight('c0801')" onclick="javascript:showPics('p0801')">S. Elijah Lee's Visit</div>
														<span class="root">2007</span>
														<div id="c0701" class="firstLevel" onmouseover="javascript:highlight('c0701')" onmouseout="javascript:unhighlight('c0701')" onclick="javascript:showPics('p0701')">Humber UBF</div>
														<div id="c0702" class="firstLevel" onmouseover="javascript:highlight('c0702')" onmouseout="javascript:unhighlight('c0702')" onclick="javascript:showPics('p0702')">Africa Summer Bible Conference</div>
													</div>
												</div>
											</td>
											<td width="65%">
												<div id="photoList">
													<div id="p0803" class="hiddenList">
														<div style="text-align:right">posted: Aug. 4, 2008</div>
														<a href="javascript:showLargePic('/08/03/L/chantel_1.jpg', ' ')"><img src="/files/phot/08/03/T/chantel_1.jpg" /></a>
														<a href="javascript:showLargePic('/08/03/L/chantel_2.jpg', ' ')"><img src="/files/phot/08/03/T/chantel_2.jpg" /></a>
														<a href="javascript:showLargePic('/08/03/L/chantel_3.jpg', ' ')"><img src="/files/phot/08/03/T/chantel_3.jpg" /></a>
														<a href="javascript:showLargePic('/08/03/L/chantel_4.jpg', ' ')"><img src="/files/phot/08/03/T/chantel_4.jpg" /></a>
														<a href="javascript:showLargePic('/08/03/L/chantel_5.jpg', ' ')"><img src="/files/phot/08/03/T/chantel_5.jpg" /></a>
													</div>												
													<div id="p0802" class="hiddenList">
														<div style="text-align:right">posted: April. 3, 2008</div>
														<a href="javascript:showLargePic('/08/02/L/080010.jpg', 'Singalong')"><img src="/files/phot/08/02/T/080010.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080011.jpg', 'Special Song')"><img src="/files/phot/08/02/T/080011.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080012.jpg', 'Watching movie about John 11')"><img src="/files/phot/08/02/T/080012.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080013.jpg', 'Message by M. Paulus')"><img src="/files/phot/08/02/T/080013.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080014.jpg', 'Testimony sharing by Mary')"><img src="/files/phot/08/02/T/080014.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080015.jpg', '&nbsp;')"><img src="/files/phot/08/02/T/080015.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080016.jpg', 'Special Music by Mary & Sarah')"><img src="/files/phot/08/02/T/080016.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080017.jpg', '&nbsp;')"><img src="/files/phot/08/02/T/080017.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080018.jpg', '&nbsp;')"><img src="/files/phot/08/02/T/080018.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080019.jpg', 'Two sisters.')"><img src="/files/phot/08/02/T/080019.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080020.jpg', 'What is it?')"><img src="/files/phot/08/02/T/080020.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080021.jpg', 'Where is M. Mercy?')"><img src="/files/phot/08/02/T/080021.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080022.jpg', 'M. Mercy is here.')"><img src="/files/phot/08/02/T/080022.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080024.jpg', 'Great woman, M. Joanna.')"><img src="/files/phot/08/02/T/080024.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080025.jpg', 'Servant Chantel')"><img src="/files/phot/08/02/T/080025.jpg" /></a>
														<a href="javascript:showLargePic('/08/02/L/080026.jpg', '&nbsp;')"><img src="/files/phot/08/02/T/080026.jpg" /></a>
													</div>
													<div id="p0801" class="hiddenList">
														<div style="text-align:right">posted: Mar. 19, 2008</div>
														<a href="javascript:showLargePic('/08/L/080001L.jpg', 'Dinner at M. David/Maria\'s apartment')"><img src="/files/phot/08/T/080001T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080002L.jpg', 'Bible study with S. Elijah Lee')"><img src="/files/phot/08/T/080002T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080003L.jpg', 'Prayer of two God\'s servants')"><img src="/files/phot/08/T/080003T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080004L.jpg', 'M. Paulus Cha & S. Elijah Lee')"><img src="/files/phot/08/T/080004T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080005L.jpg', 'Message by S. Elijah')"><img src="/files/phot/08/T/080005T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080006L.jpg', 'S. Elijah Lee with Chantel & Bora')"><img src="/files/phot/08/T/080006T.jpg" /></a>
														<a href="javascript:showLargePic('/08/L/080007L.jpg', 'S. Elijah Lee with Humber co-workers')"><img src="/files/phot/08/T/080007T.jpg" /></a>
													</div>
													<div id="p0701" class="hiddenList">
														<div  style="text-align:right">posted: Mar. 19, 2008</div>
														<a href="javascript:showLargePic('/07/01/L/070001L.jpg', 'In Canada Summer Bible conference with Dr. John Jun ')"><img src="/files/phot/07/01/T/070001T.jpg" />
														<a href="javascript:showLargePic('/07/01/L/070002L.jpg', 'Missionaries')"><img src="/files/phot/07/01/T/070002T.jpg" /></a>
														<a href="javascript:showLargePic('/07/01/L/070003L.jpg', 'CBF & HBF')"><img src="/files/phot/07/01/T/070003T.jpg" /></a>
														<a href="javascript:showLargePic('/07/01/L/070004L.jpg', 'Christmas Worship Service')"><img src="/files/phot/07/01/T/070004T.jpg" /></a>
														<a href="javascript:showLargePic('/07/01/L/070005L.jpg', 'Lunch after Christmas Worship Service')"><img src="/files/phot/07/01/T/070005T.jpg" /></a>
													</div>
													<div id="p0702" class="hiddenList">
														<div  style="text-align:right">posted: Mar. 19, 2008</div>
														<a href="javascript:showLargePic('/07/02/L/PICT0002.jpg')"><img src="/files/phot/07/02/T/PICT0002.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0004.jpg')"><img src="/files/phot/07/02/T/PICT0004.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0006.jpg')"><img src="/files/phot/07/02/T/PICT0006.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0008.jpg')"><img src="/files/phot/07/02/T/PICT0008.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0012.jpg')"><img src="/files/phot/07/02/T/PICT0012.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0015.jpg')"><img src="/files/phot/07/02/T/PICT0015.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0021.jpg')"><img src="/files/phot/07/02/T/PICT0021.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0023.jpg')"><img src="/files/phot/07/02/T/PICT0023.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0030.jpg')"><img src="/files/phot/07/02/T/PICT0030.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0037.jpg')"><img src="/files/phot/07/02/T/PICT0037.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0038.jpg')"><img src="/files/phot/07/02/T/PICT0038.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0041.jpg')"><img src="/files/phot/07/02/T/PICT0041.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0042.jpg')"><img src="/files/phot/07/02/T/PICT0042.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0048.jpg')"><img src="/files/phot/07/02/T/PICT0048.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0050.jpg')"><img src="/files/phot/07/02/T/PICT0050.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0055.jpg')"><img src="/files/phot/07/02/T/PICT0055.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0059.jpg')"><img src="/files/phot/07/02/T/PICT0059.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0069.jpg')"><img src="/files/phot/07/02/T/PICT0069.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0072.jpg')"><img src="/files/phot/07/02/T/PICT0072.jpg" /></a>
														<a href="javascript:showLargePic('/07/02/L/PICT0101.jpg')"><img src="/files/phot/07/02/T/PICT0101.jpg" /></a>
													</div>
												</div>
											</td>
										</tr>									
									</table>
								</div>
							</div> 
							
							<div id="sideBar" class="content">
								<div id="sws" class="section colored">
									<div class="sectionInside colored">
										<div class="head notop"><a href="#" class="sectionTitle">Sunday Worship Service</a></div>
										<span class="info"><b>11 A.M</b></span><br/>
										<span class="info"><b>Humber UBF Church</b> (<a class="underline" href="/location.jsp" >Location</a>)
											<img src="/images/light.gif" /> </span><br/>
										<span class="info address">8 Norbrook Cres. Etobicoke</span><br/>
										<span class="info address">Ontario, M9V4P8</span><br/>
										<span class="info address">(416)746-7337</span>
									</div>
								</div> <!-- sws -->

								<div id="news" class="section">
									<div class="head"><a href="/news.jsp" class="sectionTitle">News</a></div>
										<ul>
											<li><span><a href="/news.jsp" >Welcome night report</a></span></li>
											<li><span><a href="/news.jsp" >Welcoming night will be on April 3.</a></span></li>
											<li><span><a href="/news.jsp" >Easter special worship service will be on March 23.</a></span></li>
										</ul>
								</div> <!-- news -->

								<div id="weeklyevents" class="section">
									<div class="head"><a href="#" class="sectionTitle">Weekly Events</a></div>
										<ul>
											<li><span>Sunday Worship Service: 11am on Sunday</span></li>
											<li><span>Leader's Bible Study : 8am on Saturday</span></li>
											<li><span>Young Disciples' Meeting: 6:30pm on Friday</span></li>
										</ul>
								</div> <!-- weeklyevents -->
								
								<div id="links" class="section">
									<div class="head"><a href="#" class="sectionTitle">Links</a></div>
										<ul>
											<li><span><a href="http://www.ubf.org" target="_new">UBF Headquarters</a></span></li>
											<li><span><a href="http://www.ubf.or.kr" target="_new">UBF Korea</a></span></li>
											<li><span><a href="http://www.ubftv.org" target="_new">UBF TV</a></span></li>
											<li><span><a href="http://www.chicagoubf.org" target="_new">Chicago UBF</a></span></li>
											<li><span><a href="http://www.humber.ca" target="_new">Humber College</a></span></li>
										</ul>
								</div> <!-- links -->

								<div id="othergroups">
									<span>We are a member of NAE and ECFA</span>
									<a href="http://www.nae.net"><img src="/images/nae_logo.gif"/></a>
									<a href="http://www.ecfa.net"><img src="/images/ECFA_s.jpg"  style="float:left;"/></a><span style="position:relative; top:15px; left:5px;">Evangelical Council for Financial Accountability</span>
								</div>

							</div> <!-- sideBar -->					
</div> <!-- mainContent -->
					</td>
				</tr> <!-- main body -->
				
				<tr>
					<td>
						<div id="keyverse">
							&#8220;By faith the people passed through the Red Sea as on dry land; but when the Egyptians tried to do so,
							they were drowned.&#8221; <i>(Heb 11:29)</i>
						</div>
					</td>
				</tr>
</table>	
		</div>		

		<div id="footer">
			<div id="footIntro">
				The University Bible Fellowship is an international evangelical student organization with emphasis on world mission.
			</div> 
			<div id="copyright">
				<span>Copyright ©</span><span id="copyrightYear">2008</span> <span>Humber UBF.</span>
			</div>
		</div> <!-- footer -->
</body>
</html>
