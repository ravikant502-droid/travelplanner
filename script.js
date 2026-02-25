function searchHotels() {

    let destination = document.getElementById("destination").value;
    let budget = document.getElementById("budget").value;
    let hotels = document.querySelectorAll(".hotel-item");
    let noResult = document.getElementById("noResult");

    let found = false;

    hotels.forEach(hotel => {
        let place = hotel.getAttribute("data-place");
        let price = hotel.getAttribute("data-price");

        hotel.classList.remove("show");

        if (place === destination && price === budget) {
            hotel.classList.add("show");
            found = true;
        }
    });

    if (!found) {
        noResult.style.display = "block";
    } else {
        noResult.style.display = "none";
    }
}

function bookNow() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}