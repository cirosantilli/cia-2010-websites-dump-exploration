<!-- Javascript Functions -->
<script language="javascript">
function toggleDiv(divid){
    if(document.getElementById(divid).style.display == 'none'){
        document.getElementById(divid).style.display = 'block';
    }else{
        document.getElementById(divid).style.display = 'none';
    }
}
function switchDiv(divid){
    if(document.getElementById(divid).style.display == 'none'){
				(e = document.getElementById('Private-link')).innerHTML = '+' + e.innerHTML.substring(1);
				(e = document.getElementById('5A-link')).innerHTML = '+' + e.innerHTML.substring(1);
				(e = document.getElementById('4A-link')).innerHTML = '+' + e.innerHTML.substring(1);
				(e = document.getElementById('3A-link')).innerHTML = '+' + e.innerHTML.substring(1);
				(e = document.getElementById('2A-link')).innerHTML = '+' + e.innerHTML.substring(1);
				(e = document.getElementById('1A-link')).innerHTML = '+' + e.innerHTML.substring(1);
        document.getElementById('Private').style.display = 'none';
        document.getElementById('5A').style.display = 'none';
        document.getElementById('4A').style.display = 'none';
        document.getElementById('3A').style.display = 'none';
        document.getElementById('2A').style.display = 'none';
        document.getElementById('1A').style.display = 'none';
        document.getElementById(divid).style.display = 'block';
				(e = document.getElementById(divid+'-link')).innerHTML = '-' + e.innerHTML.substring(1);
    }else{
				(e = document.getElementById(divid+'-link')).innerHTML = '+' + e.innerHTML.substring(1);
        document.getElementById(divid).style.display = 'none';
    }
}
function changeSchoolList(divid){
    document.getElementById(divid).style.display = 'block';
}
function ValidateUploadForm()
{
    if (document.uploadForm.title.value == "" || document.uploadForm.title.value == "Title") {
        alert('All fields are required.');
        return false;
    } else if (document.uploadForm.description.value == "" || document.uploadForm.description.value == "Description") {
        alert('All fields are required.');
        return false;
    } else if (document.uploadForm.author.value == "" || document.uploadForm.author.value == "Author" ) {
        alert('All fields are required.');
        return false;
    }
    return true;
}
function ValidateContestEntryForm()
{
    if (document.contestEntryForm.name.value == "" || document.contestEntryForm.name.value == "Name") {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.address.value == "" || document.contestEntryForm.address.value == "Address") {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.city.value == "" || document.contestEntryForm.city.value == "City" ) {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.phone.value == "" || document.contestEntryForm.phone.value == "Phone" ) {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.email.value == "" || document.contestEntryForm.email.value == "E-Mail" ) {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.age.value == "" || document.contestEntryForm.age.value == "Age" ) {
        alert('All fields are required.');
        return false;
    } else if (document.contestEntryForm.age.value < 18 ) {
        alert('You must be 18 to enter, please get your parent or guardian to enter for you.');
        return false;
    } else if (document.contestEntryForm.agree.value !== true) {
        alert('All fields are required.');
        return false;
    }else {
        return true;
    }
}

</script><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml"><!-- InstanceBegin template="/Templates/BasePageTemplate.dwt.php" codeOutsideHTMLIsLocked="true" -->
<head>
<link rel="stylesheet" href="styles/AHFS_screen.css" type="text/css" media="screen" />

<!-- InstanceBeginEditable name="doctitle" -->
<title>AustinHighSchoolFootball.com</title>
<style>
	#MainContent-_ {
		background:transparent url("images/MainContent_Form.jpg") no-repeat scroll top;
		font-family:Verdana, Arial, Helvetica, sans-serif;
		font-size:12px;
		color:#2b1305;
	}
	.schoolSessionHeader {
	color:#000000;
	}
</style>
<!-- InstanceEndEditable -->
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<!-- ImageReady Styles (DesignTemplate_02.psd) -->



<!-- End ImageReady Styles -->
<!-- InstanceBeginEditable name="head" --><!-- InstanceEndEditable -->
</head>


<body style="background-color:#2B1305;">
<!-- ImageReady Slices (DesignTemplate_04.psd) -->
<div id="Table_01">
	<div id="Header-01_">
		<img id="Header_01" src="images/Header_01.jpg" width="245" height="108" alt="" />
	</div>
	<div id="Header-02_">
		<img id="Header_02" src="images/Header_02.jpg" width="228" height="108" alt="" />
	</div>
	<div id="Header-03_">
		<img id="Header_03" src="images/Header_03.jpg" width="195" height="108" alt="" />
	</div>
	<div id="Header-04_">
		<img id="Header_04" src="images/Header_04.jpg" width="239" height="108" alt="" />
	</div>
	<div id="LeftEdge_">
		<img id="LeftEdge" src="images/LeftEdge.jpg" width="81" height="741" alt="" />
	</div>
	<div id="SchoolsHeader_">
		<img id="SchoolsHeader" src="images/SchoolsHeader.jpg" width="163" height="30" alt="" />
	</div>
	<div id="Nav-Videos_">
		<a href="index.php?browse=showvideo"><img id="Nav_Videos" src="images/Nav_Videos.jpg" width="73" height="22" alt="" /></a>
	</div>
	<div id="Nav-Photos_">
		<a href="index.php?browse=showphoto"><img src="images/Nav_Photos.jpg" alt="" name="Nav_Photos" width="72" height="22" id="Nav_Photos" /></a>	</div>
<div id="Nav-Blogs_">
		<a href="blog.php"><img id="Nav_Blogs" src="images/Nav_Blogs.jpg" width="66" height="22" alt="" /></a>
	</div>
	<div id="Nav-Search_">
		<a href="search.php"><img id="Nav_Search" src="images/Nav_Search.jpg" width="72" height="22" alt="" /></a>
	</div>
	<div id="Nav-Upload_">
		<a href="upload.php"><img id="Nav_Upload" src="images/Nav_Upload.jpg" width="72" height="22" alt="" /></a>
	</div>
	<div id="Nav-Login_">
		<a href="login.php"><img id="Nav_Login" src="images/Nav_Login.jpg" width="111" height="22" alt="" /></a>
	</div>
	<div id="RightGutter_">
		<img id="RightGutter" src="images/RightGutter.jpg" width="14" height="22" alt="" />
	</div>
	<div id="RightColumnHeader_">
		<img id="RightColumnHeader" src="images/RightColumnHeader.jpg" width="138" height="22" alt="" />
	</div>
	<div id="RightEdge_">
		<img id="RightEdge" src="images/RightEdge.jpg" width="45" height="741" alt="" />
	</div>
	<div id="MainContent-_"> 							
		           <div id="mainContent">
	  	  <!-- InstanceBeginEditable name="mainContent" -->
		  <div style="margin:25px 29px 15px 40px; height:530px;">
                 	Upload your content:<br />
                    <fieldset class="uploadForm">
        		 	<form name="uploadForm" method='POST' action='http://upload.vmixcore.com/vmixcore/upload' enctype='multipart/form-data' onSubmit="return ValidateUploadForm()">
                    <p>
                      <input type = 'hidden' name = 'token' value = 'b81095f5c3f33e75d95ae52b41812e74'/>
                      <input type = 'hidden' name = 'genre_id' value = '00001113'/>
                      <input type = 'hidden' name = 'success_dest' value = 'http://austinhighschoolfootball.com/createTags.php'/>
                      <input type = 'hidden' name = 'error_dest' value = 'http://austinhighschoolfootball.com/uploadBad.php'/>
 </p>
                    <p>&nbsp;                    </p>


                    <label for="schoolName">School Name</label><br class="nobr"/>
                    <select name="schoolName" ><option value="Akins">Akins</option><option value="Anderson">Anderson</option><option value="Austin">Austin</option><option value="Bandera">Bandera</option><option value="Bartlett">Bartlett</option><option value="Bastrop">Bastrop</option><option value="Bellville">Bellville</option><option value="Blanco">Blanco</option><option value="Bowie">Bowie</option><option value="Brady">Brady</option><option value="Burnet">Burnet</option><option value="Burton">Burton</option><option value="Caldwell">Caldwell</option><option value="Cameron Yoe">Cameron Yoe</option><option value="Cedar Park">Cedar Park</option><option value="Comfort">Comfort</option><option value="Connally">Connally</option><option value="Crockett">Crockett</option><option value="Del Valle">Del Valle</option><option value="Dripping Springs">Dripping Springs</option><option value="Elgin">Elgin</option><option value="Faith Academy of Marble Falls">Faith Academy of Marble Falls</option><option value="Flatonia">Flatonia</option><option value="Florence">Florence</option><option value="Fredericksburg">Fredericksburg</option><option value="Georgetown">Georgetown</option><option value="Giddings">Giddings</option><option value="Gonzales">Gonzales</option><option value="Granger">Granger</option><option value="Hays">Hays</option><option value="Hendrickson">Hendrickson</option><option value="Holland">Holland</option><option value="Hutto">Hutto</option><option value="Hyde Park Baptist">Hyde Park Baptist</option><option value="Ingram Moore">Ingram Moore</option><option value="Jarrell">Jarrell</option><option value="Johnson">Johnson</option><option value="Johnson City">Johnson City</option><option value="Johnston">Johnston</option><option value="Junction">Junction</option><option value="Kyle Lehman">Kyle Lehman</option><option value="La Grange">La Grange</option><option value="Lago Vista">Lago Vista</option><option value="Lake Travis">Lake Travis</option><option value="Lampasas">Lampasas</option><option value="Lanier">Lanier</option><option value="Leander">Leander</option><option value="Lexington">Lexington</option><option value="Liberty Hill">Liberty Hill</option><option value="Little River Academy">Little River Academy</option><option value="Llano">Llano</option><option value="Lockhart">Lockhart</option><option value="Luling">Luling</option><option value="Manor">Manor</option><option value="Marble Falls">Marble Falls</option><option value="Mason">Mason</option><option value="McCallum">McCallum</option><option value="McNeil">McNeil</option><option value="Milano">Milano</option><option value="Navasota">Navasota</option><option value="Pflugerville">Pflugerville</option><option value="Reagan">Reagan</option><option value="Regents School">Regents School</option><option value="Rockdale">Rockdale</option><option value="Rogers">Rogers</option><option value="Rosebud-Lott">Rosebud-Lott</option><option value="Round Rock">Round Rock</option><option value="Round Rock Christian School">Round Rock Christian School</option><option value="Salado">Salado</option><option value="San Marcos">San Marcos</option><option value="San Marcos Baptist">San Marcos Baptist</option><option value="Seguin">Seguin</option><option value="Shiner">Shiner</option><option value="Smithville">Smithville</option><option value="Sonora">Sonora</option><option value="St. Michael's">St. Michael's</option><option value="St. Stephen's">St. Stephen's</option><option value="Stony Pt.">Stony Pt.</option><option value="Taylor">Taylor</option><option value="Texas School For The Deaf">Texas School For The Deaf</option><option value="Thorndale">Thorndale</option><option value="Thrall">Thrall</option><option value="Travis">Travis</option><option value="Troy">Troy</option><option value="Vista Ridge">Vista Ridge</option><option value="Westlake">Westlake</option><option value="Westwood">Westwood</option><option value="Wimberley">Wimberley</option></select>                    <label for="title">Title</label><br class="nobr" />
                    <input type = 'text' name='title' value = 'Title'/><br />
                    <label for="description">Description</label><br class="nobr" />
                    <input type = 'text' name='description' value = 'Description'/><br />
                    <label for="author">Author</label><br class="nobr" />
                    <input type = 'text' name='author' value = 'Author'/><br />

                    <!-- Optional Fields -->
                    <!--
                    <label for="md_8">Date Taken</label><br class="nobr" />
                    <input type = 'text' name = 'md_8' value = 'Date Taken'/><br />
                    <label for="md_23">Notes</label><br class="nobr" />
                    <input type = 'text' name = 'md_23' value = 'Notes'/><br />
                    <label for="md_7">Phone Number</label><br class="nobr" />
                    <input type = 'text' name = 'md_7' value = 'Phone Number'/><br />
                    <label for="md_9">Location</label><br class="nobr" />
                    <input type = 'text' name = 'md_9' value = 'Location'/><br />
                    <label for="md_10">Hometown</label><br class="nobr" />
                    <input type = 'text' name = 'md_10' value = 'Hometown'/><br />
                    -->

                    <label for="file_upload">File to Upload:</label><br class="nobr" />
                    <input type = 'file' name = 'file_upload'/><br />
                    <input type = 'submit' name = 'Upload File' value="Submit" />
                    </form>
                    </fieldset>

                    <div style="margin:5px;">
                    	<div style="margin-bottom:15px;">
                    	  <p><a href="javascript:;" onMouseDown="toggleDiv('uploadHelp');" title="Click here for help on uploading your media.">Need help uploading?</a></p>
                    	  <p>&nbsp;</p>
                    	  <p>

                    	  </p>
                    	</div>
                        	<div id="uploadHelp" style="display:none;">
                            	To upload content follow these easy steps:
                                	<ul>
                                    	<li>Type a title for the media in the "Title" field.</li>
                                        <li>Next Type in a short description of the clip explaining what is going on, who is involved, or where it took place.</li>
                                        <li>Next input a username for yourself in the Author field.</li>
                                        <li> Click the "Browse" button to find the file to upload, and click on the "Submit" button to upload your content.</li>
                                        <li>You are almost done, there is one more step.  After uploading the content, you will be taken to a page to add "Tags" to your media so that other people like your friends can search for it. When you are adding Tags, be descriptive and use as many short tags as you can think of to help make it more easily found.</li>
                                    </ul>
                            </div>
                    </div>

                 </div>

		  <!-- InstanceEndEditable -->      
      	</div>
        <div class="468x60Ad"><A HREF="javascript:void(0)" onClick="window.open('http://austinhighschoolfootball.com/scripts/adRedirection.php?targetURL=http://www.austinnews.com&adID=14')"><img src="http://austinhighschoolfootball.com/images/Banners/NewsAt5_468x60A_20070910.jpg" width="468" height="60" /></a>
</div>
        	
            
            
        <!-- InstanceBeginEditable name="SecondContentRegion" -->&nbsp;<!-- InstanceEndEditable -->
        </div>
  		
	<div id="RightColumnPollRegion_">
		<p>Send <a href="mailto:webmaster@austinhighschoolfootball.com">us</a> your school logo, and help us customize your page.</p>	</div>
	<div id="RightColumnPollEdge_">
		<img id="RightColumnPollEdge" src="images/RightColumnPollEdge.jpg" width="14" height="124" alt="" />
	</div>
	<div id="SchoolField_">
		<div class="schools">
			<span style="padding-left:-1em;" id="Private-link">+ <a href="javascript:;" onMouseDown="switchDiv('Private');">Private Schools</a></span><br />
<div class="schoolDivider" id="Private" style="display:none;">
  <a href="index.php?browse=showvideo&school=85&schoolSize=Private&schoolName=Faith Academy of Marble Falls">Faith Academy of Marble Falls</a><br /><a href="index.php?browse=showvideo&school=84&schoolSize=Private&schoolName=Hyde Park Baptist">Hyde Park Baptist</a><br /><a href="index.php?browse=showvideo&school=81&schoolSize=Private&schoolName=Regents School">Regents School</a><br /><a href="index.php?browse=showvideo&school=86&schoolSize=Private&schoolName=Round Rock Christian School">Round Rock Christian School</a><br /><a href="index.php?browse=showvideo&school=88&schoolSize=Private&schoolName=San Marcos Baptist">San Marcos Baptist</a><br /><a href="index.php?browse=showvideo&school=83&schoolSize=Private&schoolName=St. Michael's">St. Michael's</a><br /><a href="index.php?browse=showvideo&school=82&schoolSize=Private&schoolName=St. Stephen's">St. Stephen's</a><br /><a href="index.php?browse=showvideo&school=87&schoolSize=Private&schoolName=Texas School For The Deaf">Texas School For The Deaf</a><br /></div>
<span style="padding-left:-1em;" id="5A-link">+ <a href="javascript:;" onMouseDown="switchDiv('5A');">5A Schools</a></span><br />
<div class="schoolDivider" id="5A" style="display:none;">
<a href="index.php?browse=showvideo&school=2&schoolSize=5A&schoolName=Akins">Akins</a><br /><a href="index.php?browse=showvideo&school=3&schoolSize=5A&schoolName=Anderson">Anderson</a><br /><a href="index.php?browse=showvideo&school=1&schoolSize=5A&schoolName=Austin">Austin</a><br /><a href="index.php?browse=showvideo&school=6&schoolSize=5A&schoolName=Bastrop">Bastrop</a><br /><a href="index.php?browse=showvideo&school=4&schoolSize=5A&schoolName=Bowie">Bowie</a><br /><a href="index.php?browse=showvideo&school=9&schoolSize=5A&schoolName=Cedar Park">Cedar Park</a><br /><a href="index.php?browse=showvideo&school=10&schoolSize=5A&schoolName=Georgetown">Georgetown</a><br /><a href="index.php?browse=showvideo&school=11&schoolSize=5A&schoolName=Leander">Leander</a><br /><a href="index.php?browse=showvideo&school=14&schoolSize=5A&schoolName=McNeil">McNeil</a><br /><a href="index.php?browse=showvideo&school=12&schoolSize=5A&schoolName=Pflugerville">Pflugerville</a><br /><a href="index.php?browse=showvideo&school=13&schoolSize=5A&schoolName=Round Rock">Round Rock</a><br /><a href="index.php?browse=showvideo&school=7&schoolSize=5A&schoolName=San Marcos">San Marcos</a><br /><a href="index.php?browse=showvideo&school=8&schoolSize=5A&schoolName=Seguin">Seguin</a><br /><a href="index.php?browse=showvideo&school=15&schoolSize=5A&schoolName=Stony Pt.">Stony Pt.</a><br /><a href="index.php?browse=showvideo&school=5&schoolSize=5A&schoolName=Westlake">Westlake</a><br /><a href="index.php?browse=showvideo&school=16&schoolSize=5A&schoolName=Westwood">Westwood</a><br /></div>
<span style="padding-left:-1em;" id="4A-link">+ <a href="javascript:;" onMouseDown="switchDiv('4A');">4A Schools</a></span><br />
<div class="schoolDivider" id="4A" style="display:none;">
<a href="index.php?browse=showvideo&school=27&schoolSize=4A&schoolName=Burnet">Burnet</a><br /><a href="index.php?browse=showvideo&school=32&schoolSize=4A&schoolName=Connally">Connally</a><br /><a href="index.php?browse=showvideo&school=17&schoolSize=4A&schoolName=Crockett">Crockett</a><br /><a href="index.php?browse=showvideo&school=72&schoolSize=4A&schoolName=Del Valle">Del Valle</a><br /><a href="index.php?browse=showvideo&school=29&schoolSize=4A&schoolName=Dripping Springs">Dripping Springs</a><br /><a href="index.php?browse=showvideo&school=24&schoolSize=4A&schoolName=Elgin">Elgin</a><br /><a href="index.php?browse=showvideo&school=75&schoolSize=4A&schoolName=Fredericksburg">Fredericksburg</a><br /><a href="index.php?browse=showvideo&school=71&schoolSize=4A&schoolName=Hays">Hays</a><br /><a href="index.php?browse=showvideo&school=33&schoolSize=4A&schoolName=Hendrickson">Hendrickson</a><br /><a href="index.php?browse=showvideo&school=18&schoolSize=4A&schoolName=Johnson">Johnson</a><br /><a href="index.php?browse=showvideo&school=19&schoolSize=4A&schoolName=Johnston">Johnston</a><br /><a href="index.php?browse=showvideo&school=73&schoolSize=4A&schoolName=Kyle Lehman">Kyle Lehman</a><br /><a href="index.php?browse=showvideo&school=26&schoolSize=4A&schoolName=Lake Travis">Lake Travis</a><br /><a href="index.php?browse=showvideo&school=30&schoolSize=4A&schoolName=Lampasas">Lampasas</a><br /><a href="index.php?browse=showvideo&school=20&schoolSize=4A&schoolName=Lanier">Lanier</a><br /><a href="index.php?browse=showvideo&school=74&schoolSize=4A&schoolName=Lockhart">Lockhart</a><br /><a href="index.php?browse=showvideo&school=25&schoolSize=4A&schoolName=Manor">Manor</a><br /><a href="index.php?browse=showvideo&school=31&schoolSize=4A&schoolName=Marble Falls">Marble Falls</a><br /><a href="index.php?browse=showvideo&school=21&schoolSize=4A&schoolName=McCallum">McCallum</a><br /><a href="index.php?browse=showvideo&school=22&schoolSize=4A&schoolName=Reagan">Reagan</a><br /><a href="index.php?browse=showvideo&school=23&schoolSize=4A&schoolName=Travis">Travis</a><br /><a href="index.php?browse=showvideo&school=28&schoolSize=4A&schoolName=Vista Ridge">Vista Ridge</a><br /></div>
<span style="padding-left:-1em;" id="3A-link">+ <a href="javascript:;" onMouseDown="switchDiv('3A');">3A Schools</a></span><br />
<div class="schoolDivider" id="3A" style="display:none;">
<a href="index.php?browse=showvideo&school=45&schoolSize=3A&schoolName=Bandera">Bandera</a><br /><a href="index.php?browse=showvideo&school=39&schoolSize=3A&schoolName=Bellville">Bellville</a><br /><a href="index.php?browse=showvideo&school=40&schoolSize=3A&schoolName=Caldwell">Caldwell</a><br /><a href="index.php?browse=showvideo&school=34&schoolSize=3A&schoolName=Cameron Yoe">Cameron Yoe</a><br /><a href="index.php?browse=showvideo&school=41&schoolSize=3A&schoolName=Giddings">Giddings</a><br /><a href="index.php?browse=showvideo&school=77&schoolSize=3A&schoolName=Gonzales">Gonzales</a><br /><a href="index.php?browse=showvideo&school=35&schoolSize=3A&schoolName=Hutto">Hutto</a><br /><a href="index.php?browse=showvideo&school=46&schoolSize=3A&schoolName=Ingram Moore">Ingram Moore</a><br /><a href="index.php?browse=showvideo&school=42&schoolSize=3A&schoolName=La Grange">La Grange</a><br /><a href="index.php?browse=showvideo&school=36&schoolSize=3A&schoolName=Liberty Hill">Liberty Hill</a><br /><a href="index.php?browse=showvideo&school=47&schoolSize=3A&schoolName=Llano">Llano</a><br /><a href="index.php?browse=showvideo&school=76&schoolSize=3A&schoolName=Luling">Luling</a><br /><a href="index.php?browse=showvideo&school=43&schoolSize=3A&schoolName=Navasota">Navasota</a><br /><a href="index.php?browse=showvideo&school=37&schoolSize=3A&schoolName=Rockdale">Rockdale</a><br /><a href="index.php?browse=showvideo&school=44&schoolSize=3A&schoolName=Smithville">Smithville</a><br /><a href="index.php?browse=showvideo&school=38&schoolSize=3A&schoolName=Taylor">Taylor</a><br /><a href="index.php?browse=showvideo&school=48&schoolSize=3A&schoolName=Wimberley">Wimberley</a><br /></div>
<span style="padding-left:-1em;" id="2A-link">+ <a href="javascript:;" onMouseDown="switchDiv('2A');">2A Schools</a></span><br />
<div class="schoolDivider" id="2A" style="display:none;">
<a href="index.php?browse=showvideo&school=49&schoolSize=2A&schoolName=Blanco">Blanco</a><br /><a href="index.php?browse=showvideo&school=50&schoolSize=2A&schoolName=Brady">Brady</a><br /><a href="index.php?browse=showvideo&school=51&schoolSize=2A&schoolName=Comfort">Comfort</a><br /><a href="index.php?browse=showvideo&school=55&schoolSize=2A&schoolName=Florence">Florence</a><br /><a href="index.php?browse=showvideo&school=56&schoolSize=2A&schoolName=Jarrell">Jarrell</a><br /><a href="index.php?browse=showvideo&school=52&schoolSize=2A&schoolName=Junction">Junction</a><br /><a href="index.php?browse=showvideo&school=57&schoolSize=2A&schoolName=Lago Vista">Lago Vista</a><br /><a href="index.php?browse=showvideo&school=78&schoolSize=2A&schoolName=Lexington">Lexington</a><br /><a href="index.php?browse=showvideo&school=58&schoolSize=2A&schoolName=Little River Academy">Little River Academy</a><br /><a href="index.php?browse=showvideo&school=53&schoolSize=2A&schoolName=Mason">Mason</a><br /><a href="index.php?browse=showvideo&school=59&schoolSize=2A&schoolName=Rogers">Rogers</a><br /><a href="index.php?browse=showvideo&school=60&schoolSize=2A&schoolName=Rosebud-Lott">Rosebud-Lott</a><br /><a href="index.php?browse=showvideo&school=61&schoolSize=2A&schoolName=Salado">Salado</a><br /><a href="index.php?browse=showvideo&school=54&schoolSize=2A&schoolName=Sonora">Sonora</a><br /><a href="index.php?browse=showvideo&school=62&schoolSize=2A&schoolName=Troy">Troy</a><br /></div>
<span style="padding-left:-1em;" id="1A-link">+ <a href="javascript:;" onMouseDown="switchDiv('1A');">1A Schools</a></span><br />
<div class="schoolDivider" id="1A" style="display:none;">
<a href="index.php?browse=showvideo&school=63&schoolSize=1A&schoolName=Bartlett">Bartlett</a><br /><a href="index.php?browse=showvideo&school=64&schoolSize=1A&schoolName=Burton">Burton</a><br /><a href="index.php?browse=showvideo&school=80&schoolSize=1A&schoolName=Flatonia">Flatonia</a><br /><a href="index.php?browse=showvideo&school=65&schoolSize=1A&schoolName=Granger">Granger</a><br /><a href="index.php?browse=showvideo&school=66&schoolSize=1A&schoolName=Holland">Holland</a><br /><a href="index.php?browse=showvideo&school=79&schoolSize=1A&schoolName=Johnson City">Johnson City</a><br /><a href="index.php?browse=showvideo&school=67&schoolSize=1A&schoolName=Milano">Milano</a><br /><a href="index.php?browse=showvideo&school=70&schoolSize=1A&schoolName=Shiner">Shiner</a><br /><a href="index.php?browse=showvideo&school=68&schoolSize=1A&schoolName=Thorndale">Thorndale</a><br /><a href="index.php?browse=showvideo&school=69&schoolSize=1A&schoolName=Thrall">Thrall</a><br />                 </div>
  </div>
	</div>
	<div id="LeftNavRightEdge_">
	  <img id="LeftNavRightEdge" src="images/LeftNavRightEdge.jpg" width="19" height="711" alt="" />
	</div>
	<div id="RightColumnPollFooter_">
	  <img id="RightColumnPollFooter" src="images/RightColumnPollFooter.jpg" width="138" height="36" alt="" />
	</div>
	<div id="RightColumnImageHeader_">
	  <img id="RightColumnImageHeader" src="images/RightColumnImageHeader.jpg" width="138" height="20" alt="" />
	</div>
	<div id="RightColumnImageModule_">
	  <a href="upload.php"><img id="RightColumnImageModule" src="images/RightColumnImageModule.jpg" width="138" height="112" alt="" /></a>
	</div>
	<div id="RightColumnImageFooter_">
	  <img id="RightColumnImageFooter" src="images/RightColumnImageFooter.jpg" width="138" height="45" alt="" />
	</div>
	<div id="RightColumnADSpot_">
	  <object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0" width="120" height="240" id="17" align="middle">
  <param name="allowScriptAccess" value="sameDomain" />
  <param name="allowFullScreen" value="false" />
  <param name="movie" value="http://austinhighschoolfootball.com/images/Banners/TacoShackGeneric_120x240.swf?clickTAG=http://austinhighschoolfootball.com/scripts/adRedirection.php?targetURL=http://www.tacoshack.com%26adID=17" />
  <param name="quality" value="high" />
  <param name="bgcolor" value="#ffffff" />
  <embed src="http://austinhighschoolfootball.com/images/Banners/TacoShackGeneric_120x240.swf?clickTAG=http://austinhighschoolfootball.com/scripts/adRedirection.php?targetURL=http://www.tacoshack.com%26adID=17" quality="high" bgcolor="#ffffff" width="120" height="240" name="17" align="middle" allowScriptAccess="sameDomain" allowFullScreen="false" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" />
</object>
	</div>
	<div id="RightColumnLowerEdge_">
	  <img id="RightColumnLowerEdge" src="images/RightColumnLowerEdge.jpg" width="18" height="382" alt="" />
	</div>
	<div id="GamesHeader_">
    				<a href="gameSchedule.php">Season Schedule</a>
			</div>
	<div id="GamesField_">
	  <div class="gameInfo"> <span class="gameMatchup"><a href="gameDetails.php?gameID=">
  <br />vs.   </a></span><br />
  Sun, June 22, 12:00 am <br />
</div>
	</div>
	<div id="GamesEdge_">
	  <img id="GamesEdge" src="images/GamesEdge.jpg" width="10" height="253" alt="" />
	</div>
	<div id="RightColumnFooter_">
    <A HREF="javascript:void(0)" onClick="window.open('http://austinhighschoolfootball.com/scripts/adRedirection.php?targetURL=http://www.austinnews.com&adID=15')"><img src="http://austinhighschoolfootball.com/images/Banners/NewsAt5_120x240A_20070910.jpg" width="120" height="240" /></a>
	  <!-- <img id="RightColumnFooter" src="../images/RightColumnFooter.jpg" width="120" height="142" alt="" /> -->
	</div>
	<div id="GamesFooter_">
	  <img id="GamesFooter" src="images/GamesFooter.jpg" width="134" height="64" alt="" />
	</div>
<!--	<div id="DesignTemplate-04-32_">
	</div> -->
</div>
<!-- End ImageReady Slices -->
<script src="http://www.google-analytics.com/urchin.js" type="text/javascript"></script><script type="text/javascript">_uacct = "UA-2398385-1";urchinTracker();</script></body>

<!-- InstanceEnd --></html>