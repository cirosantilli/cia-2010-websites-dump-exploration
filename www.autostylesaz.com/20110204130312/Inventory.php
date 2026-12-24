<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>Vehicle Inventory</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<link rel='stylesheet' href='styles/styles.css' media='all'/>
<script type='text/javascript'></script>
</head>
<body>
<div id="maincontainer1">
  <div id="header">
  <ul>

<li>
      <a href="index.php">Home</a></li>
	
    <li>
      <a href="aboutus.php">Service Department</a></li>

	 <li class="currentpage">      <a href="Inventory.php">Inventory</a></li>
	 
	 <li>     <a href="form.php">Credit Application</a></li>
	
	

	   <li>
      <a href="contactus.php">Contact Us</a></li>
</ul>
  </div>
  <div id='container'>
<div style="width:800px; margin-left:auto; margin-right:auto;">

<div class='search'>
	<div class="listings-img" style="margin: 0px auto; width: 700px;">
	
	</div>

	<form action='/Inventory.php' method='get'>
	<table border='0' cellpadding='0' cellspacing='0'>
		<tr>
			<th width='120'><label for='category'>Category:</label></th>
			<th width='120'><label for='make'>Make:</label></th>
			<th width='120'><label for='model'>Model:</label></th>
			<th width='150'><label for='srt'>Sort Order:</label></th>
			<th width='90'><label for='p'>Per Page:</label></th>
			<th width='60'></th>
		</tr>
		<tr>
			<td>
				<select id='category' name='category' style='width:110px;'>
					<option value=''>[ Any Category ]</option>
					<option value='Luxury Car'>Luxury Car</option><option value='Makes'>Makes</option>				</select>
			</td>
			<td>
				<select id='make' name='make' style='width:110px;'>
					<option value=''>[ Any Make ]</option>
					<option value='Audi'>Audi</option><option value='BMW'>BMW</option><option value='Cadillac'>Cadillac</option><option value='Chrysler'>Chrysler</option><option value='Ford'>Ford</option><option value='Honda'>Honda</option><option value='Infiniti'>Infiniti</option>				</select>
			</td>
			<td>
				<input id='model' name='model' value='' style='width:106px;'/>
			</td>
			<td>
				<select id='srt' name='srt' style='width:140px;'>
					<option value='model_year DESC' >By Year (New to Old)</option>
					<option value='model_year ASC' >By Year (Old to New)</option>
					<option value='make ASC' selected='selected'>By Make (A to Z)</option>
					<option value='make DESC' >By Make (Z to A)</option>
					<option value='added DESC' >By Date (New to Old)</option>
					<option value='added ASC' >By Date (Old to New)</option>
					<option value='price DESC' >By Price (High to Low)</option>
					<option value='price ASC' >By Price (Low to High)</option>
				</select>
			</td>
			<td>
				<select id='p' name='p' style='width:80px;'>
					<option value='5' selected='selected'>5 Results</option><option value='10'>10 Results</option><option value='15'>15 Results</option><option value='20'>20 Results</option><option value='25'>25 Results</option><option value='30'>30 Results</option><option value='35'>35 Results</option><option value='40'>40 Results</option><option value='45'>45 Results</option><option value='50'>50 Results</option>				</select>
			</td>
			<td align='right'>
				<input type='submit' name='submit' value='Search'/>
			</td>
		</tr>
	</table>
	</form>

</div>

</div>


<div class='infobar' style='padding-bottom:20px;margin:0px auto; width:800px;text-indent:5px;'>

	There are <strong>13</strong> listings in inventory.&nbsp;&nbsp;
	(Last updated: 09/06/2010 at
	1:38 pm)

	<div class='right'>
		
	</div>

</div>


<div style="width:800px; margin-left:auto; margin-right:auto;background-color:#ffffff;">
<form action='compare.php' method='get'>

<div class='listing '><div class='photo'><a href='show.php?id=3&amp;p=5&amp;page=1&amp;srt=make ASC'><img class='none' src='thumbs/128363212465420.jpg' alt=''/></a></div><div class='info'><a href='show.php?id=3&amp;p=5&amp;page=1&amp;srt=make ASC'><strong>2004 Audi A4</strong></a>&nbsp;&nbsp;(76,000 Miles)<br/>Stock Number: AS1778<br/></div><div class='description'>Autostyles where you get the best cars. The lowest prices and no hassle period!

 We ... <a href='show.php?id=3&amp;p=5&amp;page=1&amp;srt=make ASC'>More Details</a></div><div class='price'><strong>$11,995</strong><br/><strong>Available</strong><br/>Available</div><div class='compare'><input class='check' type='checkbox' name='cmp3' value='1'/> Compare</div></div><div class='listing alt'><div class='photo'><a href='show.php?id=4&amp;p=5&amp;page=1&amp;srt=make ASC'><img class='none' src='thumbs/128363328374490.jpg' alt=''/></a></div><div class='info'><a href='show.php?id=4&amp;p=5&amp;page=1&amp;srt=make ASC'><strong>2007 BMW X5</strong></a>&nbsp;&nbsp;(36,830 Miles)<br/>Stock Number: AS1791<br/>Transmission: Automatic<br/></div><div class='description'>One Owner NONE SMKER Like new 2007 BMW X5. loaded and fully equipped Maney option ... <a href='show.php?id=4&amp;p=5&amp;page=1&amp;srt=make ASC'>More Details</a></div><div class='price'><strong>$33,995</strong><br/><strong>Available</strong><br/>Pre-Owned</div><div class='compare'><input class='check' type='checkbox' name='cmp4' value='1'/> Compare</div></div><div class='listing '><div class='photo'><a href='show.php?id=5&amp;p=5&amp;page=1&amp;srt=make ASC'><img class='none' src='thumbs/128371715985661.jpg' alt=''/></a></div><div class='info'><a href='show.php?id=5&amp;p=5&amp;page=1&amp;srt=make ASC'><strong>2007 BMW Z4 3.0si Roadster</strong></a>&nbsp;&nbsp;(82,300 Miles)<br/>Stock Number: AS1853<br/>Transmission: Automatic<br/></div><div class='description'>LIKE NEW 2007 Z4 3.0SI. Had all scheduled maintenance, and rides like a dream with ... <a href='show.php?id=5&amp;p=5&amp;page=1&amp;srt=make ASC'>More Details</a></div><div class='price'><strong>$18,995</strong><br/><strong>Available</strong><br/>Available</div><div class='compare'><input class='check' type='checkbox' name='cmp5' value='1'/> Compare</div></div><div class='listing alt'><div class='photo'><a href='show.php?id=6&amp;p=5&amp;page=1&amp;srt=make ASC'><img class='none' src='thumbs/128379369653863.jpg' alt=''/></a></div><div class='info'><a href='show.php?id=6&amp;p=5&amp;page=1&amp;srt=make ASC'><strong>2005 Cadillac ESCALADE ESV</strong></a>&nbsp;&nbsp;(108,500 Miles)<br/>Stock Number: AS1834<br/>Transmission: Tiptronic<br/></div><div class='description'>LIKE NEW, NONE SMOKER 2005 CADILLAC ESCALADE ESV AWD V8 LOADED, PLATINUM EDITION. This is ... <a href='show.php?id=6&amp;p=5&amp;page=1&amp;srt=make ASC'>More Details</a></div><div class='price'><strong>$19,995</strong><br/><strong>Available</strong><br/>Available</div><div class='compare'><input class='check' type='checkbox' name='cmp6' value='1'/> Compare</div></div><div class='listing '><div class='photo'><a href='show.php?id=7&amp;p=5&amp;page=1&amp;srt=make ASC'><img class='none' src='thumbs/128379447812495.jpg' alt=''/></a></div><div class='info'><a href='show.php?id=7&amp;p=5&amp;page=1&amp;srt=make ASC'><strong>2007 Chrysler PACIFICA</strong></a>&nbsp;&nbsp;(58,000 Miles)<br/>Stock Number: AS1739<br/>Transmission: Tiptronic<br/></div><div class='description'>2007 Chrysler Pacifica Touring Edition 2WD.Absolutley Beautiful inside and out, Loaded and Equipped with many ... <a href='show.php?id=7&amp;p=5&amp;page=1&amp;srt=make ASC'>More Details</a></div><div class='price'><strong>$12,995</strong><br/><strong>Available</strong><br/>Available</div><div class='compare'><input class='check' type='checkbox' name='cmp7' value='1'/> Compare</div></div><div class='infobar' style="margin:0px auto; width:800px;text-indent:5px;">

	To compare listings check up to <strong>3</strong> checkboxes above and click the <strong>Compare</strong> button.


	<div class='right' style="padding:0;">
	  <input class='compare' type='submit' value='Compare'/>
</div>
</div>

</form>



<div class='pages' style="margin:0px auto; width:800px;text-indent:5px;">

	Page 1 of 3&nbsp;&nbsp;(13 Listings)

		<div class='links'>
		<a class='current' href='/Inventory.php?page=1&amp;p=5&amp;srt=make ASC'>1</a> <a  href='/Inventory.php?page=2&amp;p=5&amp;srt=make ASC'>2</a> <a  href='/Inventory.php?page=3&amp;p=5&amp;srt=make ASC'>3</a> &nbsp;<a href='/Inventory.php?page=2&amp;p=5&amp;srt=make ASC'>Next</a>	</div>
	</div>

<div class="clear">&nbsp;</div>
  </div>

  <div id="footer">
       <div id="footermenu1">
<br />
 	<p align="right">Designed by<a href="http://zeustek.com" title="affordable seo company">zeustek</a></p>
</div>

  </div>
</div>
</body>
</html>
