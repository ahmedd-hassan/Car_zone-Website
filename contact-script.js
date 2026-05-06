function dark() {
    document.body.classList.toggle("dark");
}

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById('name').value;
    if (name.length < 3) {
        showError('nameError', 'الاسم يجب أن يكون 3 أحرف على الأقل');
        isValid = false;
    } else {
        hideError('nameError');
    }

    const phone = document.getElementById('phone').value;
    // غير السطر ده:
    if (!/^\d{11}$/.test(phone)) {
        showError('phoneError', 'رقم الهاتف 11 أرقام');
        isValid = false;
    } else {
        hideError('phoneError');
    }

    const type = document.getElementById('type').value;
    if (!type) {
        showError('typeError', 'اختار نوع الرسالة');
        isValid = false;
    } else {
        hideError('typeError');
    }

    const message = document.getElementById('message').value;
    if (message.length < 10) {
        showError('messageError', 'الرسالة قصيرة جداً');
        isValid = false;
    } else {
        hideError('messageError');
    }

    if (isValid) {
        const contactData = {
            name: name,
            phone: phone,
            type: type,
            message: message,
            date: new Date().toLocaleString('ar-SA')
        };

        let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts.push(contactData);
        localStorage.setItem('contacts', JSON.stringify(contacts));

        alert('شكراً! تم إرسال رسالتك بنجاح ');
        document.getElementById('contactForm').reset();
    }
});

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function hideError(elementId) {
    document.getElementById(elementId).textContent = '';
}

window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = '#fff';
        header.style.boxShadow = '0 3px 15px rgba(0,0,0,0.1)';
    } else {
        header.style.background = '#fff';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }

});
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    body.classList.add(savedTheme);
} else {
    body.classList.add("light");
}
toggleBtn.addEventListener("click", () => {
    if (body.classList.contains("light")) {
        body.classList.replace("light", "dark");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.replace("dark", "light");
        localStorage.setItem("theme", "light");
    }
});

