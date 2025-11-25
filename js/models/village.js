function Village() {
    this.houses = [];
    this.groundColor = '#90EE90';
    this.pathColor = '#D2B48C';

    // Initialize houses with CV data (lorem ipsum for now)
    this.initializeHouses();

    return this;
}

Village.prototype.initializeHouses = function() {
    // Define CV sections for each house
    var cvSections = [
        {
            title: "Experience",
            color: "#8B4513",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
        },
        {
            title: "Education",
            color: "#A0522D",
            content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim."
        },
        {
            title: "Skills",
            color: "#CD853F",
            content: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae."
        },
        {
            title: "Projects",
            color: "#DEB887",
            content: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident."
        },
        {
            title: "Achievements",
            color: "#D2691E",
            content: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est."
        },
        {
            title: "Contact",
            color: "#8B7355",
            content: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur."
        }
    ];

    // Create houses in a village layout (2 rows of 3)
    var houseSpacing = 120;
    var startX = 80;
    var startY = 80;
    var index = 0;

    for (var row = 0; row < 2; row++) {
        for (var col = 0; col < 3; col++) {
            if (index < cvSections.length) {
                var x = startX + col * houseSpacing;
                var y = startY + row * houseSpacing;
                this.houses.push(new House(x, y, cvSections[index]));
                index++;
            }
        }
    }
};

Village.prototype.draw = function(context, canvasWidth, canvasHeight) {
    // Draw ground
    context.fillStyle = this.groundColor;
    context.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw paths
    context.fillStyle = this.pathColor;

    // Horizontal paths
    for (var i = 0; i < this.houses.length; i++) {
        var house = this.houses[i];
        context.fillRect(0, house.y + house.height - 10, canvasWidth, 20);
    }

    // Vertical paths
    for (var i = 0; i < 3; i++) {
        context.fillRect(100 + i * 120, 0, 30, canvasHeight);
    }

    // Draw all houses
    for (var i = 0; i < this.houses.length; i++) {
        this.houses[i].draw(context);
    }
};

Village.prototype.checkHouseCollisions = function(character) {
    for (var i = 0; i < this.houses.length; i++) {
        var house = this.houses[i];
        if (house.checkCollision(character)) {
            return house;
        }
    }
    return null;
};
