var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle'); // получаем заголовок страницы
promoTitle.innerText = titleText;                       // заменяем текст в заголовке

document.addEventListener('DOMContentLoaded', function() {
    var showAllBtn = document.getElementById('showAllFeedbacks');
    var hiddenFeedbacks = document.getElementById('hiddenFeedbacks');

    if (showAllBtn && hiddenFeedbacks) {
        showAllBtn.addEventListener('click', function() {
            hiddenFeedbacks.classList.remove('hidden');
            hiddenFeedbacks.classList.add('animated-fade-in');
            showAllBtn.style.display = 'none';
        });
    }
});