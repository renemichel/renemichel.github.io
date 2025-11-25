mainApp = function(){

	var imageSources = {
		root : "images/",
		walkingSprite : "walking.png"
	};

	var version = "0.0.2";
	var canvas = document.getElementById("main-canvas");
	var context = canvas.getContext("2d");

	return {
		imageSources : imageSources,
		version : version,
		context : context,
		canvas : canvas
	};

}();

var rene;
var village;
var init = function(){
	rene = new Character("images/walking.png");
	rene.posX = mainApp.canvas.width / 2 ;
	rene.posY = mainApp.canvas.height / 2 ;
	village = new Village();
	keyboardController.init();
	cvBanner.init();
}();


var dir = 0;
var lastCall = 0;
var fpsNode = document.getElementById("fps");
var frameCount = 0;
var currentHouse = null;
var mainloop = function(timestamp) {

        var delta = (timestamp / 1000) - lastCall;
		lastCall = timestamp / 1000;

		if(frameCount % 60 == 0) fpsNode.innerHTML = "FPS: " + (1/delta).toFixed(2);
        rene.state = keyboardController.keypressed;

        // Always clear and redraw everything
        mainApp.context.clearRect(0, 0, mainApp.canvas.width, mainApp.canvas.height);

        // Draw village first (background)
        village.draw(mainApp.context, mainApp.canvas.width, mainApp.canvas.height);

        if(rene.state === "LEFT" && keyboardController.keydown){
        	rene.posX-=5;
        }

        if(rene.state === "RIGHT" && keyboardController.keydown){
        	rene.posX+=5;
        }

        if(rene.state === "DOWN" && keyboardController.keydown){
        	rene.posY+=5;
        }

        if(rene.state === "UP" && keyboardController.keydown){
        	rene.posY-=5;
        }

        // Keep character within canvas bounds
        if(rene.posX < 0) rene.posX = 0;
        if(rene.posX > mainApp.canvas.width - rene.width) rene.posX = mainApp.canvas.width - rene.width;
        if(rene.posY < 0) rene.posY = 0;
        if(rene.posY > mainApp.canvas.height - rene.height) rene.posY = mainApp.canvas.height - rene.height;

        // Check collision with houses
        var collidingHouse = village.checkHouseCollisions(rene);
        if(collidingHouse && collidingHouse !== currentHouse){
        	currentHouse = collidingHouse;
        	cvBanner.show(collidingHouse);
        } else if(!collidingHouse && currentHouse){
        	currentHouse = null;
        	// Don't auto-hide banner, let user close it
        }

        // Draw character
        charRenderer.render(mainApp.context, rene);

        if(keyboardController.keydown && frameCount % 10 == 0){

        	//movimiento oscilatorio entre los frames
        	if(charRenderer.frames < charRenderer.frames_total && dir==0)
        	{
        		//dir = 1;
        		charRenderer.frames += 1;
        	}else{
        		dir = 1 ;
        	}

        	if(charRenderer.frames > 0 && dir)
        	{
        		//dir = 0;
        		charRenderer.frames -= 1;
        	}else{
        		dir = 0;
        	}
        }

        frameCount++;
    };

var animFrame = window.requestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame    ||
        window.oRequestAnimationFrame      ||
        window.msRequestAnimationFrame     ||
        null ;

var recursiveAnim = function(lastCall) {
    mainloop(lastCall);
    animFrame( recursiveAnim );
};

// start the mainloop
rene.image.onload = animFrame( recursiveAnim );
