function toggle(obj) {
	if ( document.getElementById("display"+obj).style.display != 'none' ) {
		document.getElementById("display"+obj).style.display = 'none';
		document.getElementById("posts"+obj).style.display = 'block';
	}
	else {
		document.getElementById("display"+obj).style.display = 'block';
		document.getElementById("posts"+obj).style.display = 'none';
	}
}