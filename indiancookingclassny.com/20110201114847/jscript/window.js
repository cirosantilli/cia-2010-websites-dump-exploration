function load(link, name, type) {
	if (type == 1) {
		window.open(link,name,'scrollbars=no,menubar=no,height=209,width=170,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 2) {
		window.open(link,name,'scrollbars=no,menubar=no,height=594,width=700,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 3) {
		window.open(link,name,'scrollbars=no,menubar=no,height=300,width=400,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 4) {
		window.open(link,name,'scrollbars=no,menubar=no,height=142,width=400,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 5) {
		window.open(link,name,'scrollbars=yes,menubar=yes,height=500,width=700,resizable=yes,toolbar=yes,location=yes,status=yes');
	} else if (type == 6) {
		window.open(link,name,'scrollbars=yes,menubar=no,height=510,width=400,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 7) {
		window.open(link,name,'scrollbars=no,menubar=no,height=520,width=405,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 8) {
		window.open(link,name,'scrollbars=no,menubar=no,height=365,width=400,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 9) {
		window.open(link,name,'scrollbars=no,menubar=no,height=478,width=610,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 10) {
		window.open(link,name,'scrollbars=no,menubar=no,height=380,width=380,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 11) {
		window.open(link,name,'scrollbars=yes,menubar=no,height=470,width=610,resizable=no,toolbar=no,location=no,status=no');
	} else if (type == 12) {
		window.open(link,name,'scrollbars=yes,menubar=no,height=650,width=767,resizable=no,toolbar=no,location=no,status=no');
	} 
}

function closed() {
	window.close();
}

function loadclose(link, name, type) {
	window.close();
	load(link, name, type);
}
