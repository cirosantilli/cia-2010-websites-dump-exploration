function SetAddCategoriesValidationFalse() {
    ValidatorEnable($get('ctl00_ContentPlaceHolder1_RegistrationStep2Control_rfvAddCategory'), false);
    ValidatorEnable($get('ctl00_ContentPlaceHolder1_RegistrationStep2Control_rfvAddSubcategory'), false);
    $get('ctl00_ContentPlaceHolder1_RegistrationStep2Control_lblCategoryAlreadyAdded').innerHTML = "";
}

function AllErrorMsgsEmpty() {

    $get('ctl00_ContentMain_AdminCategories3_lblError').innerHTML = "";
    $get('ctl00_ContentMain_AdminCategories3_lblSaveCategory').innerHTML = "";
    $get('ctl00_ContentMain_AdminCategories3_txtNewCategory').value = "";
    $get('ctl00_ContentMain_AdminCategories3_txtSubCategory').value = "";
    $get('ctl00_ContentMain_AdminCategories3_txtBusinessReferralFee').value = "";
    $get('ctl00_ContentMain_AdminCategories3_txtBusinessMemberFee').value = "";

}
function openChatWindow(arg1, arg2) {
   
     window.open('BigWorldsmallChat/MessengerWindow.aspx?init=1&peepid=' + arg1 + '&target=' + arg2, 'InstantMessageWindow', 'width=600,height=400,resizable=0,menubar=0,status=0,toolbar=0');
    return false;
}
function openMessengerWindow(arg1,arg2) {
  
    window.open('BigWorldsmallChat/ChatWindow.aspx?id=' + arg1 + '&Isgroup_neighbor=' + arg2, 'ChatWindow', 'width = 720, height = 400, resizable = 0, menubar = 0, status = 0, toolbar = 0');
    return false;
}
function openChatWindowNew(arg1, arg2,arg3) {

    window.open('BigWorldsmallChat/MessengerWindow.aspx?init=1&targetcustid=' + arg1 + '&sendercustid=' + arg2 + '&target=' + arg3, 'InstantMessageWindow', 'width=600,height=400,resizable=0,menubar=0,status=0,toolbar=0');
    return false;
}
function openMessengerWindowNew(arg1, arg2,arg3) {

    window.open('BigWorldsmallChat/ChatWindow.aspx?id=' + arg1 + '&Isgroup_neighbor=' + arg2 + '&chatroom=' + arg3, 'ChatWindow', 'width = 720, height = 400, resizable = 0, menubar = 0, status = 0, toolbar = 0');
    return false;
}
//function AllErrorMsgsEmptyofReferralCategories() {
//    alert('hii');
//    $get('ctl00_ContentMain_ReferralCategories1_lblerrormsg').innerHTML = "";
//    $get('ctl00_ContentMain_ReferralCategories1_lbldivmsgSuccess').innerHTML = "";
//    //    $get('<%= lblerrormsg.ClientID %>').innerHTML = "";
//    //    $get('<%= lbldivmsgSuccess.ClientID %>').innerHTML = "";
//}

function ValidationFalseOfAddCategories() {

    ValidatorEnable(('ctl00_ContentPlaceHolder1_RegistrationStep2Control_rfvAddCategory'), false);
    ValidatorEnable(('ctl00_ContentPlaceHolder1_RegistrationStep2Control_rfvAddSubcategory'), false);
}

function SetPeepsValidationFalse() {

    ValidatorEnable($get('ctl00_ContentMain_ctrlMyPeeps_rfvInviteFriendToBIGWORLDsmall'), false);
    ValidatorEnable($get('ctl00_ContentMain_ctrlMyPeeps_rfvSearchFriendsToNetwork'), false);
    $get('ctl00_ContentMain_ctrlMyPeeps_lblNotFoundFriend').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_txtSearchFriendsToNetwork').value = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_cvSearchFriendsToNetwork').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_cvInviteFriendToBIGWORLDsmall').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_txtInviteFriendToBIGWORLDsmall').value = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_lblInviteFriendBigWorldSmall').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyPeeps_lblInvitationSent').innerHTML = "";

}
function ValidatorDisableOfBusinessRegistation() {
    var text1 = document.getElementById('ctl00$ContentPlaceHolder1$BusinessRegistrationFirstStep1$txtAddress1').value;
    var text2 = document.getElementById('ctl00$ContentPlaceHolder1$BusinessRegistrationFirstStep1$txtAddress2').value;

    if ((text1 == null || text1 == "") && (text2 == null || text2 == "")) {
        ValidatorEnable(('ctl00_ContentPlaceHolder1_BusinessRegistrationFirstStep1_rfvBusinessAddress1'), true);
        return false;
    }

    else if (text1 == "" && text2 != "") {

        ValidatorEnable(('ctl00_ContentPlaceHolder1_BusinessRegistrationFirstStep1_rfvBusinessAddress1'), false);
        return false;
    }
    else {
        ValidatorEnable(('ctl00_ContentPlaceHolder1_BusinessRegistrationFirstStep1_rfvBusinessAddress1'), false);
        return false;
    }

}
function SetBusinessValidationFalse() {

    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_lblNotFoundBusiness').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_txtSearchBusiness').value = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_txtBusinessName').value = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_txtComments1').value = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_txtContactName').value = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_txtEmailAddress').value = "";
    //$get('ctl00_ContentMain_ctrlMyTrustedBusiness_InviteBusiness_rfSearchBusiness').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_rfvBusinessName').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_rfvContactName').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_rfvEmailAddress').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_regEmail').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_rfvCategory').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyTrustedBusiness_rfvSubCategory').innerHTML = "";




}
function SetGroupValidationFalse() {
    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblNotFoundGroup').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblNoSelectedGroup').innerHTML = "";
    $get('ctl00$ContentMain$ctrlMyGroupsAndNeighborhoods$txtGroups').value = "";
    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblSuccessMsg').innerHTML = "";
}

function SetNeighborValidationFalse() {

    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblNoSelectedNeighbor').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblNotFoundNeighborhoods').innerHTML = "";
    $get('ctl00_ContentMain_ctrlMyGroupsAndNeighborhoods_lblSuccess').innerHTML = "";
}
function SetGroupValidationFalseInSecondStep() {
    $get('ctl00_ContentPlaceHolder1_Control2_rfvGroup').innerHTML = "";
    $get('ctl00$ContentPlaceHolder1$Control2$txtGroup').value = "";
}

function SetNeighborValidationFalseInSecondStep() {

    $get('ctl00_ContentPlaceHolder1_Control2_rfvState').innerHTML = "";
    $get('ctl00_ContentPlaceHolder1_Control2_txtNeighbor').value = "";
    $get('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor').innerHTML = "";

}




ValidatorDisable = function() {

    if (document.getElementById('_ispostback')) {

        ValidatorEnable(('ctl00_ContentMain_BuildNetworkControl_rfvddState'), false);
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor'), false);
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvGroup'), false);
        document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingNeighbor').innerText = '';
        document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingGroup').innerText = '';

    }
}

function msieversion() {
    var ua = window.navigator.userAgent
    var msie = ua.indexOf("MSIE ")

    if (msie > 0)      // If Internet Explorer, return version number
        return parseInt(ua.substring(msie + 5, ua.indexOf(".", msie)))
    else                 // If another browser, return 0
        return 0
}

function ValidateDropDownSelection(source, arguments) {
    var selectedIndex = document.getElementById('ctl00_ContentPlaceHolder1_Control1_ddCountry').value;
    if (null != selectedIndex) {
        var iValue = new Number(selectedIndex);
        if (iValue > 0) {
            arguments.IsValid = true;
        }
        else {
            arguments.IsValid = false;
        }
    }
    else {
        arguments.IsValid = false;
    }

    //var browserversion = msieversion();
    //if (browserversion > 0) {
    //if country is canada or USA
    var text = document.getElementById('ctl00$ContentPlaceHolder1$Control1$txtState').value;
    if ((arguments.IsValid) && (selectedIndex == 38)) {

        document.getElementById('Div_rfvState').style.display = '';
        document.getElementById('Div_rfvStateTxt').style.display = 'none';
        document.getElementById('ctl00$ContentPlaceHolder1$Control1$txtState').value = '';
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control1_rfvStateTxt'), false)
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control1_rfvState'), true)
    }
    else if ((arguments.IsValid) && (selectedIndex == 223)) {

        document.getElementById('Div_rfvState').style.display = '';
        document.getElementById('Div_rfvStateTxt').style.display = 'none';
        document.getElementById('ctl00$ContentPlaceHolder1$Control1$txtState').value = '';
    }
    else {
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control1_rfvStateTxt'), true)
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control1_rfvState'), false)
        document.getElementById('Div_rfvStateTxt').style.display = '';
        document.getElementById('ctl00$ContentPlaceHolder1$Control1$txtState').style.display = '';
        document.getElementById('Div_rfvState').style.display = 'none';
    }
}


function CloseNeighbor() {
    document.getElementById('div_addneighbor').style.display = 'none';
    document.getElementById('fade').style.display = 'none';
    return false;
}

function CloseGroup() {
    document.getElementById('Div_AddGroup').style.display = 'none';
    document.getElementById('fade').style.display = 'none';
    return false;
}

function IsExist(type) {
    if (type.toString() == 'Step2') {
        var text = document.getElementById('ctl00$ContentPlaceHolder1$Control2$txtNeighbor').value;
        var SelectedValue = document.getElementById('ctl00$ContentPlaceHolder1$Control2$ddlState').value;
        if (SelectedValue == 38 || SelectedValue == 223) {
            alert('Please select State');
            return false;
        }
        else if (null != text && text != "" && SelectedValue != "") {
            arguments.IsValid = true;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor'), false);
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvState'), false);
            //            Neighbor.ISAlreadyExistsNeighborStateWise(SelectedValue, text, onComplete, onError, onTimeOut);
            //            return false;
            return true;
        }
        else {
            arguments.IsValid = false;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor'), true);
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvState'), true);
            document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingNeighbor').innerText = '';
            return false;
        }
    }
    else if (type.toString() == 'GroupAndNeighbor') {
        var text = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$txtNeighbor').value;
        var selectedvalue = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$ddlState').value;
        if (SelectedValue == 38 || SelectedValue == 223) {
            alert('Please select State');
            return false;
        }
        else if (null != text && text != "" && selectedvalue != "Make a Selection") {
            arguments.IsValid = true;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvNeighbor'), false);
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
            Neighbor.ISAlreadyExistsNeighborStateWise(selectedvalue, text, onComplete1, onError, onTimeOut);
            return false;
        }
        else {
            arguments.IsValid = false;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvNeighbor'), true);
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), true);
            document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingNeighbor').innerText = '';
            return false;
        }
    }
    else if (type.toString() == 'BuildNetwork') {

        var text = document.getElementById('ctl00$ContentMain$BuildNetworkControl$txtNeighbor').value;
       
//        if (selectedvalue == 38 || selectedvalue == 223) {
//            alert('Please select State');
//            return false;
//        }
//        else if (null != text && text != "" && selectedvalue != "Make a Selection") {
//            arguments.IsValid = true;
//            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvddState'), false);
//            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvNeighbor'), false);
//            return true;
//            //            Neighbor.ISAlreadyExistsNeighborStateWise(selectedvalue, text, onCompleteBuildNetwork, onError, onTimeOut);
//            //            return false;
//        }
//        else {
//            arguments.IsValid = false;
//            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvddState'), true);
//            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvNeighbor'), true);
//            document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingNeighbor').innerText = '';
//            return false;
//        }
    }
}
function onCompleteBuildNetwork(args) {
    var iValue = new Number(args);

    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingNeighbor').innerText = 'This Neighbor already exists';
        ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvNeighbor'), false);
        ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvState'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00$ContentMain$BuildNetworkControl$txtNeighbor').value;
        var selectedvalue = document.getElementById('ctl00$ContentMain$BuildNetworkControl$ddlState').value;
        if (selectedvalue == 'Make a Selection') {
            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvState'), false);
            return false;
        }
        if (selectedvalue < 1) {
            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvState'), false);
            return false;
        }
        Neighbor.SaveNeighbor(text, selectedvalue, GetNeighborIDBuildNetwork);
        return false;
    }
}
function onComplete(args) {
    var iValue = new Number(args);
    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingNeighbor').innerText = 'This Neighbor already exists';
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor'), false);
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvState'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00$ContentPlaceHolder1$Control2$txtNeighbor').value;
        var SelectedValue = document.getElementById('ctl00$ContentPlaceHolder1$Control2$ddlState').value;
        if (SelectedValue == 'Make a Selection') {
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
            return false;
        }
        if (SelectedValue < 1) {
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
            return false;
        }
        Neighbor.SaveNeighbor(text, SelectedValue, GetNeighborID);
        return false;
    }
}
function onComplete1(args) {
    var iValue = new Number(args);
    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingNeighbor').innerText = 'This Neighbor already exists';
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvNeighbor'), false);
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$txtNeighbor').value;
        var selectedvalue = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$ddlState').value;

        if (SelectedValue == 'Make a Selection') {
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
            return false;
        }
        if (SelectedValue < 1) {
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
            return false;
        }
        Neighbor.SaveNeighbor(text, selectedvalue, GetNeighborID1);
        return false;
    }
}

function GetNeighborID(args) {
    var iNeighborId = new Number(args);
    var iCustId = document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblSessionvalue').innerHTML;
    Neighbor.SaveCustNeighbor(iCustId, iNeighborId, true);
    alert("Neighbor is Saved Successfully.");
    document.getElementById('div_addneighbor').style.display = 'none';
    document.getElementById('fade').style.display = 'none';
    document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingNeighbor').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvNeighbor'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvState'), false);
    document.getElementById('ctl00$ContentPlaceHolder1$Control2$txtNeighbor').value = '';
    return false;
}

function GetNeighborIDBuildNetwork(args) {
    var iNeighborId = new Number(args);
    var iCustId = document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblSessionvalue').innerHTML;

    Neighbor.SaveCustNeighbor(iCustId, iNeighborId, true);

    document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblSuccess').innerText = "Neighbor is saved successfully";
    //alert("Neighbor is Saved Successfully.");

    document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingNeighbor').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvNeighbor'), false);
    //    ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvState'), false);
    //    document.getElementById('ctl00$ContentMain$BuildNetworkControl$txtNeighbor').value = '';
    return false;
}

function GetNeighborID1(args) {
    var iNeighborId = new Number(args);
    var iCustId = 35;
    Neighbor.SaveCustNeighbor(iCustId, iNeighborId);
    alert("Neighbor is Saved Successfully.");
    document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingNeighbor').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvNeighbor'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvState'), false);
    document.getElementById('ctl00$ContentPlaceHolder1$GNControl$txtNeighbor').value = '';
    return false;
}
function IsGroupExist(type) {
    if (type.toString() == 'Step2') {
        var text = document.getElementById('ctl00$ContentPlaceHolder1$Control2$txtGroup').value;
        if (null != text && text != "") {
            arguments.IsValid = true;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvGroup'), false);
            Grups.ISAlreadyGroup(text, OnCount, onError, onTimeOut);
            return false;
        }
        else {
            arguments.IsValid = false;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvGroup'), true);
            document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingGroup').innerText = '';
            return false;
        }
    }
    else if (type.toString() == 'GroupAndNeighbor') {

        var text = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$txtGroup').value;
        if (null != text && text != "") {
            arguments.IsValid = true;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvGroup'), false);
            Grups.ISAlreadyGroup(text, OnCount1, onError, onTimeOut);
            return false;
        }
        else {
            arguments.IsValid = false;
            ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvGroup'), true);
            document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingGroup').innerText = '';
            return false;
        }
    }
    else if (type.toString() == "BuildNetwork") {
        var text = document.getElementById('ctl00_ContentMain_BuildNetworkControl_txtGroup').value;
        if (null != text && text != "") {
            arguments.IsValid = true;
            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvGroup'), false);
            // Grups.ISAlreadyGroup(text, OnCountBuildGroup, onError, onTimeOut);
            //return false;
            return true;
        }
        else {
            arguments.IsValid = false;
            ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvGroup'), true);
            document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingGroup').innerText = '';
            return false;
        }
    }

}

function OnCount(args) {
    var iValue = new Number(args);
    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingGroup').innerText = 'Cannot add an entity that already exists.';
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvGroup'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00$ContentPlaceHolder1$Control2$txtGroup').value;
        Grups.SaveGroup(text, GetGroupId);
        return false;
    }
}
function OnCount1(args) {
    var iValue = new Number(args);
    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingGroup').innerText = 'Cannot add an entity that already exists.';
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvGroup'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00$ContentPlaceHolder1$GNControl$txtGroup').value;
        Grups.SaveGroup(text, GetGroupId1);
        return false;
    }
}
function OnCountBuildGroup(args) {
    var iValue = new Number(args);
    if (iValue > 0) {
        arguments.IsValid = false;
        document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingGroup').innerText = 'Cannot add an entity that already exists.';
        ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvGroup'), false);
        return false;
    }
    else {
        arguments.IsValid = true;
        var text = document.getElementById('ctl00_ContentMain_BuildNetworkControl_txtGroup').value;
        Grups.SaveGroup(text, GetGroupIdBuildGroup);
        return false;
    }
}

function GetGroupId(args) {
    var iGroupId = new Number(args);
    var iCustId = document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblSessionvalue').innerHTML;
    Grups.SaveCustGroup(iCustId, iGroupId);
    alert("Group is Saved Successfully.");
    document.getElementById('Div_AddGroup').style.display = 'none';
    document.getElementById('fade').style.display = 'none';
    document.getElementById('ctl00_ContentPlaceHolder1_Control2_lblExistingGroup').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control2_rfvGroup'), false);
    return false;
}

function GetGroupId1(args) {
    var iGroupId = new Number(args);
    var iCustId = 65;
    Grups.SaveCustGroup(iCustId, iGroupId);
    alert("Group is Saved Successfully.");
    document.getElementById('ctl00_ContentPlaceHolder1_GNControl_lblExistingGroup').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_GNControl_rfvGroup'), false);
    return false;
}
function GetGroupIdBuildGroup(args) {
    var iGroupId = new Number(args);
    var iCustId = document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblSessionvalue').innerHTML;
    Grups.SaveCustGroup(iCustId, iGroupId, true);
    //alert("Group is Saved Successfully.");
    document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblSuccessMsg').innerText = "Group is Saved Successfully";
    document.getElementById('ctl00_ContentMain_BuildNetworkControl_lblExistingGroup').innerText = "";
    ValidatorEnable(document.getElementById('ctl00_ContentMain_BuildNetworkControl_rfvGroup'), false);
    return false;
}


function onError() {
    alert("Error Comes.")
}
function onTimeOut() {
    alert("Timeout.")
}

function SetCentrePosition(obj) {
    var _height = $(window).height();
    var _width = $(window).width();
    var _left = Math.round(_width / 2) - Math.round(($('#' + obj).width()) / 2)
    var _top = Math.round(_height / 2) - Math.round(($('#' + obj).height()) / 2)
    $('#' + obj).css({ top: _top });
    $('#' + obj).css({ left: _left });
}

function ToggleVisiblityNeighborhoods() {
    document.getElementById('Div_AddNeighbor').className = "visible_userinfo_div white_content";
    document.getElementById('Div_AddNeighbor').style.display = 'block';
   
    return false;
}
function ToggleVisiblityChangeCategory() {
    document.getElementById('Div_Category').className = "visible_userinfo_div white_content";
    document.getElementById('Div_Category').style.display = 'block';
    document.getElementById('fade').style.display = 'block';
    return false;
}
function ToggleVisiblityAddCategory() {
    document.getElementById('div_AddCategory').className = "visible_userinfo_div white_content";
    document.getElementById('div_AddCategory').style.display = 'block';
    document.getElementById('fade').style.display = 'block';
    return false;
}


function ToggleVisiblityReferrals() {
    document.getElementById('divPopUp').className = "visible_userinfo_div white_content";
    document.getElementById('divPopUp').style.display = 'block';
    document.getElementById('fade').style.display = 'block';
    return false;
}

function ToggleVisiblityGroups() {
    document.getElementById('Div_AddGroup').className = "visible_userinfo_div white_content";
    document.getElementById('Div_AddGroup').style.display = 'block';
    document.getElementById('fade').style.display = 'block';
    return false;
}
function SelectAllGroupCheckboxes(spanChk, type) {
    if (type.toString() == 'Step2') {
        Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control2_gvGroups');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }

    else if (type.toString() == 'GroupAndNeighbor') {
        Parent = document.getElementById('ctl00_ContentPlaceHolder1_GNControl_gvGroups');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }

    else
    { return false; }

}
function SelectAllSuggestedGroups(spanChk) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    Parent = document.getElementById('ctl00_ContentPlaceHolder1_GNControl_gvSuggestedGroups');
    var items = Parent.getElementsByTagName('input');
    for (i = 0; i < items.length; i++) {
        if (items[i].id != Chk && items[i].type == "checkbox") {
            if (items[i].checked != IsChecked) {
                items[i].click();
            }
        }
    }
}





function SelectAllNeighborCheckboxes(spanChk, type) {
    if (type.toString() == 'Step2') {
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control2_gvNeighbor');
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }
    }
    else if (type.toString() == 'GroupAndNeighbor') {
        Parent = document.getElementById('ctl00_ContentPlaceHolder1_GNControl_gvNeighbor');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }
    else
    { return false; }
}
function SelectAllSuggestedNeighbors(spanChk) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control2_gvSuggestedNeighbors');
    var items = Parent.getElementsByTagName('input');
    for (i = 0; i < items.length; i++) {
        if (items[i].id != Chk && items[i].type == "checkbox") {
            if (items[i].checked != IsChecked) {
                items[i].click();
            }
        }
    }
}
function SelectAllPeepsCheckboxes(spanChk, type) {

    if (type.toString() == 'RegistrationStep3') {
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control3_gvFriends');
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }
    }
    else if (type.toString() == 'InviteOrAddPeeps') {
        Parent = document.getElementById('ctl00_ContentMain_ctrlMyPeeps_gvMyPeeps');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }

    else if (type.toString() == "InviteaPeep") {
        Parent = document.getElementById('ctl00_ContentMain_InvitePeepControl_gvFriends');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }
    else {
        Parent = document.getElementById('ctl00_ContentMain_ctrlMyPeeps_gvFriends');
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }
    }


}

function SelectAllExistingBusinessCheckboxes(spanChk) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control3_gvBusiness');
    var items = Parent.getElementsByTagName('input');
    for (i = 0; i < items.length; i++) {
        if (items[i].id != Chk && items[i].type == "checkbox") {
            if (items[i].checked != IsChecked) {
                items[i].click();
            }
        }
    }
}

function SelectAllExistingBusiness(spanChk, type) {
    if (type.toString() == "InviteBusiness") {
        var IsChecked = spanChk.checked;
        var Chk = spanChk;

        Parent = document.getElementById('ctl00_ContentMain_InviteBusinessControl_gvBusiness');
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }
    }
    else if (type.toString() == "InviteorAddBusiness") {
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        Parent = document.getElementById('ctl00_ContentMain_ctrlMyTrustedBusiness_InviteBusiness_gvBusiness');
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }
    }
    else {
        var IsChecked = spanChk.checked;
        var Chk = spanChk;
        Parent = document.getElementById('ctl00_ContentMain_ctrlMyTrustedBusiness_gvBusiness');
        var items = Parent.getElementsByTagName('input');
        for (i = 0; i < items.length; i++) {
            if (items[i].id != Chk && items[i].type == "checkbox") {
                if (items[i].checked != IsChecked) {
                    items[i].click();
                }
            }
        }

    }
}

function SelectAllSuggestedGroupsCheckboxes(spanChk) {
    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    Parent = document.getElementById('ctl00_ContentPlaceHolder1_Control2_gvSuggestedGroups');
    var items = Parent.getElementsByTagName('input');
    for (i = 0; i < items.length; i++) {
        if (items[i].id != Chk && items[i].type == "checkbox") {
            if (items[i].checked != IsChecked) {
                items[i].click();
            }
        }
    }
}


function HighlightRow(chkB) {
    var IsChecked = chkB.checked;
    if (IsChecked) {
        chkB.parentElement.parentElement.style.backgroundColor = '#228b22';
        chkB.parentElement.parentElement.style.color = 'white';
    } else {
        chkB.parentElement.parentElement.style.backgroundColor = 'white';
        chkB.parentElement.parentElement.style.color = 'black';
    }
}

function ISEmptyBusinessTextBox() {
   
   
    var text = document.getElementById('ctl00$ContentPlaceHolder1$Control3$txtSearchBusiness').value;
    if (null != text || text != "") {
        ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_Control3_rfSearchBusiness'), true);
        document.getElementById('ctl00_ContentMain_ctrlMyTrustedBusiness_InviteBusiness_lblNotFoundBusiness').innerHTML = "";
        document.getElementById('ctl00_ContentMain_ctrlMyTrustedBusiness_InviteBusiness_lblNotFoundBusiness').innerText = "";
        return false;

    }
    else
    { return true; }
}

function ShowInvitation(spanChk, type) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    if (!IsChecked) {
        document.getElementById('ctl00_ContentPlaceHolder1_Control3_pnlMsg').className = 'visible';
    }
    else {
        document.getElementById('ctl00_ContentPlaceHolder1_Control3_pnlMsg').className = 'hidden';
    }
}

function ShowInvitationInPeeps(spanChk, type) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;
    if (!IsChecked) {
        document.getElementById('ctl00_ContentMain_InvitePeepControl_pnlMsg').className = 'visible';
    }
    else {
        document.getElementById('ctl00_ContentMain_InvitePeepControl_pnlMsg').className = 'hidden';
    }
}
function ShowInvitation1(spanChk, type) {
    var IsChecked = spanChk.checked;
    var Chk = spanChk;

    if (!IsChecked) {

        document.getElementById('ctl00_ContentMain_ctrlMyPeeps_InvitePeeps_pnlMsg').className = 'visible';
    }
    else {

        document.getElementById('ctl00_ContentMain_ctrlMyPeeps_InvitePeeps_pnlMsg').className = 'hidden';
    }
}

function SelectAllRSS(spanChk, type) {

    var IsChecked = spanChk.checked;
    var Chk = spanChk;

    if (IsChecked) {
        var cChat = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkChats');
        cChat.checked = true;
        var cEmail = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkEmail');
        cEmail.checked = true;
        var cReferralActivities = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkReferralActivities');
        cReferralActivities.checked = true;
//        var cNone = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkNone');
//        cNone.checked = false;
    }
    else {
        var cChat = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkChats');
        cChat.checked = false;
        var cEmail = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkEmail');
        cEmail.checked = false;
        var cReferralActivities = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkReferralActivities');
        cReferralActivities.checked = false;
    }
}
function SelectNoneRSS(spanChk, type) {
    var IsChecked = spanChk.checked;
    var Chk = spanChk;

    if (IsChecked) {
        var cChat = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkChats');
        cChat.checked = false;
        var cEmail = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkEmail');
        cEmail.checked = false;
        var cReferralActivities = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkReferralActivities');
        cReferralActivities.checked = false;
        var cAll = document.getElementById('ctl00_ContentMain_ctrlChatEmailRss_chkAll');
        cAll.checked = false;
    }
}



function popup(url) {
    var width = 800;
    var height = 500;
    var left = (screen.width - width) / 2;
    var top = (screen.height - height) / 2;
    var params = 'width=' + width + ', height=' + height;
    params += ', top=' + top + ', left=' + left;
    params += ', directories=no';
    params += ', location=no';
    params += ', menubar=no';
    params += ', resizable=yes';
    params += ', scrollbars=yes';
    params += ', status=no';
    params += ', toolbar=no';
    newwin = window.open(url, 'windowname5', params);
    if (window.focus) { newwin.focus() }
    return false;
}

function ExpandCategory(lnk, dg) {

    if (document.getElementById(lnk).innerHTML == '+') {
        document.getElementById(dg).className = 'visible';
        document.getElementById(lnk).innerHTML = '-';
    }
    else {
        document.getElementById(dg).className = 'hidden';
        document.getElementById(lnk).innerHTML = '+';
    }
    return false;
}
function FillData(spanChk, type) {

    var IsChecked = spanChk.checked;
    //alert(IsChecked);
    var Chk = spanChk;

    if (!IsChecked) {

        document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').className = 'hidden';
        document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').style.display = 'none';

    }
    else {
        document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').className = 'visible';
        document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').style.display = '';
        //    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardAddress1').value=  document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtAddress1').value;
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardAddress2').value=document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtAddress2').value;
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardCity').value= document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCity').value;
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlCountry').value= document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddCountry').value;
        //     alert(document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlCountry').value);
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlState').value= document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddState').value;
        //     alert(document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlState').value);
        //     
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardZip').value=document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtZip').value;
        //     document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardPhone').value= document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtPhone').value;
        //     ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardCity'), false);
        //     ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvddlCountry'), false);
        //     ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvddlState'), false);
        //     ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardZip'), false);
        //     ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardPhone'), false);
    }
}

function FillData1() {

    var text = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddCountry').options[document.getElementById('<%= ddCountry.ClientID %>').selectedIndex].value;
    alert(text);
    document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').className = 'hidden';
    document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_tbCreditCardInfo').style.display = 'none';
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardAddress1').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtAddress1').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardAddress2').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtAddress2').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardCity').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCity').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlCountry').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddCountry').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddlState').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$ddState').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardZip').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtZip').value;
    document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtCreditCardPhone').value = document.getElementById('ctl00$ContentPlaceHolder1$BusinessFirstStepControl$txtPhone').value;
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardCity'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvddlCountry'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvddlState'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardZip'), false);
    ValidatorEnable(document.getElementById('ctl00_ContentPlaceHolder1_BusinessFirstStepControl_rfvCreditCardPhone'), false);

}

function LimitChars(element, noc) {
    var str = document.getElementById(element).value
    if (document.getElementById(element).type == "textarea") {
        if (str.length >= noc - 1) {
            document.getElementById(element).value = str.substring(0, noc);
        }
    }
}
