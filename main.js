$.getJSON("data.json", function (data) {
  $.each(data, function (index, spot) {
    var lat = spot.location[0];
    var lng = spot.location[1];
    var mapsUrl = "https://www.google.com/maps?q=" + lat + "," + lng;

    var row =
      "<tr>" +
        "<td>" + spot.name + "</td>" +
        "<td>" + spot.description + "</td>" +
        "<td>" +
          "<a class='map-btn' href='" + mapsUrl + "' target='_blank' rel='noopener'>Open in Google Maps</a>" +
        "</td>" +
      "</tr>";

    $("#spots-body").append(row);
  });
}).fail(function () {
  $("body").prepend("<p style='color:red;padding:1rem;'>Failed to load data.json - make sure it is in the same folder.</p>");
});