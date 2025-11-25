function House(x, y, cvData) {
    this.x = x;
    this.y = y;
    this.width = 64;
    this.height = 64;
    this.doorX = x + this.width / 2 - 8;
    this.doorY = y + this.height - 8;
    this.doorWidth = 16;
    this.doorHeight = 16;
    this.cvData = cvData;
    this.isPlayerInside = false;

    // House appearance
    this.roofColor = cvData.color || '#8B4513';
    this.wallColor = '#D2B48C';
    this.doorColor = '#654321';
    this.windowColor = '#87CEEB';

    return this;
}

House.prototype.draw = function(context) {
    // Draw walls
    context.fillStyle = this.wallColor;
    context.fillRect(this.x, this.y + 20, this.width, this.height - 20);

    // Draw roof
    context.fillStyle = this.roofColor;
    context.beginPath();
    context.moveTo(this.x + this.width / 2, this.y);
    context.lineTo(this.x - 5, this.y + 25);
    context.lineTo(this.x + this.width + 5, this.y + 25);
    context.closePath();
    context.fill();

    // Draw roof outline
    context.strokeStyle = '#000';
    context.lineWidth = 2;
    context.stroke();

    // Draw door
    context.fillStyle = this.doorColor;
    context.fillRect(this.doorX, this.doorY, this.doorWidth, this.doorHeight);

    // Draw door outline
    context.strokeStyle = '#000';
    context.lineWidth = 1;
    context.strokeRect(this.doorX, this.doorY, this.doorWidth, this.doorHeight);

    // Draw windows
    context.fillStyle = this.windowColor;
    context.fillRect(this.x + 10, this.y + 30, 15, 15);
    context.fillRect(this.x + this.width - 25, this.y + 30, 15, 15);

    // Draw window frames
    context.strokeStyle = '#000';
    context.lineWidth = 1;
    context.strokeRect(this.x + 10, this.y + 30, 15, 15);
    context.strokeRect(this.x + this.width - 25, this.y + 30, 15, 15);

    // Draw house outline
    context.strokeStyle = '#000';
    context.lineWidth = 2;
    context.strokeRect(this.x, this.y + 20, this.width, this.height - 20);
};

House.prototype.checkCollision = function(character) {
    var charCenterX = character.posX + character.width / 2;
    var charCenterY = character.posY + character.height / 2;

    // Check if character is near the door
    return charCenterX >= this.doorX &&
           charCenterX <= this.doorX + this.doorWidth &&
           charCenterY >= this.doorY &&
           charCenterY <= this.doorY + this.doorHeight + 10;
};
