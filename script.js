// 1. Бургер-меню
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// 2. Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 3. Модальное окно для галереи
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');
const galleryImages = document.querySelectorAll('.gallery-img');

galleryImages.forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = 'flex';
        modalImg.src = this.src;
    });
});

closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

// 4. СМЕНА ТЕМ
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'ocean') {
    document.body.setAttribute('data-theme', 'ocean');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    if (document.body.getAttribute('data-theme') === 'ocean') {
        document.body.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'day');
    } else {
        document.body.setAttribute('data-theme', 'ocean');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'ocean');
    }
});

// 5. ВЫБОР ЭПИЗОДОВ
const episodeBtns = document.querySelectorAll('.episode-btn');
const episodeInfos = document.querySelectorAll('.episode-info');

episodeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Убираем активный класс у всех кнопок
        episodeBtns.forEach(b => b.classList.remove('active'));
        // Добавляем активный класс текущей
        btn.classList.add('active');
        
        // Скрываем все описания
        episodeInfos.forEach(info => info.classList.remove('active'));
        
        // Показываем нужное
        const targetId = 'ep-' + btn.dataset.episode;
        const targetInfo = document.getElementById(targetId);
        if (targetInfo) {
            targetInfo.classList.add('active');
        }
    });
});

// 6. ФРАЗЫ (Web Speech API)
const quoteCards = document.querySelectorAll('.quote-card');
const voices = {
    spongebob: { text: 'Я готов! Я готов!', pitch: 1.5, rate: 1.2 },
    patrick: { text: 'Нужно пойти сдаться!', pitch: 0.8, rate: 0.9 },
    squidward: { text: 'Какой же идиот в три часа ночи ест?!', pitch: 0.9, rate: 0.8 },
    mrkrabs: { text: 'Я люблю деньги!', pitch: 1.1, rate: 0.7 }
};

quoteCards.forEach(card => {
    card.addEventListener('click', () => {
        const voiceType = card.dataset.voice;
        const voiceData = voices[voiceType];
        
        if (!voiceData) return;
        
        // Визуальный эффект
        card.classList.add('speaking');
        setTimeout(() => card.classList.remove('speaking'), 1500);
        
        // Проверяем поддержку синтеза речи
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(voiceData.text);
            utterance.lang = 'ru-RU';
            utterance.pitch = voiceData.pitch;
            utterance.rate = voiceData.rate;
            
            // Отменяем предыдущую речь, если есть
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Ваш браузер не поддерживает синтез речи. Но фраза классная!');
        }
    });
});

// 7. ВИКТОРИНА (РАСШИРЕННАЯ)
const quizData = [
    {
        question: "Как ты обычно начинаешь свой день?",
        options: [
            { text: "С крика 'Я ГОТОВ!' и чашки кофе", type: "spongebob" },
            { text: "Лежу в кровати до обеда", type: "patrick" },
            { text: "Проверяю свои сбережения", type: "mrkrabs" },
            { text: "Мечтаю, чтобы все от меня отстали", type: "squidward" }
        ]
    },
    {
        question: "Твой любимый вид спорта?",
        options: [
            { text: "Ловля медуз", type: "spongebob" },
            { text: "Подводные камни (лежать на дне)", type: "patrick" },
            { text: "Спорю с соседом по работе", type: "squidward" },
            { text: "Подсчет денег", type: "mrkrabs" }
        ]
    },
    {
        question: "Что бы ты сделал, если нашел секретную формулу?",
        options: [
            { text: "Отдал бы мистеру Крабсу", type: "spongebob" },
            { text: "Случайно использовал бы как подушку", type: "patrick" },
            { text: "УКРАЛ БЫ ЕЕ И ЗАХВАТИЛ МИР!", type: "plankton" },
            { text: "Проигнорировал бы, у меня и без нее дел хватает", type: "squidward" }
        ]
    },
    {
        question: "Какое твое любимое занятие в свободное время?",
        options: [
            { text: "Пускать пузыри и играть с друзьями", type: "spongebob" },
            { text: "Смотреть телевизор и ничего не делать", type: "patrick" },
            { text: "Играть на кларнете (даже если никто не ценит)", type: "squidward" },
            { text: "Искать способы заработать", type: "mrkrabs" }
        ]
    },
    {
        question: "Как ты относишься к работе?",
        options: [
            { text: "Обожаю! Работа — это веселье!", type: "spongebob" },
            { text: "Работа? А что это?", type: "patrick" },
            { text: "Ненавижу, но приходится ходить", type: "squidward" },
            { text: "Главное — чтобы платили", type: "mrkrabs" }
        ]
    }
];

const characters = {
    spongebob: { title: "Ты — Спанч Боб! 🧽", desc: "Ты невероятно позитивный, трудолюбивый и всегда готов помочь друзьям. Твоя энергия заразительна!" },
    patrick: { title: "Ты — Патрик! ⭐", desc: "Ты немного рассеянный, но очень добрый и веселый. Ты живешь сегодняшним днем и любишь поспать." },
    mrkrabs: { title: "Ты — Мистер Крабс! 🦀", desc: "Ты деловой и практичный. Ты знаешь цену деньгам и всегда ищешь выгоду, но в глубине души заботишься о близких." },
    squidward: { title: "Ты — Сквиртвард! 🦑", desc: "Ты интеллектуал, ценишь тишину и искусство. Иногда ты ворчишь, но на самом деле у тебя тонкая душа." },
    plankton: { title: "Ты — Планктон! 🦠", desc: "Ты амбициозный гений с большими планами. Ты всегда ищешь способ добиться своего, даже если терпишь неудачу за неудачей." }
};

let currentQuestion = 0;
let userAnswers = [];

const quizContainer = document.getElementById('quizContainer');
const quizProgress = document.getElementById('quizProgress');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizResult = document.getElementById('quizResult');
const resultTitle = document.getElementById('resultTitle');
const resultDesc = document.getElementById('resultDesc');
const restartQuiz = document.getElementById('restartQuiz');

function loadQuestion() {
    const q = quizData[currentQuestion];
    quizProgress.textContent = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = '';
    
    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.textContent = option.text;
        btn.onclick = () => selectAnswer(option.type);
        quizOptions.appendChild(btn);
    });
}

function selectAnswer(type) {
    userAnswers.push(type);
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.style.display = 'none';
    quizResult.style.display = 'block';
    
    const counts = {};
    let maxCount = 0;
    let winType = '';
    
    userAnswers.forEach(type => {
        counts[type] = (counts[type] || 0) + 1;
        if (counts[type] > maxCount) {
            maxCount = counts[type];
            winType = type;
        }
    });
    
    const result = characters[winType] || characters.spongebob;
    resultTitle.textContent = result.title;
    resultDesc.textContent = result.desc;
}

restartQuiz.addEventListener('click', () => {
    currentQuestion = 0;
    userAnswers = [];
    quizResult.style.display = 'none';
    quizContainer.style.display = 'block';
    loadQuestion();
});

// Инициализация викторины
loadQuestion();