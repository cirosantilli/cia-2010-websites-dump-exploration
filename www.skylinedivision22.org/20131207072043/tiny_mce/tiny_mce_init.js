tinyMCE.init({
	mode : "specific_textareas",
	editor_selector : "mceEditor",
	theme : "advanced",
	plugins : "fullscreen,table,preview,inlinepopups,paste",
    content_css : "/tiny_mce/tiny_mce_css.css",
	theme_advanced_buttons1 : "fontselect,fontsizeselect,separator,bold,italic,underline,separator,forecolorpicker,backcolorpicker,separator,fullscreen,preview,separator,code,separator,help",
	theme_advanced_buttons2 : "undo,redo,separator,justifyleft,justifycenter,justifyright,justifyfull,separator,indent,outdent,separator,bullist,numlist,hr,separator,link,image,table,row_props,cell_props,separator,pasteword",
	theme_advanced_buttons3 : "",
	theme_advanced_toolbar_location : "top",
	theme_advanced_toolbar_align : "left",
    theme_advanced_statusbar_location: "none",
	convert_fonts_to_spans : true,
	font_size_style_values : "8pt,10pt,12pt,14pt,18pt,24pt,36pt",
    extended_valid_elements : "iframe[align<bottom?left?middle?right?top|class|frameborder|height|id|longdesc|marginheight|marginwidth|name|scrolling<auto?no?yes|src|style|title|width]"+
                              "object[width|height|class|classid|codebase|data],"+
                              "param[id|name|type|value|valuetype<DATA?OBJECT?REF],"+
                              "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                              "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]"+
                              "script[charset|defer|language|src|type]",
    onpageload : "ADxMenu_IESetup",
	verify_html : false,
    forced_root_block : false,
    force_br_newlines : true,
    force_p_newlines : false,
    remove_linebreaks : false,
    remove_trailing_nbsp : false,
    convert_fonts_to_spans : true,
    relative_urls : false,
    remove_script_host : false,
    apply_source_formatting : true,
    strict_loading_mode: true,
    inline_styles : true,
    paste_auto_cleanup_on_paste : false,
    paste_strip_class_attributes : "all",
    paste_remove_spans : true,
    paste_remove_styles : true,
	dialog_type : "modal"
});

tinyMCE.init({
	mode : "specific_textareas",
	editor_selector : "mceEditorReadOnly",
	theme : "advanced",
	plugins : "fullscreen,table,preview,inlinepopups,paste",
    content_css : "/tiny_mce/tiny_mce_css.css",
	theme_advanced_buttons1 : "fontselect,fontsizeselect,separator,bold,italic,underline,separator,forecolorpicker,backcolorpicker,separator,fullscreen,preview,separator,code,separator,help",
	theme_advanced_buttons2 : "undo,redo,separator,justifyleft,justifycenter,justifyright,justifyfull,separator,indent,outdent,separator,bullist,numlist,hr,separator,link,image,table,row_props,cell_props,separator,pasteword",
	theme_advanced_buttons3 : "",
	theme_advanced_toolbar_location : "top",
	theme_advanced_toolbar_align : "left",
    theme_advanced_statusbar_location: "none",
	convert_fonts_to_spans : true,
	font_size_style_values : "8pt,10pt,12pt,14pt,18pt,24pt,36pt",
    extended_valid_elements : "iframe[align<bottom?left?middle?right?top|class|frameborder|height|id|longdesc|marginheight|marginwidth|name|scrolling<auto?no?yes|src|style|title|width]"+
                              "object[width|height|class|classid|codebase|data],"+
                              "param[id|name|type|value|valuetype<DATA?OBJECT?REF],"+
                              "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                              "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]"+
                              "script[charset|defer|language|src|type]",
	onpageload : "ADxMenu_IESetup",
	verify_html : false,
    forced_root_block : false,
    force_br_newlines : true,
    force_p_newlines : false,
    remove_linebreaks : false,
    remove_trailing_nbsp : false,
    convert_fonts_to_spans : true,
    relative_urls : false,
    remove_script_host : false,
    apply_source_formatting : true,
    strict_loading_mode: true,
    inline_styles : true,
	dialog_type : "modal",
	readonly : true
});
