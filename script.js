// Ждем полной загрузки страницы
window.addEventListener('load', () => {
    
    // 1. Бургер-меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    if (burger && nav) {
        burger.addEventListener('click', () => nav.classList.toggle('active'));
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => nav.classList.remove('active'));
        });
    }

    // 2. Плавная прокрутка (дополнительно к CSS)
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

    // 4. Эпизоды (ИСПРАВЛЕНО)
    const epBtns = document.querySelectorAll('.episode-btn');
    const epInfos = document.querySelectorAll('.episode-info');
    
    if (epBtns.length > 0) {
        epBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                // Убираем active у всех
                epBtns.forEach(b => b.classList.remove('active'));
                epInfos.forEach(info => info.classList.remove('active'));
                
                // Добавляем active текущей кнопке и блоку
                btn.classList.add('active');
                if (epInfos[index]) {
                    epInfos[index].classList.add('active');
                }
            });
        });
    }

    // 5. Озвучка фраз (ЖЕСТКАЯ ФИКСАЦИЯ ДЛЯ МОБИЛОК)
    const synth = window.speechSynthesis;
    const phrases = [
        { text: 'Я готов! Я готов!', pitch: 1.5, rate: 1.2 },
        { text: 'Нужно пойти сдаться!', pitch: 0.8, rate: 0.9 },
        { text: 'Какой же идиот в три часа ночи ест?!', pitch: 0.9, rate: 0.8 },
        { text: 'Я люблю деньги!', pitch: 1.1, rate: 0.7 }
    ];

    if (synth) {
        // В мобильных браузерах голоса подгружаются асинхронно. 
        // Мы просто вызываем getVoices(), чтобы запустить этот процесс.
        synth.getVoices(); 
    }

    document.querySelectorAll('.quote-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            if (!synth) {
                alert('Ваш браузер не поддерживает озвучку.');
                return;
            }

            // Визуальный эффект
            card.classList.add('speaking');
            setTimeout(() => card.classList.remove('speaking'), 1000);

            const phrase = phrases[index];
            if (!phrase) return;

            // Принудительно очищаем очередь
            synth.cancel();

            const utterance = new SpeechSynthesisUtterance(phrase.text);
            utterance.lang = 'ru-RU';
            utterance.pitch = phrase.pitch;
            utterance.rate = phrase.rate;

            // На мобильных очень важно подождать чуть-чуть после cancel()
            setTimeout(() => {
                synth.speak(utterance);
            }, 100);
        });
    });

    // 6. Викторина
    const quizData = [
        { q: "Как ты обычно начинаешь свой день?", a: [{t:"С крика 'Я ГОТОВ!'", v:"spongebob"}, {t:"Лежу до обеда", v:"patrick"}, {t:"Проверяю сбережения", v:"mrkrabs"}, {t:"Хочу, чтоб отстали", v:"squidward"}] },
        { q: "Твой любимый вид спорта?", a: [{t:"Ловля медуз", v:"spongebob"}, {t:"Лежать на дне", v:"patrick"}, {t:"Спорить с соседом", v:"squidward"}, {t:"Считать деньги", v:"mrkrabs"}] },
        { q: "Нашел секретную формулу?", a: [{t:"Отдам Крабсу", v:"spongebob"}, {t:"Использую как подушку", v:"patrick"}, {t:"УКРАДУ!", v:"plankton"}, {t:"Проигнорирую", v:"squidward"}] },
        { q: "Любимое занятие?", a: [{t:"Пускать пузыри", v:"spongebob"}, {t:"Смотреть ТВ", v:"patrick"}, {t:"Играть на кларнете", v:"squidward"}, {t:"Зарабатывать", v:"mrkrabs"}] },
        { q: "Твое отношение к работе?", a: [{t:"Обожаю!", v:"spongebob"}, {t:"А что это?", v:"patrick"}, {t:"Ненавижу", v:"squidward"}, {t:"Главное — деньги", v:"mrkrabs"}] }
    ];

    const chars = {
        spongebob: { title: "Ты — Спанч Боб! 🧽", desc: "Позитивный и трудолюбивый." },
        patrick: { title: "Ты — Патрик! ⭐", desc: "Добрый и любишь поспать." },
        mrkrabs: { title: "Ты — Мистер Крабс! 🦀", desc: "Деловой и практичный." },
        squidward: { title: "Ты — Сквиртвард! 🦑", desc: "Ценишь тишину и искусство." },
        plankton: { title: "Ты — Планктон! 🦠", desc: "Амбициозный гений." }
    };

    let currentQ = 0;
    let answers = [];
    const container = document.getElementById('quizContainer');
    const questionEl = document.getElementById('quizQuestion');
    const optionsEl = document.getElementById('quizOptions');
    const progressEl = document.getElementById('quizProgress');
    const resultEl = document.getElementById('quizResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    const restartBtn = document.getElementById('restartQuiz');

    function renderQuiz() {
        if (!container || !questionEl) return;
        const data = quizData[currentQ];
        if (!data) return;

        progressEl.textContent = `Вопрос ${currentQ + 1} из ${quizData.length}`;
        questionEl.textContent = data.q;
        optionsEl.innerHTML = '';

        data.a.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.textContent = opt.t;
            btn.onclick = () => {
                answers.push(opt.v);
                currentQ++;
                if (currentQ < quizData.length) {
                    renderQuiz();
                } else {
                    showResult();
                }
            };
            optionsEl.appendChild(btn);
        });
    }

    function showResult() {
        container.style.display = 'none';
        resultEl.style.display = 'block';
        
        const counts = {};
        let max = 0, win = '';
        answers.forEach(v => {
            counts[v] = (counts[v] || 0) + 1;
            if (counts[v] > max) { max = counts[v]; win = v; }
        });

        const res = chars[win] || chars.spongebob;
        resultTitle.textContent = res.title;
        resultDesc.textContent = res.desc;
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            currentQ = 0;
            answers = [];
            resultEl.style.display = 'none';
            container.style.display = 'block';
            renderQuiz();
        });
    }

    if (container && questionEl) {
        renderQuiz();
    }
});