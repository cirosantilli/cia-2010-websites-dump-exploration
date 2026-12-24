function insertAfter(node, referenceNode) {
	referenceNode.parentNode.insertBefore(node, referenceNode.nextSibling);
}
function loadGrins() {
	var grinsDiv = document.createElement('div');
	grinsDiv.id = 'wp_grins';
	grinsDiv.innerHTML = '<img src="http://ladyomega.com/wp-includes/images/smilies/greysmile.gif" alt=":)" onclick="grin(\':)\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/greymad.gif" alt=":greymad:" onclick="grin(\':greymad:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/greywink.gif" alt=";-)" onclick="grin(\';-)\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/bored3.gif" alt=":bored:" onclick="grin(\':bored:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/wwcontent.gif" alt=":neutral:" onclick="grin(\':neutral:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/bats.gif" alt=":))" onclick="grin(\':))\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/lol.gif" alt=":lol:" onclick="grin(\':lol:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/grr.gif" alt=":grr:" onclick="grin(\':grr:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/headscratch.gif" alt=":confused:" onclick="grin(\':confused:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/sad.gif" alt=":sad:" onclick="grin(\':sad:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/yawn2.gif" alt=":yawn:" onclick="grin(\':yawn:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/shoot.gif" alt=":shootme:" onclick="grin(\':shootme:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/pinkpleased.gif" alt=":pleased:" onclick="grin(\':pleased:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/pinkwink.gif" alt=";-))" onclick="grin(\';-))\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/mradsm.gif" alt=":pissedred:" onclick="grin(\':pissedred:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/pinkevil.gif" alt=":evil:" onclick="grin(\':evil:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/prpltongue.gif" alt=":yummy:" onclick="grin(\':yummy:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/yes.gif" alt=":yes:" onclick="grin(\':yes:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/allesklar.gif" alt=":allesklar:" onclick="grin(\':allesklar:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/grin.gif" alt=":grin:" onclick="grin(\':grin:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/heart2.gif" alt=":love:" onclick="grin(\':love:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/blush2.gif" alt=":blush:" onclick="grin(\':blush:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/secret2.gif" alt=":secret:" onclick="grin(\':secret:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/11zpissed.gif" alt=":pissed:" onclick="grin(\':pissed:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/thebirdman.gif" alt=":fu:" onclick="grin(\':fu:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/coolbrows.gif" alt=":glasses:" onclick="grin(\':glasses:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/rasta.gif" alt=":rasta:" onclick="grin(\':rasta:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/smoke.gif" alt=":smoke:" onclick="grin(\':smoke:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/Peace!.gif" alt=":hmr:" onclick="grin(\':hmr:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/idea.gif" alt=":idea:" onclick="grin(\':idea:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/sleeping2.gif" alt=":sleeping2:" onclick="grin(\':sleeping2:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/alienblinl.gif" alt=":happyalien:" onclick="grin(\':happyalien:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/crow.gif" alt=":freak:" onclick="grin(\':freak:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/tard.gif" alt=":weird:" onclick="grin(\':weird:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/vomit.gif" alt=":vomit:" onclick="grin(\':vomit:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/alien.gif" alt=":greenalien:" onclick="grin(\':greenalien:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/blackey.gif" alt=":)))" onclick="grin(\':)))\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/Dark_anim.gif" alt=":eyes:" onclick="grin(\':eyes:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/ico_metal.gif" alt=":metal:" onclick="grin(\':metal:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/fuckedup.gif" alt=":fuckedup:" onclick="grin(\':fuckedup:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/nyanp.gif" alt=":kitty:" onclick="grin(\':kitty:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/u7.gif" alt=":satan:" onclick="grin(\':satan:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/chirolp_pupu.gif" alt=":giggle:" onclick="grin(\':giggle:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/m-niya.gif" alt=":proud:" onclick="grin(\':proud:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/peating.gif" alt=":eating:" onclick="grin(\':eating:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/pstars.gif" alt=":happy:" onclick="grin(\':happy:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/harowin.gif" alt=":halloween:" onclick="grin(\':halloween:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/10.gif" alt=":ghost:" onclick="grin(\':ghost:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/sasmokin.gif" alt=":satsmoke:" onclick="grin(\':satsmoke:\');"/> <img src="http://ladyomega.com/wp-includes/images/smilies/evildevil.gif" alt=":redsatan:" onclick="grin(\':redsatan:\');"/> ';

	if ($('postdiv')) {
		var type = 'child';
		var node = $('postdiv');
	}
	else if (document.getElementById('postdivrich')) {
		var type = 'child';
		var node = $('postdivrich');
	}
	else if (document.getElementById("comment")) {
		alert ('test');
		var type = 'before';
		var node = $('comment');

	}
	else {
		alert ('test');
		return;
	}
	switch (type) {
		case 'child':
			grinsDiv.style.paddingTop = '5px';
			node.appendChild(grinsDiv);
			break;
		case 'before':
			node.parentNode.insertBefore(grinsDiv, node);
			break;
	}
}
function grin(tag) {
	var myField;
	if ($('content') && $('content').type == 'textarea') {
		myField = document.getElementById('content');
		if ($('postdivrich') && typeof tinyMCE != 'undefined' && (!$('edButtons') || $('quicktags').style.display == 'none')) {
			tinyMCE.execInstanceCommand('mce_editor_0', 'mceInsertContent', false, '&nbsp;' + tag + '&nbsp;');
			tinyMCE.selectedInstance.repaint();
			return;
		}
	}
	else if ($('comment') && $('comment').type == 'textarea') {
		myField = $('comment');
	}
	else {
		return false;
	}
	if (document.selection) {
		myField.focus();
		sel = document.selection.createRange();
		sel.text = ' ' + tag + ' ';
		myField.focus();
	}
	else if (myField.selectionStart || myField.selectionStart == '0') {
		var startPos = myField.selectionStart;
		var endPos = myField.selectionEnd;
		var cursorPos = endPos;
		myField.value = myField.value.substring(0, startPos)
					  + ' ' + tag + ' '
					  + myField.value.substring(endPos, myField.value.length);
		cursorPos += tag.length + 2;
		myField.focus();
		myField.selectionStart = cursorPos;
		myField.selectionEnd = cursorPos;
	}
	else {
		myField.value += tag;
		myField.focus();
	}
}

loadGrins();
