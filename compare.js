
function dark() {
    document.body.classList.toggle("dark");
}
let cars = {
    mercedes: {
        name: "Mercedes AMG GT",
        price: "3,000,000 EGP",
        engine: "4.0L V8",
        model: "2022",
        image: "mercedes.jpg"
    },
    porsche: {
        name: "Porsche 911 Carrera",
        price: "3,500,000 EGP",
        engine: "3.0L Turbo",
        model: "2023",
        image: "porsche.jpg"
    },
    audi: {
        name: "Audi RS7",
        price: "2,800,000 EGP",
        engine: "4.0L V8",
        model: "2022",
        image: "audi.jpg"
    },
};

function compare() {
    let car1 = document.getElementById("car1").value;
    let car2 = document.getElementById("car2").value;

    let c1 = cars[car1];
    let c2 = cars[car2];

    document.getElementById("name1").innerText = c1.name;
    document.getElementById("name2").innerText = c2.name;

    document.getElementById("price1").innerText = c1.price;
    document.getElementById("price2").innerText = c2.price;

    document.getElementById("engine1").innerText = c1.engine;
    document.getElementById("engine2").innerText = c2.engine;

    document.getElementById("model1").innerText = c1.model;
    document.getElementById("model2").innerText = c2.model;

    document.getElementById("img1").innerHTML = `<img src="${c1.image}">`;
    document.getElementById("img2").innerHTML = `<img src="${c2.image}">`;

    localStorage.setItem("lastCompare", JSON.stringify([car1, car2]));
}
