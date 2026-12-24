
<html xmlns="http://www.w3.org/1999/xhtml">
    <head id="ctl00_Head1"><title>
	iMIS 15 - Calendar
</title><meta http-equiv="X-UA-Compatible" content="IE=EmulateIE7" />
        <style type="text/css">
            .PageTasksPanel
            {
            	position: absolute;
            	bottom: 30px;
            	left: 2px;
            	text-align: center;
            }
        </style>
        <link rel="shortcut icon" href="/imispublic/favicon.ico" type="image/vnd.microsoft.icon" />
<link rel="icon" href="/imispublic/favicon.ico" type="image/vnd.microsoft.icon" />

<script type="text/javascript">


var gDocumentTitle;
var gPostBackFormObject;
var gWindowOnLoad;
var gPostBackFormProcessSubmit;
var gUserLanguage;
var gWebRoot;
var gAdminWebRoot;
var gWebsiteKey;
var gHKey;
var gIsPostBack;


__Document_Head_Init();




function __Document_Head_Init()
{
	if (!__CookiesEnabled())
	  window.location.href = 'http://member.ifmaworld.com/imispublic//NoCookies.html';

	gDocumentTitle = document.title;
	gPostBackFormObject = null;
	gWindowOnLoad = new Array();
	gPostBackFormProcessSubmit = true;
	
	var alertMessage = 'In your browser options, specify a language.';
    if (alertMessage.length != 0)
	    { alert(alertMessage); }

	gUserLanguage = 'en-US';
	
	gWebRoot = '/imispublic';
	gAdminWebRoot = gWebRoot + '/Admin';
	gWebsiteKey = '00000000-0000-0000-0000-000000000000';
	gHKey = '';
	gIsPostBack = false;

	__CloseDisposableWindow();

	
		document.oncontextmenu = __DisableContextMenu;
	
	
}

function __CloseDisposableWindow()
{
	if (__GetCookieValue("Asi.Web.Browser.DisposableWindow.Loaded") == "true")
	{
		var disposableWindow = window.open("", "Asi_Web_Browser_DisposableWindow", "width=1,height=1,top=9999,left=9999,resizable=no,scrollbars=no,location=no,directories=no,status=no,menubar=no,toolbar=no");
		disposableWindow.close();
		document.cookie = "Asi.Web.Browser.DisposableWindow.Loaded=false;path=/";
	}
}

function __CookiesEnabled()
{
	if (__GetCookieValue("Asi.Web.Browser.CookiesEnabled") != "true")
	{
		document.cookie = "Asi.Web.Browser.CookiesEnabled=true;path=/";
		if (__GetCookieValue("Asi.Web.Browser.CookiesEnabled") != "true") 
			return false;
	}
	return true;
}

function __GetCookieValue(cookieName) 
{
	if (document.cookie != null)
	{
		var startPos = document.cookie.indexOf(cookieName + "=");
		if (startPos < 0)
			return null;
		startPos += cookieName.length + 1;
		var endPos = document.cookie.indexOf(";", startPos);
		if (endPos == -1) 
			endPos = document.cookie.length;
		return unescape(document.cookie.substring(startPos, endPos));
	}
	return null;
}

function __WindowOnLoad() 
{
    var  ic = gWindowOnLoad.length;
	for (var i = 1; i < ic; i++) 
	{
	    if (gWindowOnLoad[i] && gWindowOnLoad[i] != __WindowOnLoad) {
		    gWindowOnLoad[i]();
		}
	}
}
function SetDocumentTitle(title) 
{ 
	gDocumentTitle = title; 
}

function CheckCommit(customMessage) 
{
	if (gPostBackFormObject != null)
	{ 
		if (__NeedCommit()) 
		{
			var confirmMessage = customMessage;
			if (confirmMessage == null || confirmMessage == "") 
			{
				confirmMessage = "Continue without saving changes?";
			}
			return confirm(confirmMessage);
		}
	}
	return true;
}

function __DisableContextMenu()
{
	var e = event.srcElement.tagName;
	if (e)
	{
		if (e.toUpperCase() == "INPUT" || e.toUpperCase() == "TEXTAREA")
        {
			event.returnValue = true;
			return true;
        }
	}	
	event.returnValue = false;
	return false;
}
</script>
<meta content="text/html; charset=UTF-8" http-equiv="CONTENT-TYPE" /><meta name="content-language" content="EN" /><meta name="audience" content="ALL" /><meta name="rating" content="General" /><meta name="distribution" content="Global, Worldwide" /><meta name="copyright" content="Advanced Solutions International, Inc." /><meta name="Author" content="Advanced Solutions International, Inc." /><link href="../../App_Themes/iMIS/01-iMIS.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Calendar.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/CalendarSkin.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Communities.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Grid.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Header.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/iMIS.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Legacy.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/NavLeft.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/ObjectBrowser.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Panel.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Print.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/Public.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/WebParts.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/WelcomePage.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/zPanel.css" type="text/css" rel="stylesheet" /><link href="../../App_Themes/iMIS/zPublicFacing.css" type="text/css" rel="stylesheet" /><link rel='SHORTCUT ICON' href='./favicon.ico' /><link href="/iMISpublic/WebResource.axd?d=qPKeyD-h4DzYno2dLKLRkGlHIRTVHrTr5m5-Oq7IZTYSmOCiCfaNr_tobTc5fHNn0&amp;t=633921625940000000" type="text/css" rel="stylesheet" class="Telerik_stylesheet" /><link href="/iMISpublic/WebResource.axd?d=qPKeyD-h4DzYno2dLKLRkGlHIRTVHrTr5m5-Oq7IZTZv6c3L0-mgWV-7QEYvoW1I0&amp;t=633921625940000000" type="text/css" rel="stylesheet" class="Telerik_stylesheet" /><link href="/iMISpublic/WebResource.axd?d=qPKeyD-h4DzYno2dLKLRkGlHIRTVHrTr5m5-Oq7IZTZ4e8Q5jmxl_khL3FvFl6CiVBTWRIWN_PbmMcnSeYnOoQ2&amp;t=633921625940000000" type="text/css" rel="stylesheet" class="Telerik_stylesheet" /></head>
    <body>
	<form name="aspnetForm" method="post" action="EventsCalendar.aspx" id="aspnetForm">
<input type="hidden" name="__CTRLKEY" id="__CTRLKEY" value="" />
<input type="hidden" name="__SHIFTKEY" id="__SHIFTKEY" value="" />
<input type="hidden" name="PageInstanceKey" id="PageInstanceKey" value="e2d89dbc-29c5-4e1a-97a8-264d4c84c742" />
<input type="hidden" name="TemplateUserMessagesID" id="TemplateUserMessagesID" value="ctl00_TemplateUserMessages_ctl00_Messages" />
<input type="hidden" name="PageIsDirty" id="PageIsDirty" value="false" />
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwULLTE3Njg4OTM0NjIPZBYCZg9kFgICAw9kFhICEw9kFgICAQ88KwANAgAPFgIeC18hRGF0YUJvdW5kZ2QMFCsABAVjMDowLDA6MSwwOjIsMToyLDA6MiwxOjIsMDoyLDE6MiwwOjIsMDozLDE6MywwOjMsMTozLDA6MywxOjMsMDozLDE6MywwOjMsMTozLDA6MywxOjMsMDozLDE6MywwOjMsMTozFCsAAhYOHgRUZXh0BRBNZW1iZXIgRGlyZWN0b3J5HgVWYWx1ZQUQTWVtYmVyIERpcmVjdG9yeR4LTmF2aWdhdGVVcmwFHy9pTUlTcHVibGljL0NvcmUvZGlyZWN0b3J5LmFzcHgeB0VuYWJsZWRnHgpTZWxlY3RhYmxlZx4IRGF0YVBhdGgFJDRiMTIzODUzLTI4NDAtNGQ5NC1hYTQ5LTI1Njc2NDQ1NmNlYR4JRGF0YUJvdW5kZ2QUKwACFhAfAQUTRXZlbnRzIFJlZ2lzdHJhdGlvbh8CBRNFdmVudHMgUmVnaXN0cmF0aW9uHwMFIy9pTUlTcHVibGljL0NvcmUvRXZlbnRzL0V2ZW50cy5hc3B4HwRnHwVnHwYFJDg3MmI0MzhjLWU3OTAtNGZlMC05N2E2LTc4Y2U1ZDlhM2YzZR8HZx4IU2VsZWN0ZWRnZBQrAAIWDh8BBQ5NZW1iZXIgUHJvZmlsZR8CBQ5NZW1iZXIgUHJvZmlsZR8DBS0vaU1JU3B1YmxpYy9Db3JlL0FjY291bnRNYW5hZ2VtZW50L0luZGV4LmFzcHgfBGcfBWcfBgUkNDAwNzdhZmItM2ViNS00NjVhLTk2YzktMmZkNzVmOGUyYjE0HwdnZGQCFQ9kFgICAQ9kFgICAQ9kFgICAQ88KwAJAgAPFgQeDU5ldmVyRXhwYW5kZWRkHwBnZAgUKwAEBRMwOjAsMDoxLDA6MiwwOjMsMTozFCsAAhYMHwEFCkV2ZW50IExpc3QfAgUKRXZlbnQgTGlzdB8DBSMvaU1JU3B1YmxpYy9Db3JlL0V2ZW50cy9FdmVudHMuYXNweB8GBSMvaW1pc3B1YmxpYy9jb3JlL2V2ZW50cy9ldmVudHMuYXNweB8HZx4IRXhwYW5kZWRnZBQrAAIWDh8BBQhDYWxlbmRhch8CBQhDYWxlbmRhch8DBSsvaU1JU3B1YmxpYy9Db3JlL0V2ZW50cy9FdmVudHNDYWxlbmRhci5hc3B4HwYFKy9pbWlzcHVibGljL2NvcmUvZXZlbnRzL2V2ZW50c2NhbGVuZGFyLmFzcHgfB2cfCGcfCmdkFCsAAhYMHwEFBlNlYXJjaB8CBQZTZWFyY2gfAwUxL2lNSVNwdWJsaWMvQ29yZS9FdmVudHMvRXZlbnRzQWR2YW5jZWRTZWFyY2guYXNweB8GBTEvaW1pc3B1YmxpYy9jb3JlL2V2ZW50cy9ldmVudHNhZHZhbmNlZHNlYXJjaC5hc3B4HwdnHwpnZGQCGw9kFgJmD2QWAmYPZBYCAgEPFgIeC18hSXRlbUNvdW50ZmQCIQ9kFgoCAw8QZA8WDGYCAQICAgMCBAIFAgYCBwIIAgkCCgILFgwQBQdKYW51YXJ5BQExZxAFCEZlYnJ1YXJ5BQEyZxAFBU1hcmNoBQEzZxAFBUFwcmlsBQE0ZxAFA01heQUBNWcQBQRKdW5lBQE2ZxAFBEp1bHkFATdnEAUGQXVndXN0BQE4ZxAFCVNlcHRlbWJlcgUBOWcQBQdPY3RvYmVyBQIxMGcQBQhOb3ZlbWJlcgUCMTFnEAUIRGVjZW1iZXIFAjEyZxYBAghkAgUPEGQQFQUEMjAwOAQyMDA5BDIwMTAEMjAxMQQyMDEyFQUEMjAwOAQyMDA5BDIwMTAEMjAxMQQyMDEyFCsDBWdnZ2dnFgECAmQCBw8PFgIfAWVkZAIJDzwrAAoBAA8WBB4NTmV4dE1vbnRoVGV4dAUBPh4NUHJldk1vbnRoVGV4dAUBPGRkAgsPDxYEHwEFDShQKSA9IFBlbmRpbmceB1Zpc2libGVoZGQCJw9kFixmDw8WCB4MQXV0b1Bvc3RCYWNrZx8BZR8OaB4NT25DbGllbnRDbGljawURU2hvd1Byb2JsZW1UYWIoKTtkZAIBDxYCHw5oZAICDw8WCB8PZx8BZR8OaB8QBRFTaG93UHJvYmxlbVRhYigpO2RkAgMPFgIfDmhkAgQPDxYIHw9nHwFlHw5oHxAFEVNob3dQcm9ibGVtVGFiKCk7ZGQCBQ8WAh8OaGQCBg8PFggfD2cfAWUfDmgfEAURU2hvd1Byb2JsZW1UYWIoKTtkZAIHDxYCHw5oZAIIDw8WCB8PZx8BZR8OaB8QBRFTaG93UHJvYmxlbVRhYigpO2RkAgkPFgIfDmhkAgoPDxYIHw9nHwFlHw5oHxAFEVNob3dQcm9ibGVtVGFiKCk7ZGQCCw8WAh8OaGQCDA8PFgYfAWUfD2cfDmhkZAINDxYCHw5oZAIODw8WBh8BZR8PZx8OaGRkAg8PFgIfDmhkAhAPDxYIHw9nHwFlHw5oHxAFEVNob3dQcm9ibGVtVGFiKCk7ZGQCEQ8WAh8OaGQCEg8PFggfD2cfAWUfDmgfEAURU2hvd1Byb2JsZW1UYWIoKTtkZAITDxYCHw5oZAIUDw8WBh8BZR8PZx8OaGRkAhUPFgIfDmhkAi8PDxYCHhdFbmFibGVBamF4U2tpblJlbmRlcmluZ2hkZAIwDw8WAh8RaGRkAjEPDxYCHxFoZBYGZg8PFgIfEWhkZAIBDw8WAh8RaGRkAgIPDxYCHxFoZGQCMg8PZBYCHgVzdHlsZQUNZGlzcGxheTpub25lOxYCZg8PZBYCHxIFImJhY2tncm91bmQtY29sb3I6Qmx1ZTtjb2xvcjpXaGl0ZTtkGAIFHl9fQ29udHJvbHNSZXF1aXJlUG9zdEJhY2tLZXlfXxYHBRhjdGwwMCRMb2dpblN0YXR1czEkY3RsMDEFGGN0bDAwJExvZ2luU3RhdHVzMSRjdGwwMwUuY3RsMDAkUGFnZVN1Yk5hdmlnYXRpb25QbGFjZUhvbGRlciRMZWZ0TmF2TWVudQULY3RsMDAkY3RsMTcFE2N0bDAwJEdlbmVyaWNXaW5kb3cFE2N0bDAwJE9iamVjdEJyb3dzZXIFGWN0bDAwJE9iamVjdEJyb3dzZXJEaWFsb2cFKmN0bDAwJFBhZ2VOYXZpZ2F0aW9uUGxhY2VIb2xkZXIkVG9wTmF2TWVudQ8PZAUTRXZlbnRzIFJlZ2lzdHJhdGlvbmQJkCPpwlg7NokaHR2kT1CTwJppRw==" />


<script src="/imispublic/AsiCommon/Scripts/Debug.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/ASICommon.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/ASIUtility.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/ContentManagement.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/Debug.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/System.js" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/Asi.Web.MasterPageBase.js" type="text/javascript"></script>
<script src="/iMISpublic/WebResource.axd?d=A00jjWGobb-LTBofhkDTSg2&amp;t=633750334290014532" type="text/javascript"></script>
<script src="/imispublic/AsiCommon/Scripts/Asi.Web.PanelTemplateControl.js" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=0s528smVd-czJhkUVneF_P5Sq8ifR4V-SQDkdRGfOA3QNKJiJ7dT0F9SPUNu4-2CHmA7n_eN8IRkWBsF8Q5BVDHUyu5-b4XnF8oqcKzWb941&amp;t=ffffffffc365ec2f" type="text/javascript"></script>
<script type="text/javascript">
//<![CDATA[
if (typeof(Sys) === 'undefined') throw new Error('ASP.NET Ajax client-side framework failed to load.');
//]]>
</script>

<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lava9A5mVPkrj4bxtmFuOhERuHA46O0HHGkkGRVlOnwXb0&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lajTDTq5nmfepdRTEY_0pfSo8ehNANwVEctFv-KP4TlNj0&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lava9A5mVPkrj4bxtmFuOhERYrFsZ1RHWNgqjyZ0XH1ksbyNFxSmP9znoyCJD0Rkd4A2&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lava9A5mVPkrj4bxtmFuOhESSSGcjOandyEN4ysMSCzK82XhttzxKwu-EUehoOVRivQ2&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lava9A5mVPkrj4bxtmFuOhETqxpGqOkkLpbPCdGHtjC6raAnezqm1JciLt-RaG3Zacg2&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lava9A5mVPkrj4bxtmFuOhESDnKzvHn3RztYrrenDaPfObNYaqVFz8J_HdMPvLSISOe5LijN26uLrxfukqBu_p4w1&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lahh5OE75gtxDxHxGqPWF009nLprgXmQDQNu1el4C3p50O0RpNdphafqN9Yg3flVhgQ2&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XpDe-fZidTVkNpFTGR_lahh5OE75gtxDxHxGqPWF00_oNQ1_AeZd9_2PS-N8iWanB8A7keUVjxyDzy1Iircw3g2&amp;t=3959ecf9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XqOCHk8NXG6B1r1IbXs01S4dnhNqj2NAnLgbgCUpQx_qeueenxjmMVMrUqzE8qPVcpgbeFsNkMQCJPtL12LM2Q2&amp;t=27fbb2f9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XqOCHk8NXG6B1r1IbXs01S4dnhNqj2NAnLgbgCUpQx_Xa3QLMKSDCMwqyFEtYsMDt4vIui2Rrc-i_xoLUKX7TQ2&amp;t=27fbb2f9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XqOCHk8NXG6B1r1IbXs01S4dnhNqj2NAnLgbgCUpQx-yNRignbnW15yDsXPeWJ561rRv_dIalsSlGGh3-xS7f5X3kW1W3hw8uLNIrw6rwy41&amp;t=27fbb2f9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XqOCHk8NXG6B1r1IbXs01S4dnhNqj2NAnLgbgCUpQx-WO1Y7jOqTzrp0XsZosQuCWZdo3OMMGYCC9PMOrPo7_GrKDsErDpMJvoCzjts4Ej81&amp;t=27fbb2f9" type="text/javascript"></script>
<script src="/iMISpublic/ScriptResource.axd?d=XqOCHk8NXG6B1r1IbXs01S4dnhNqj2NAnLgbgCUpQx-sndo8d0IuijddA5tgaoF1ff5PICbMwDJgmDrKLqiRsDUBn7Nk21RygnIWqp2C_sM1&amp;t=27fbb2f9" type="text/javascript"></script>
<script type="text/javascript">
//<![CDATA[
var PageMethods = function() {
PageMethods.initializeBase(this);
this._timeout = 0;
this._userContext = null;
this._succeeded = null;
this._failed = null;
}
PageMethods.prototype = {
_get_path:function() {
 var p = this.get_path();
 if (p) return p;
 else return PageMethods._staticInstance.get_path();},
GetActionLink:function(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,succeededCallback, failedCallback, userContext) {
/// <param name="action" type="Asi.Web.UI.PageOperation">Asi.Web.UI.PageOperation</param>
/// <param name="templateType" type="Asi.Web.UI.TemplateType">Asi.Web.UI.TemplateType</param>
/// <param name="docType" type="String">System.String</param>
/// <param name="hierarchyKey" type="String">System.Guid</param>
/// <param name="documentVersionKey" type="String">System.Guid</param>
/// <param name="folderHierarchyKey" type="String">System.Guid</param>
/// <param name="itemCount" type="Number">System.Int32</param>
/// <param name="closeWindowOnCommit" type="Boolean">System.Boolean</param>
/// <param name="websiteKey" type="String">System.Guid</param>
/// <param name="pageInstanceKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
return this._invoke(this._get_path(), 'GetActionLink',false,{action:action,templateType:templateType,docType:docType,hierarchyKey:hierarchyKey,documentVersionKey:documentVersionKey,folderHierarchyKey:folderHierarchyKey,itemCount:itemCount,closeWindowOnCommit:closeWindowOnCommit,websiteKey:websiteKey,pageInstanceKey:pageInstanceKey},succeededCallback,failedCallback,userContext); },
GetWindowProperties:function(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,succeededCallback, failedCallback, userContext) {
/// <param name="action" type="Asi.Web.UI.PageOperation">Asi.Web.UI.PageOperation</param>
/// <param name="templateType" type="Asi.Web.UI.TemplateType">Asi.Web.UI.TemplateType</param>
/// <param name="docType" type="String">System.String</param>
/// <param name="hierarchyKey" type="String">System.Guid</param>
/// <param name="documentVersionKey" type="String">System.Guid</param>
/// <param name="folderHierarchyKey" type="String">System.Guid</param>
/// <param name="itemCount" type="Number">System.Int32</param>
/// <param name="closeWindowOnCommit" type="Boolean">System.Boolean</param>
/// <param name="websiteKey" type="String">System.Guid</param>
/// <param name="pageInstanceKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
return this._invoke(this._get_path(), 'GetWindowProperties',false,{action:action,templateType:templateType,docType:docType,hierarchyKey:hierarchyKey,documentVersionKey:documentVersionKey,folderHierarchyKey:folderHierarchyKey,itemCount:itemCount,closeWindowOnCommit:closeWindowOnCommit,websiteKey:websiteKey,pageInstanceKey:pageInstanceKey},succeededCallback,failedCallback,userContext); },
GetAddressCompletionList:function(prefixText,count,succeededCallback, failedCallback, userContext) {
/// <param name="prefixText" type="String">System.String</param>
/// <param name="count" type="Number">System.Int32</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
return this._invoke(this._get_path(), 'GetAddressCompletionList',false,{prefixText:prefixText,count:count},succeededCallback,failedCallback,userContext); },
CheckForPasteConflict:function(selectedKeys,targetHierarchyKey,succeededCallback, failedCallback, userContext) {
/// <param name="selectedKeys" type="String">System.String</param>
/// <param name="targetHierarchyKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
return this._invoke(this._get_path(), 'CheckForPasteConflict',false,{selectedKeys:selectedKeys,targetHierarchyKey:targetHierarchyKey},succeededCallback,failedCallback,userContext); }}
PageMethods.registerClass('PageMethods',Sys.Net.WebServiceProxy);
PageMethods._staticInstance = new PageMethods();
PageMethods.set_path = function(value) {
PageMethods._staticInstance.set_path(value); }
PageMethods.get_path = function() { 
/// <value type="String" mayBeNull="true">The service url.</value>
return PageMethods._staticInstance.get_path();}
PageMethods.set_timeout = function(value) {
PageMethods._staticInstance.set_timeout(value); }
PageMethods.get_timeout = function() { 
/// <value type="Number">The service timeout.</value>
return PageMethods._staticInstance.get_timeout(); }
PageMethods.set_defaultUserContext = function(value) { 
PageMethods._staticInstance.set_defaultUserContext(value); }
PageMethods.get_defaultUserContext = function() { 
/// <value mayBeNull="true">The service default user context.</value>
return PageMethods._staticInstance.get_defaultUserContext(); }
PageMethods.set_defaultSucceededCallback = function(value) { 
 PageMethods._staticInstance.set_defaultSucceededCallback(value); }
PageMethods.get_defaultSucceededCallback = function() { 
/// <value type="Function" mayBeNull="true">The service default succeeded callback.</value>
return PageMethods._staticInstance.get_defaultSucceededCallback(); }
PageMethods.set_defaultFailedCallback = function(value) { 
PageMethods._staticInstance.set_defaultFailedCallback(value); }
PageMethods.get_defaultFailedCallback = function() { 
/// <value type="Function" mayBeNull="true">The service default failed callback.</value>
return PageMethods._staticInstance.get_defaultFailedCallback(); }
PageMethods.set_path("/iMISpublic/Core/Events/EventsCalendar.aspx");
PageMethods.GetActionLink= function(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,onSuccess,onFailed,userContext) {
/// <param name="action" type="Asi.Web.UI.PageOperation">Asi.Web.UI.PageOperation</param>
/// <param name="templateType" type="Asi.Web.UI.TemplateType">Asi.Web.UI.TemplateType</param>
/// <param name="docType" type="String">System.String</param>
/// <param name="hierarchyKey" type="String">System.Guid</param>
/// <param name="documentVersionKey" type="String">System.Guid</param>
/// <param name="folderHierarchyKey" type="String">System.Guid</param>
/// <param name="itemCount" type="Number">System.Int32</param>
/// <param name="closeWindowOnCommit" type="Boolean">System.Boolean</param>
/// <param name="websiteKey" type="String">System.Guid</param>
/// <param name="pageInstanceKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
PageMethods._staticInstance.GetActionLink(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,onSuccess,onFailed,userContext); }
PageMethods.GetWindowProperties= function(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,onSuccess,onFailed,userContext) {
/// <param name="action" type="Asi.Web.UI.PageOperation">Asi.Web.UI.PageOperation</param>
/// <param name="templateType" type="Asi.Web.UI.TemplateType">Asi.Web.UI.TemplateType</param>
/// <param name="docType" type="String">System.String</param>
/// <param name="hierarchyKey" type="String">System.Guid</param>
/// <param name="documentVersionKey" type="String">System.Guid</param>
/// <param name="folderHierarchyKey" type="String">System.Guid</param>
/// <param name="itemCount" type="Number">System.Int32</param>
/// <param name="closeWindowOnCommit" type="Boolean">System.Boolean</param>
/// <param name="websiteKey" type="String">System.Guid</param>
/// <param name="pageInstanceKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
PageMethods._staticInstance.GetWindowProperties(action,templateType,docType,hierarchyKey,documentVersionKey,folderHierarchyKey,itemCount,closeWindowOnCommit,websiteKey,pageInstanceKey,onSuccess,onFailed,userContext); }
PageMethods.GetAddressCompletionList= function(prefixText,count,onSuccess,onFailed,userContext) {
/// <param name="prefixText" type="String">System.String</param>
/// <param name="count" type="Number">System.Int32</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
PageMethods._staticInstance.GetAddressCompletionList(prefixText,count,onSuccess,onFailed,userContext); }
PageMethods.CheckForPasteConflict= function(selectedKeys,targetHierarchyKey,onSuccess,onFailed,userContext) {
/// <param name="selectedKeys" type="String">System.String</param>
/// <param name="targetHierarchyKey" type="String">System.Guid</param>
/// <param name="succeededCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="failedCallback" type="Function" optional="true" mayBeNull="true"></param>
/// <param name="userContext" optional="true" mayBeNull="true"></param>
PageMethods._staticInstance.CheckForPasteConflict(selectedKeys,targetHierarchyKey,onSuccess,onFailed,userContext); }
var gtc = Sys.Net.WebServiceProxy._generateTypedConstructor;
Type.registerNamespace('Asi.Web.UI.Common.BSA');
if (typeof(Asi.Web.UI.Common.BSA.WindowProperties) === 'undefined') {
Asi.Web.UI.Common.BSA.WindowProperties=gtc("Asi.Web.UI.Common.BSA.WindowProperties");
Asi.Web.UI.Common.BSA.WindowProperties.registerClass('Asi.Web.UI.Common.BSA.WindowProperties');
}
Type.registerNamespace('Asi.Web.UI');
if (typeof(Asi.Web.UI.PageOperation) === 'undefined') {
Asi.Web.UI.PageOperation = function() { throw Error.invalidOperation(); }
Asi.Web.UI.PageOperation.prototype = {None: 0,Edit: 1,New: 2,Execute: 3,Select: 4,SelectAndReturnValue: 5,Delete: 6,Purge: 7,Import: 8,Export: 9,Publish: 10,Versions: 11,Refresh: 12,Cut: 13,Copy: 14,Paste: 15,Undo: 16,SelectAll: 17,Search: 18,Preview: 19,Submit: 20,RequestDelete: 21,PurgeAll: 22}
Asi.Web.UI.PageOperation.registerEnum('Asi.Web.UI.PageOperation', true);
}
if (typeof(Asi.Web.UI.TemplateType) === 'undefined') {
Asi.Web.UI.TemplateType = function() { throw Error.invalidOperation(); }
Asi.Web.UI.TemplateType.prototype = {I: 0,D: 1,P: 2,E: 3,T: 4,F: 5,A: 6}
Asi.Web.UI.TemplateType.registerEnum('Asi.Web.UI.TemplateType', true);
}
//]]>
</script>

	    
        <table style="width:100%; height:100%; vertical-align:top;" border="0" cellpadding="0" cellspacing="0">
            <tr class="NotPrinted">
                <td style="width:100%;">
                    <table border="2" cellpadding="0" cellspacing="0"  style="color:#0066CC; width:100%;">
                        <tr>
                         
                            <td id="pagehead" style="color:#0066CC; width:100%;">
                                <img id="ctl00_Image2" src="../../App_Themes/iMIS/images/header/top_logo.jpg" border="0" />
                                <div style="color:#0066CC;">
                                 <a id="ctl00_HyperLink1" href="http://www.ifmaworld.com">Home</a> | 
                                    <!--<a id="ctl00_LinkToHome" href="../../Default.aspx">Home</a> | -->
                                    <a id="ctl00_LoginStatus1" href="javascript:__doPostBack('ctl00$LoginStatus1$ctl02','')">Log On</a>
                                    &nbsp;|&nbsp; |
                                   <!-- <a id="ctl00_CreateAccountLink" href="../CreateAccount.aspx">Create account</a> |-->
                                    <a id="ctl00_ContactUsLink" href="../ContactUs/ContactUs.aspx">Contact us</a> | 
                                    <a id="ctl00_CartLink" href="../cart/MyCart.aspx"><img id="ctl00_CartImage" src="../../App_Themes/iMIS/images/Icons/shoppingcart.gif" border="0" style="vertical-align:bottom;" />Cart</a>&nbsp;
                                </div>
                            </td>
                          
                        </tr>
                    </table>
                </td>
            </tr>
            <tr>
                <td style="width:100%; height:100%; padding-left: 40px; padding-right: 40px;">
                    <table style="width:100%; height:100%;" cellpadding="0" cellspacing="0">
                        <tr class="NotPrinted">
                            <td id="pagenav">
                                
                                    <a href="#ctl00_PageNavigationPlaceHolder_TopNavMenu_SkipLink"><img alt="Skip Navigation Links" src="/iMISpublic/WebResource.axd?d=lfRrT1oT_d2jpnaHib-YRw2&amp;t=633750334290014532" width="0" height="0" border="0" /></a><table id="ctl00_PageNavigationPlaceHolder_TopNavMenu" class="HTabContainer" cellpadding="0" cellspacing="0" border="0">
	<tr>
		<td onmouseover="Menu_HoverStatic(this)" onmouseout="Menu_Unhover(this)" onkeyup="Menu_Key(event)" id="ctl00_PageNavigationPlaceHolder_TopNavMenun0"><table class="HTabStatic" cellpadding="0" cellspacing="0" border="0" width="100%">
			<tr>
				<td nowrap="nowrap"><a class="HTabStatic" href="/iMISpublic/Core/directory.aspx">Member Directory</a></td>
			</tr>
		</table></td><td width="3"></td><td onmouseover="Menu_HoverStatic(this)" onmouseout="Menu_Unhover(this)" onkeyup="Menu_Key(event)" id="ctl00_PageNavigationPlaceHolder_TopNavMenun1"><table class="HTabSelected HTabStatic" cellpadding="0" cellspacing="0" border="0" width="100%">
			<tr>
				<td nowrap="nowrap"><a class="HTabSelected HTabStatic" href="/iMISpublic/Core/Events/Events.aspx">Events Registration</a></td>
			</tr>
		</table></td><td width="3"></td><td onmouseover="Menu_HoverStatic(this)" onmouseout="Menu_Unhover(this)" onkeyup="Menu_Key(event)" id="ctl00_PageNavigationPlaceHolder_TopNavMenun2"><table class="HTabStatic" cellpadding="0" cellspacing="0" border="0" width="100%">
			<tr>
				<td nowrap="nowrap"><a class="HTabStatic" href="/iMISpublic/Core/AccountManagement/Index.aspx">Member Profile</a></td>
			</tr>
		</table></td>
	</tr>
</table><a id="ctl00_PageNavigationPlaceHolder_TopNavMenu_SkipLink"></a>
                                    
                                
                            </td>
                        </tr>
                        <tr>
                            <td style="height:100%; width:100%; vertical-align: top;">
                                <table style="height:100%; width:100%;">
                                    <tr>
                                        <td id="pagesubnav" class="NotPrinted">
                                            
                                                <div id="ctl00_PageSubNavigationPlaceHolder_SubNavPanelTemplateControl" class="StandardPanel">
	<div id="ctl00_PageSubNavigationPlaceHolder_SubNavPanelTemplateControl_Head" class="PanelHead">

	</div><div id="ctl00_PageSubNavigationPlaceHolder_SubNavPanelTemplateControl_Body" class="PanelBody">
		
                                                    <div id="pagesubnavbody">
                                                        <a href="#ctl00_PageSubNavigationPlaceHolder_LeftNavMenu_SkipLink"><img alt="Skip Navigation Links." src="/iMISpublic/WebResource.axd?d=lfRrT1oT_d2jpnaHib-YRw2&amp;t=633750334290014532" width="0" height="0" border="0" /></a><div id="ctl00_PageSubNavigationPlaceHolder_LeftNavMenu">
			<table cellpadding="0" cellspacing="0">
				<tr>
					<td class="navlink"><a class="navlink" href="/iMISpublic/Core/Events/Events.aspx" id="ctl00_PageSubNavigationPlaceHolder_LeftNavMenun0">Event List</a></td>
				</tr>
			</table><table cellpadding="0" cellspacing="0">
				<tr>
					<td class="navlinkselected navlink"><a class="navlinkselected navlink" href="/iMISpublic/Core/Events/EventsCalendar.aspx" id="ctl00_PageSubNavigationPlaceHolder_LeftNavMenun1">Calendar</a></td>
				</tr>
			</table><table cellpadding="0" cellspacing="0">
				<tr>
					<td class="navlink"><a class="navlink" href="/iMISpublic/Core/Events/EventsAdvancedSearch.aspx" id="ctl00_PageSubNavigationPlaceHolder_LeftNavMenun2">Search</a></td>
				</tr>
			</table>
		</div><a id="ctl00_PageSubNavigationPlaceHolder_LeftNavMenu_SkipLink"></a>
                                                        
                                                    </div>
                                                
	</div>
</div>
                                            
                                            
                                        </td>                                                                                                              
                                        <td style="vertical-align: top;" id="MainPanel">
                                                                                                                              
                                            <div id="content">
                                                
                                                
                                                <div id="ctl00_TemplatePrintDisplay">

</div>
                                                

	<table>
	    <tr>
	        <td class="PanelTablePrompt">Jump to:</td>
	        <td class="PanelTableValue">
	            <select name="ctl00$TemplateBody$ddlMonths" id="ctl00_TemplateBody_ddlMonths">
	<option value="1">January</option>
	<option value="2">February</option>
	<option value="3">March</option>
	<option value="4">April</option>
	<option value="5">May</option>
	<option value="6">June</option>
	<option value="7">July</option>
	<option value="8">August</option>
	<option selected="selected" value="9">September</option>
	<option value="10">October</option>
	<option value="11">November</option>
	<option value="12">December</option>

</select>&nbsp;
		        <select name="ctl00$TemplateBody$ddlYears" id="ctl00_TemplateBody_ddlYears">
	<option value="2008">2008</option>
	<option value="2009">2009</option>
	<option selected="selected" value="2010">2010</option>
	<option value="2011">2011</option>
	<option value="2012">2012</option>

</select>
		     </td>
	    </tr>
	    
	</table>
	<span id="ctl00_TemplateBody_lblError" class="Important"></span>
	<table id="ctl00_TemplateBody_cEventsCalendar" class="Calendar" cellspacing="0" cellpadding="2" title="Calendar" border="0">
	<tr><td colspan="7" bgcolor="Silver"><table class="CalendarTitle" cellspacing="0" border="0" width="100%">
		<tr><td width="15%"><a href="javascript:__doPostBack('ctl00$TemplateBody$cEventsCalendar','V3865')" style="color:Black" title="Go to the previous month"><</a></td><td align="center" width="70%">September 2010</td><td align="right" width="15%"><a href="javascript:__doPostBack('ctl00$TemplateBody$cEventsCalendar','V3926')" style="color:Black" title="Go to the next month">></a></td></tr>
	</table></td></tr><tr><th class="CalendarDayHeader" align="center" abbr="Sunday" scope="col">Sun</th><th class="CalendarDayHeader" align="center" abbr="Monday" scope="col">Mon</th><th class="CalendarDayHeader" align="center" abbr="Tuesday" scope="col">Tue</th><th class="CalendarDayHeader" align="center" abbr="Wednesday" scope="col">Wed</th><th class="CalendarDayHeader" align="center" abbr="Thursday" scope="col">Thu</th><th class="CalendarDayHeader" align="center" abbr="Friday" scope="col">Fri</th><th class="CalendarDayHeader" align="center" abbr="Saturday" scope="col">Sat</th></tr><tr><td class="OtherMonthDay" align="center" width="14%">29<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">30<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">31<span class="eventCell"></span></td><td class="Day" align="center" width="14%">1<span class="eventCell"></span></td><td class="Day" align="center" width="14%">2<span class="eventCell"></span></td><td class="Day" align="center" width="14%">3<span class="eventCell"></span></td><td class="Day" align="center" width="14%">4<span class="eventCell"></span></td></tr><tr><td class="Day" align="center" width="14%">5<span class="eventCell"></span></td><td class="Day" align="center" width="14%">6<span class="eventCell"></span></td><td class="Day" align="center" width="14%">7<span class="eventCell"></span></td><td class="Day" align="center" width="14%">8<span class="eventCell"></span></td><td class="Day" align="center" width="14%">9<span class="eventCell"></span></td><td class="Day" align="center" width="14%">10<span class="eventCell"></span></td><td class="Today" align="center" width="14%">11<span class="eventCell"></span></td></tr><tr><td class="Day" align="center" width="14%">12<span class="eventCell"></span></td><td class="Day" align="center" width="14%">13<span class="eventCell"></span></td><td class="Day" align="center" width="14%">14<span class="eventCell"></span></td><td class="Day" align="center" width="14%">15<span class="eventCell"></span></td><td class="Day" align="center" width="14%">16<span class="eventCell"></span></td><td class="Day" align="center" width="14%">17<span class="eventCell"></span></td><td class="Day" align="center" width="14%">18<span class="eventCell"></span></td></tr><tr><td class="Day" align="center" width="14%">19<span class="eventCell"></span></td><td class="Day" align="center" width="14%">20<span class="eventCell"></span></td><td class="Day" align="center" width="14%">21<span class="eventCell"></span></td><td class="Day" align="center" width="14%">22<span class="eventCell"></span></td><td class="Day" align="center" width="14%">23<span class="eventCell"><br /><br /><a href="eventdetails.aspx?iKey=FOCN10IL" title="View event Details">Forecast & Outlook Conference Chicago</a></span></td><td class="Day" align="center" width="14%">24<span class="eventCell"></span></td><td class="Day" align="center" width="14%">25<span class="eventCell"></span></td></tr><tr><td class="Day" align="center" width="14%">26<span class="eventCell"></span></td><td class="Day" align="center" width="14%">27<span class="eventCell"></span></td><td class="Day" align="center" width="14%">28<span class="eventCell"></span></td><td class="Day" align="center" width="14%">29<span class="eventCell"><br /><br /><a href="eventdetails.aspx?iKey=OPRCU10SEP" title="View event Details">IFMA Operator Forum College & University September</a></span></td><td class="Day" align="center" width="14%">30<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">1<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">2<span class="eventCell"></span></td></tr><tr><td class="OtherMonthDay" align="center" width="14%">3<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">4<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">5<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">6<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">7<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">8<span class="eventCell"></span></td><td class="OtherMonthDay" align="center" width="14%">9<span class="eventCell"></span></td></tr>
</table>
	
		

                                                
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                         
                    </table>
                </td>  
            </tr>
            <tr class="NotPrinted">
                <td style="width:100%">
                    <div style="white-space:nowrap; display:inline; float:left;">
                        
                    </div>
                    <div style="float:right; white-space:nowrap; margin-right: 10px; background-color:White; display:inline;">
                        <span id="ctl00_ButtonBar"></span>  <!-- TODO: Why is this necessary? -->
                        
                    </div>
                </td>
            </tr>            
            <tr>
                <td>
                    <table width="100%" cellpadding="2" cellspacing="0" >
                        <tr>
                            <td id="pagefootleft">
                               <!-- <img id="ctl00_Image4" src="../../App_Themes/iMIS/images/footer/bottom_logo.jpg" border="0" /> -->
                            </td>
                            <td id="pagefoot" style="background-color:#046494">
                               <!-- This is an <strong><i>IFMA</i></strong> website.  Visit <a href="http://www.ifmaworld.com">www.ifmaworld.com</a> -->
                                
                            </td>
                        </tr>
                    </table>
                </td>
                
            </tr>
        </table>
        <div id="ctl00_PageTasksPanel" class="PageTasksPanel NotPrinted">
	
            <span style="text-align: center;">
                
            </span>
        
</div>
	<div id="ctl00_ctl13" style="display:none;height:30px;width:75px;">
	<img src="../../images/imagelibrary/wait_ani.gif" alt="Loading..." style="border-width:0px;" />
</div><div id="ctl00_ctl15" style="display:none;background-color:LightGrey;">
	<img src="../../AsiCommon/images/wait_ani.gif" alt="Loading..." style="border-width:0px;margin-top:70px;" />
</div><div id="ctl00_ctl17" style="display:none;">
	<!-- 2009.2.826.35 --><div id="ctl00_GenericWindow" style="display:none;">
		<input id="ctl00_GenericWindow_ClientState" name="ctl00_GenericWindow_ClientState" type="hidden" />
	</div><div id="ctl00_ObjectBrowser" style="display:none;">
		<input id="ctl00_ObjectBrowser_ClientState" name="ctl00_ObjectBrowser_ClientState" type="hidden" />
	</div><div id="ctl00_ObjectBrowserDialog" style="display:none;">
		<input id="ctl00_ObjectBrowserDialog_ClientState" name="ctl00_ObjectBrowserDialog_ClientState" type="hidden" />
	</div><div id="ctl00_ctl17_alerttemplate" style="display:none;">
		<div class="rwDialogPopup radalert">			
			<div class="rwDialogText">
			{1}				
			</div>
			
			<div>
				<a  onclick="$find('{0}').close();"
				class="rwPopupButton" href="javascript:void(0);">
					<span class="rwOuterSpan">
						<span class="rwInnerSpan">##LOC[OK]##</span>
					</span>
				</a>				
			</div>
		</div>
		</div><div id="ctl00_ctl17_prompttemplate" style="display:none;">
		 <div class="rwDialogPopup radprompt">			
			    <div class="rwDialogText">
			    {1}				
			    </div>		
			    <div>
				    <script type="text/javascript">
				    function RadWindowprompt_detectenter(id, ev, input)
				    {							
					    if (!ev) ev = window.event;                
					    if (ev.keyCode == 13)
					    {															        
					        var but = input.parentNode.parentNode.getElementsByTagName("A")[0];					        
					        if (but)
						    {							
							    if (but.click) but.click();
							    else if (but.onclick)
							    {
							        but.focus(); var click = but.onclick; but.onclick = null; if (click) click.call(but);							 
							    }
						    }
					       return false;
					    } 
					    else return true;
				    }	 
				    </script>
				    <input  onkeydown="return RadWindowprompt_detectenter('{0}', event, this);" type="text"  class="rwDialogInput" value="{2}" />
			    </div>
			    <div>
				    <a onclick="$find('{0}').close(this.parentNode.parentNode.getElementsByTagName('input')[0].value);"				
					    class="rwPopupButton" href="javascript:void(0);" ><span class="rwOuterSpan"><span class="rwInnerSpan">##LOC[OK]##</span></span></a>
				    <a onclick="$find('{0}').close(null);" class="rwPopupButton"  href="javascript:void(0);"><span class="rwOuterSpan"><span class="rwInnerSpan">##LOC[Cancel]##</span></span></a>
			    </div>
		    </div>				       
		</div><div id="ctl00_ctl17_confirmtemplate" style="display:none;">
		<div class="rwDialogPopup radconfirm">			
			<div class="rwDialogText">
			{1}				
			</div>						
			<div>
				<a onclick="$find('{0}').close(true);"  class="rwPopupButton" href="javascript:void(0);" ><span class="rwOuterSpan"><span class="rwInnerSpan">##LOC[OK]##</span></span></a>
				<a onclick="$find('{0}').close(false);" class="rwPopupButton"  href="javascript:void(0);"><span class="rwOuterSpan"><span class="rwInnerSpan">##LOC[Cancel]##</span></span></a>
			</div>
		</div>		
		</div><input id="ctl00_ctl17_ClientState" name="ctl00_ctl17_ClientState" type="hidden" />
</div><div id="ctl00_DebugPanel" style="display:none;">
	<div id="ctl00_DebugHeadPanel" style="background-color:Blue;color:White;">
		<span id="ctl00_DebugHeadLabel">Debug Console</span><input type="submit" name="ctl00$ctl43" value="clear" onclick="Sys.Debug.clearTrace(); return CancelEvent();" /><input type="submit" name="ctl00$ctl44" value="hide" onclick="getParent(getParent(this)).style.display='none'; return CancelEvent();" /><input type="submit" name="ctl00$ctl45" value="fail" onclick="_DebugFail(''); return CancelEvent();" />
	</div><div id="ctl00_DebugConsolePanel">
		<textarea id='TraceConsole' rows='10' cols='50' title='TraceConsole'></textarea>
	</div>
</div>

<script type="text/javascript">
//<![CDATA[
MasterPageBase_Init();var ctl00_PageNavigationPlaceHolder_TopNavMenu_Data = new Object();
ctl00_PageNavigationPlaceHolder_TopNavMenu_Data.disappearAfter = 500;
ctl00_PageNavigationPlaceHolder_TopNavMenu_Data.horizontalOffset = 0;
ctl00_PageNavigationPlaceHolder_TopNavMenu_Data.verticalOffset = 0;
Sys.Application.initialize();
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadAjaxLoadingPanel, {"initialDelayTime":0,"isSticky":true,"minDisplayTime":0,"skin":"","transparency":0,"uniqueID":"ctl00$ctl13","zIndex":90000}, null, null, $get("ctl00_ctl13"));
});
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadAjaxLoadingPanel, {"initialDelayTime":0,"isSticky":false,"minDisplayTime":0,"skin":"","transparency":30,"uniqueID":"ctl00$ctl15","zIndex":90000}, null, null, $get("ctl00_ctl15"));
});
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadWindow, {"behaviors":117,"clientStateFieldID":"ctl00_GenericWindow_ClientState","formID":"aspnetForm","height":"550px","iconUrl":"about:blank","left":"","minimizeIconUrl":"about:blank","modal":true,"name":"GenericWindow","navigateUrl":"","showContentDuringLoad":false,"skin":"WebBlue","top":"","visibleStatusbar":false,"width":"800px"}, null, null, $get("ctl00_GenericWindow"));
});
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadWindow, {"behaviors":117,"clientStateFieldID":"ctl00_ObjectBrowser_ClientState","formID":"aspnetForm","height":"550px","iconUrl":"about:blank","left":"","minimizeIconUrl":"about:blank","modal":true,"name":"ObjectBrowser","navigateUrl":"","showContentDuringLoad":false,"skin":"WebBlue","top":"","visibleStatusbar":false,"width":"760px"}, null, null, $get("ctl00_ObjectBrowser"));
});
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadWindow, {"behaviors":117,"clientStateFieldID":"ctl00_ObjectBrowserDialog_ClientState","formID":"aspnetForm","height":"400px","iconUrl":"about:blank","left":"","minimizeIconUrl":"about:blank","modal":true,"name":"ObjectBrowserDialog","navigateUrl":"","showContentDuringLoad":false,"skin":"WebBlue","top":"","visibleStatusbar":false,"width":"600px"}, null, null, $get("ctl00_ObjectBrowserDialog"));
});
Sys.Application.add_init(function() {
    $create(Telerik.Web.UI.RadWindowManager, {"behaviors":117,"clientStateFieldID":"ctl00_ctl17_ClientState","formID":"aspnetForm","iconUrl":"","left":"","minimizeIconUrl":"","name":"ctl17","skin":"WebBlue","top":"","windowControls":"['ctl00_GenericWindow','ctl00_ObjectBrowser','ctl00_ObjectBrowserDialog']"}, null, {"child":"ctl00_GenericWindow"}, $get("ctl00_ctl17"));
});
Sys.Application.add_init(function() {
    $create(AjaxControlToolkit.FloatingBehavior, {"handle":$get("ctl00_DebugHeadPanel"),"id":"ctl00_DebugPanelDragExtender"}, null, null, $get("ctl00_DebugPanel"));
});
//]]>
</script>
</form>
    </body>
</html>
