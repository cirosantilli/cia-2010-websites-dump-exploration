/*---------------------------------------------------------------------------------------------
                                      JAVASCRIPT CODE                                          
  ---------------------------------------------------------------------------------------------
	function name						| description				| use process
  ---------------------------------------------------------------------------------------------
	viewFlash()							| 플래시 출력					| 플래시 출력
  ---------------------------------------------------------------------------------------------*/



// 플래시 출력
function viewFlash(src, width, height)
{
	document.write ("<embed src='" + src + "' quality='high' pluginspage='http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash' type='application/x-shockwave-flash' width='" + width + "' height='" + height + "' wmode='transparent'></embed>");
}

// 프리에그 동영상
function viewFlashVod(src, width, height)
{
	document.write("<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0' width='"+width+"' height='"+height+"' id='FLVPlayer' align='top'><param name='allowScriptAccess' value='always' /><param name='bgcolor' value='#000000' /><param name='allowFullScreen' value='true' /><param name='movie' value='"+src+"' /><param name='quality' value='high' /><embed src='"+src+"' quality='high' bgcolor='#000000' width='"+width+"' height='"+height+"' name='FLVPlayer' align='top' allowScriptAccess='always' allowFullScreen='true' type='application/x-shockwave-flash' pluginspage='http://www.macromedia.com/go/getflashplayer' /></object>");
}