var Main_POS=[
// Level 0 block configuration
{
	// Item's width in pixels
	'width'      : 106,
	// Item's height in pixels
	'height'     : 28,
	// if Block Orientation is vertical
	'vertical'   : false,
	// Block outing table parameters: 
	// [cellpadding, cellspacing, border]
	'table'      : [0, 0, 0],
	// Time Delay in milliseconds before subling block expands  
	// after mouse pointer overs an item
	'expd_delay' : 200,
	// Style class names for the level
	'css' : {
		// Block outing table class
		'table' : 'm0table0',
		// Item inner tag style class for all item states or
		// classes for [<default state>, <hovered state>, <clicked state>]
		'inner' : ['m0iout', 'm0iover', 'm0idown'],
		// Item outer tag style class for all item states or
		// classes for [<default state>, <hovered state>, <clicked state>]
		'outer' : 'm0outer'
	}
},
// Level 1 block configuration
{
	'width'      : 180,
        'height'      : 26,
	'table':[0,0,0],
        // Item's height in pixels
	// Vertical Offset between adjacent levels in pixels
	'block_top'  : 32,
	// Horizontal Offset between adjacent levels in pixels
	'block_left' : 0,
	'vertical'   : true,
	// block behaviour if single frame:	
	// 1 - shift to the edge, 2 - flip relatively to left upper corner
	'wise_pos'   : 1,
	// Time Delay in milliseconds before menu collapses after mouse 
	// pointer lefts all items
	'hide_delay' : 200,
	'css' : {
		'table' : 'm1table',
		'inner' : ['m1iout', 'm1iover', 'm1idown'],
		'outer' : 'm1outer'
	}
},
// Level 2 block configuration is inherited from level 1
{
	'width'      : 175,
	// Item's height in pixels
	// Vertical Offset between adjacent levels in pixels
	'block_top'  : 0,
	// Horizontal Offset between adjacent levels in pixels 
	'block_left' : 120, //140
	'vertical'   : true,
	// block behaviour if single frame:	
	// 1 - shift to the edge, 2 - flip relatively to left upper corner
	'wise_pos'   : 1,
	// Time Delay in milliseconds before menu collapses after mouse 
	// pointer lefts all items
	'hide_delay' : 200,
	'css' : {
		'table' : 'm2table',
		'inner' : ['m2iout', 'm2iover', 'm2idown'],
		'outer' : 'm2outer'
	}
}
]
