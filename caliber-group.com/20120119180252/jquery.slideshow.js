jQuery.fn.slideshow = function(options) {
  
  var settings = {
    fadetime: 'slow',
    timeout: 5000,
    type: 'random',
    initial: 'random',
    debug: false
  };
  
  if (options) {
    jQuery.extend(settings, options);
  }
  
  var _parent = this;
  var _frameA;
  var _frameB;
  var _pos = settings.initial;
  var _max = settings.items.length;
  var _debug;
  
  
  if ( settings.debug==true )
  {
    _debug = $("<DIV style='position:absolute; top:0px; left:0px;width:100px;height:800px; background-color: red; color:black;'></div>");
    $('body').append (  _debug );    
  }
    
  function debugPrint( str )
  {
    if ( _debug )
    {
      _debug.append ( $("<p style='margin:0; padding:0'>" + str + "</p>"));
    }  
  }
    
  function fisherYates ( myArray ) {
    var i = myArray.length;
    if ( i == 0 ) return false;
    while ( --i ) {
       var j = Math.floor( Math.random() * ( i + 1 ) );
       var tempi = myArray[i];
       var tempj = myArray[j];
       myArray[i] = tempj;
       myArray[j] = tempi;
     }
  }
    
  if ( settings.type == 'random' )
  {
    debugPrint("randomizing");
    fisherYates(settings.items);
    for ( var i=0;i<_max;i++)
    {
      debugPrint(settings.items[i]);
    }    
  }
  
  if ( _pos == 'random')
  {
    
    var rnd = _max;
    while ( rnd >= _max  )
    {
      rnd = Math.floor ( Math.random ( ) * ( _max ) );
    }
    _pos = rnd;
  }
  

  function loadFrame ( )
  {
    if ( _frameA.css("display") == "none" )
    {
      _frameA.attr('src', settings.items[_pos]);
      _frameB.css('z-index', 100);
      _frameA.css('z-index', 101);

    }
    else
    {
      _frameB.attr('src', settings.items[_pos]);
      _frameA.css('z-index', 100);
      _frameB.css('z-index', 101);      
    }
  }
  

  
  function nextSlide()
  {

    _pos = _pos + 1;
    if ( _pos >= _max )  
      _pos = 0;
    debugPrint(_pos);
    setTimeout( loadFrame, settings.timeout );
  }
    
  function frameALoaded ( )
  {
        _frameA.fadeIn(settings.fadetime);
        _frameB.fadeOut(settings.fadetime);
        nextSlide();
  }
  
  function frameBLoaded ( )
  {
        _frameB.fadeIn(settings.fadetime);
        _frameA.fadeOut(settings.fadetime);  
        nextSlide();
  }
   
  _parent.empty();  
  _frameA = $("<img style='position: absolute; width:100%; height:100%;'/>");
  _frameA.load( frameALoaded );
  _frameA.attr('src', settings.items[_pos] );
  _frameB = $("<img style='display:none; position: absolute; width:100%; height:100%;'/>");
  _frameB.load( frameBLoaded );
  _parent.append ( _frameA );
  _parent.append ( _frameB );



      
  return this;
}
