<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<link href="css/all.css" type="text/css" rel="stylesheet" />
<!--[if lt IE 7]><link rel="stylesheet" type="text/css" href="css/ie6.css" media="screen"/><![endif]-->
<!--[if IE]><link rel="stylesheet" type="text/css" href="css/lt7.css" media="screen"/><![endif]-->
<link href="http://www.world-airport-transfer.com/config/ui.datepicker.css" type="text/css" rel="stylesheet" />
<link href="http://www.world-airport-transfer.com/css/general.css" type="text/css" rel="stylesheet" />
<script language='javascript' type='text/javascript' src='http://www.world-airport-transfer.com/config/jquery-1.3.2.js'></script>
<script language='javascript' type='text/javascript' src='http://www.world-airport-transfer.com/config/ui.core.js'></script>
<script language='javascript' type='text/javascript' src='http://www.world-airport-transfer.com/config/ui.datepicker.js'></script>
<script language='javascript' type='text/javascript' src='http://www.world-airport-transfer.com/config/general.js'></script>
<script src="http://www.world-airport-transfer.com/config/bubbletip/jQuery.bubbletip-1.0.6.js" type="text/javascript"></script>
<link href="http://www.world-airport-transfer.com/css/bubbletip.css" rel="stylesheet" type="text/css" />
<!--[if IE]>
<link href="http://www.world-airport-transfer.com/css/bubbletip-IE.css" rel="stylesheet" type="text/css" />
<![endif]-->
<script type="text/javascript">

  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-8039965-1']);
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

</script><title>World airport transfer : Contact us</title>
<script language="javascript">
function validateContact()
{
	var frm = document.frm_taLogin;
	
	if(frm.name.value=="")
	{
		alert('Please provide us your name.');
	}
	else if(frm.email.value=="")
	{
		alert('Please provide us your email.');
	}
	else if (echeck(frm.email.value)==false)
	{
		alert('Please provide us a valid email.');
	}
	else if(frm.subject.value=="")
	{
		alert('Please select a subject.');
	}
	else if(frm.message.value=="")
	{
		alert('This is a required field.');
	}
	else
	{
		frm.submit();
	}	
}

function showfields(idselected)
{
	document.getElementById('trow1').style.display = 'none';	
	document.getElementById('trow2').style.display = 'none';	
	document.getElementById('trow3').style.display = 'none';	
	
	if((idselected==1)||(idselected==2))
	{
		document.getElementById('trow1').style.display = '';	
		document.getElementById('trow2').style.display = 'none';	
		document.getElementById('trow3').style.display = 'none';
	}
	
	if(idselected==3)
	{
		document.getElementById('trow1').style.display = 'none';	
		document.getElementById('trow2').style.display = '';	
		document.getElementById('trow3').style.display = 'none';
	}
	
	if((idselected==4)||(idselected==5)||(idselected==6))
	{
		document.getElementById('trow1').style.display = 'none';	
		document.getElementById('trow2').style.display = 'none';	
		document.getElementById('trow3').style.display = '';
	}
}
</script>
</head>
<body>
	<div id="wrapper">
		<div id="main">
			<div class="logo"><a href="http://www.world-airport-transfer.com/index.php" title="Book all your ground transportation needs, airport transfers, airport shuttle and shore transfers with World-Airport-Transfer.com">WorldAirportTransfer.com</a></div>			<div id="container">
					
					
					<div class="divContainer">
                        <div class="divTop">&nbsp;</div>
                        <div class="divTitle">&nbsp;&nbsp;&nbsp;Contact us</div>
                        <div class="divBody">
                        
                        
                        <div class="transferBox">
                            <div class="transferBoxInsideContainer">
                              <p>Do you have questions about Reservations and Bookings? Our <a href="faq.php" class="linkB12Orange">FAQ</a> section may answer some of your questions. Interested in a Partnership? Please click <a href="partners.php" class="linkB12Orange">here</a>. Would you like to check the status of your bookings? Please log in with your email and password in the form below. </p>
                              
                            </div>
                            <div style="clear:both;"></div>
                        </div>
                        
                        
                        
                        
                        <div class="transferBox">
                            <div class="transferBoxInsideContainer">
                              <p class="B18Orange">Check the status of your booking</p>
                              <table width="400" border="0" cellspacing="0" cellpadding="5" align="center">
                          <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                          </tr>
                          <form name="frm_booking" method="post" action="status.php">
                          <tr>
                            <td width="120">Email Address</td>
                            <td width="260"><label>
                              <input type="text" name="email" id="textfield" />
                            </label></td>
                          </tr>
                          <tr>
                            <td>Booking Reference</td>
                            <td><input type="text" name="reference" id="textfield2" /></td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td>
                              <input type="submit" name="button" id="button" value="Submit" class="btn" />
                            </td>
                          </tr>
                          </form>
                          <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                          </tr>
                        </table>
                            </div>
                            <div style="clear:both;"></div>
                        </div>
                        
                         <div class="transferBox">
                            <div class="transferBoxInsideContainer">
                              <p>If you have more questions about our services, please call or email us and we will do our best to answer you. You can also check our <a href="terms-and-conditions.php" class="linkB12Orange">Terms and Services</a> for details on bookings.</p>
                              <p><strong>Phone</strong><br />
                                San Francisco: + 1 415 992 5625<br />
                                London: +44 20 3239 8425<br />
                                Hong Kong: +852 8127 7525<br />
                                Paris: +33 9 7044 5290<br />
                                Sydney: +61 2 8003 4300<br />
                                Rome: +39 06 9727 1716<br />
                                <strong>Fax</strong> 
                                +33 1 72 70 35 58<br />
                                <br /> </p>
                            </div>
                         </div>      
                        <a name="formcontact"></a>
                                                <div class="transferBox">
                            <div class="transferBoxInsideContainer">
                              <table width="600" border="0" cellspacing="0" cellpadding="5" align="left">

                                <form name="frm_taLogin" method="post" action="/contact-us.php">
                                  <tr>
                                    <td colspan="2"><strong>To email us please fill out the form below. We will contact you shortly.</strong></td>
                                  </tr>
                                  <tr>
                                    <td width="94" align="left" nowrap="nowrap">Full name:</td>
                                    <td width="486"><label>
                                      <input type="text" name="name" id="name"/>
                                    </label></td>
                                  </tr>
                                  <tr>
                                    <td align="left">Email address:</td>
                                    <td><input type="text" name="email" id="email" /></td>
                                  </tr>
                                  <tr>
                                    <td align="left">Subject: </td>
                                    <td>
                                    <select name="subject" id="subject" onchange="showfields(this.value)">
                                    	<option value="">Select subject</option>
                                        <option value="1">Airport transfer information request</option>
                                        <option value="2">Special request / Price quote</option>
                                        <option value="4">Booking cancellation</option>
                                        <option value="5">Booking modification</option>
                                        <option value="6">Voucher not received</option>
                                        <option value="7">Become a distributor</option>
                                        <option value="8">Become a supplier</option>
                                        <option value="9">Links exchange</option>
                                        <option value="11"  >Feedback</option>
                                        <option value="10">Others</option>
                                    </select>
                                    </td>
                                  </tr>
                                  
                                                                    <tbody id="trow1" style="display:none;">
                                  	  <tr>
                                        <td align="left">Destination: </td>
                                        <td>
                                        <select name="destination" id="destination">
										<option value="A Coruna">A Coruna</option><option value="Abu Dhabi">Abu Dhabi</option><option value="Acapulco">Acapulco</option><option value="Adelaide">Adelaide</option><option value="Ajaccio">Ajaccio</option><option value="Alexandria">Alexandria</option><option value="Alghero">Alghero</option><option value="Alice Springs">Alice Springs</option><option value="Almaty">Almaty</option><option value="Almeria">Almeria</option><option value="Ambanja">Ambanja</option><option value="Amman">Amman</option><option value="Amsterdam">Amsterdam</option><option value="Angeles">Angeles</option><option value="Antalya">Antalya</option><option value="Antananarivo">Antananarivo</option><option value="Aqaba">Aqaba</option><option value="Argostoli">Argostoli</option><option value="Arusha">Arusha</option><option value="Astana">Astana</option><option value="Asuncion">Asuncion</option><option value="Aswan">Aswan</option><option value="Athens">Athens</option><option value="Austin">Austin</option><option value="Avalon">Avalon</option><option value="Ayers Rock">Ayers Rock</option><option value="Baguio">Baguio</option><option value="Baku">Baku</option><option value="Bali">Bali</option><option value="Baltimore">Baltimore</option><option value="Bandar Seri Begawan">Bandar Seri Begawan</option><option value="Bangalore">Bangalore</option><option value="Bangkok">Bangkok</option><option value="Barcelona">Barcelona</option><option value="Bari">Bari</option><option value="Bariloche">Bariloche</option><option value="Bastia">Bastia</option><option value="Beijing">Beijing</option><option value="Belo Horizonte">Belo Horizonte</option><option value="Bergamo">Bergamo</option><option value="Berlin">Berlin</option><option value="Birmingham">Birmingham</option><option value="Bodrum">Bodrum</option><option value="Bogota">Bogota</option><option value="Bologna">Bologna</option><option value="Bordeaux">Bordeaux</option><option value="Boston">Boston</option><option value="Bratislava">Bratislava</option><option value="Bremen">Bremen</option><option value="Brindisi">Brindisi</option><option value="Brisbane">Brisbane</option><option value="Brussels">Brussels</option><option value="Bucharest">Bucharest</option><option value="Budapest">Budapest</option><option value="Buenos Aires">Buenos Aires</option><option value="Burbank">Burbank</option><option value="Burgas">Burgas</option><option value="Cagayan de Oro">Cagayan de Oro</option><option value="Cagliari">Cagliari</option><option value="Cairns">Cairns</option><option value="Cairo">Cairo</option><option value="Calvi">Calvi</option><option value="Canberra">Canberra</option><option value="Cancun">Cancun</option><option value="Cannes">Cannes</option><option value="Cape Town">Cape Town</option><option value="Casablanca">Casablanca</option><option value="Catania">Catania</option><option value="Cebu">Cebu</option><option value="Chambery">Chambery</option><option value="Chania">Chania</option><option value="Charleroi">Charleroi</option><option value="Chennai">Chennai</option><option value="Chiang Mai">Chiang Mai</option><option value="Chiang Rai">Chiang Rai</option><option value="Chicago">Chicago</option><option value="Cochabamba">Cochabamba</option><option value="Cologne">Cologne</option><option value="Colombo">Colombo</option><option value="Colonia del Sacramento">Colonia del Sacramento</option><option value="Coober Pedy">Coober Pedy</option><option value="Copenhagen">Copenhagen</option><option value="Corfu">Corfu</option><option value="Corvo Island">Corvo Island</option><option value="Costa Blanca">Costa Blanca</option><option value="Costa de la Luz">Costa de la Luz</option><option value="Cozumel">Cozumel</option><option value="Cuenca">Cuenca</option><option value="Da Nang">Da Nang</option><option value="Dalaman">Dalaman</option><option value="Dallas">Dallas</option><option value="Dar Es Salaam">Dar Es Salaam</option><option value="Darwin">Darwin</option><option value="Davao">Davao</option><option value="David">David</option><option value="Denver">Denver</option><option value="Devonport">Devonport</option><option value="Djerba">Djerba</option><option value="Doha">Doha</option><option value="Dortmund">Dortmund</option><option value="Dresden">Dresden</option><option value="Dubai">Dubai</option><option value="Dublin">Dublin</option><option value="Dubrovnik">Dubrovnik</option><option value="Durban">Durban</option><option value="Durham">Durham</option><option value="Dusseldorf">Dusseldorf</option><option value="El Calafate">El Calafate</option><option value="Enfidha">Enfidha</option><option value="Erfurt">Erfurt</option><option value="Ermoupoli">Ermoupoli</option><option value="Faro">Faro</option><option value="Figari">Figari</option><option value="Florence">Florence</option><option value="Flores">Flores</option><option value="Flores Island">Flores Island</option><option value="Fort Lauderdale">Fort Lauderdale</option><option value="Fortaleza">Fortaleza</option><option value="Foz do Iguacu">Foz do Iguacu</option><option value="Frankfurt">Frankfurt</option><option value="Fuerteventura">Fuerteventura</option><option value="Galapagos Islands">Galapagos Islands</option><option value="General Santos">General Santos</option><option value="Geneva">Geneva</option><option value="Genoa">Genoa</option><option value="Girona">Girona</option><option value="Gold Coast">Gold Coast</option><option value="Graciosa Island">Graciosa Island</option><option value="Gran Canaria">Gran Canaria</option><option value="Grenoble">Grenoble</option><option value="Guadalajara">Guadalajara</option><option value="Guadeloupe">Guadeloupe</option><option value="Guangzhou">Guangzhou</option><option value="Guatemala">Guatemala</option><option value="Guayaquil">Guayaquil</option><option value="Guilin">Guilin</option><option value="Hamburg">Hamburg</option><option value="Hangzhou">Hangzhou</option><option value="Hannover">Hannover</option><option value="Hanoi">Hanoi</option><option value="Harwich">Harwich</option><option value="Hayden">Hayden</option><option value="Helsinki">Helsinki</option><option value="Heraklion">Heraklion</option><option value="Ho Chi Minh">Ho Chi Minh</option><option value="Hobart">Hobart</option><option value="Hong Kong">Hong Kong</option><option value="Honolulu">Honolulu</option><option value="Horta">Horta</option><option value="Houston">Houston</option><option value="Huatulco">Huatulco</option><option value="Hue">Hue</option><option value="Hurghada">Hurghada</option><option value="Hyderabad">Hyderabad</option><option value="Ibiza">Ibiza</option><option value="Iguazu">Iguazu</option><option value="Islip">Islip</option><option value="Istanbul">Istanbul</option><option value="Ixtapa">Ixtapa</option><option value="Izmir">Izmir</option><option value="Jakarta">Jakarta</option><option value="Joao Pessoa">Joao Pessoa</option><option value="Johannesburg">Johannesburg</option><option value="Kansas City">Kansas City</option><option value="Kaohsiung">Kaohsiung</option><option value="Kasane">Kasane</option><option value="Kauai">Kauai</option><option value="Khajuraho">Khajuraho</option><option value="Kiev">Kiev</option><option value="Kochi">Kochi</option><option value="Koh Samui">Koh Samui</option><option value="Kolkata">Kolkata</option><option value="Kona">Kona</option><option value="Kota Kinabalu">Kota Kinabalu</option><option value="Krabi">Krabi</option><option value="Krakow">Krakow</option><option value="Krk">Krk</option><option value="Kuala Lumpur">Kuala Lumpur</option><option value="Kuala Terengganu">Kuala Terengganu</option><option value="Kuantan">Kuantan</option><option value="Kuching">Kuching</option><option value="La Paz">La Paz</option><option value="La Romana">La Romana</option><option value="Langkawi">Langkawi</option><option value="Lanzarote">Lanzarote</option><option value="Larnaca">Larnaca</option><option value="Las Vegas">Las Vegas</option><option value="Launceston">Launceston</option><option value="Lefkada">Lefkada</option><option value="Leipzig">Leipzig</option><option value="Liberia">Liberia</option><option value="Lima">Lima</option><option value="Limassol">Limassol</option><option value="Lisbon">Lisbon</option><option value="Liverpool">Liverpool</option><option value="Livingstone">Livingstone</option><option value="Livorno">Livorno</option><option value="Ljubljana">Ljubljana</option><option value="Lombok">Lombok</option><option value="London">London</option><option value="Long Beach">Long Beach</option><option value="Los Angeles">Los Angeles</option><option value="Los Cabos">Los Cabos</option><option value="Luxembourg">Luxembourg</option><option value="Luxor">Luxor</option><option value="Lyon">Lyon</option><option value="Macau">Macau</option><option value="Maceio">Maceio</option><option value="Madrid">Madrid</option><option value="Mae Hong Son">Mae Hong Son</option><option value="Majorca">Majorca</option><option value="Malaga">Malaga</option><option value="Malta">Malta</option><option value="Managua">Managua</option><option value="Manaus">Manaus</option><option value="Manchester">Manchester</option><option value="Manila">Manila</option><option value="Marie Galante">Marie Galante</option><option value="Maroochydore">Maroochydore</option><option value="Marrakech">Marrakech</option><option value="Marseille">Marseille</option><option value="Martinique">Martinique</option><option value="Maui">Maui</option><option value="Melbourne">Melbourne</option><option value="Mendoza">Mendoza</option><option value="Menorca">Menorca</option><option value="Merida">Merida</option><option value="Mexico City">Mexico City</option><option value="Miami">Miami</option><option value="Milan">Milan</option><option value="Milwaukee">Milwaukee</option><option value="Minneapolis - Saint Paul">Minneapolis - Saint Paul</option><option value="Mombasa">Mombasa</option><option value="Monastir">Monastir</option><option value="Montego Bay">Montego Bay</option><option value="Monterrey">Monterrey</option><option value="Montevideo">Montevideo</option><option value="Montreal">Montreal</option><option value="Moorea">Moorea</option><option value="Moscow">Moscow</option><option value="Mumbai">Mumbai</option><option value="Munich">Munich</option><option value="Murcia">Murcia</option><option value="Muscat">Muscat</option><option value="Mykonos">Mykonos</option><option value="Nadi">Nadi</option><option value="Nagoya">Nagoya</option><option value="Nairobi">Nairobi</option><option value="Nanjing">Nanjing</option><option value="Naples">Naples</option><option value="Nassau">Nassau</option><option value="Natal">Natal</option><option value="Naxos">Naxos</option><option value="New Delhi">New Delhi</option><option value="New Orleans">New Orleans</option><option value="New York">New York</option><option value="Nha Trang">Nha Trang</option><option value="Nice">Nice</option><option value="Nosy Be">Nosy Be</option><option value="Noumea">Noumea</option><option value="Nuremberg">Nuremberg</option><option value="Oakland">Oakland</option><option value="Oaxaca">Oaxaca</option><option value="Olbia">Olbia</option><option value="Ontario">Ontario</option><option value="Orange County">Orange County</option><option value="Oranjestad">Oranjestad</option><option value="Orlando">Orlando</option><option value="Osaka">Osaka</option><option value="Paderborn">Paderborn</option><option value="Palermo">Palermo</option><option value="Panama City">Panama City</option><option value="Papeete">Papeete</option><option value="Paphos">Paphos</option><option value="Paris">Paris</option><option value="Paros">Paros</option><option value="Penang">Penang</option><option value="Perth">Perth</option><option value="Philadelphia">Philadelphia</option><option value="Phnom Penh">Phnom Penh</option><option value="Phoenix">Phoenix</option><option value="Phuket">Phuket</option><option value="Pico Island">Pico Island</option><option value="Pisa">Pisa</option><option value="Pittsburgh">Pittsburgh</option><option value="Plovdiv">Plovdiv</option><option value="Ponta Delgada">Ponta Delgada</option><option value="Port Elizabeth">Port Elizabeth</option><option value="Porto">Porto</option><option value="Porto Torres">Porto Torres</option><option value="Prague">Prague</option><option value="Preveza">Preveza</option><option value="Proserpine">Proserpine</option><option value="Puerto Madryn">Puerto Madryn</option><option value="Puerto Plata">Puerto Plata</option><option value="Puerto Vallarta">Puerto Vallarta</option><option value="Pula">Pula</option><option value="Punta Cana">Punta Cana</option><option value="Punta del Este">Punta del Este</option><option value="Qingdao">Qingdao</option><option value="Quito">Quito</option><option value="Rayong">Rayong</option><option value="Recife">Recife</option><option value="Reykjavik">Reykjavik</option><option value="Rhodes">Rhodes</option><option value="Rimini">Rimini</option><option value="Rio de Janeiro">Rio de Janeiro</option><option value="Rockhampton">Rockhampton</option><option value="Rome">Rome</option><option value="Saarbrucken">Saarbrucken</option><option value="Sacramento">Sacramento</option><option value="Saint Denis">Saint Denis</option><option value="Saint Petersburg">Saint Petersburg</option><option value="Saint Pierre">Saint Pierre</option><option value="Salalah">Salalah</option><option value="Salta">Salta</option><option value="Salvador">Salvador</option><option value="Salzburg">Salzburg</option><option value="Samana">Samana</option><option value="Samos">Samos</option><option value="San Diego">San Diego</option><option value="San Francisco">San Francisco</option><option value="San Jose">San Jose</option><option value="San Salvador">San Salvador</option><option value="Santa Cruz">Santa Cruz</option><option value="Santa Maria">Santa Maria</option><option value="Santiago">Santiago</option><option value="Santiago de Compostela">Santiago de Compostela</option><option value="Santiago Dominican Republic">Santiago Dominican Republic</option><option value="Santo Domingo">Santo Domingo</option><option value="Santorini">Santorini</option><option value="Sao Jorge Island">Sao Jorge Island</option><option value="Sao Paulo">Sao Paulo</option><option value="Sarlat">Sarlat</option><option value="Savona">Savona</option><option value="Seattle">Seattle</option><option value="Seoul">Seoul</option><option value="Seville">Seville</option><option value="Shanghai">Shanghai</option><option value="Sharjah">Sharjah</option><option value="Sharm El Sheikh">Sharm El Sheikh</option><option value="Shenzhen">Shenzhen</option><option value="Siem Reap">Siem Reap</option><option value="Singapore">Singapore</option><option value="Sofia">Sofia</option><option value="Split">Split</option><option value="St Georges">St Georges</option><option value="St John">St John</option><option value="Stuttgart">Stuttgart</option><option value="Sucre">Sucre</option><option value="Surabaya">Surabaya</option><option value="Sydney">Sydney</option><option value="Taipei">Taipei</option><option value="Tallinn">Tallinn</option><option value="Tampa">Tampa</option><option value="Tel Aviv">Tel Aviv</option><option value="Tenerife">Tenerife</option><option value="Terceira">Terceira</option><option value="Thessaloniki">Thessaloniki</option><option value="Tianjin">Tianjin</option><option value="Tokyo">Tokyo</option><option value="Toronto">Toronto</option><option value="Tortola">Tortola</option><option value="Toulouse">Toulouse</option><option value="Townsville">Townsville</option><option value="Tunis">Tunis</option><option value="Turin">Turin</option><option value="Ushuaia">Ushuaia</option><option value="Valparaiso">Valparaiso</option><option value="Vancouver">Vancouver</option><option value="Varanasi">Varanasi</option><option value="Varna">Varna</option><option value="Vathy">Vathy</option><option value="Venice">Venice</option><option value="Veracruz">Veracruz</option><option value="Victoria Falls">Victoria Falls</option><option value="Vienna">Vienna</option><option value="Vigo">Vigo</option><option value="Vilnius">Vilnius</option><option value="Virgin Gorda">Virgin Gorda</option><option value="Warsaw">Warsaw</option><option value="Washington DC">Washington DC</option><option value="West Palm Beach">West Palm Beach</option><option value="Xiamen">Xiamen</option><option value="Xian">Xian</option><option value="Yogyakarta">Yogyakarta</option><option value="Zagreb">Zagreb</option><option value="Zakynthos">Zakynthos</option><option value="Zanzibar">Zanzibar</option><option value="Zhuhai">Zhuhai</option><option value="Zurich">Zurich</option>                                        </select>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td align="left">Date of arrival: </td>
                                        <td>
                                        
                                        <select name="montharr">
                                        <option value=""></option>
                                        <option value="January" > January </option><option value="February" > February </option><option value="March" > March </option><option value="April" > April </option><option value="May" > May </option><option value="June" > June </option><option value="July" > July </option><option value="August" > August </option><option value="September" > September </option><option value="October" > October </option><option value="November" > November </option><option value="December" selected> December </option>                                          </select>
                                      <select name="dayarr">
                                        <option value="1" >1</option><option value="2" >2</option><option value="3" >3</option><option value="4" >4</option><option value="5" >5</option><option value="6" >6</option><option value="7" >7</option><option value="8" >8</option><option value="9" >9</option><option value="10" >10</option><option value="11" >11</option><option value="12" >12</option><option value="13" >13</option><option value="14" >14</option><option value="15" >15</option><option value="16" >16</option><option value="17" >17</option><option value="18" >18</option><option value="19" selected>19</option><option value="20" >20</option><option value="21" >21</option><option value="22" >22</option><option value="23" >23</option><option value="24" >24</option><option value="25" >25</option><option value="26" >26</option><option value="27" >27</option><option value="28" >28</option><option value="29" >29</option><option value="30" >30</option><option value="31" >31</option>                                      </select>
                                      <select name="yeararr" onChange="validate_date()" >
                                        <option value="2010" >2010</option><option value="2011" >2011</option><option value="2012" >2012</option><option value="2013" >2013</option><option value="2014" >2014</option>                                      </select>
                                        
                                        </td>
                                      </tr>
                                      <tr>
                                        <td align="left">Date of departure: </td>
                                        <td>
                                        
                                        <select name="monthdep" id="monthdep">
                                            <option value=""></option>
                                            <option value="January" > January </option><option value="February" > February </option><option value="March" > March </option><option value="April" > April </option><option value="May" > May </option><option value="June" > June </option><option value="July" > July </option><option value="August" > August </option><option value="September" > September </option><option value="October" > October </option><option value="November" > November </option><option value="December" selected> December </option>                                          </select>
                                          <select name="daydep" id="daydep">
                                            <option value="1" >1</option><option value="2" >2</option><option value="3" >3</option><option value="4" >4</option><option value="5" >5</option><option value="6" >6</option><option value="7" >7</option><option value="8" >8</option><option value="9" >9</option><option value="10" >10</option><option value="11" >11</option><option value="12" >12</option><option value="13" >13</option><option value="14" >14</option><option value="15" >15</option><option value="16" >16</option><option value="17" >17</option><option value="18" >18</option><option value="19" selected>19</option><option value="20" >20</option><option value="21" >21</option><option value="22" >22</option><option value="23" >23</option><option value="24" >24</option><option value="25" >25</option><option value="26" >26</option><option value="27" >27</option><option value="28" >28</option><option value="29" >29</option><option value="30" >30</option><option value="31" >31</option>                                          </select>
                                          <select name="yeardep" id="yeardep" onchange="validate_date2()">
                                            <option value="2010" >2010</option><option value="2011" >2011</option><option value="2012" >2012</option><option value="2013" >2013</option><option value="2014" >2014</option>                                          </select>
                                        
                                        </td>
                                      </tr>
                                      <tr>
                                        <td align="left">Number of persons: </td>
                                        <td>
                                          <input type="text" name="persons" id="persons" size="5" />
                                      </td>
                                      </tr>
                                      <tr>
                                        <td align="left">Pickup requirements: </td>
                                        <td><textarea name="requirements" id="requirements" cols="50" rows="5"></textarea></td>
                                      </tr>
                                  </tbody>
                                                                    
                                                                     <tbody  id="trow2" style="display:none;">
                                  	  <tr>
                                        <td align="left" colspan="2">You can acces to your booking status any time at : <a href="http://www.world-airport-transfer.com/prestatus.php">http://www.world-airport-transfer.com/prestatus.php</a>  </td>
                                      </tr>
                                  </tbody>
                                                                    
                                                                    <tbody  id="trow3" style="display:none;">
                                  	  <tr>
                                        <td align="left">Booking reference: </td>
                                        <td><input type="text" name="reference" id="reference"/></td>
                                      </tr>
                                      <tr>
                                        <td align="left">First name: </td>
                                        <td><input type="text" name="firstname" id="firstname"/></td>
                                      </tr>
                                      <tr>
                                        <td align="left">Last name: </td>
                                        <td><input type="text" name="lastname" id="lastname"/></td>
                                      </tr>
                                      <tr>
                                        <td align="left">Phone number: </td>
                                        <td><input type="text" name="phone" id="phone"/></td>
                                      </tr>
                                  </tbody>
                                                                    
                                  
                                  
                                  <tr>
                                    <td colspan="2" align="left">Your message here: (please include reference number if you have a booking with us)</td>
                                  </tr>
                                  <tr>
                                    <td colspan="2">
                                      <textarea name="message" id="message" cols="80" rows="5"></textarea>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td><input type="hidden" name="something" value="yes">
                                    <input type="button" name="button" id="button" value="Send" class="btn" onclick="validateContact()" /></td>
                                    <td align="left">&nbsp;&nbsp;&nbsp;&nbsp;                                    </td>
                                  </tr>
                                </form>
                              </table>
                              <div style="width:620px; height:5px;"></div>
                               <div style="clear:both;"></div>
                          </div>
                         <div style="clear:both;"></div>
                        </div>
                                                
                        <div style="width:620px; height:5px;"></div>
                        <div style="clear:both;"></div>
                        </div>
                      <div class="divFooter"></div>
                    </div> 
                    
                    <div class="sidebar">
                    <div class="form-transfer">
						<div>
                        	<div class="holder">
                            	<div style="margin-left:10px; padding-top:10px;"><h3>Book a transfer</h3></div>
                            </div>
							<div class="frame">
								
								<form action="http://www.world-airport-transfer.com/quick_quote.php" name="frm_transfer_quote" method="get">
									<fieldset>
										<div class="form-holder">
											<label for="country">In</label>
											<select id="country" name="country" onChange="show_airports(this.value)">
												<option value="">Country</option>
                                                <option value="Australia">Australia</option>
												<option value="France">France</option>
                                                <option value="Greece">Greece</option>
                                                <option value="Italy">Italy</option>
                                                <option value="Netherlands">Netherlands</option>
                                                <option value="Singapore">Singapore</option>
                                                <option value="Spain">Spain</option>
                                                <option value="United Kingdom" title="United Kingdom">United Kingdom</option>
                                                <option value="Usa">USA</option>
                                                <option value="">---------------</option>
												<option value="Antigua And Barbuda">Antigua And Barbuda</option><option value="Argentina">Argentina</option><option value="Aruba">Aruba</option><option value="Australia">Australia</option><option value="Austria">Austria</option><option value="Azerbaijan">Azerbaijan</option><option value="Bahamas">Bahamas</option><option value="Belgium">Belgium</option><option value="Bolivia">Bolivia</option><option value="Botswana">Botswana</option><option value="Brazil">Brazil</option><option value="British Virgin Islands">British Virgin Islands</option><option value="Brunei">Brunei</option><option value="Bulgaria">Bulgaria</option><option value="Cambodia">Cambodia</option><option value="Canada">Canada</option><option value="Chile">Chile</option><option value="China">China</option><option value="Colombia">Colombia</option><option value="Costa Rica">Costa Rica</option><option value="Croatia">Croatia</option><option value="Cyprus">Cyprus</option><option value="Czech Republic">Czech Republic</option><option value="Denmark">Denmark</option><option value="Dominican Republic">Dominican Republic</option><option value="Ecuador">Ecuador</option><option value="Egypt">Egypt</option><option value="El Salvador">El Salvador</option><option value="Estonia">Estonia</option><option value="Fiji">Fiji</option><option value="Finland">Finland</option><option value="France">France</option><option value="French Caribbean">French Caribbean</option><option value="French Polynesia">French Polynesia</option><option value="Germany">Germany</option><option value="Greece">Greece</option><option value="Grenada">Grenada</option><option value="Guatemala">Guatemala</option><option value="Hong Kong">Hong Kong</option><option value="Hungary">Hungary</option><option value="Iceland">Iceland</option><option value="India">India</option><option value="Indonesia">Indonesia</option><option value="Ireland">Ireland</option><option value="Israel">Israel</option><option value="Italy">Italy</option><option value="Jamaica">Jamaica</option><option value="Japan">Japan</option><option value="Jordan">Jordan</option><option value="Kazakhstan">Kazakhstan</option><option value="Kenya">Kenya</option><option value="Korea">Korea</option><option value="Lithuania">Lithuania</option><option value="Luxembourg">Luxembourg</option><option value="Macau">Macau</option><option value="Madagascar">Madagascar</option><option value="Malaysia">Malaysia</option><option value="Malta">Malta</option><option value="Mexico">Mexico</option><option value="Morocco">Morocco</option><option value="Netherlands">Netherlands</option><option value="New Caledonia">New Caledonia</option><option value="Nicaragua">Nicaragua</option><option value="Oman">Oman</option><option value="Panama">Panama</option><option value="Paraguay">Paraguay</option><option value="Peru">Peru</option><option value="Philippines">Philippines</option><option value="Poland">Poland</option><option value="Portugal">Portugal</option><option value="Qatar">Qatar</option><option value="Romania">Romania</option><option value="Russia">Russia</option><option value="Singapore">Singapore</option><option value="Slovak Republic">Slovak Republic</option><option value="Slovenia">Slovenia</option><option value="South Africa">South Africa</option><option value="Spain">Spain</option><option value="Sri Lanka">Sri Lanka</option><option value="Switzerland">Switzerland</option><option value="Taiwan">Taiwan</option><option value="Tanzania">Tanzania</option><option value="Thailand">Thailand</option><option value="Tunisia">Tunisia</option><option value="Turkey">Turkey</option><option value="U.A.E.">U.A.E.</option><option value="Ukraine">Ukraine</option><option value="United Kingdom">United Kingdom</option><option value="Uruguay">Uruguay</option><option value="USA">USA</option><option value="Vietnam">Vietnam</option><option value="Zambia">Zambia</option><option value="Zimbabwe">Zimbabwe</option>											</select>
											<div style="overflow: hidden; height:20px;width:130px;">
                                            <select id="city" name="city" class="type-city" onchange="show_resorts(this.value)" style="z-index:100;">
												<option value=""></option>
											</select>
                                            </div>
										</div>
										<div class="form-holder">
											<label for="city">To</label>
											<select name="price_name" id="price_name" class="type-end">
												<option value=""></option>
											</select>
										</div>
										<div class="form-holder calend">
											<label for="on">On</label>
                                                                                        <select name="d" style="width:40px;"  onchange="SelectDateOfTour()">
												<option value="01">1</option><option value="02">2</option><option value="03">3</option><option value="04">4</option><option value="05">5</option><option value="06">6</option><option value="07">7</option><option value="08">8</option><option value="09">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option><option value="13">13</option><option value="14">14</option><option value="15">15</option><option value="16">16</option><option value="17">17</option><option value="18">18</option><option value="19" selected>19</option><option value="20">20</option><option value="21">21</option><option value="22">22</option><option value="23">23</option><option value="24">24</option><option value="25">25</option><option value="26">26</option><option value="27">27</option><option value="28">28</option><option value="29">29</option><option value="30">30</option><option value="31">31</option>                                            </select>&nbsp;&nbsp;
                                            <select name="m" style="width:80px;"  onchange="SelectDateOfTour()">
                                            <option value="12/2010">Dec 2010</option><option value="01/2011">Jan 2011</option><option value="02/2011">Feb 2011</option><option value="03/2011">Mar 2011</option><option value="04/2011">Apr 2011</option><option value="05/2011">May 2011</option><option value="06/2011">Jun 2011</option><option value="07/2011">Jul 2011</option><option value="08/2011">Aug 2011</option><option value="09/2011">Sep 2011</option><option value="10/2011">Oct 2011</option><option value="11/2011">Nov 2011</option><option value="12/2011">Dec 2011</option><option value="01/2012">Jan 2012</option><option value="02/2012">Feb 2012</option><option value="03/2012">Mar 2012</option><option value="04/2012">Apr 2012</option><option value="05/2012">May 2012</option><option value="06/2012">Jun 2012</option><option value="07/2012">Jul 2012</option><option value="08/2012">Aug 2012</option><option value="09/2012">Sep 2012</option><option value="10/2012">Oct 2012</option><option value="11/2012">Nov 2012</option><option value="12/2012">Dec 2012</option><option value="01/2013">Jan 2013</option><option value="02/2013">Feb 2013</option><option value="03/2013">Mar 2013</option><option value="04/2013">Apr 2013</option><option value="05/2013">May 2013</option><option value="06/2013">Jun 2013</option><option value="07/2013">Jul 2013</option><option value="08/2013">Aug 2013</option><option value="09/2013">Sep 2013</option><option value="10/2013">Oct 2013</option><option value="11/2013">Nov 2013</option><option value="12/2013">Dec 2013</option>                                            </select>
                                            
											<input type="hidden" value="12/19/2010" name="datearrival" id="datearrival" />
                     								
											
										</div>
                                        
                                        <div class="form-holder">
                                        <label class="type-label" for="at">At</label>
											<input type="text" name="hour" value="" class="type-date" id="hour"/>   
                                            <label class="type-label" for="h" style="width:15px;">H</label>
                                            <input type="text" value="" class="type-date" name="minute" id="minute" />
                                        </div>
                                        
										<div class="form-holder" style="margin-left:10px;">
											<div class="radio" style="width:90px;">
												<input type="radio" name="trip" id="way" value="1"  checked="checked" />
												<label for="way">One Way</label>
											</div>
											<div class="radio" style="margin-left:5px;">
												<input type="radio" name="trip" id="trip" value="2"  />
												<label for="trip">Round Trip</label>
											</div>
										</div>
										<div class="quote-holder">
											<label for="persons">No of persons</label>
											<select id="persons" name="persons">
												<option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option><option value="13">13</option><option value="14">14</option><option value="15">15</option><option value="16">16</option><option value="17">17</option><option value="18">18</option><option value="19">19</option><option value="20">20</option>											</select>&nbsp;&nbsp;
											<img src="http://www.world-airport-transfer.com/images/btn-quote.gif" style="cursor:pointer;" onclick="javascript: validateQuickQuote()" />
                                            
										</div>
									</fieldset>
								</form>
							</div>
						</div>
					</div>
                    
					<div class="contact-box">
						<div class="contact-image"></div>
						<strong>Call us at</strong>
						<strong>+ 1 415 992 5625</strong>
						<p>Contact us by <a class="linkB14White" rel="nofollow" href="http://www.world-airport-transfer.com/contact-us.php#formcontact">email</a> | <a id="chat" rel="nofollow" href='http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToChat&site=42623859&byhref=1&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/ChatButton-Gallery/English/General/1a' target='chat42623859'  onClick="javascript:window.open('http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToChat&site=42623859&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/ChatButton-Gallery/English/General/1a&referrer='+escape(document.location),'chat42623859','width=475,height=400,resizable=yes');return false;" class="linkB14White" >
chat</a></p>
					</div>
					<div class="sidebar-menu">
						<div class="holder">
							<div class="frame">
								<ul class="menu">
									<li>
                                    	<div class="menu-home"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/index.php">Home</a></div>
                                    </li>
									<li>
                                    	<div class="menu-about"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/aboutus.php" rel="nofollow">About Us</a></div>
                                    </li>
									<li>
                                    	<div class="menu-corporate"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/corporate-travel.php" rel="nofollow">Corporate</a></div>
                                    </li>
									<li>
                                    	<div class="menu-question"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/faq.php" rel="nofollow">Frequently Asked Questions</a></div>
                                    </li>
									<li>
                                    	<div class="menu-airport"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/airport_guide.php">Airport Guide</a></div>
                                    </li>
									<li>
                                    	<div class="menu-find"></div>
                                        <div style="menu-a"><a href="http://www.city-discovery.com">Find Tours &amp; Activities</a></div>
                                    </li>
									<li>
                                    	<div class="menu-map"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/list-airport-transfers.php">All our airport transfers / SiteMap</a></div>
                                    </li>
									<li>
                                    	<div class="menu-links"></div>
                                        <div style="menu-a"><a href="http://www.world-airport-transfer.com/links.php"  rel="nofollow">Links</a></div>
                                    </li>
								</ul>
							</div>
						</div>
					</div>
                    		
<div id="tip_hour" style="display:none; width:250px;" class='R11DarkBlue'>(european format) i.e. for 3pm please write 15 H 00. Please indicate the actual time of your arrival provided by the airline company</div>			
<script language="javascript">
$('#hour').bubbletip($('#tip_hour'), { positionAtElement: $('#minute'),deltaDirection: 'right' });
$.each(jQuery.browser, function(i) {
   if($.browser.msie){
      $(function() {
	
		$("#city")
	
			.mouseover(function(){
				$(this)
					.data("origWidth", $(this).css("width"))
					.css("width", "auto");
			})
	
			.blur(function(){
				$(this).css("width", "120px");
			});
		
	
	});
   }
});
</script>                    </div>
                    
                    <div style="clear:both;"></div>
			</div>
		</div>
		<div id="footer">
			<div class="footer-holder">
              <div class="footer">
	<p><strong>CONTACT US:</strong> TOLL FREE 1-866-988-TOUR | <a id="chat"  rel="nofollow" href='http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToChat&site=42623859&byhref=1&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/ChatButton-Gallery/English/General/1a' target='chat42623859'  onClick="javascript:window.open('http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToChat&site=42623859&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/ChatButton-Gallery/English/General/1a&referrer='+escape(document.location),'chat42623859','width=475,height=400,resizable=yes');return false;">CHAT</a> | <a id="call"  rel="nofollow" href='http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToTalk&site=42623859&byhref=1&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/CallButton-Gallery/English/General/1a' target='call42623859'  onClick="javascript:window.open('http://server.iad.liveperson.net/hc/42623859/?cmd=file&file=visitorWantsToTalk&site=42623859&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/CallButton-Gallery/English/General/1a&referrer='+escape(document.location),'call42623859','width=472,height=320,resizable=yes');return false;" >
CALL BACK</a></p>
	<p><strong>The Company: </strong> 
								<a href="http://www.world-airport-transfer.com/aboutus.php" rel="nofollow">About World Airport Transfer</a> | 
								<a href="http://www.world-airport-transfer.com/media.php" rel="nofollow">Media Corner</a> | 
								<a href="http://www.world-airport-transfer.com/contact-us.php" rel="nofollow">Contact Us</a> | 
								<a href="http://www.world-airport-transfer.com/partners.php" rel="nofollow">Partners</a> | 
								<a href="http://www.world-airport-transfer.com/suppliers.php" rel="nofollow">Suppliers</a> | 
								<a href="http://www.world-airport-transfer.com/terms-and-conditions.php" rel="nofollow">Terms &amp; Conditions</a> | 
								<a href="http://www.world-airport-transfer.com/privacy.php" rel="nofollow">Privacy Policy</a> | 
								<a href="http://www.world-airport-transfer.com/group_bookings.php" rel="nofollow">Group Bookings</a> | 
								<a href="http://www.world-airport-transfer.com/list-airport-transfers.php">All our airport transfers / Sitemap</a></p>





                            <!-- START SCANALERT CODE -->
<p>
<div style="width:115px; float:left;"><iframe src="http://www.world-airport-transfer.com/mcafee_iframe.php" frameborder="0" width="150" height="50" scrolling="no"></iframe></div>
<div style="width:53px; float:left; margin-left:10px;"><img src="http://www.world-airport-transfer.com/images/icon-mastercard.gif" /></div>
<div style="width:44px; float:left; margin-left:10px;"><img src="http://www.world-airport-transfer.com/images/icon-viza.gif" /></div>
<div style="width:30px; float:left; margin-left:10px;"><img src="http://www.world-airport-transfer.com/images/icon-american.gif" /></div>
<div style="width:150px; float:right; margin-right:-10px;"><img src="http://www.world-airport-transfer.com/images/carbon-neutral-seal.jpg" width="130" /></div>
<div style="clear:both;"></div>
</p>
</div> 
<!-- BEGIN HumanTag Monitor. DO NOT MOVE! MUST BE PLACED JUST BEFORE THE /BODY TAG --><script language='javascript' src='http://server.iad.liveperson.net/hc/42623859/x.js?cmd=file&file=chatScript3&site=42623859&&imageUrl=http://server.iad.liveperson.net/hcp/Gallery/ChatButton-Gallery/English/Travel/1a'> </script><!-- END HumanTag Monitor. DO NOT MOVE! MUST BE PLACED JUST BEFORE THE /BODY TAG -->  
			</div>
		</div>
		<script src="http://www.world-airport-transfer.com/config/dropdown.js" type="text/javascript"></script>
<script src="http://www.world-airport-transfer.com/config/dropdown1.js" type="text/javascript"></script>
<script src="http://www.world-airport-transfer.com/config/uncompressed.jquery.dd.js" type="text/javascript"></script>
<link rel="stylesheet" type="text/css" href="http://www.world-airport-transfer.com/config/dd.css" />
<style>
.menu { display: block; width: 100%; text-decoration: none; margin-top:0px; border:0; }
.menu-hover { background-color: #fe9601; color: #FFFFFF; text-decoration: none; }

.sub-menu { text-decoration: none; text-align: left;}
:hover.sub-menu { text-decoration: bold; }

.sub { width: 125px; border-bottom:#CCCCCC 1px solid; background:url(http://www.world-airport-transfer.com/new_version/images/bg-menu-list.gif); text-decoration: none; padding-left:10px; }
</style>
<div id="header">
			<div class="holder">
				<div class="frame">
					<div class="header">
						<ul class="top-nav">

                            
                            <li><a href="http://www.world-airport-transfer.com/prestatus.php"  rel="nofollow">My Bookings</a></li>
                            <li><a href="http://www.world-airport-transfer.com/travel_agents.php" rel="nofollow">Travel Agents</a></li>
							<li><a href="http://www.world-airport-transfer.com/contact-us.php" rel="nofollow">Customer Support</a></li>
							<li><a href="http://www.world-airport-transfer.com/contact-us.php?do=feedback#formcontact" rel="nofollow">Feedback </a></li>
                            						</ul>
						<span class="header-ad">
                        <!-- START SCANALERT CODE -->
						<iframe src="http://www.world-airport-transfer.com/mcafee_iframe.php" frameborder="0" width="150" height="50" scrolling="no" allowtransparency="true" style="background-color: transparent;"></iframe>
						<!-- END SCANALERT CODE -->
                        </span>
							
                        	<h1 class="slogan" style="margin-left:-50px;">Contact World Airport Transfer</h1>
                            
						<ul id="navigation">
							<li><a href="http://www.world-airport-transfer.com/">Home</a></li>
							<li><a href="http://www.world-airport-transfer.com/travel_agents.php">Travel Agents</a></li>
							<li><a href="http://www.world-airport-transfer.com/group_bookings.php">Group Bookings </a></li>
                            <li><a href="http://www.world-airport-transfer.com/contact-us.php">Contact Us </a></li>
                            <li id="green-tab"><a href="http://www.world-airport-transfer.com/travel-green.php">Travel Green</a></li>
							
						</ul>
                        
                        
                        <div style="right:130px; top:120px; border:0px; width:125px; position:absolute; z-index: 99; text-align:left; padding:3px;">
                        	<div style="padding-left:20px;">
                                    
                                    <input type="hidden" name="hid_languageselected" id="hid_languageselected" value="http://www.world-airport-transfer.com/" />
                                    <select name="languageselected" id="languageselected" style="width:90px;" onchange="showValue(this.value);">
                                      <option value="http://www.world-airport-transfer.com/" selected="selected" title="http://www.world-airport-transfer.com/flags/lang-uk.gif">English</option>
                                      <option value="http://www.world-airport-transfer.com/fr/" title="http://www.world-airport-transfer.com/flags/lang-fr.gif">Fran&ccedil;ais</option>
                                      <option value="http://www.world-airport-transfer.com/it/" title="http://www.world-airport-transfer.com/flags/lang-it.gif">Italiano</option>
									  <option value="http://www.world-airport-transfer.com/es/" title="http://www.world-airport-transfer.com/flags/lang-es.gif">Espa&#241;ol</option>
                                      <option value="http://www.world-airport-transfer.com/po/" title="http://www.world-airport-transfer.com/flags/lang-po.gif">Portugu&#234;s</option>
                                      <option value="http://www.world-airport-transfer.com/de/" title="http://www.world-airport-transfer.com/flags/lang-de.gif">Deutsch</option>
                                      <option value="http://www.world-airport-transfer.com/da/" title="http://www.world-airport-transfer.com/flags/lang-da.gif">Dansk</option>
                                      <option value="http://www.world-airport-transfer.com/sv/" title="http://www.world-airport-transfer.com/flags/lang-sv.gif">Svenska</option>
                                      <option value="http://www.world-airport-transfer.com/no/" title="http://www.world-airport-transfer.com/flags/lang-no.gif">Norsk</option>
                                      <option value="http://www.world-airport-transfer.com/su/" title="http://www.world-airport-transfer.com/flags/lang-fi.gif">Suomi</option>
                                      <option value="http://www.world-airport-transfer.com/jp/" title="http://www.world-airport-transfer.com/flags/lang-jp.gif">&#26085;&#26412;&#35486;</option>
                                      <option value="http://www.world-airport-transfer.com/ko/" title="http://www.world-airport-transfer.com/flags/lang-ko.gif">&#54620;&#44397;&#50612;</option>
                                      <option value="http://www.world-airport-transfer.com/cn/" title="http://www.world-airport-transfer.com/flags/lang-cn.gif">&#20027;&#39029;</option>
                                      <option value="http://www.world-airport-transfer.com/du/" title="http://www.world-airport-transfer.com/flags/lang-du.gif">Dutch</option>
                                    </select> 
                                    
                                    <script language="javascript">
									$(document).ready(function() {
										/*
										$("#languageselected").msDropDown({visibleRows:14, rowHeight:23});
										$("#head_currency").msDropDown({visibleRows:14, rowHeight:23});
										*/
										
										/*
										$("#languageselected").change(function () {
											window.location.href = $("#languageselected").value;
										});
										
										$("#head_currency").change(function () {
											document.frm_currency.submit();
										});
										*/
									})
									
									function showValue(arg) {
										if(arg!=document.getElementById('hid_languageselected').value)
										{
											window.location.href = arg;
										}
									}
									
									function showValue2(arg) {
										if(arg!=document.getElementById('hid_head_currency').value)
										{
											document.frm_currency.submit();
										}
									}
									</script>
                                    
                                    
                             </div>  
                        </div>
                        
						<ul class="language">
							<li>
                                       
                                             
                            
                            </li>
							
                            <li>
                            
                            </li>
                            
						</ul>
                        
                        <div style="right:-5px; top:120px; border:0px; width:125px; position:absolute; z-index: 99; text-align:left; padding:3px;">
                        	<div style="padding-left:20px;">
                            <form name="frm_currency" method="post" action=""  >
                            <input type="hidden" name="hid_head_currency" id="hid_head_currency" value="USD" />
                            <select name="head_currency" id="head_currency" style="width:75px;"  onchange="showValue2(this.value);">
                            	            
                                  <option value="AUD" >$ AUD </option>
                                  <option value="EUR" >&euro; EUR</option>
                                  <option value="GBP" >&pound; GBP</option>
                                  <option value="USD" selected>$ USD </option>
                                  <option value="USD"></option>
                                  <option value="USD">--------</option>
                    
                                  
                                  <option value="AUD">$ AUD </option>
                                  <option value="CAD" >$ CAD</option>
                                  <option value="CHF" >CHF</option>
                                  <option value="CNY" >&yen; CNY</option>
                                  <option value="DKK" >kr DKK</option>
                                  <option value="EUR">&euro; EUR</option>
                    
                                  <option value="GBP">&pound; GBP</option>
                                  <option value="HKD" >HKD</option>
                                  <option value="INR" >INR</option>
                                  <option value="JPY" >&yen; JPY</option>
                                  <option value="MYR" >RM MYR</option>
                    
                                  <option value="NOK" >kr NOK</option>
                                  <option value="BRL" >R$ BRL</option>
                                  <option value="PHP" >PHP</option>
                                  <option value="SGD" >$ SGD</option>
                                  <option value="SEK" >kr SEK</option>
                                  <option value="THB" >THB</option>
                    
                                  <option value="USD">$ USD </option>


                            </select>
                            
                                                        
                            </form>
                            </div>
                        </div>     
                        
                        
					</div>
				</div>
	  </div>
      <div style="width:100%;height:20px;margin-bottom:10px; position:relative;">
      
      
      	<div style="margin-left:8px; padding:5px;"><a href="http://www.world-airport-transfer.com/" class="linkB12Black">Home</a> > <span class="linkB12Black">Contact Us</span></div>
      
	  </div>
</div>      
	</div>
</body>
</html>
<script type="text/javascript" defer="true">
$("#datearrival").datepicker({ 
		buttonImage: 'images/icon-calendar.gif', 
		minDate: new Date(2010, 12 - 1, 19), 
		yearRange: '-0:+5', 
		firstDay: 1,	
		dateFormat: 'mm/dd/yy',
		showOn: 'button', buttonImageOnly: true, buttonImage: 'http://www.world-airport-transfer.com/images/icon-calendar.gif',
		onSelect: function(dateSelected)
		{
			var dateSel = dateSelected.split("/");	
			//alert(dateSel[2]);
			document.frm_transfer_quote.m.value = dateSel[0]+ "/" + dateSel[2];
			document.frm_transfer_quote.d.value = dateSel[1];
			document.frm_transfer_quote.datearrival.value = dateSel[0] + "/" + dateSel[1] + "/" + dateSel[2];
		//form1
		} });
		
function SelectDateOfTour()
{
	var mx1 = document.frm_transfer_quote.m.value;
	var mx2 = document.frm_transfer_quote.d.value;
	var mxstr = mx2 + "/" + mx1; // day month year
	var dateSel = mxstr.split("/");	
		
	document.frm_transfer_quote.datearrival.value =  dateSel[1] + "/" + dateSel[0] + "/" + dateSel[2];
}		
</script>