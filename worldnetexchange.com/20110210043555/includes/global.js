//Javascript
function newWindow(item, size) {
	var WindowSize
	
	if (size == 1) {
		WindowSize = 'width=750, height=700'
	}
	if (size == 2) {
		WindowSize = 'width=400, height=350'
	}
	
	mapWindow = window.open(item,'', WindowSize)
}

