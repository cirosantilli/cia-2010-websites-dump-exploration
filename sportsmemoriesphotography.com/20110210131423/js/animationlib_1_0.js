		function Fader(targetObj, direction, seconds, steps)
		{
			this.targetObj = targetObj;
			this.direction = direction;
			this.seconds = seconds;
			this.steps = steps;
			this.stepsArray = new Array(this.steps);
			this.targetOpacity;
			this.initialOpacity;
			this.currentOpacity;
			this.increment;
			this.tick = Math.abs(this.seconds * 1000 / this.steps);
			this.interval;
			this.currentIndex = 0;
			
			this.chainReference = null;
			
			if ( this.direction == 'in' ) this.targetOpacity = 100;
			else this.targetOpacity = 0; // 'out' (or anything else)

			if ( document.all ) { // it's IE
				this.currentOpacity = this.initialOpacity = this.targetObj.filters.item("alpha").opacity;
			} else {
				this.currentOpacity = this.initialOpacity = Math.round( parseFloat(this.targetObj.style.opacity) * 100 );
			}
			
			this.increment = (this.targetOpacity - this.initialOpacity) / this.steps;

			for(var i = 0;i < this.stepsArray.length - 1; i++) {
				this.currentOpacity = this.currentOpacity + this.increment;
				this.stepsArray[i] = '' + this.currentOpacity / 100;
			}

			this.stepsArray[this.stepsArray.length - 1] = '' +  this.targetOpacity / 100;

			var self;

		 	function deltaOpacity() {
				if ( self.currentIndex ==  self.steps) {
					self.stop();
				} else {
					if (document.all) {
						self.targetObj.filters.item("alpha").opacity = Math.round(self.stepsArray[self.currentIndex] * 100);
					} else { // not ie
						self.targetObj.style.opacity = self.stepsArray[self.currentIndex];
					}
					self.currentIndex ++;
				}
			}

			this.go = function() {
				self = this;
				this.interval = setInterval(deltaOpacity, this.tick);
			};

			this.stop = function() {
				clearInterval(this.interval);
				if ( this.chainReference != null ) {
					this.chainReference.next();
				}
			};

		}

		function AbsoluteFader(targetObj, initialOpacity, targetOpacity, seconds, steps)
		{
			this.targetObj = targetObj;
			this.initialOpacity;
			this.targetOpacity;
			this.currentOpacity;
			this.seconds = seconds;
			this.steps = steps;
			this.stepsArray = new Array(this.steps);
			this.increment;
			this.tick = Math.abs(this.seconds * 1000 / this.steps);
			this.interval;
			this.currentIndex = 0;
			
			this.chainReference = null;
			
			this.currentOpacity = this.initialOpacity = Math.round( initialOpacity * 100 );
			this.targetOpacity = Math.round(targetOpacity * 100);

			this.increment = (this.targetOpacity - this.initialOpacity) / this.steps;

			for(var i = 0;i < this.stepsArray.length - 1; i++) {
				this.currentOpacity = this.currentOpacity + this.increment;
				this.stepsArray[i] = this.currentOpacity / 100;
			}

			this.stepsArray[this.stepsArray.length - 1] = '' +  this.targetOpacity / 100;

			var self;

		 	function deltaOpacity() {
				if ( self.currentIndex ==  self.steps) {
					self.stop();
				} else {
					self.targetObj.style.opacity = self.stepsArray[self.currentIndex];
					self.currentIndex ++;
				}
			}

			this.go = function() {
				self = this;
				this.interval = setInterval(deltaOpacity, this.tick);
			};

			this.stop = function() {
				clearInterval(this.interval);
				if ( this.chainReference != null ) {
					this.chainReference.next();
				}
			};

		}

		function AnimationChain() {
		
			this.animatorsArray = new Array();
			this.animatorArrayIndex = 0;
		
			this.add = function(animator) {
				animator.chainReference = this;
				this.animatorsArray[this.animatorsArray.length] = animator;
			};

			this.run = function() {
				if ( this.animatorsArray.length > 0 ) {
					this.animatorsArray[0].go();
				}
			};

			this.next = function() {
				this.animatorArrayIndex++;
				if (this.animatorsArray.length > this.animatorArrayIndex) {
					this.animatorsArray[this.animatorArrayIndex].go();
				}
			};
		}
