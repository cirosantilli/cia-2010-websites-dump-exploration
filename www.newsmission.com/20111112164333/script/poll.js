// 투표한목선택 체크
function pollSelect (frm)
{
	//alert(frm);
	for(var i=0; i<frm.choice_ans.length; i++) {
		if(frm.choice_ans[i].checked == true) {
			break;
		}
	}

	if(i == frm.choice_ans.length) {
		alert("투표항목을 선택하세요.");
		flag=1;
		return;
	}

	frm.submit();
}