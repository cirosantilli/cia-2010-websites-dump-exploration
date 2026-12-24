//必须有jQuery包
var ok = false;
var message = "";

function showError(obj) {
    message = "<img align='absmiddle' src='../images/icon_err.png' />&nbsp;&nbsp;" + message;
    $(obj).html(message);
    $(obj).removeClass("ok");
    $(obj).addClass("error1");
}

function showOK(message, obj) {
    $(obj).html(message);
    $(obj).removeClass("error1");
    $(obj).addClass("ok");
}

function emailValidate(required, email, obj) {
    if (!required) {
        return;
    }
    if (email.length == 0) {
        ok = false;
        message = "Please input your Email!";
        showError(obj);
        return;
    }
    var self = this;
    var emailRegex = /^\w+([-+.]\w+)*@\w+([-.]\\w+)*\.\w+([-.]\w+)*$/;
    if (!emailRegex.test(email)) {
        ok = false;
        message = "Please input a correct Email.";
        showError(obj);
        return;
    }
    //    $.ajax({
    //        url: "../Services/WAjax.ashx",
    //        type: "POST",
    //        dataType: "json",
    //        data: "email=" + email,
    //        success: function(data)
    //        {
    //            if (data.IsSucceed == "false")
    //            {
    //                message = "Email has been registered!";
    //                showError(obj);
    //                return;
    //            }
    //            message = "<img align='absmiddle' src='../images/icon_acc.png' />&nbsp;&nbsp;Your Email is OK！";

    //            showOK(message, obj);
    //        },
    //        error: function()
    //        {
    //            message = "system error!";
    //            showError(obj);
    //        }
    //    });


    $.post("/Ajax/MemberAction.aspx",
                { "act": "isEmail", "email": email },
    function(json) {
        if (json.s == 1) {
            message = "Email has been registered!";
            showError(obj);
            return;
        }
        else {
            showOK("<img align='absmiddle' src='../images/icon_acc.png' />" + json.msg, obj);
        }
    },
    "json");



}

function loginNameValidate(loginname, obj) {
    if (loginname.length < 4 || loginname.length > 16) {
        message = "Please input 4-16 words!";
        showError(obj);
        return;
    }
    $.post("/Ajax/MemberAction.aspx",
                { "act": "isUsername", "loginname": loginname },
    function(json) {
        if (json.s == 1) {
            message = "Your Username has been registered!";
            showError(obj);
            return;
        }
        else {
            showOK("<img align='absmiddle' src='../images/icon_acc.png' />" + json.msg, obj);
        }
    },
    "json");
    //    $.ajax({
    //        url: "../Services/WAjax.ashx",
    //        type: "POST",
    //        dataType: "json",
    //        data: "loginname=" + loginname,
    //        success: function(data)
    //        {
    //            if (data.IsSucceed == "false")
    //            {
    //                message = "Your Username has been registered!";
    //                showError(obj);
    //                return;
    //            }
    //            message = "<img align='absmiddle' src='../images/icon_acc.png' />&nbsp;&nbsp;Your Username is perfect!";

    //            showOK(message, obj);
    //        },
    //        error: function()
    //        {
    //            message = "system error!";
    //            showError(obj);
    //        }
    //    });

    //showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}

function passwordValidate(string, obj) {

    if (string.length < 6 || string.length > 16) {
        message = "Please input 6-16 words!";
        showError(obj);
        return;
    }

    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}
function LeaveValidate(string, obj) {

    if (string.length < 6 || string.length > 100) {
        message = "Please input 6-100 words!";
        showError(obj);
        return;
    }

    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}
function passwordConfirm(psw1, psw2, obj) {
    if (psw1 != psw2) {
        message = "The password you input twice is not the same one.";
        showError(obj);
        return;
    }
    showOK("", obj);
}

function realNameValidate(name, obj) {
    if (name.length < 2) {
        message = "Please input your name";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}
function TitleNameValidate(name, obj) {
    if (name.length == 0) {
        message = "Please input the Title!";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}
function ContactNameValidate(name, obj) {
    if (name.length == 0) {
        message = "Please input your Email or TEL.";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}
function areaBlockValidate(selectValue, obj) {
    if (selectValue == "0" || selectValue == undefined) {
        message = "请选择正确的区域板块信息";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}

function companyValidate(selectValue, obj) {
    if (selectValue == "0" || selectValue == undefined) {
        message = "请选择正确的中介门店信息";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}

//function phoneNumberValidate(reg, number, obj)
//{
//    //var reg = /^(13[0-9]|15[0|3|6|7|8|9]|18[8|9])\d{8}$/;
//    if (!reg.test(number))
//    {
//        message = "请填写正确的手机号码";
//        showError(obj);
//        return;
//    }
//    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
//}

function phoneNumberValidate(tag, obj) {
    if (tag.length != 11) {
        message = "请填写正确的手机号码";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}


function TelNumberValidate(number, obj) {
    var reg = /^((\d{11})|^((\d{7,8})|(\d{4}|\d{3})-(\d{7,8})|(\d{4}|\d{3})-(\d{7,8})-(\d{4}|\d{3}|\d{2}|\d{1})|(\d{7,8})-(\d{4}|\d{3}|\d{2}|\d{1}))$)/;
    if (!reg.test(number)) {
        message = "请填写正确的电话号码";
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}

function QQNumberValidate(number, obj) {
    var reg = /^-?((\d{1,3}(,\d{3})*?)|\d+)(\.\d{1,2})?$/;
    if (!reg.test(number)) {
        message = "请填写正确的qq号";
        showError(obj);
        return;
    }
    showOK("<img  src='../images/icon_acc.png' />", obj);
}

function IdentityCardNumberValidate(ic, obj) {
    //身份证正则表达式(15位) 
    var isIDCard1 = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$/;
    //身份证正则表达式(18位) 
    var isIDCard2 = /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{4}$/;

    if (isIDCard1.test(ic) || isIDCard2.test(ic)) {
        showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
        return;
    }
    message = "请填写正确的身份证号码";
    showError(obj);
    return;
}

function MendianValidate(selectValue, remark, obj) {

    if ((selectValue != "0" && selectValue != undefined && selectValue != null) || remark.length > 3) {
        showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
        return;
    }
    message = "请选择正确的中介门店信息";
    showError(obj);
}
function MendianValidateOne(selectValue, obj) {

    if (selectValue != "0" && selectValue != undefined && selectValue != null && selectValue != "") {
        showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
        return;
    }
    message = "若您的公司不存请,选择其它公司并填写您公司名称";
    showError(obj);
}
function IsRequested(string, obj, msg) {
    if (string.length < 1) {
        message = msg;
        showError(obj);
        return;
    }
    showOK("<img align='absmiddle' src='../images/icon_acc.png' />", obj);
}