<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
	<head>
		<title>ASC Freedom</title>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<link rel="shortcut icon" href="./favicon.ico">
		<link href="stylesheets/stylesheet.css" rel="stylesheet" type="text/css">

		<script type="text/javascript" src="/scripts/jquery-1.4.2.min.js"></script>
		<script type="text/javascript" src="/scripts/jquery.media.js"></script>
		<script type="text/javascript" src="/scripts/jquery-latest.pack.js"></script>

		<script>
			$(document).ready(function() {
				$(".score_table:even").css( { "background-color" : "#ffdb6f", "font-size" : "14px" } );
				$(".score_table:odd").css( { "background-color" : "#ffffff", "font-size" : "14px" } );
				$(".gameMenu").css( { "font-family" : "Georgia, Times New Roman, Times, serif", "font-size" : "10pt", "font-weight" : "bold", "color" : "#ffffff", "text-decoration" : "none" } );
				$(".ageSelection").css( { "background-color" : "black" } );
				$(".player").css( { "font-family" : "Georgia, Times New Roman, Times, serif", "font-size" : "14pt", "font-weight" : "bold", "color" : "black", "text-decoration" : "none", "text-alignment" : "center" } );
				$(".header").css( { "font-family" : "Georgia, Times New Roman, Times, serif", "font-size" : "16pt", "font-weight" : "bold", "color" : "white", "background-color" : "black", "text-decoration" : "none", "text-alignment" : "center" } );

				// Select all the <a> tag with name equal to modal.

				$('a[name=modal]').click(function(e) {
					// Cancel the link behavior.

					e.preventDefault();

					// Get the <a> tag.

					var	id = $(this).attr('href');

					// Get the screen height and width.

					var	maskHeight = $(document).height();
 					var	maskWidth = $(window).width();

					// Set height and width to mask to fill up the whole screen.

					$('#mask').css({ 'width' : maskWidth, 'height' : maskHeight });

					// Transition effect

					$('#mask').fadeIn(1000);
					$('#mask').fadeTo("slow", 0.8);

					// Get the window height and width.

					var	winH = $(window).height();
					var	winW = $(window).width();

					// Set the popup window to center.

					$(id).css('top',  winH / 2 - $(id).height() / 2);
					$(id).css('left', winW / 2 - $(id).width() / 2);

					// Transition effect

					$(id).fadeIn(2000);
				});

				// If close button is clicked.

				$('.window .close').click(function(e) {
					// Cancel the link behavior.

					e.preventDefault();

					$('#mask').hide();
					$('.window').hide();
				});

				// If mask is clicked.

				$('#mask').click(function() {
					$(this).hide();
					$('.window').hide();
				});
			});
		</script>
	</head>

	<body>
		<div id="banner">
			<a href="/" style="color: black; text-decoration: none"><img src="images/asc_banner.gif" alt="">&nbsp;<img src="images/OCT4_5_08/oct_4_5_08.gif" alt=""></a>
		</div>
		<div id="left_nav">
			<table border="2" cellspacing="2" cellpadding="2">
				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php" class="navigation">Home</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php?id=coaches" class="navigation">Coaches</a>
					</td>
				</tr>

				<!--
				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php?id=teamProgram" class="navigation">Team Program</a>&nbsp;
					</td>
				</tr>
				-->

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php?id=games&year=u13" class="navigation">Games</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="WebCalendar" target="_blank" class="navigation">Calendar</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php?id=roster" class="navigation">Roster</a>
					</td>
				</tr>

				
				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="index.php?id=sponsors" class="navigation">Sponsors</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="http://www.ashburnsoccer.net" target="_blank" class="navigation">ASC</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="http://www.vysa.com" target="_blank" class="navigation">VYSA</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="http://www.wagsl.com/index.html" target="_blank" class="navigation">WAGS</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="guestbook" class="navigation">Guestbook&nbsp;&nbsp;&nbsp;</a>
					</td>
				</tr>

				<tr>
					<td>
						&nbsp;<img src="images/sm_soccer.gif">&nbsp;<a href="checkCookies.php" class="navigation">Login&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</a>
					</td>
				</tr>
			</table>

			<table width="100%">
				<tr>
					<td align="center">
						<a href="http://www.facebook.com/#!/pages/Ashburn-Freedom/133884473290050" target="_blank"><img src="/images/facebook.png" alt="Ashburn Freedom"></a>
					</td>
				</tr>

				<tr>
					<td align="center">
						<a href="http://www.twitter.com/ascfreedom" target="_blank"><img src="/images/twitter.png" alt="Ashburn Freedom"></a>
					</td>
				</tr>

				<tr>
					<td align="center">
						<a href="http://www.rockvillesoccer.com" target="_blank"><img src="/images/sterling-soccer.png" alt="Sterling Soccer"></a>
					</td>
				</tr>
			</table>
		</div>
 		<div id="content">
			<table border="1" cellspacing="0" cellpadding="0" bgcolor="#D8D8D8">
				<tr>
					<td valign="top">
						<table border="0" cellpadding="0" cellspacing="3">
							<tr align="center">
								<td>
									<script language="javascript" type="text/javascript"> 
										Tscroll_init(1)
									</script>
								</td>
							</tr>

							<tr align="center">
								<td>
									<img src=/images/U13/WAGSTournamentChamps-1.png align="center" height="518" width="700">
								</td>
							</tr>

							<tr>
								<td>
									&nbsp;
								</td>
							</tr>

							<tr>
								<td>
									The <span style="font-weight: bold; ">ASC Freedom</span>, a Premier Girls team from Ashburn, Virginia, is a team committed to
									excellence. We believe that the way to develop great players is by creating an environment where the players feel safe to
									experiment and think for themselves as soccer players. The coaches and parents are committed to letting the game be for the
									girls.<br />
									<br />
									Coach Chuck King at <a href="mailto:cking20140@aol.com">cking20140@aol.com</a> or Ron Arens (team manager) at
									<a href="mailto:rarens@stanleyworks.com">rarens@stanleyworks.com</a><br />
									<br />
								</td>
							</tr>

							
							<tr>
								<td>
									<table cellpadding="0" cellspacing="10" align="center">
										<tr>
											<!--
											<td>
												<table border="0" cellpadding="0" cellspacing="0" bgcolor="#D8D8D8">
													<tr>
														<td>
															<img src="images/layout/rectangle_top.gif" width="270" height="15">
														</td>
													</tr>

													<tr>
														<td background="images/layout/rectangle_middle.gif" width="270">
															<p class="left_art_head">
																<img src="images/gstar.gif">Rael Vodicka Memorial WAGS Tournament Champions
															</p>

															<p class="left_art_body">
																Congratulations to the ASC Freedom and the Division 1 teams below.<br />
																<br />
																<strong>&nbsp;&nbsp;&nbsp;&nbsp;Fall  2010:</strong>
																<a href="docs/WAGS Game Schedule-F2010_Freedom Only.xls">
																	Schedule and Colorsz
																</a>
																<br />
																<br />
																To access the WAGS Division web site, click here: <a href="http://www.wagsl.com/div_structures/index_E.html">WAGS Division Fall 2010</a><br />
																<br />
																ASC Freedom will be playing against the following teams:
																<ul>
																	<li>CHAN Revolution 97</li>
																	<li>LOUD 97G Red</li>
																	<li>MCLN MPS 97G Extreme Green</li>
																	<li>MSC Coyotes Green</li>
																	<li>MSC Coyotes White</li>
																	<li>PWSI Courage 97 Red</li>
																	<li>SAC United Premier</li>
																	<li>SYA Cardinals 97 Red</li>
																	<li>TSC Red Storm</li>
																</ul>
																<br />
															</p>
														</td>
													</tr>

													<tr>
														<td>
															<img src="images/layout/rectangle_bottom.gif" width="271" height="15">
														</td>
													</tr>
												</table>
											</td>
											-->

											<td>
												<table border="0" cellpadding="0" cellspacing="0" bgcolor="#D8D8D8">
													<tr>
														<td valign="bottom">
															<img src="images/layout/rectangle_top.gif" width="270" height="15">
														</td>
													</tr>

													<tr>
														<td background="images/layout/rectangle_middle.gif" width="270">
															<p class="left_art_head">
																<img src="images/gstar.gif">2010 VYSA State Cup
															</p>

															<table>
																<tr>
																	<td>
																		<img src="images/U12/medal.png">
																	</td>

																	<td class="left_art_body">
																		ASC Freedom is a finalist at the 2010 VYSA State Cup.<br />
																	</td>
																</tr>
															</table>

															<div align="center">
																CONGRATULATIONS<br />
																TO THE FREEDOM GIRLS<br />
																FOR A GREAT CHAMPIONSHIP!!!
															</div>

															<p class="left_art_body">
																<table class="left_art_body">
																	<tr>
																		<td colspan="2">
																			<strong>FINAL FOUR</strong>
																		</td>
																	</tr>

																	<tr>
																		<td colspan="2">
																			&nbsp;
																		</td>
																	</tr>

																	<tr>
																		<td>
																			<strong>Schedule:</strong>
																		</td>

																		<td>
																			 Sat. 5/22&ndash;23
																		</td>
																	</tr>

																	<tr>
																		<td valign="top">
																			<strong>Where:</strong>
																		</td>

																		<td valign="top">
																			12575 West Creek Parkway<br />
																			Richmond, VA 23238
																		</td>
																	</tr>
																</table>

																<ul>
																	<li>ASC Freedom 97G</li> 
																	<li>CHU United FC 97G Elite</li> 
																	<li>PWSI Courage 97 Red</li>
																	<li>VBTS Beach FC U12 Piranhas</li> 
																</ul>
																<br />
																<br />
															</p>
														</td>
													</tr>

													<tr>
														<td>
															<img src="images/layout/rectangle_bottom.gif" width="270" height="15">
														</td>
													</tr>
												</table>
											</td>

											<!--
											<td>
												<table border="0" cellpadding="0" cellspacing="0" bgcolor="#D8D8D8">
													<tr>
														<td>
															<img src="images/layout/rectangle_top.gif" width="270" height="15">
														</td>
													</tr>

													<tr>
														<td background="images/layout/rectangle_middle.gif" width="270">
															<p class="left_art_head">
																<img src="images/gstar.gif">ASC Freedom<br />
																U13 Division 1<br />
																Fall 2010 &ndash; WAGS
															</p>

															<p class="left_art_body">
																Congratulations to the ASC Freedom and the Division 1 teams below.<br />
																<br />
																<strong>&nbsp;&nbsp;&nbsp;&nbsp;Fall  2010:</strong>
																<a href="docs/WAGS Game Schedule-F2010_Freedom Only.xls">
																	Schedule and Colors
																</a>
																<br />
																<br />
																To access the WAGS Division web site, click here: <a href="http://www.wagsl.com/div_structures/index_E.html">WAGS Division Fall 2010</a><br />
																<br />
																ASC Freedom will be playing against the following teams:
																<ul>
																	<li>CHAN Revolution 97</li>
																	<li>LOUD 97G Red</li>
																	<li>MCLN MPS 97G Extreme Green</li>
																	<li>MSC Coyotes Green</li>
																	<li>MSC Coyotes White</li>
																	<li>PWSI Courage 97 Red</li>
																	<li>SAC United Premier</li>
																	<li>SYA Cardinals 97 Red</li>
																	<li>TSC Red Storm</li>
																</ul>
																<br />
															</p>
														</td>
													</tr>

													<tr>
														<td>
															<img src="images/layout/rectangle_bottom.gif" width="271" height="15">
														</td>
													</tr>
												</table>
											</td>
											-->
										</tr>
									</table>
								</td>
							</tr>
						</table>
					</td>
				</tr>
			</table>
		</div>
		<div id="right_nav">
			<table cellpadding="5" cellspacing="0" border="1" bordercolor="black">
				<tr bgcolor="white">
					<td valign="top">
						<img src="/images/dec.gif" height="75"><img src="/images/3.gif" height="50">
					</td>
				</tr>

				<tr valign="top">
					<td bordercolor="black" bgcolor="#FFCC33">
						<div align="center">
							<h3>
								<font size="3" face="Times New Roman, Times, serif">
									<strong>
										<span class="subtitle">
											&nbsp;U12&nbsp;Accomplishments
										</span>
									</strong>
								</font>
							</h3>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.vysa.com/schedules/Spring/21317625-br.html">
												VYSA State Cup - <br>
												U12 FINALISTS
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.atsc-va.org/schedules/2010/19036614.html">
												Arlington Spring Invitational - U12 CHAMPIONS Premier Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.gotsport.com/events/schedule.aspx?eventid=6632&FieldID=0&applicationID=527480&action=Go">
												2009 Bethesda Thanksgiving Tournament - U12 FINALISTS Potomac 11v11 Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
									<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.thundersoccerfest.com/schedules/2009/18219295.html">
												Thunder Soccer Fest Tournament - U12 CHAMPIONS
											</a>
										</font>
									</strong>
								</em>
							</p>

							<h3>
								<font size="3" face="Times New Roman, Times, serif">
									<strong>
										<span class="subtitle">
											&nbsp;U11&nbsp;Accomplishments
										</span>
									</strong>
								</font>
							</h3>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.gotsport.com/events/results.aspx?EventID=4429&Sex=Girls&Age=11">
												Columbia Invitational Tournament - U11 Finalists
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.gotsport.com/events/resultsgrid.aspx?EventID=4024&GroupID=53386">
												Bethesda Tournament - Potomac Division - U11 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.gotsport.com/events/resultsgrid.aspx?EventID=3075&GroupID=62972">
												WAGS Tournament - U11 Cup Finalists
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.augustcup.com/05_for_players_agegroup_schedule_results.php?year=2008&teamkey=20080623105142">
												August Cup - U11 Finalists
											</a>
										</font>
									</strong>
								</em>
							</p>

							<h3>
								<font size="3" face="Times New Roman, Times, serif">
									<strong>
										<span class="subtitle">
											&nbsp;U10&nbsp;Accomplishments
										</span>
									</strong>
								</font>
							</h3>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.futsalwire.com/index.php/central-america-news/71-central-and-north-america/442-usff-national-championship-final-results.html">
												U.S. FUTSAL 2008 National Championship - U10 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<table>
								<tr>
									<td>
										<img src="images/BeachSoccer.gif">
									</td>

									<td>
										<p>
											<em>
												<strong>
													<font size="3" face="Times New Roman, Times, serif">
														<a href="http://beach5sandsoccerseries.com/">
															Beach 5 Sand Soccer Tournament - U10 Champions
													</a>
													</font>
												</strong>
											</em>
										</p>
									</td>
								</tr>
							</table>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.soccertournament.com/Sched/index_E.html">
												The Virginian '08 Champions - Gold Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.gotsport.com/events/resultsgrid.aspx?EventID=1924&GroupID=41534">
												Jefferson Cup U10 Finalist - Championship Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.atsc-va.org/tournament/index_E.html">
												Arlington Spring Invitational U10 Champions - Premier Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://ezleagues.ezfacility.com/league.aspx?league_id=28233">
												National Indoor Soccer Championship - Regional Tournament U10 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.augustcup.com/05_for_players_agegroup_schedule_results.php?year=2007&age=U10&sex=G&submit=Get+schedules+and+scores">
												The OBGC 2007 Cup - U10 Finalist
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.augustcup.com/05_for_players_agegroup_schedule_results.php?year=2007&age=U10&sex=G&submit=Get+schedules+and+scores">
												The August 2007 Cup - U10 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<h3>
								<font size="3" face="Times New Roman, Times, serif">
									<strong>
										<span class="subtitle">
											&nbsp;U9 Accomplishments&nbsp;
										</span>
									</strong>
								</font>
							</h3>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.soccertournament.com/schedules/2007/5868077.html">
												The Virginian 2007 - U9 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.soccerservicesllc.com/msi_march_madness_2007/schedules.php3?a=9&s=Girls&d=Potomac">
												2007 MSI March Madness Tournament - U9 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<table>
								<tr>
									<td>
										<img src="images/TROPHIES/florida06.gif">
									</td>

									<td>
										<p>
											<em>
												<strong>
													<font size="3" face="Times New Roman, Times, serif">
														<a href="f_3v3Floridat.htm">
															World Soccer Championship 3v3- U9 Finalist
														</a>
													</font>
												</strong>
											</em>
										</p>
									</td>
								</tr>
							</table>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://ezleagues.ezfacility.com/league.aspx?league_id=15448">
												National Indoor Soccer Championship - Regional Tournament U9 Champions
											</a>
										</font>
									</strong>
								</em>
							</p>

							<p>
								<em>
									<strong>
										<font size="3" face="Times New Roman, Times, serif">
											<a href="http://www.herndonyouthsoccer.org/dullestournament/home/results_results.asp?menu_category=Home&link=Girls%20U9%20Premier">
												Dulles National Tournament U9 Champions - Premier Division
											</a>
										</font>
									</strong>
								</em>
							</p>

							<br />
						</div>
					</td>
				</tr>

				
				<tr>
					<td>
						<script language="javascript" type="text/javascript" src="http://www.vysa.com/news.js"></script>
					</td>
				</tr>
			</table>
		</div>
			</body>
</html>
