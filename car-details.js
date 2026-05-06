const car = JSON.parse(localStorage.getItem("selectedCar"));

if (car) {
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("model").textContent = car.model;
    document.getElementById("engine").textContent = car.engine;
    document.getElementById("price").textContent = car.price;
    document.getElementById("car-image").src = car.image;
}