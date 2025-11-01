import Image from "next/image";

export default function Home() {
    // Данные для галереи работ
    const artworks = [
        { id: 1, title: "Алиса Белова, 10 лет", desc: "Картина «Королева осени»" },
        { id: 2, title: "София Кузнецова, 8 лет", desc: "Картина «Королева осени»" },
        { id: 3, title: "Артём Волков, 7 лет", desc: "Картина «Весенние деньки»" },
        { id: 4, title: "Милана Романова, 12 лет", desc: "Картина «Летние дары»" },
        { id: 5, title: "Вероника Мельник, 14 лет", desc: "Картина «Тишина в душе»" },
        { id: 6, title: "Артём Волков, 8 лет", desc: "Картина «Дневные заботы»" },
        { id: 7, title: "Глеб Морозов, 11 лет", desc: "Картина «Яблочный натюрморт»" },
        { id: 8, title: "Кристина Орлова, 9 лет", desc: "Картина «Загадочный пир»" },
        { id: 9, title: "Дмитрий Рыбаков, 7 лет", desc: "Картина «Натюрморт»" },
    ];

    // Данные для преподавателей
    const teachers = [
        { name: "Соколова Мария Петровна", experience: "Опыт работы более 20 лет" },
        { name: "Васильева Ольга Ивановна", experience: "Опыт работы более 25 лет" },
        { name: "Морозова Ирина Сергеевна", experience: "Опыт работы более 23 года" },
        { name: "Лебедева Татьяна Петровна", experience: "Опыт работы более 17 лет" },
    ];

    // Данные для курсов
    const courses = [
        {
            title: "Юный художник",
            age: "Для детей: 6-12 лет",
            goal: "Цель: развитие творческого мышления, мелкой моторики и базовых навыков рисования",
            includes: [
                "2 групповых занятия в неделю (по 1 часу)",
                "Основы рисунка и живописи (гуашь, акварель, карандаш)",
                "Лепка и работа с пластиклином/глиной",
                "Тематические мастер-классы (например, «Оказанные персонажи», «Мир вокруг нас»)",
                "Участие в детской выставке работ раз в год",
                "Все материалы включены",
            ],
            duration: "Продолжительность: 1 учебный месяц (4 недели)",
            bonus: "Бонус: сертификат «Юный художник» по окончании курса",
            price: "400р./ч",
        },
        {
            title: "Основы академического рисунка",
            age: "Для подростков и взрослых (13+)",
            goal: "Без опыта или с начальным уровнем",
            includes: [
                "3 групповых занятия в неделю (по 1,5 часа)",
                "Работа с графическими материалами (карандаш, уголь, сангин)",
                "Освоение композиции и пропорций",
                "Натюрморт, голова, фигура человека (портрет)",
                "Индивидуальные консультации преподавателя 1 раз в месяц",
                "Доступ к онлайн-библиотеке с учебными материалами",
            ],
            duration: "Продолжительность: 3 месяца",
            bonus: "Бонус: портфолио из 6 работ по окончании курса",
            price: "400р./ч",
        },
        {
            title: "Профессиональный старт",
            age: "Для старшеклассников и взрослых, готовящихся к поступлению в художественные вузы или желающих серьезно заниматься искусством",
            goal: "Цель: подготовка к экзаменам и формирование сильного портфолио",
            includes: [
                "4 занятия в неделю (2 групповых + 2 индивидуальных по 2 часа)",
                "Углубленное изучение рисунка, живописи, композиции",
                "Работа с моделью (фигура, портрет)",
                "Подготовка конкурсных работ под требования ведущих художественных вузов",
                "Разбор портфолио и стратегии поступления",
                "Доступ к мастер-классам от приглашённых художников",
            ],
            duration: "Продолжительность: 6 месяцев (с возможностью продления)",
            bonus: "Бонус: рекомендательное письмо от преподавателя + участие в выпускной выставке",
            price: "400р./ч",
        },
    ];

    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Шапка */}
            <header className="header">
                <div className="header-logo">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 6L8 10H16L12 6Z"/>
                        <rect x="4" y="10" width="16" height="8" rx="2"/>
                        <line x1="8" y1="18" x2="16" y2="18"/>
                        <line x1="10" y1="18" x2="10" y2="20"/>
                        <line x1="14" y1="18" x2="14" y2="20"/>
                    </svg>
                    <span>ArtStudio</span>
                </div>

                <nav className="header-nav">
                    <a href="#">Главная</a>
                    <a href="#">Контакты</a>
                </nav>

                <div className="header-search">
                    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="10" cy="10" r="8"/>
                        <path d="m14 14 4 4"/>
                    </svg>
                </div>
            </header>

            {/* Герой-секция + форма */}
            <section className="form-section">
                <div className="form-container">

                    <div className="photo-box">
                        <img src="Rectangle 20 (1).svg"
                             alt="<Баннер>"/>
                    </div>


                    <div className="form-box">
                        <h3>Заявка на пробное занятие</h3>
                        <form>
                            <input type="text" placeholder="Имя"/>
                            <input type="tel" placeholder="Телефон"/>
                            <input type="email" placeholder="Email"/>
                            <button type="submit">Отправить</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Блок «Лучшие работы» */}
            <section className="artworks-grid">
                <div className="artwork-card">
                    <img src="Rectangle 6.png" alt="Алиса Белова"/>
                    <div className="artwork-info">
                        <p>Алиса Белова 10 лет</p>
                        <p>Картина-Королева осени</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 7.png" alt="София Кузнецова"/>
                    <div className="artwork-info">
                        <p>София Кузнецова 8 лет</p>
                        <p>Картина-Королева осени</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 8.png" alt="Артём Волков"/>
                    <div className="artwork-info">
                        <p>Артём Волков 7 лет</p>
                        <p>Картина-Весенние деньки</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 9.png" alt="Милана Романова"/>
                    <div className="artwork-info">
                        <p>Милана Романова 12 лет</p>
                        <p>Картина-Летние дары</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 10.png" alt="Вероника Мельник"/>
                    <div className="artwork-info">
                        <p>Вероника Мельник 14 лет</p>
                        <p>Картина-Тишина в душе</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 12.png" alt="Артём Волков"/>
                    <div className="artwork-info">
                        <p>Артём Волков 8 лет</p>
                        <p>Картина-Дневные заботы</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 13.png" alt="Глеб Морозов"/>
                    <div className="artwork-info">
                        <p>Глеб Морозов 11 лет</p>
                        <p>Картина-Яблочный натюрморт</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 13.png" alt="Кристина Орлова"/>
                    <div className="artwork-info">
                        <p>Кристина Орлова 9 лет</p>
                        <p>Картина-Загадочный пир</p>
                    </div>
                </div>

                <div className="artwork-card">
                    <img src="Rectangle 58.png" alt="Дмитрий Рыбаков"/>
                    <div className="artwork-info">
                        <p>Дмитрий Рыбаков 7 лет</p>
                        <p>Картина-Натюрморт</p>
                    </div>
                </div>
            </section>

            {/* Блок «Наши преподаватели» */}
            <section className="teachers-grid">
                <div className="teacher-card">
                    <img src="Rectangle 59.png" alt="Соколова Мария Петровна"/>
                    <div className="teacher-info">
                        <h3>Соколова Мария Петровна</h3>
                        <p>Опыт работы более 20 лет</p>
                    </div>
                </div>

                <div className="teacher-card">
                    <img src="Rectangle 61.png" alt="Васильева Ольга Ивановна"/>
                    <div className="teacher-info">
                        <h3>Васильева Ольга Ивановна</h3>
                        <p>Опыт работы более 25 лет</p>
                    </div>
                </div>

                <div className="teacher-card">
                    <img src="Rectangle 63.png" alt="Морозова Ирина Сергеевна"/>
                    <div className="teacher-info">
                        <h3>Морозова Ирина Сергеевна</h3>
                        <p>Опыт работы более 23 года</p>
                    </div>
                </div>

                <div className="teacher-card">
                    <img src="Rectangle 65.png" alt="Лебедева Татьяна Петровна"/>
                    <div className="teacher-info">
                        <h3>Лебедева Татьяна Петровна</h3>
                        <p>Опыт работы более 17 лет</p>
                    </div>
                </div>
            </section>

            {/* Блок «Наши занятия» */}
            <section className="courses-grid">
                <div className="course-card">
                    <h3>Юный художник</h3>
                    <p><strong>Для детей: 6-12 лет</strong></p>
                    <p><strong>Цель:</strong> развитие творческого мышления, мелкой моторики и базовых навыков рисования
                    </p>
                    <p><strong>Включает:</strong></p>
                    <ul>
                        <li>2 групповых занятия в неделю (по 1 часу)</li>
                        <li>Основы рисунка и живописи (гуашь, акварель, карандаш)</li>
                        <li>Лепка и работа с пластиклином/глиной</li>
                        <li>Тематические мастер-классы (например, «Оказанные персонажи», «Мир вокруг нас»)</li>
                        <li>Участие в детской выставке работ раз в полгода</li>
                        <li>Все материалы включены</li>
                    </ul>
                    <p><strong>Продолжительность:</strong> 1 учебный месяц (4 недели)</p>
                    <p><strong>Бонус:</strong> сертификат «Юный художник» по окончании курса</p>
                    <div className="price">400р./ч</div>
                </div>

                <div className="course-card">
                    <h3>Основы академического рисунка</h3>
                    <p><strong>Для подростков и взрослых (13+)</strong></p>
                    <p><strong>Цель:</strong> освоение фундаментальных навыков художника — композиция, перспектива,
                        светотень</p>
                    <p><strong>Включает:</strong></p>
                    <ul>
                        <li>3 групповых занятия в неделю (по 1,5 часа)</li>
                        <li>Работа с графическими материалами (карандаш, уголь, сангина)</li>
                        <li>Основы композиции и пропорций</li>
                        <li>Натюрморт, голова, фигура человека (портрет)</li>
                        <li>Индивидуальные консультации преподавателя 1 раз в месяц</li>
                        <li>Доступ к онлайн-библиотеке с учебными материалами</li>
                    </ul>
                    <p><strong>Продолжительность:</strong> 3 месяца</p>
                    <p><strong>Бонус:</strong> портфолио из 6 работ по окончании курса</p>
                    <div className="price">800р./ч</div>
                </div>

                <div className="course-card">
                    <h3>Профессиональный старт</h3>
                    <p><strong>Для старшеклассников и взрослых</strong>, готовящихся к поступлению в художественные вузы
                        или желающих серьёзно заниматься искусством</p>
                    <p><strong>Цель:</strong> подготовка к экзаменам и формирование сильного портфолио</p>
                    <p><strong>Включает:</strong></p>
                    <ul>
                        <li>4 занятия в неделю (2 групповых + 2 индивидуальных по 2 часа)</li>
                        <li>Углублённое изучение рисунка, живописи, композиции</li>
                        <li>Работа с моделью (фигура, портрет)</li>
                        <li>Подготовка конкурсных работ под требования ведущих художественных вузов</li>
                        <li>Разбор портфолио и стратегии поступления</li>
                        <li>Доступ к мастер-классам от приглашённых художников</li>
                    </ul>
                    <p><strong>Продолжительность:</strong> 6 месяцев (с возможностью продления)</p>
                    <p><strong>Бонус:</strong> рекомендательное письмо от преподавателя + участие в выпускной выставке
                    </p>
                    <div className="price">1200р./ч</div>
                </div>
            </section>

            {/* Подвал */}
            <footer className="footer">

                <div className="map-container">
                    <img src="image 23.png" alt="Карта"/>
                    <div className="map-pin"></div>
                </div>


                <div className="footer-content">

                    <div className="footer-links">
                        <a href="#works">Работы</a>
                        <a href="#teachers">Преподаватели</a>
                    </div>


                    <div className="footer-contact">
                        <div className="contact-item">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 6L8 10H16L12 6Z"/>
                                <rect x="4" y="10" width="16" height="8" rx="2"/>
                                <line x1="8" y1="18" x2="16" y2="18"/>
                                <line x1="10" y1="18" x2="10" y2="20"/>
                                <line x1="14" y1="18" x2="14" y2="20"/>
                            </svg>
                            <span>8 (999) 888 55-25</span>
                        </div>
                        <div className="contact-item">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="10" cy="10" r="8"/>
                                <path d="m14 14 4 4"/>
                            </svg>
                            <span>8 (999) 888 55-25</span>
                        </div>
                        <div className="contact-item">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                                <path
                                    d="M16 4H8V2H6V4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 18H4V6H20V18Z"/>
                                <path
                                    d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z"/>
                            </svg>
                            <span>megandostepan@megamik.karp</span>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    );
}