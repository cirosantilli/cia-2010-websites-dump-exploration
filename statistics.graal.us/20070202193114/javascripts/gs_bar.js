var items = [
	['http://wiki.graal.us', 'Wiki'],
	['http://statistics.graal.us', 'Statistics'],
	['http://bin.graal.us', 'Pastebin']
]
var html =
'<div id="gs_bar" style="' +
'	position: absolute;' +
'	top: 0;' +
'	left: 0;' +
'	background: transparent;' +
'	color: #CCCC99;' +
'	width: 100%;' +
'	font-size: 11px;' +
'	height: 1.5em;' +
'	padding-left: 10px;' +
'">'

for (var i=0; i<items.length; i++) {
	html += '<a href="' + items[i][0] + '">' + items[i][1] + '</a>';
	if (items[i+1])
		html += ', ';
}

html += '</div>'

document.write(html);
