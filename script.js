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

    // 4. Эпизоды
    const epBtns = document.querySelectorAll('.episode-btn');
    const epInfos = document.querySelectorAll('.episode-info');
    if (epBtns.length > 0) {
        epBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                epBtns.forEach(b => b.classList.remove('active'));
                epInfos.forEach(info => info.classList.remove('active'));
                btn.classList.add('active');
                if (epInfos[index]) epInfos[index].classList.add('active');
            });
        });
    }

    // 5. ОЗВУЧКА ФРАЗ (ТОЛЬКО MP3, БЕЗ РОБОТА)
    const audioPlayer = new Audio();
    
    // Разблокировка звука для iOS/Android (играем пустоту при первом клике)
    const unlockAudio = () => {
        audioPlayer.play().catch(() => {});
        document.removeEventListener('touchstart', unlockAudio);
        document.removeEventListener('click', unlockAudio);
    };
    document.addEventListener('touchstart', unlockAudio);
    document.addEventListener('click', unlockAudio);

    document.querySelectorAll('.quote-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            
            const audioSrc = card.getAttribute('data-audio');
            if (!audioSrc) return;

            card.classList.add('speaking');
            setTimeout(() => card.classList.remove('speaking'), 1000);

            // Включаем файл
            audioPlayer.src = audioSrc;
            audioPlayer.currentTime = 0;
            audioPlayer.play().catch(error => {
                console.error("Ошибка аудио:", error);
                alert("Файл не найден или звук заблокирован. Проверь путь: " + audioSrc);
            });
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

    if (container && questionEl) renderQuiz();
});