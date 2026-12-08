document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Бургер-меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => nav.classList.remove('active'));
        });
    }

    // 2. Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 3. Модальное окно галереи
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const closeModal = document.getElementById('closeModal');
    if (modal && modalImg) {
        document.querySelectorAll('.gallery-img').forEach(img => {
            img.addEventListener('click', function() {
                modal.style.display = 'flex';
                modalImg.src = this.src;
            });
        });
        if (closeModal) closeModal.addEventListener('click', () => modal.style.display = 'none');
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
    }

    // 4. Выбор эпизодов
    const episodeBtns = document.querySelectorAll('.episode-btn');
    const episodeInfos = document.querySelectorAll('.episode-info');
    if (episodeBtns.length > 0) {
        episodeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                episodeBtns.forEach(b => b.classList.remove('active'));
                episodeInfos.forEach(info => info.classList.remove('active'));
                btn.classList.add('active');
                
                const targetId = 'ep-' + btn.getAttribute('data-episode');
                const targetInfo = document.getElementById(targetId);
                if (targetInfo) targetInfo.classList.add('active');
            });
        });
    }

    // 5. ОЗВУЧКА ФРАЗ (ИСПРАВЛЕНА ДЛЯ МОБИЛОК)
    const voices = {
        spongebob: { text: 'Я готов! Я готов!', pitch: 1.5, rate: 1.2 },
        patrick: { text: 'Нужно пойти сдаться!', pitch: 0.8, rate: 0.9 },
        squidward: { text: 'Какой же идиот в три часа ночи ест?!', pitch: 0.9, rate: 0.8 },
        mrkrabs: { text: 'Я люблю деньги!', pitch: 1.1, rate: 0.7 }
    };

    // Проверяем поддержку API
    const synth = window.speechSynthesis;
    let russianVoice = null;

    // Ищем русский голос (в мобильных браузерах голоса грузятся асинхронно)
    function loadVoices() {
        const availableVoices = synth.getVoices();
        russianVoice = availableVoices.find(voice => voice.lang.includes('ru'));
    }

    if (synth) {
        synth.onvoiceschanged = loadVoices;
        loadVoices(); // Пытаемся загрузить сразу
    }

    // Обработчик клика по фразе
    document.querySelectorAll('.quote-card').forEach(card => {
        card.addEventListener('click', () => {
            const voiceType = card.getAttribute('data-voice');
            const voiceData = voices[voiceType];
            
            if (!voiceData) return;

            // Визуальный эффект
            card.classList.add('speaking');
            setTimeout(() => card.classList.remove('speaking'), 1500);
            
            if (synth) {
                // На телефонах важно ОСТАНОВИТЬ предыдущую речь перед новой
                synth.cancel();
                
                const utterance = new SpeechSynthesisUtterance(voiceData.text);
                utterance.lang = 'ru-RU';
                utterance.pitch = voiceData.pitch;
                utterance.rate = voiceData.rate;
                
                // Привязываем русский голос, если он найден
                if (russianVoice) {
                    utterance.voice = russianVoice;
                }
                
                // Небольшая задержка (10мс) нужна, чтобы мобильный браузер успел прогрузить cancel()
                setTimeout(() => {
                    synth.speak(utterance);
                }, 10);
            } else {
                // Если синтез вообще не поддерживается
                alert('Ваш браузер не поддерживает озвучку. Попробуйте открыть сайт в Chrome или Safari.');
            }
        });
    });

    // 6. ВИКТОРИНА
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
                { text: "Проигнорировал бы", type: "squidward" }
            ]
        },
        {
            question: "Какое твое любимое занятие в свободное время?",
            options: [
                { text: "Пускать пузыри", type: "spongebob" },
                { text: "Смотреть телевизор", type: "patrick" },
                { text: "Играть на кларнете", type: "squidward" },
                { text: "Искать способы заработать", type: "mrkrabs" }
            ]
        },
        {
            question: "Как ты относишься к работе?",
            options: [
                { text: "Обожаю! Работа — это веселье!", type: "spongebob" },
                { text: "Работа? А что это?", type: "patrick" },
                { text: "Ненавижу, но приходится", type: "squidward" },
                { text: "Главное — чтобы платили", type: "mrkrabs" }
            ]
        }
    ];

    const characters = {
        spongebob: { title: "Ты — Спанч Боб! 🧽", desc: "Ты невероятно позитивный, трудолюбивый и всегда готов помочь друзьям." },
        patrick: { title: "Ты — Патрик! ⭐", desc: "Ты немного рассеянный, но очень добрый и веселый. Любишь поспать." },
        mrkrabs: { title: "Ты — Мистер Крабс! 🦀", desc: "Ты деловой и практичный. Знаешь цену деньгам." },
        squidward: { title: "Ты — Сквиртвард! 🦑", desc: "Ты интеллектуал, ценишь тишину и искусство." },
        plankton: { title: "Ты — Планктон! 🦠", desc: "Ты амбициозный гений с большими планами." }
    };

    const quizContainer = document.getElementById('quizContainer');
    const quizProgress = document.getElementById('quizProgress');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizResult = document.getElementById('quizResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    const restartBtn = document.getElementById('restartQuiz');

    if (quizContainer && quizQuestion) {
        let currentQuestion = 0;
        let userAnswers = [];

        function loadQuestion() {
            const q = quizData[currentQuestion];
            if (!q) return;
            
            if (quizProgress) quizProgress.textContent = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
            quizQuestion.textContent = q.question;
            quizOptions.innerHTML = '';
            
            q.options.forEach(option => {
                const btn = document.createElement('button');
                btn.className = 'quiz-btn';
                btn.textContent = option.text;
                btn.onclick = () => {
                    userAnswers.push(option.type);
                    currentQuestion++;
                    if (currentQuestion < quizData.length) {
                        loadQuestion();
                    } else {
                        showResult();
                    }
                };
                quizOptions.appendChild(btn);
            });
        }

        function showResult() {
            quizContainer.style.display = 'none';
            if (quizResult) quizResult.style.display = 'block';
            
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
            if (resultTitle) resultTitle.textContent = result.title;
            if (resultDesc) resultDesc.textContent = result.desc;
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                currentQuestion = 0;
                userAnswers = [];
                if (quizResult) quizResult.style.display = 'none';
                quizContainer.style.display = 'block';
                loadQuestion();
            });
        }

        loadQuestion();
    }
});