<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=euc-kr" />
<title>::7070월드::스포츠정보의신페러다임</title>
<link href="../common/css/sub_structure.css" rel="stylesheet" type="text/css" />
<link href="../common/css/analysis.css" rel="stylesheet" type="text/css" />

    <script language="javascript" src="../common/js/global.js"></script>
    <script type="text/javascript" src="../common/js/global_url.js"></script>
<script type="text/javascript" src="../Lib/SmartEditor/js/HuskyEZCreator.js" charset="utf-8"></script>

<script type="text/javascript">mnav(10,2);</script>
<script type="text/javascript">

	function chk_form(){ 

		if(!document.form1.name.value){
			alert('이름을 입력하세요');
			document.form1.name.focus();  
		} else if(!document.form1.jumin1.value){
			alert('주민번호를 입력하세요');
			document.form1.jumin1.focus();  
		} else if(!document.form1.jumin2.value){
			alert('주민번호를 입력하세요');
			document.form1.jumin2.focus();  
		} else {
			document.form1.action='/member/idpw_find.php';
			document.form1.target="iframe1";
			document.form1.submit();  
		}
	}

	function chk_form2(){ 

		if(!document.form2.id.value){
			alert('아이디를 입력하세요');
			document.form2.id.focus();  
		} else if(!document.form2.name.value){
			alert('이름을 입력하세요');
			document.form2.name.focus();  
		} else if(!document.form2.jumin1.value){
			alert('주민번호를 입력하세요');
			document.form2.jumin1.focus();  
		} else if(!document.form2.jumin2.value){
			alert('주민번호를 입력하세요');
			document.form2.jumin2.focus();  
		} else if(!document.form2.email.value){
			alert('이메일을 입력하세요');
			document.form2.email.focus();  
		} else {
			document.form2.action='email_send.php';
			document.form2.target="iframe1";
			document.form2.submit();  
		}
	}
</script>
</head>
<body>
<!--outer-->
<div id="outer">
  
 <!--top_outer-->
 <div id="openmenu"><script type="text/javascript">flashWrite('../image/topmenu_big_sub.swf',900,189,'','#ffffff','transparent')</script><noscript>서브메뉴</noscript></div>
  <div id="top_outer">
    <div id="event"><img src="../image/top_evnt.gif" width="342" height="86" /></div>
    <div id="top_right">
      <div id="logo"><a href="#" onclick="link(0); return false;"><img src="../image/logo.gif" alt="7070월드" width="210" height="46" /></a></div>
       <ul class="global">
        <li><a href="#" onclick="link(0); return false;"><img src="../image/home_icon.gif" alt="HOME" height="13" /></a></li>
        <li><a href="#" onclick="link(10,1); return false;"><img src="../image/login_bt.gif" alt="로그인" width="38" height="13" /></a></li>
        <li><a href="#" onclick="link(10,3); return false;"><img src="../image/join_bt.gif" alt="회원가입" width="49" height="13" /></a></li>
        <li><a href="#" onclick="link(15,1); return false;"><img src="../image/customer_bt.gif" alt="고객센터" width="49" height="13" /></a></li>
        <li><a href="#" onclick="link(11,1); return false;"><img src="../image/sitemap_bt.gif" alt="사이트맵" width="44" height="13" /></a></li>
      </ul>
      
      <ul class="btn">        
		<li style='position:absolute; margin-left:140px;'><a href="#" onclick="link(8,1); return false;" onfocus='blur()' onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image73','','/image/score2_bt02.gif',1)"><img src="/image/score2_bt.gif" name="Image73" border="0" id="Image73" alt="국내외 실시간 경기정보" /></a></li>  
      </ul>
    </div>
  </div>
  <!--//top_outer-->

<!--content_outer-->
<div id="content_outer">
<!--content_left-->
<div id="content_left">
      
	  
<!--sub_topmenu-->
<script type="text/javascript">flashWrite('/image/subtopmenu.swf?PageNum='+hn+'&subNum='+sn,900,99,'','#ffffff','transparent')</script><noscript>메인메뉴</noscript>
<!--//sub_topmenu-->
<div id="left_outer">
<script type="text/javascript">flashWrite('image/leftmenu.swf?PageNum='+sn+'&subNum='+cn,171,250,'','#ffffff','transparent')</script><noscript>서브메뉴</noscript>
</div>

 
<!--right_outer-->
      <div id="right_outer">
        <div id="title_outer">
		<!--현재위치시작-->
          <div id="title"><script type="text/javascript">getSubTitle('hall');</script></div>
          <div id="location"><script type="text/javascript">path();</script></div>
		  <!--현재위치끝-->
        </div>
       
		
		<!--내용시작-->
        <div id="content">
          <table width="100%" class="tbl_01" style="background-image:url(image/idpw_find_bg.gif); height: 504px;">
            <tr>
              <td height="61" colspan="2">&nbsp;</td>
            </tr>
            <tr>
              <td width="20%">&nbsp;</td>
              <td width="80%" valign="top"><p><img src="image/idfind_tit.gif" alt="아이디 찾기 이름 및 주민등록번호를 정확히 입력해 주십시오." width="418" height="96" /></p>
                <!--아이디찾기-->
                <table width="350" class="tbl_01">
				<form id="form1" name="form1" method="post" action="">
				<input type='hidden' name="mode" value="idfind">
                  <caption>
                  아이디찾기
                  </caption>
                  <tr>
                    <td width="89" height="28"><img src="image/name_tit.gif" alt="이름" width="87" height="18" /></td>
                    <td width="118"><span class="id">
                      <input type="text" name="name" class="input_basic" id="login3" size="17"/>
                      </span></td>
                    <td width="127" rowspan="2"><img src="image/find_bt.gif" alt="검색" width="77" height="51" onclick="chk_form()" style="cursor:hand"/></td>
                  </tr>
                  <tr>
                    <td height="28"><img src="image/num_tit.gif" alt="주민등록번호" width="87" height="18" /></td>
                    <td><span class="id">
                      <input type="text" name="jumin1" class="input_basic" id="login2" size="6" style="ime-mode:disabled" onKeypress="if(event.keyCode < 45 || event.keyCode > 57) event.returnValue = false;"maxlength=6/>
                      -
                      <input type="password" name="jumin2" class="input_basic" id="login4" size="7" style="ime-mode:disabled" onKeypress="if(event.keyCode < 45 || event.keyCode > 57) event.returnValue = false;" maxlength=7/>
                      </span></td>
                  </tr>
                </form>
				</table>
                <!--//아이디찾기-->
                <!--아이디패스워드찾기-->
                <p><img src="image/idpwfind_tit.gif" alt="아이디패스워드찾기 이름 및 주민등록번호,아이디,이메일을 정확히 입력해 주십시오." width="530" height="114" /></p>
                <table width="350" class="tbl_01">
				<form id="form2" name="form2" method="post" action="">
				<input type='hidden' name="mode" value="pwdfind">
				<input type="hidden" name="tag" value="1">

				  <caption>
                  아이디패스워드찾기
                  </caption>
                  <tr>
                    <td width="89" height="28"><img src="image/id2_tit.gif" alt="아이디" width="87" height="18" /></td>
                    <td width="118"><span class="id">
                      <input type="text" name="id" class="input_basic" id="login" size="17" style="ime-mode:inactive"/>
                      </span></td>
                    <td width="127" rowspan="4"><img src="image/find_bt.gif" alt="검색" width="77" height="51" onclick="chk_form2()" style="cursor:hand"/></td>
                  </tr>
                  <tr>
                    <td height="28"><img src="image/name_tit.gif" alt="이름" width="87" height="18" /></td>
                    <td><span class="id">
                      <input type="text" name="name" class="input_basic" id="login7" size="17"/>
                      </span></td>
                  </tr>
                  <tr>
                    <td height="28"><img src="image/num_tit.gif" alt="주민등록번호" width="87" height="18" /></td>
                    <td><span class="id">
                      <input type="text" name="jumin1" class="input_basic" id="login5" size="6" style="ime-mode:disabled" onKeypress="if(event.keyCode < 45 || event.keyCode > 57) event.returnValue = false;" maxlength=6/>
                      -
                      <input type="password" name="jumin2" class="input_basic" id="login6" size="7" style="ime-mode:disabled" onKeypress="if(event.keyCode < 45 || event.keyCode > 57) event.returnValue = false;" maxlength=7/>
                      </span></td>
                  </tr>
                  <tr>
                    <td height="28"><img src="image/email_tit.gif" width="87" height="18" alt="이메일" /></td>
                    <td><span class="id">
                      <input type="text" name="email" class="input_basic" id="login8" size="17"/>
                      </span></td>
                  </tr>
                </form>
				</table>
                <!--//아이디패스워드찾기--></td>
            </tr>
          </table>
        </div>
        <!--내용끝-->
<iframe name="iframe1" width="0" height="0" frameborder=0 scrolling=no marginwidth=0 marginheight=0 leftmargin=0 topmargin=0></iframe>


      </div>
      <!--//right_outer-->
    </div>
    <!--//content_left-->


    
<!--
<div id="rightQuickMenu" style="float: left; width: 75px; text-align: right;"><img src="../image/quick.gif" width="71" height="360" />
<script type="text/javascript" src="../../common/js/rightScroll.js"></script>
<script type="text/javascript">
var ACG = new ScroolTop("ACG", "rightQuickMenu","500");
</script>
</div>
-->




<script type="text/javascript" src="/common/js/Scroll.js"></script>
<div id="floating"  style="position:absolute;" >
  <script type="text/javascript">flashWrite('../image/quick_20120405.swf',71,219,'','#ffffff','transparent')</script><!--<A HREF="/member/price_info.php"><img src='http://www.7070world.com/image/coin.jpg'></A>--><noscript>퀵링크</noscript>
  
</div>
<script>
$(document).ready(function(){
  var $doc           = $(document);
  var position       = 0;
  var top = $doc.scrollTop(); //현재 스크롤바 위치
  var screenSize     = 0;        // 화면크기
  var halfScreenSize = 0;    // 화면의 반

  /*사용자 설정 값 시작*/
  var pageWidth      = 1100; // 페이지 폭, 단위:px
  var leftOffet      = 415;  // 중앙에서의 폭(왼쪽 -, 오른쪽 +), 단위:px
  var leftMargin     = 1000; // 페이지 폭보다 화면이 작을때 옵셋, 단위:px, leftOffet과 pageWidth의 반만큼 차이가 난다.
  var speed          = 1500;     // 따라다닐 속도 : "slow", "normal", or "fast" or numeric(단위:msec)
  var easing         = 'swing'; // 따라다니는 방법 기본 두가지 linear, swing
  var $layer         = $('#floating'); // 레이어 셀렉팅
  var layerTopOffset = 90;   // 레이어 높이 상한선, 단위:px
  $layer.css('z-index', 10);   // 레이어 z-인덱스
  /*사용자 설정 값 끝*/

  //좌우 값을 설정하기 위한 함수
  function resetXPosition()
  {
    $screenSize = $('body').width();// 화면크기
    halfScreenSize = $screenSize/2;// 화면의 반
    xPosition = halfScreenSize + leftOffet;
    if ($screenSize < pageWidth)
      xPosition = leftMargin;
    $layer.css('left', xPosition);
  }

  // 스크롤 바를 내린 상태에서 리프레시 했을 경우를 위해
  if (top > 0 )
    $doc.scrollTop(layerTopOffset+top);
  else
    $doc.scrollTop(0);

  // 최초 레이어가 있을 자리 세팅
  $layer.css('top',layerTopOffset);
  resetXPosition();

  //윈도우 크기 변경 이벤트가 발생하면
  $(window).resize(resetXPosition);

  //스크롤이벤트가 발생하면
  $(window).scroll(function(){
    yPosition = $doc.scrollTop()+layerTopOffset;
    $layer.animate({"top":yPosition }, {duration:speed, easing:easing, queue:false});
  });
});
</script>
<!--레이어 HTML 마크업은 아주 간단하게. ID만 주는정도로 끝..(position:absolute는 줘야 합니다..)-->




</div>
  
<!--//content_outer-->
</div>
<!--//outer-->


<!--footer-->
<div class="space20"></div>
<div id="footer">
  <p class="logo"><img src="../image/copy_logo.gif" width="200" height="50" /></p>
  <ul class="ban">
    <li><a href="#" onclick="link(18,1); return false;"><img src="../image/copy_ban1.gif" alt="7070WORLD소개" /></a></li>
    <li><a href="#" onclick="link(15,1); return false;"><img src="../image/copy_ban2.gif" alt="고객센터" /></a></li>
	<li><a href="#" onclick="link(15,4); return false;"><img src="../image/copy_ban22.gif" alt="이벤트" /></a></li>
    <li><a href="#" onclick="link(100,1); return false;"><img src="../image/copy_ban3.gif" alt="개인정보취급방침" /></a></li>
    <li><a href="#" onclick="link(100,2); return false;"><img src="../image/copy_ban4.gif" alt="이용약관" /></a></li>
  </ul>
  <p class="address"> <img src="../image/copy_img_01.gif" width="620" height="43" /></p>
</div>
<!--//footer-->
</body>
</html>
