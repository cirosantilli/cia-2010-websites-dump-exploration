/* function addOnloadEvent()
 * Handle multiple events/functions that needs to happen on page load
 */
function addOnloadEvent( ev ) {
  var init = window.onload;
  window.onload = ( typeof init != 'function' ) ? ev : function() { init(); ev(); };
}

/* initExtAnchors() - This function will open external anchor links and pdfs in a new window */
function initExtAnchors() {
  var aAnchors = document.getElementsByTagName( 'A' );
  for ( var a=0, j=aAnchors.length; a<j; a++ ) {
		
    if ( aAnchors[a].className.indexOf( 'ext' ) > -1 || aAnchors[a].href.indexOf( '.pdf' ) > -1 ) {
			aAnchors[a].setAttribute( 'title',aAnchors[a].title + ' -- Clicking on this link will open a new window' );
			var aImages = aAnchors[a].getElementsByTagName( 'IMG' );
			if ( aImages ) {
				for ( var b=0, c=aImages.length; b<c; b++ ) {
					aImages[b].setAttribute( 'alt',aImages[b].alt + ' -- Clicking on this image will open a new window' );
					aAnchors[a].setAttribute( 'title',aImages[b].alt );
				}
			}
      //aAnchors[a].setAttribute('target','_blank');
      aAnchors[a].onclick = function() {
        var w = window.open( this.href,'extWin' );
        w.focus();
        return false;
      }
    }
  }
}

// To cover IE 5 lack of the push method
Array.prototype.push = function( value ) {
  this[this.length] = value;
}

//hide from netscape 4 and ie 4
if ( !document.layers && !( document.all && !document.getElementById ) ) {
  addOnloadEvent( initExtAnchors );
}
