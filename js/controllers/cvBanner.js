var cvBanner = {
    bannerElement: null,
    overlayElement: null,
    titleElement: null,
    contentElement: null,
    currentHouse: null,
    isVisible: false,

    init: function() {
        this.bannerElement = document.getElementById('cv-banner');
        this.overlayElement = document.getElementById('cv-banner-overlay');
        this.titleElement = document.getElementById('cv-banner-title');
        this.contentElement = document.getElementById('cv-banner-content');
        this.closeButton = document.getElementById('cv-banner-close');

        var that = this;
        this.closeButton.addEventListener('click', function() {
            that.hide();
        });

        // Close banner when clicking overlay
        this.overlayElement.addEventListener('click', function() {
            that.hide();
        });

        // Close banner with ESC key
        document.addEventListener('keydown', function(event) {
            if (event.keyCode === 27 && that.isVisible) { // ESC key
                that.hide();
            }
        });
    },

    show: function(house) {
        if (this.currentHouse === house && this.isVisible) {
            return; // Already showing this house
        }

        this.currentHouse = house;
        this.titleElement.textContent = house.cvData.title;
        this.contentElement.textContent = house.cvData.content;
        this.overlayElement.classList.add('visible');
        this.bannerElement.style.display = 'block';
        this.bannerElement.classList.add('visible');
        this.isVisible = true;
    },

    hide: function() {
        this.bannerElement.classList.remove('visible');
        this.overlayElement.classList.remove('visible');
        var that = this;
        setTimeout(function() {
            that.bannerElement.style.display = 'none';
        }, 300);
        this.isVisible = false;
        this.currentHouse = null;
    }
};
