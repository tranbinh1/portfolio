function initMap() {
    // Latitude and Longitude
    var myLatLng = {lat: 10.776889, lng: 106.700806};

    var map = new google.maps.Map(document.getElementById('google-maps'), {
        zoom: 12,
        center: myLatLng
    });

    var marker = new google.maps.Marker({
        position: myLatLng,
        map: map,
        title: 'Ho Chi Minh City, Vietnam' // Title Location
    });
}