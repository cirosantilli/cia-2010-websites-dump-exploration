objects = document.getElementsByTagName("object");
for (var i = 0; i < objects.length; i++)
{
    objects[i].outerHTML = objects[i].outerHTML;
}

if (top.frames.length >0){
	top.location=document.URL;
}


radiostatus=0;
function chk(obj_form, obj_name) {
	obj = eval('document.'+obj_form.name+'.'+obj_name);
	radioindex=-1;
	for (i=0;i<obj.length;i++) {
		if (obj[i].checked==true){
			radioindex=i;
		}
	}
	if (radiostatus==0) {radiostatus++;}
	else {radiostatus=0;obj[radioindex].checked=false;}
}