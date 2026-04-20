$(document).ready(function () {
    // Get the zoom level from local storage or default to 1
    var zoomLevel = parseFloat(localStorage.getItem('zoomLevel')) || 1;

    // Function to apply zoom
    function applyZoom() {
        $('body').css('zoom', zoomLevel);
    }

    // Apply the saved zoom level on page load
    applyZoom();

    // Handle zoom in button click
    $('#zoom-in').click(function () {
        if (zoomLevel < 1.3) {
            zoomLevel += 0.1;
            zoomLevel = Math.min(zoomLevel, 1.3); // Ensure zoom doesn't exceed 1.3
            localStorage.setItem('zoomLevel', zoomLevel);
            applyZoom();
        }
    });

    // Handle zoom out button click
    $('#zoom-out').click(function () {
        if (zoomLevel > 0.8) {
            zoomLevel -= 0.1;
            zoomLevel = Math.max(zoomLevel, 0.8); // Ensure zoom doesn't go below 0.8
            localStorage.setItem('zoomLevel', zoomLevel);
            applyZoom();
        }
    });
});
