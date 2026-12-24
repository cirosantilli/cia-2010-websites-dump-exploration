/**
 * 암호화 요청방법
 */
function encryptSubmit(mode)
{
    if (mode == 'login'){
    	AuthSSLManager.weave({
    		// encrypt / decrypt
    		'auth_mode': 'encrypt'
    		// 엘리먼트 아이디 혹은 라디오박스는 name

    		//, 'aEleId': ['login_f::id', 'login_f::passwd']
    		, 'aEleId': ['login_frm::id', 'login_frm::passwd', 'login_frm::is_ssl', 'login_frm::redirect_url']

    		// callback function-name
    		, 'auth_callbackName': 'encryptSubmit_Complete'
    	});
    }else{
    	AuthSSLManager.weave({
    		// encrypt / decrypt
    		'auth_mode': 'encrypt'
    		// 엘리먼트 아이디 혹은 라디오박스는 name

    		, 'aEleId': ['myshop_frm::name', 'myshop_frm::order_id1', 'myshop_frm::order_id2','myshop_frm::order_password']

    		// callback function-name
    		, 'auth_callbackName': 'encryptSubmit_Complete_Myshop'
    	});
    }
}
function encryptSubmit_Complete(output) {

    var oForm = document.createElement("form");
    document.body.appendChild(oForm);
    var oBjencode_str = document.createElement("input");
    oBjencode_str.name = "encode_str";
    oBjencode_str.id = "encode_str";
    oBjencode_str.type = "hidden";
    oForm.appendChild(oBjencode_str);

	if( AuthSSLManager.isError(output) == true ) {
		alert("개인정보 암호화 실패. 관리자에게 문의해 주세요.");
		return false;
	}
	
	document.getElementById('encode_str').value = output;
    oForm.method = "post";
    oForm.action = "/front/php/login/login_a.php?is_ssl=T";
    oForm.submit();
}
/**
 * callback
 * @param String output
 */
function encryptSubmit_Complete_Myshop(output) {

    var oForm = document.createElement("form");
    document.body.appendChild(oForm);
    var oBjencode_str = document.createElement("input");
    oBjencode_str.name = "encode_str";
    oBjencode_str.id = "encode_str";
    oBjencode_str.type = "hidden";
    oForm.appendChild(oBjencode_str);

	if( AuthSSLManager.isError(output) == true ) {
		alert("개인정보 암호화 실패. 관리자에게 문의해 주세요.");
		return false;
	}
	document.getElementById('encode_str').value = output;
    oForm.method = "post";
    oForm.action = "/front/php/myshop/myshop_orders_detail.php";
    oForm.submit();
}