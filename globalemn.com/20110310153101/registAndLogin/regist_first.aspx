

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml" >
<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8" /><title>
	环球机电网,机电行业全球资源整合服务商
</title><meta name="Keywords" content="环球机电网" /><meta name="Description" content="环球机电网" /><meta name="Copyright" content="环球机电网" /><meta name="author" content="环球机电网" /><meta content="all" name="robots" /><link href="css/index.css" rel="stylesheet" type="text/css" />

<style type="text/css">
.style1
{
    width: 70%;
    margin-left:auto;
    margin-right:auto;
}
</style>
<script type="text/javascript" src="../javascript/jquery-1.3.2.min.js" ></script>
<script type="text/javascript" src="../javascript/regist.js"></script>	
<script src="../HC/Hui.Common.js" type="text/javascript"></script>
<script src="../HC/Hui.Reg.js" type="text/javascript"></script>
<script type="text/javascript" >
//    function reloadcode() 
//    { 
//        document.getElementById('temp_code').src = '../ValidateCode1.aspx?id=' + Math.random(); 
//    }
function IsAgree(){
	if(!S("CheckBox1").checked){
		alert("请选中遵守环球机电网协议！");
		return false;
	}
	return true;
}
</script>


</head>
<body>
<form name="form1" method="post" action="regist_first.aspx" id="form1">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUKLTczNDk1MzM2OA9kFgICAw9kFgoCCQ8QDxYGHg1EYXRhVGV4dEZpZWxkBQhxdWVzdGlvbh4ORGF0YVZhbHVlRmllbGQFAmlkHgtfIURhdGFCb3VuZGdkEBUIDeaIkeeahOWnk+WQjT8k5Lit5Zu95ZOq6YeM5pyA5aW9546p77yM5pyA5YiS566X77yfG+S4reWbveacieWkmuWwkeS4quecgeS7ve+8nyHmiJHmnIDllpzmrKLnmoTmsLTmnpzmmK/ku4DkuYjvvJ8e5oiR54i454i455qE5aaI5aaI5Y+r5LuA5LmI77yfFeaIkeeahOWls+WPi+aYr+iwge+8nxXmiJHnmoTnlLflj4vmmK/osIHvvJ8b5oiR5pyA5Zac5qyi5ZOq5a626aSQ5Y6F77yfFQgBMQEyATMBNQE2ATcBOAE5FCsDCGdnZ2dnZ2dnZGQCEQ8PZBYCHgdvbmtleXVwBRdDaGVja0NvZGVJc1JpZ2h0KHRoaXMpO2QCEw8WBh4Hb25jbGljawUsUmVzZXRDaGVja0NvZGUodGhpcywnVGV4dEJveDYnLCdDaGVja0NvZGUnKTseA2FsdAUJ5o2i5LiA5bygHgVzdHlsZQUPY3Vyc29yOnBvaW50ZXI7ZAIXDw8WAh4NT25DbGllbnRDbGljawU5cmV0dXJuIENoZWNrUmVnT25TdWJtaXQoJycsICdUZXh0Qm94NicsICcnLCAnJywgSXNBZ3JlZSk7ZGQCGQ8WAh4JVHh0Q29kZUlEBQhUZXh0Qm94NmQYAQUeX19Db250cm9sc1JlcXVpcmVQb3N0QmFja0tleV9fFgEFCUNoZWNrQm94Mbz1IosrCN1gcbbp6Hc45AQiTwA8" />

<input type="hidden" name="__EVENTVALIDATION" id="__EVENTVALIDATION" value="/wEWEQKi1eqVBALs0bLrBgLs0fbZDALs0Yq1BQKSi6WLBgKTi6WLBgKQi6WLBgKWi6WLBgKXi6WLBgKUi6WLBgKFi6WLBgKKi6WLBgLs0e58AuzRgtgJAuzRxsYPAoLk17sJAoznisYGBTGVWxJNtUGGTKEZBtbXKXHRaFY=" />
<!--顶部登录栏开始-->
<div class="wrapper">
<div id="logo"><a href="http://www.globalemn.com/"><img src="images/logo.jpg" alt="环球机电网" /></a></div>
<div  id="r_note">
<p><a href="http://www.globalemn.com">首页</a> | <a href="http://www.globalemn.com/help/index.html">商务助手</a> | <a href="http://www.globalemn.com/about/about2.html">会员服务</a> | <a href="http://www.globalemn.com/help/index.html">帮助中心</a></p>
<p>如遇注册问题请拨打<strong> <span class="cred">0575-88125166</span></strong></p>
</div>
</div>
<!--网站标志和搜索条结束-->
<!--注册主体开始-->
<div class="wrapper">
<div class="step_nav_1">
<div class="step_nav_2">
    注册步骤：<span class="step_cnum">1</span><span class="cred"><strong>填写基本注册信息</strong></span><span class="step_num">2</span>  
    选择用户类型并激活<span class="step_num">3</span>  完善用户资料 <span class="step_num">4</span>  
    注册成功
</div>
</div>
<div class="reg_1">
<p class="reg_title">填写基本注册信息</p>
  <p><span class="reg_op"><span class="cred"> *</span>用户名:</span>
      <input name="TextBox1" type="text" id="TextBox1" />
      &nbsp;&nbsp;<span id="spUserName"></span><span id="checkusername" style="vertical-align:bottom;"></span>         
  </p>
  <p><span class="reg_op"><span class="cred"> *</span>密码:</span>
      <input name="TextBox2" type="password" id="TextBox2" />
      &nbsp;&nbsp;<span id="one_pwd"></span>
  </p>
  <p><span class="reg_op">重复输入密码:</span>
      <input name="TextBox3" type="password" id="TextBox3" />
                    
      &nbsp;&nbsp;<span id="two_pwd">6-16位字符</span>
  </p>
  <p><span class="reg_op">密码问题:</span>
      <select name="DropDownList1" id="DropDownList1">
	<option value="1">我的姓名?</option>
	<option value="2">中国哪里最好玩，最划算？</option>
	<option value="3">中国有多少个省份？</option>
	<option value="5">我最喜欢的水果是什么？</option>
	<option value="6">我爸爸的妈妈叫什么？</option>
	<option value="7">我的女友是谁？</option>
	<option value="8">我的男友是谁？</option>
	<option value="9">我最喜欢哪家餐厅？</option>

</select>
      &nbsp;&nbsp;<span id="quesiton"></span>
  </p>
  <p><span class="reg_op">答案:</span>
        <input name="TextBox4" type="text" id="TextBox4" />
        &nbsp;&nbsp;<span id="answer"></span>
  </p>
  <p><span class="reg_op">电子邮箱:</span>
        <input name="TextBox5" type="text" id="TextBox5" />
        &nbsp;&nbsp;<span id="email"></span>
  </p>
  <p><span class="reg_op">验证码:</span>
      <input name="TextBox6" type="text" id="TextBox6" onkeyup="CheckCodeIsRight(this);" />
      <img src="../ValidateCode1.aspx" id="temp_code" height="30" onclick="ResetCheckCode(this,'TextBox6','CheckCode');" alt="换一张" style="cursor:pointer;" />
  
  </p>
  <p>
  <span class="reg_op">遵守环球机电网协议</span>
  <input id="CheckBox1" type="checkbox" name="CheckBox1" />
  <a href="/help/help13.html" target="_blank"><span class="reg_xy">阅读环球机电网协议</span></a>
  
  </p>
  <p><span class="reg_op"></span>
  <input type="submit" name="Button1" value="" onclick="return CheckRegOnSubmit('', 'TextBox6', '', '', IsAgree);" id="Button1" class="tj_btn" />
  	
<!-- JS 验证控件，由江鲁辉设计 -->
<script type="text/javascript">
    SetUserNameReg('TextBox1','spUserName','_SUserExist',6,16);
    SetPassWordReg('TextBox2','TextBox3',6,16);
    SetReg('TextBox4',Reg.Text,'问题答案不符合要求',1,false);
    SetSoleReg('TextBox5','email','tc_user','m_email',Reg.EMail,1,0,
    	'请输入正确可用的邮箱','电子邮箱输入不符合要求','邮箱已存在','邮箱验证通过');
    ResetCheckCode('temp_code','TextBox6','CheckCode');
</script>
<!-- JS 验证控件结束 -->

  </p>
</div>
<div class="reg_2">
<br /><br />
<p class="app_bt">注册会员后，您即可享受以下会员服务：</p>
<p><span class="app_icon1"></span>发布产品供求信息，让生意自动找上门</p>
<p><span class="app_icon2"></span>发布公司介绍，提升企业知名度</p>
<p><span class="app_icon3"></span>申请企业旺铺，量身打造全能企业网站</p>
<p><span class="app_icon4"></span>交商友、看商情，时刻掌握行业最新资讯</p>
</div>
</div>
</div>
<!--注册主体结束-->
<!--网站版权开始-->


<!--网站版权开始-->
    <div class="wrapper">
        <div class="blankline">
        </div>
        <div class="copyright">
            <p>
                <a href="/about/index.html" target="_blank">关于本站</a> | <a href="/about/about2.html" target="_blank">机电通</a> | <a
                href="/about/about3.html" target="_blank">网站地图</a> | <a href="/about/about4.html" target="_blank">广告服务</a> | <a href="/about/about5.html" target="_blank">诚聘英才</a> | <a href="/about/about6.html" target="_blank">法律声明</a> |
		<a href="/help/index.html" target="_blank">帮助中心</a> | <a href="/about/about7.html" target="_blank">友情链接</a> | <a
                href="/about/about8.html" target="_blank">联系我们</a>
                </p>
            <p>
                上海：021-63091315 传真：021-63097187 绍兴分公司：0575-88125166 传真：0575-88617170
            </p>
            <p>
                版权所有 环球机电网 <a href="http://www.miibeian.gov.cn/publish/query/indexFirst.action" target="_blank">
                    沪ICP备10213951号-1</a></p>
            <p>
                Copyright©2000-2010 globalemn.com. All Rights Reserved &nbsp;&nbsp;<script language="javascript" type="text/javascript" src="http://js.users.51.la/4449657.js"></script>
            </p>
            <p><a href="http://www.shaoxing.cyberpolice.cn/callthepolice.action?type=website" target="_blank">
            <img style="margin-left: 3px; margin-right: 3px" border="0" src="/images/footimg_03.jpg" width="123" height="52"></a> <a href="http://www.shaoxing.cyberpolice.cn/web/reporting/newreporting/callthepolice.jsp" target="_blank"><img style="margin-left: 3px; margin-right: 3px" border="0" src="/images/footimg_07.jpg" width="122" height="52"></a><a href="http://net.china.com.cn/" target="_blank"><img style="margin-left: 3px; margin-right: 3px" border="0" src="/images/footimg_09.jpg" width="122" height="52"></a></p>
        </div>
    </div>
    <!--网站版权结束-->
<!--网站版权结束-->

</form>
</body>
</html>
