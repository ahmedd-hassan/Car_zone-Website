function saveOffer(carName) {

    let offers = JSON.parse(localStorage.getItem("offers")) || [];

    if (!offers.includes(carName)) {
        offers.push(carName);
        localStorage.setItem("offers", JSON.stringify(offers));
        alert("Offer saved!");
    } else {
        alert("Already saved");
    }
}