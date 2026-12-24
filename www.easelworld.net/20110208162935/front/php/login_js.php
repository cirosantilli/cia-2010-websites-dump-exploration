
    var login_mallid = 'easelworld';
    var login_host = 'www.easelworld.net';
    var login_sessionid = '7dcb263a5ee6570bb9eb9ec16ca49686';
    try {
        document.login_f.onsubmit = function() {
            var frm = document.login_f;
            if (frm.is_ssl != undefined && frm.is_ssl.checked == true) {
                var newObj = document.createElement('input');
                newObj.setAttribute('type', 'hidden');
                newObj.setAttribute('name', 'EC_SECURE_DATA');
                newObj.setAttribute('value', '1a7a3409f33048d279834f3264504b69fdb9cc3b16ca5a0887fb6096d05c2308^||^323031313032303935393232');
                frm.appendChild(newObj);
                frm.action = 'https://login2.simplexi.com/echosting/shop19.php?secure=on&return_url=http://www.easelworld.net/front/php/login/login_ssl.php?';
            } else {
                frm.action = '/front/php/login/login_a.php';
            }
            return true;
        }
    } catch(e) {}
    