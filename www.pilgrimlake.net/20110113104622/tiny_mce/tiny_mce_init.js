tinyMCE.init({
	mode : "specific_textareas",
	editor_selector : "mceEditor",
	theme : "advanced",
	plugins : "fullscreen,table,preview,inlinepopups,paste",
    content_css : "/tiny_mce/tiny_mce_css.css",
	theme_advanced_buttons1 : "fontselect,fontsizeselect,separator,bold,italic,underline,separator,forecolorpicker,backcolorpicker,separator,fullscreen,preview,separator,code,separator,help",
	theme_advanced_buttons2 : "undo,redo,separator,justifyleft,justifycenter,justifyright,justifyfull,separator,indent,outdent,separator,bullist,numlist,hr,separator,link,image,table,row_props,cell_props",
	theme_advanced_buttons3 : "",
	theme_advanced_toolbar_location : "top",
	theme_advanced_toolbar_align : "left",
	convert_fonts_to_spans : true,
	font_size_style_values : "8pt,10pt,12pt,14pt,18pt,24pt,36pt",
    valid_elements: "div/p",
    extended_valid_elements : "iframe[name|src|framespacing|border|frameborder|scrolling|title|height|width],"+
                              "object[width|height|class|classid|codebase|data],"+
                              "param[id|name|type|value|valuetype<DATA?OBJECT?REF],"+
                              "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                              "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]",
    valid_child_elements : "param[id|name|type|value|valuetype<DATA?OBJECT?REF]"+
                           "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                           "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]",
    onpageload : "ADxMenu_IESetup",
	verify_html : false,
	cleanup : false,
    forced_root_block : false,
    remove_linebreaks : false,
    remove_trailing_nbsp : false,
    convert_fonts_to_spans : true,
    relative_urls : false,
    remove_script_host : false,
    apply_source_formatting : true,
    strict_loading_mode: true,
    inline_styles : true,
	dialog_type : "modal"
});

tinyMCE.init({
	mode : "specific_textareas",
	editor_selector : "mceEditorReadOnly",
	theme : "advanced",
	plugins : "fullscreen,table,preview,inlinepopups,paste",
    content_css : "/tiny_mce/tiny_mce_css.css",
	theme_advanced_buttons1 : "fontselect,fontsizeselect,separator,bold,italic,underline,separator,forecolorpicker,backcolorpicker,separator,fullscreen,preview,separator,code,separator,help",
	theme_advanced_buttons2 : "undo,redo,separator,justifyleft,justifycenter,justifyright,justifyfull,separator,indent,outdent,separator,bullist,numlist,hr,separator,link,image,table,row_props,cell_props",
	theme_advanced_buttons3 : "",
	theme_advanced_toolbar_location : "top",
	theme_advanced_toolbar_align : "left",
	convert_fonts_to_spans : true,
	font_size_style_values : "8pt,10pt,12pt,14pt,18pt,24pt,36pt",
    valid_elements: "div/p",
    extended_valid_elements : "iframe[name|src|framespacing|border|frameborder|scrolling|title|height|width],"+
                              "object[width|height|class|classid|codebase|data],"+
                              "param[id|name|type|value|valuetype<DATA?OBJECT?REF],"+
                              "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                              "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]",
    valid_child_elements : "param[id|name|type|value|valuetype<DATA?OBJECT?REF]"+
                           "embed[src|type|width|height|flashvars|wmode|allowscriptaccess|allowfullscreen|allowtransparency|play]"+
                           "marquee[height|width|align|direction|behavior|loop|scrolldelay|scrollamount|bgcolor|hspace|vspace]",
	onpageload : "ADxMenu_IESetup",
	verify_html : false,
	cleanup : false,
    forced_root_block : false,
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


