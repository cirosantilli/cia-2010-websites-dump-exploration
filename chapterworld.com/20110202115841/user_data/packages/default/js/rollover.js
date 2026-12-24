// JavaScript Document

window.onload = function(){
	var images = document.getElementsByTagName("img");
	var image;

	for(var i = 0; i < images.length; i++){
		image = images[i];

		if(image.className.match(/rollover/) != null){
			image.onmouseover = function(){
				this.src = this.src.replace("-out", "-over");
			}
			image.onmouseout = function(){
				this.src = this.src.replace("-over", "-out");
			}
		}
	}

	var inputs = document.getElementsByTagName("input");
	var input;

	for(var i = 0; i < inputs.length; i++){
		input = inputs[i];

		if(input.className.match(/rollover/) != null){
			input.onmouseover = function(){
				this.src = this.src.replace("-out", "-over");
			}
			input.onmouseout = function(){
				this.src = this.src.replace("-over", "-out");
			}
		}
	}
}