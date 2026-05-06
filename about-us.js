
const searchInput = document.querySelector(".about-search input");
const articles = document.querySelectorAll(".articles article");

window.addEventListener("load", function () {
    const savedValue = localStorage.getItem("aboutSearch");

    if (savedValue) {
        searchInput.value = savedValue;
        filterArticles(savedValue);
    }
});

searchInput.addEventListener("input", function () {
    const value = searchInput.value.toLowerCase();


    localStorage.setItem("aboutSearch", value);


    filterArticles(value);
});

function filterArticles(value) {
    articles.forEach(article => {
        const text = article.textContent.toLowerCase();

        if (text.includes(value)) {
            article.style.display = "";
        } else {
            article.style.display = "none";
        }
    });
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();

        document.body.classList.toggle('light-mode');

        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });
}