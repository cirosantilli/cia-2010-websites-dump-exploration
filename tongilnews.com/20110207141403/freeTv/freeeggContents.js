
	// select a server 
	var domain = "http://www.freeegg.com";

	//upload
	//파라미터 추가 2008-05-20 이영
	//신문사명 : nickName
	//이미지URL : imgURL
	//링크URL : linkURL


	function upload(affiliateID, userid, returnURL, encription, resultType, targets, nickName,imgURL,linkURL )
	{	
		if (affiliateID == "" || affiliateID == null) {
			alert("check the [affiliateID] parameter");
			return;
		}

		if (userid == "" || userid == null) {
			alert("check the [userid] parameter");
			return;
		}
		
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (encription == "" || encription == null) {
			alert("check the [encription] parameter");
			return;
		}

		if (resultType == "" || resultType == null) {
			alert("check the [resultType] parameter");
			return;
		}
		
		if (targets == "" || targets == null) {
			alert("check the [targets] parameter");
			return;
		}
	
		var url = domain + "/affiliate/affiliateContents.egg?mode=new_view";
		url += "&affiliateID=" + affiliateID + "&userid=" + userid + "&returnURL=" + returnURL + "&encription=" + encription + "&resultType=" + resultType + "&targets=" + targets;
		url += "&nickName="+nickName+"&imgURL="+imgURL+"&linkURL="+linkURL;

		window.open(url,'popup1','toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no, top=0, left=370, width=453,height=660');
	}
	
	
	
	// 관련 동영상 검색
	function searchContentsList(clientID, returnURL, target)
	{	
		if (clientID == "" || clientID == null) {
			alert("check the [clientID] parameter");
			return;
		}
	
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (target == "" || target == null) {
			alert("check the [target] parameter");
			return;
		}
	
		var URL = domain + "/link.egg?mode=searchContentsList";

		URL += "&clientID=" + clientID;
		URL += "&returnURL=" + returnURL;
		URL += "&target=" + target;

		window.open(URL,'searchContentsListPOPUP','toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no, top=0, left=370, width=510,height=695');
	}	
	
	
	//remove
	function remove(affiliateID, userid, contentsID, returnURL, encription, resultType)
	{	
	
	
		if (affiliateID == "" || affiliateID == null) {
			alert("check the [affiliateID] parameter");
			return;
		}
		
		if (userid == "" || userid == null) {
			alert("check the [userid] parameter");
			return;
		}
		
		if (contentsID == "" || contentsID == null) {
			alert("check the [contentsID] parameter");
			return;
		}
		
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (encription == "" || encription == null) {
			alert("check the [encription] parameter");
			return;
		}

		if (resultType == "" || resultType == null) {
			alert("check the [resultType] parameter");
			return;
		}


		

	
		var url = domain + "/affiliate/affiliateContents.egg?mode=remove";
		url += "&affiliateID=" + affiliateID + "&userid=" + userid + "&contentsID=" + contentsID + "&returnURL=" + returnURL + "&encription=" + encription + "&resultType=" + resultType;

		location.replace(url);
	}



	//remove all by userid
	function RemoveAll(affiliateID, userid, returnURL, encription, resultType)	
	{
	
		if (affiliateID == "" || affiliateID == null) {
			alert("check the [affiliateID] parameter");
			return;
		}

		if (userid == "" || userid == null) {
			alert("check the [userid] parameter");
			return;
		}
		
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (encription == "" || encription == null) {
			alert("check the [encription] parameter");
			return;
		}

		if (resultType == "" || resultType == null) {
			alert("check the [resultType] parameter");
			return;
		}
	
		var url = domain + "/affiliate/affiliateContents.egg?mode=removeById";
		url += "&affiliateID=" + affiliateID + "&userid=" + userid + "&returnURL=" + returnURL + "&encription=" + encription + "&resultType=" + resultType;

		location.replace(url); 
	}


	//search
	function search(affiliateID, nowPage, countPerPage, searchWord, searchType, returnURL, encription, resultType)	
	{
	
	
		if (affiliateID == "" || affiliateID == null) {
			alert("check the [affiliateID] parameter");
			return;
		}


		if (nowPage == "" || nowPage == null) {
			alert("check the [nowPage] parameter");
			return;
		}

		if (countPerPage == "" || countPerPage == null) {
			alert("check the [countPerPage] parameter");
			return;
		}
		
		if (searchWord == "" || searchWord == null) {
			alert("check the [searchWord] parameter");
			return;
		}

		if (searchType == "" || searchType == null) {
			alert("check the [searchType] parameter");
			return;
		}

		
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (encription == "" || encription == null) {
			alert("check the [encription] parameter");
			return;
		}

		if (resultType == "" || resultType == null) {
			alert("check the [resultType] parameter");
			return;
		}
	

		var url = domain + "/affiliate/search.egg?mode=search";
		url += "&affiliateID=" + affiliateID + "&nowPage=" + nowPage + "&countPerPage=" + countPerPage;
		url += "&searchWord=" + searchWord + "&searchType=" + searchType + "&returnURL=" + returnURL + "&encription=" + encription + "&resultType=" + resultType;

		location.replace(url); 
	}
	
	//list
	function list(affiliateID, nowPage, countPerPage, returnURL, encription, resultType)	
	{
	
		if (affiliateID == "" || affiliateID == null) {
			alert("check the [affiliateID] parameter");
			return;
		}


		if (nowPage == "" || nowPage == null) {
			alert("check the [nowPage] parameter");
			return;
		}

		if (countPerPage == "" || countPerPage == null) {
			alert("check the [countPerPage] parameter");
			return;
		}

		
		if (returnURL == "" || returnURL == null) {
			alert("check the [returnURL] parameter");
			return;
		}				
		
		if (encription == "" || encription == null) {
			alert("check the [encription] parameter");
			return;
		}

		if (resultType == "" || resultType == null) {
			alert("check the [resultType] parameter");
			return;
		}
		
		var url = domain + "/affiliate/list.egg?mode=list";
		url += "&affiliateID=" + affiliateID + "&nowPage=" + nowPage + "&countPerPage=" + countPerPage;
		url += "&returnURL=" + returnURL + "&encription=" + encription + "&resultType=" + resultType;

		location.replace(url); 
	}
