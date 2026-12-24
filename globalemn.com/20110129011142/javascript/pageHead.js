/// <reference path="jquery-1.3.2-vsdoc2.js"/>


jQuery(document).ready(function() {


        jQuery(".search_input").each(function() {

            jQuery(this).bind("focus", function() {

                if (jQuery(this).val().substring(0, 3) == "请输入")
                    jQuery(this).val("");
            });

            jQuery(this).bind("blur", function() {

                if (jQuery(this).val().substring(0, 3) == "请输入" || jQuery.trim(jQuery(this).val()) == "")
                    jQuery(this).val("请输入您要搜索的信息！");

            });


        });


        var temp_path = location.href;
        var array_ = temp_path.split("/");
        if (array_[array_.length - 2] == "Search") {
            var array_temp = array_[array_.length - 1].split("?");

            var temp_str = "b_td";
            ////   公司搜索时
            if (array_temp[0] == "company.aspx") {
                for (var i = 1; i <= 5; i++) {
                    temp_str = temp_str + i;
                    jQuery("#" + temp_str).removeClass();
                }

                jQuery("#b_td2").addClass("current");

                jQuery(".search_wrap").find("div[id^='b_tab_0']").each(function() {
                    jQuery(this).hide();
                });

                jQuery("#b_tab_02").show();

            }

            ////   展会 
            else if (array_temp[0] == "exhibition.aspx") {
                for (var i = 1; i <= 5; i++) {
                    temp_str = temp_str + i;
                    jQuery("#" + temp_str).removeClass();
                }

                jQuery("#b_td4").addClass("current");

                jQuery(".search_wrap").find("div[id^='b_tab_0']").each(function() {
                    jQuery(this).hide();
                });

                jQuery("#b_tab_04").show();
            }

            ////    资讯
            else if (array_temp[0] == "news.aspx") {
                for (var i = 1; i <= 5; i++) {
                    temp_str = temp_str + i;
                    jQuery("#" + temp_str).removeClass();
                }

                jQuery("#b_td5").addClass("current");

                jQuery(".search_wrap").find("div[id^='b_tab_0']").each(function() {
                    jQuery(this).hide();
                });

                jQuery("#b_tab_05").show();
            }

            ////   采购
            else if (array_temp[0] == "procurement.aspx") {
                for (var i = 1; i <= 5; i++) {
                    temp_str = temp_str + i;
                    jQuery("#" + temp_str).removeClass();
                }

                jQuery("#b_td3").addClass("current");

                jQuery(".search_wrap").find("div[id^='b_tab_0']").each(function() {
                    jQuery(this).hide();
                });

                jQuery("#b_tab_03").show();
            }

            ////    产品中心
            else if (array_temp[0] == "product.aspx") {
                for (var i = 1; i <= 5; i++) {
                    temp_str = temp_str + i;
                    jQuery("#" + temp_str).removeClass();
                }

                jQuery("#b_td1").addClass("current");

                jQuery(".search_wrap").find("div[id^='b_tab_0']").each(function() {
                    jQuery(this).hide();
                });

                jQuery("#b_tab_01").show();
            }
        }

    });
    
///////    用户登录
function submit_UserLogin()
{
    var username=jQuery("#ctl00_head1_username").val();
    var userPwd=jQuery("#ctl00_head1_password").val();
    var check_code= getCookie('Code');  //jQuery("#ctl00_head1_hidd_code").val();
    
    if(jQuery.trim(check_code)=="")
    {
        location.href= get_page_root()+"registAndLogin/login.aspx";
    }
    var new_pwd=hex_md5(hex_md5(userPwd).toUpperCase()+"_"+check_code.toLowerCase()).toUpperCase();
    
    jQuery.ajax({
        type:"POST",
        url:get_page_root()+"AJAX/UserLogin.aspx",
        data:"username="+username+"&userpwd="+new_pwd,
        success:function(msg){
            switch(parseInt(msg))
            {
                case -5:alert("非常抱歉，您的IP因恶意行为己被管理员屏蔽！");break;
                case -4:alert('该账户连续三次输入密码出错，己被系统保护！请一个小时后再试！或与我们联系！');break;
                case -3: alert('系统连接出错！');break;
                case -2: location.href=get_page_root()+"system/accountDisable.aspx";break;
                case -1:location.href=get_page_root()+"registAndLogin/choose.aspx";break;
                case 0:location.href=get_page_root() +"registAndLogin/login.aspx";break;
                case 1:location.href=get_page_root() +"person/default.aspx";break;
                case 2:location.href=get_page_root()+"shop/default.aspx";break;
                default:location.href=get_page_root()+"registAndLogin/login.aspx";break;
            };
        }
    });
    
    return false;
}

//  获取用户网站路径；by sgp
function get_page_root() {
    var strUrl = window.location.href;
    var arrUrl = strUrl.split("//");
    var arrUrl1=arrUrl[1].split("/");
   
    strUrl=arrUrl[0]+"//"+arrUrl1[0]+"/";
    
    return strUrl;
}