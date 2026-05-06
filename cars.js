const cars = [
    {
        name: "Mercedes AMG GT",
        model: 2024,
        engine: "3000 CC",
        price: 65000,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
    },
    {
        name: "Porsche 911 carrera",
        model: 2024,
        engine: "3000 CC",
        price: 55000,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
    },
    {
        name: "Audi RS7",
        model: 2024,
        engine: "4000 CC",
        price: 80000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"
    }
];

function goToDetails(carName) {
    const car = cars.find(c => c.name === carName);

    if (car) {
        localStorage.setItem("selectedCar", JSON.stringify(car));
        window.location.href = "car-details.html";
    }
}