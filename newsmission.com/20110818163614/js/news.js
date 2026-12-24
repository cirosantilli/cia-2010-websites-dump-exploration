var reader={dt:1,age:0},reply_fid=0,tdbuf=[],ctid,tlock=false;
function partialFace(id,cl,cb){param.cb=cb; param.id=id; param.cl=cl;sajax.update('F'+id,'/site/partial.php',param);}
function touch(){sajax.update('debug','/user/access.php',{'ref':document.referrer,'did':param.did,'m':'S','p':0}); access();}
function access(){reader.age+=reader.dt;setTimeout('access();',1000);}
function wpend(){sajax.request('/user/access.php',{'did':param.did,'m':'E','p':reader.age});}
function goby(f){reader.dt=f;}
function sf(){touch();}
//original
//function writeReply(){sajax.update('actiondiv','/user/do_reply.php',{act:'write',fid:reply_fid,did:param.did,type_id:1,reply:$('reply_str').value, snum:$('snum').value}); }
//function logInWriteReply(){sajax.update('actiondiv','/user/do_reply.php',{act:'loginwrite',fid:reply_fid,did:param.did,reply:$('reply_str').value ,tname:$('temp_name').value,tpass:$('temp_password').value, snum:$('snum').value }); }
//whcarrot 2008-01-09



function writeReply(){
	sajax.update('actiondiv','/user/do_reply.php',{act:'write',fid:reply_fid,did:param.did,type_id:1,reply:$('reply_str').value,mogaha_code:$('mogaha_code').value}); 
}
function logInWriteReply(){
	sajax.update('actiondiv','/user/do_reply.php',{act:'loginwrite',fid:reply_fid,did:param.did,reply:$('reply_str').value ,tname:$('temp_name').value,tpass:$('temp_password').value, type_id:3,mogaha_code:$('mogaha_code').value }); 
}
//whcarrot

//function writeReply(){sajax.update('actiondiv','/user/do_reply.php',{act:'write',fid:reply_fid,did:param.did,type_id:1,reply:$('reply_str').value}); }
//function logInWriteReply(){sajax.update('actiondiv','/user/do_reply.php',{act:'loginwrite',fid:reply_fid,did:param.did,reply:$('reply_str').value ,tname:$('temp_name').value,tpass:$('temp_password').value, type_id:3}); }

function deleteReply(rid){sajax.update('actiondiv','/user/do_reply.php',{act:'delete',fid:reply_fid,did:param.did,rid:rid }); }
function gotoPage(p){param.p=p; partialFace(reply_fid,0,'D');}
function openkey(tid){ if(!tlock)ctid='t'+tid; if(typeof(tdbuf[ctid])=='undefined'){ tlock=true; $('tagdocuments').innerHTML="<img src='/ui/icon/wait.gif' border=0>";sajax.update_exec('tagdocuments','/news/tagdocument.php',{act:'list',tid:tid,did:param.did},tdstore); }else{$('tagdocuments').innerHTML=tdbuf[ctid];}}
function tdstore(){tdbuf[ctid]=$('tagdocuments').innerHTML;tlock=false;}
function clicktag(tid,did){document.location.href='/news/tagaccess.php?tid='+tid+'&did='+did; }
