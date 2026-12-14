console.log('скрипт подключен');

function changeColor(el) {
    var colors = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b'];
    var i = Math.floor(Math.random() * colors.length);
    el.style.backgroundColor = colors[i];
    el.style.color = '#ffffff';

    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'spin 0.5s ease';
}

var helloBtn = document.getElementById('hello-btn');
var bookingForm = document.getElementById('booking-form');
var confirmBtn = document.getElementById('confirm-btn');
var phoneInput = document.getElementById('phone-input');

if (helloBtn && bookingForm) {
    helloBtn.addEventListener('click', function() {
        bookingForm.classList.toggle('active');
    });
}

if (confirmBtn && phoneInput) {
    confirmBtn.addEventListener('click', function() {
        var phone = phoneInput.value.trim();

        if (phone === '') {
            alert('Пожалуйста, введите номер телефона.');
            return;
        }

        if (phone.length < 10) {
            alert('Номер слишком короткий. Введите хотя бы 10 цифр.');
            return;
        }

        alert('Спасибо! Столик забронирован. Мы позвоним на номер ' + phone);
        phoneInput.value = '';
        bookingForm.classList.remove('active');
    });
}

var count = 0;
var countBtn = document.getElementById('count-btn');
var countText = document.getElementById('count-text');

if (countBtn && countText) {
    countBtn.addEventListener('click', function() {
        count = count + 1;
        countText.textContent = 'Гостей: ' + count;
    });
}

var dateBtn = document.getElementById('date-btn');
var dateText = document.getElementById('date-text');

if (dateBtn && dateText) {
    dateBtn.addEventListener('click', function() {
        var d = new Date();
        dateText.textContent = 'Сегодня: ' + d.toLocaleDateString();
    });
}