const DEMO_USER = {
  id: "user-demo",
  name: "Alex N.",
  initials: "AN",
  rating: "5.0",
  gradient: "linear-gradient(135deg, #6e5ae6, #8f82ff)",
  email: "alex@example.com",
  phone: "+7 999 123-45-67",
  city: "Новосибирск",
  about: "Люблю помогать с бытовыми и онлайн-задачами.",
  avatarUrl: "",
  skills: ["Дом", "Транспорт"],
  password: "password123",
};

const AVAILABLE_SKILLS = [
  "Дом",
  "Транспорт",
  "Тексты",
  "Перевод",
  "Питомцы",
  "Техника",
  "Покупки",
  "Онлайн-помощь",
];

const state = {
  brand: "54Help",
  search: "",
  sort: "latest",
  activeTab: "external",
  quickType: "online",
  modalOpen: false,
  route: "/app",
  isAuthenticated: false,
  authDraft: {
    name: "",
    email: "",
    password: "",
    skills: [],
  },
  profileDraft: {
    avatarUrl: "",
    avatarName: "",
    name: "",
    email: "",
    phone: "",
    city: "",
    about: "",
    currentPassword: "",
    newPassword: "",
    repeatPassword: "",
    skills: [],
  },
  emailChangeNotice: "",
  currentUser: null,
  modalDraft: {
    title: "",
    description: "",
    category: "Личное",
    type: "online",
    deadline: "",
    location: "",
    maxResponses: "3",
  },
  newMessage: "",
  activeTaskId: null,
  tasks: [
    {
      id: 1,
      ownerId: "other-marina",
      title: "Нужно собрать шкаф сегодня вечером",
      person: {
        id: "other-marina",
        name: "Марина",
        initials: "MA",
        gradient: "linear-gradient(135deg, #6e5ae6, #8f82ff)",
        rating: "4.9",
        trust: ["Проверенный профиль", "Быстро отвечает", "26 закрытых заявок"],
      },
      timeAgo: "12 минут назад",
      deadline: "Сегодня, 20:30",
      duration: "45 минут",
      type: "offline",
      category: "Дом",
      priority: "high",
      location: "Центр, улица Ленина",
      description:
        "Шкаф уже доставили, детали на месте. Нужен человек с опытом сборки мебели и своими инструментами.",
      details:
        "Шкаф двухстворчатый, инструкция есть. Хотелось бы закончить за один визит. Подъезд удобный, парковка рядом.",
      maxResponses: 3,
      selectedPerformerId: null,
      responses: [
        { id: "other-igor", name: "Илья", initials: "ИЛ" },
        { id: "other-tanya", name: "Таня", initials: "ТА" },
      ],
      score: 96,
      messages: [],
    },
    {
      id: 2,
      ownerId: "other-igor",
      title: "Нужен быстрый ревью текста для лендинга",
      person: {
        id: "other-igor",
        name: "Игорь",
        initials: "ИГ",
        gradient: "linear-gradient(135deg, #ef5a3c, #ff9469)",
        rating: "4.8",
        trust: ["Подтвержденный email", "Четкое ТЗ", "14 закрытых заявок"],
      },
      timeAgo: "34 минуты назад",
      deadline: "Сегодня, 22:00",
      duration: "30 минут",
      type: "online",
      category: "Тексты",
      priority: "medium",
      location: "Онлайн",
      description:
        "Нужен человек, который быстро улучшит структуру и тон текста для главного экрана и блока с тарифами.",
      details:
        "Текст уже написан, требуется редактура и несколько более сильных формулировок. Можно работать в Google Docs или Notion.",
      maxResponses: 2,
      selectedPerformerId: null,
      responses: [{ id: "other-lena", name: "Лена", initials: "ЛЕ" }],
      score: 88,
      messages: [],
    },
    {
      id: 3,
      ownerId: "user-demo",
      title: "Нужно забрать заказ из пункта выдачи",
      person: {
        id: "user-demo",
        name: "Alex N.",
        initials: "AN",
        gradient: "linear-gradient(135deg, #1f7a7a, #35a2a2)",
        rating: "5.0",
        trust: ["Ваш запрос", "Можно выбрать исполнителя", "Новый отклик приветствуется"],
      },
      timeAgo: "1 час назад",
      deadline: "Сегодня, 21:00",
      duration: "20 минут",
      type: "offline",
      category: "Личное",
      priority: "low",
      location: "Площадь Маркса",
      description:
        "Нужен человек, который сможет по пути забрать небольшую посылку и передать вечером.",
      details:
        "Вес меньше килограмма. Код получения пришлю в чат после отклика. Можно выбрать одного исполнителя из нескольких откликов.",
      maxResponses: 4,
      selectedPerformerId: "other-yura",
      responses: [
        { id: "other-yura", name: "Юра", initials: "ЮР" },
        { id: "other-rita", name: "Рита", initials: "РИ" },
      ],
      score: 72,
      messages: [
        { from: "them", text: "Я рядом с пунктом выдачи, могу забрать в течение часа.", time: "17:10" },
        { from: "me", text: "Отлично, выберу вас исполнителем и пришлю код.", time: "17:14" },
      ],
    },
    {
      id: 4,
      ownerId: "other-david",
      title: "Нужен перевод короткого договора на испанский",
      person: {
        id: "other-david",
        name: "David",
        initials: "DV",
        gradient: "linear-gradient(135deg, #ffb648, #ffcf73)",
        rating: "4.7",
        trust: ["Международные проекты", "Четкие дедлайны", "18 закрытых заявок"],
      },
      timeAgo: "2 часа назад",
      deadline: "Завтра, 13:00",
      duration: "1 час",
      type: "online",
      category: "Перевод",
      priority: "high",
      location: "Онлайн",
      description:
        "Ищу переводчика для договора на 2 страницы. Нужен аккуратный деловой стиль без машинного перевода.",
      details:
        "Текст по услугам, без сложной юридической экзотики. Желателен опыт с деловой перепиской и договорами.",
      maxResponses: 3,
      selectedPerformerId: null,
      responses: [
        { id: "other-ar", name: "Арина", initials: "АР" },
        { id: "other-pm", name: "Павел", initials: "ПА" },
      ],
      score: 91,
      messages: [],
    },
  ],
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function priorityLabel(priority) {
  if (priority === "high") return "Срочно";
  if (priority === "medium") return "Важно";
  return "Спокойный срок";
}

function typeLabel(type) {
  return type === "online" ? "Онлайн" : "Офлайн";
}

function filteredTasks() {
  const query = state.search.trim().toLowerCase();
  const source = [...state.tasks].filter((task) => {
    if (!canAccessTask(task)) return false;
    if (state.activeTab === "own") {
      if (!state.currentUser || task.ownerId !== state.currentUser.id) return false;
    } else if (state.currentUser && task.ownerId === state.currentUser.id) {
      return false;
    }
    if (!query) return true;
    return [
      task.title,
      task.description,
      task.details,
      task.category,
      task.location,
      task.person.name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  if (state.sort === "recommended") {
    source.sort((a, b) => b.score - a.score);
  }

  return source;
}

function renderTabs() {
  return `
    <section class="tabs-bar fade-in">
      <button class="tab-btn ${state.activeTab === "external" ? "active" : ""}" data-action="set-tab" data-tab="external">Чужие запросы</button>
      <button class="tab-btn ${state.activeTab === "own" ? "active" : ""}" data-action="set-tab" data-tab="own">Свои запросы</button>
    </section>
  `;
}

function getActiveTask() {
  const tasks = filteredTasks();
  if (state.activeTaskId == null) return null;
  return tasks.find((task) => task.id === state.activeTaskId) || null;
}

function getInitials(name) {
  return String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function isOwner(task) {
  return Boolean(state.currentUser && task.ownerId === state.currentUser.id);
}

function getResponseByCurrentUser(task) {
  if (!state.currentUser) return null;
  return task.responses.find((response) => response.id === state.currentUser.id) || null;
}

function hasReachedLimit(task) {
  return task.responses.length >= task.maxResponses;
}

function canRespond(task) {
  return (
    state.isAuthenticated &&
    !isOwner(task) &&
    !getResponseByCurrentUser(task) &&
    !hasReachedLimit(task)
  );
}

function hasChatAccess(task) {
  return Boolean(state.currentUser && (isOwner(task) || getResponseByCurrentUser(task)));
}

function selectedPerformer(task) {
  return task.responses.find((response) => response.id === task.selectedPerformerId) || null;
}

function isClosed(task) {
  return Boolean(task.selectedPerformerId);
}

function isSelectedPerformer(task) {
  return Boolean(state.currentUser && task.selectedPerformerId === state.currentUser.id);
}

function canAccessTask(task) {
  if (!isClosed(task)) return true;
  return isOwner(task) || isSelectedPerformer(task);
}

function getRouteMode() {
  return state.route === "/register" ? "register" : "login";
}

function normalizeRoute(route) {
  if (route === "/register") return "/register";
  if (route === "/profile") return "/profile";
  if (route === "/app") return "/app";
  return "/login";
}

function getCurrentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/login";
  return normalizeRoute(hash);
}

function syncRouteState() {
  state.route = getCurrentRoute();
}

function navigate(route, options = {}) {
  const normalized = normalizeRoute(route);
  if (window.location.hash !== `#${normalized}`) {
    window.location.hash = normalized;
    return;
  }
  state.route = normalized;
  if (!options.silent) {
    renderApp();
  }
}

function avatarMarkup(user, className = "avatar") {
  if (!user) return "";
  if (user.avatarUrl) {
    return `<img class="${className} avatar-image" src="${escapeHtml(user.avatarUrl)}" alt="${escapeHtml(user.name)}" />`;
  }
  return `<div class="${className}" title="${escapeHtml(user.name)}">${escapeHtml(user.initials)}</div>`;
}

function skillsMarkup(selectedSkills, actionName) {
  return `
    <div class="skills-grid">
      ${AVAILABLE_SKILLS.map((skill) => {
        const active = selectedSkills.includes(skill);
        return `<button class="skill-chip ${active ? "active" : ""}" data-action="${actionName}" data-skill="${escapeHtml(skill)}">${escapeHtml(skill)}</button>`;
      }).join("")}
    </div>
  `;
}

function renderResponseSummary(task) {
  if (!task.responses.length) {
    return `<span class="response-stack">Пока без откликов</span>`;
  }

  return `<span class="response-stack">${task.responses.length}/${task.maxResponses} откликов</span>`;
}

function renderRequestCard(task, isActive) {
  return `
    <article class="request-card ${isActive ? "active" : ""}" data-action="open-task" data-task-id="${task.id}">
      <div class="card-head">
        <div class="avatar-badge" style="background:${task.person.gradient}">${escapeHtml(task.person.initials)}</div>
        <div class="card-copy">
          <h3>${escapeHtml(task.title)}</h3>
          <div class="card-meta">${escapeHtml(task.person.name)} · ${escapeHtml(task.timeAgo)}</div>
        </div>
        <div class="deadline">${escapeHtml(task.deadline)}</div>
      </div>
      <p class="card-description">${escapeHtml(task.description)}</p>
      <div class="tag-row">
        <span class="priority-tag ${task.priority}">${priorityLabel(task.priority)}</span>
        <span class="tag">${escapeHtml(task.category)}</span>
        <span class="tag">Лимит: ${task.maxResponses}</span>
        ${isClosed(task) ? `<span class="status-pill closed">Закрыт</span>` : ""}
      </div>
      <div class="card-footer">
        <span class="tag">${escapeHtml(task.location)}</span>
        ${renderResponseSummary(task)}
      </div>
    </article>
  `;
}

function renderList(tasks, activeTask) {
  if (!tasks.length) {
    return `
      <div class="empty-state fade-in">
        <h3>${state.activeTab === "own" ? "Пока нет своих запросов" : "Ничего не найдено"}</h3>
        <p>${state.activeTab === "own" ? "Создайте первую заявку через форму выше." : "Попробуйте другой запрос или смените вкладку."}</p>
      </div>
    `;
  }

  return `
    <section class="list-panel fade-in">
      <div class="section-top">
        <div>
          <h2 class="panel-title">${state.activeTab === "own" ? "Мои запросы" : "Чужие запросы"}</h2>
          <p>${state.activeTab === "own" ? "Ваши опубликованные заявки и их статусы." : "Помощь по дому, работе, поездкам, текстам, питомцам и другим задачам."}</p>
        </div>
        <div class="sort-actions">
          <button class="${state.sort === "latest" ? "active" : ""}" data-action="set-sort" data-sort="latest">Свежие</button>
          <button class="${state.sort === "recommended" ? "active" : ""}" data-action="set-sort" data-sort="recommended">Рекомендуемые</button>
        </div>
      </div>
      <div class="request-list">
        ${tasks.map((task) => renderRequestCard(task, activeTask && task.id === activeTask.id)).join("")}
      </div>
    </section>
  `;
}

function renderResponsesManager(task) {
  if (!task.responses.length) {
    return `
      <section class="detail-card">
        <h5>Отклики</h5>
        <p class="detail-subcopy">Пока никто не откликнулся.</p>
      </section>
    `;
  }

  return `
    <section class="detail-card">
      <div class="detail-section-head">
        <div>
          <h5>Отклики</h5>
          <p class="detail-subcopy">Всего откликов: ${task.responses.length} из ${task.maxResponses}. ${isOwner(task) ? "Как автор, вы можете выбрать исполнителя по номеру отклика." : "После отклика откроется чат с автором."}</p>
        </div>
      </div>
      ${
        isOwner(task)
          ? `<div class="responses-list">
        ${task.responses
          .map((response) => {
            const isSelected = task.selectedPerformerId === response.id;
            const isInactive = isClosed(task) && !isSelected;
            const index = task.responses.findIndex((item) => item.id === response.id) + 1;
            return `
              <div class="response-item ${isSelected ? "selected" : ""} ${isInactive ? "inactive" : ""}">
                <div class="response-person"><strong>Отклик ${index}</strong></div>
                ${
                  isOwner(task)
                    ? !isClosed(task)
                      ? `<button class="${isSelected ? "ghost-btn" : "secondary-btn"} compact-btn" data-action="select-performer" data-response-id="${escapeHtml(response.id)}">${isSelected ? "Выбран" : "Выбрать"}</button>`
                      : ""
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      </div>`
          : ""
      }
    </section>
  `;
}

function renderChatSection(task) {
  if (!hasChatAccess(task)) {
    return `
      <section class="detail-card">
        <h5>Чат</h5>
        <div class="empty-state compact">
          <p>Чат откроется только после отклика на заявку.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="detail-card">
      <h5>Чат</h5>
      <div class="messages">
        ${
          task.messages.length
            ? task.messages
                .map(
                  (message) => `
                    <div class="message ${message.from === "me" ? "me" : "them"}">
                      <div class="bubble">${escapeHtml(message.text)}</div>
                      <div class="message-time">${escapeHtml(message.time)}</div>
                    </div>
                  `
                )
                .join("")
            : `<div class="empty-state compact"><p>Переписка начнется после первого сообщения.</p></div>`
        }
      </div>
    </section>
  `;
}

function renderDetail(task) {
  if (!task) {
    return `
      <aside class="detail-shell">
        <div class="detail-content">
          <div class="empty-state">
            <h3>Выберите заявку</h3>
            <p>Справа появятся детали, отклики и действия по выбранной задаче.</p>
          </div>
        </div>
      </aside>
    `;
  }

  const alreadyResponded = getResponseByCurrentUser(task);
  const limitReached = hasReachedLimit(task);
  const guestNeedsAuth = !state.isAuthenticated;

  return `
    <aside class="detail-shell fade-in">
      <div class="detail-header">
        <div>
          <div class="eyebrow">Карточка заявки</div>
          <h3>${escapeHtml(task.title)}</h3>
        </div>
        <button class="icon-button" data-action="close-detail" aria-label="Закрыть детали">
          ${iconX()}
        </button>
      </div>
      <div class="detail-content">
        <section class="detail-card">
          <div class="detail-user">
            <div class="avatar-badge" style="background:${task.person.gradient}">${escapeHtml(task.person.initials)}</div>
            <div class="detail-user-copy">
              <h4>${escapeHtml(task.person.name)}</h4>
            </div>
            <div class="rating-pill">★ ${escapeHtml(task.person.rating)}</div>
          </div>
          <div class="trust-row" style="margin-top:14px;">
            ${task.person.trust.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          </div>
        </section>

        <section class="detail-card">
          <h5>Описание</h5>
          <p class="detail-description">${escapeHtml(task.details)}</p>
          <div class="detail-tags">
            <span class="priority-tag ${task.priority}">${priorityLabel(task.priority)}</span>
            <span class="tag">${escapeHtml(task.category)}</span>
            <span class="tag">Максимум откликов: ${task.maxResponses}</span>
            ${isClosed(task) ? `<span class="status-pill closed">Закрыт</span>` : ""}
          </div>
          ${isClosed(task) ? `<div class="selection-banner">Заявка закрыта и доступна только заказчику и выбранному исполнителю.</div>` : ""}
        </section>

        <section class="detail-grid">
          <div class="detail-metric">
            <span>Срок</span>
            <strong>${escapeHtml(task.deadline)}</strong>
          </div>
          <div class="detail-metric">
            <span>Длительность</span>
            <strong>${escapeHtml(task.duration)}</strong>
          </div>
          <div class="detail-metric">
            <span>Локация</span>
            <strong>${escapeHtml(task.location)}</strong>
          </div>
          <div class="detail-metric">
            <span>Статус откликов</span>
            <strong>${task.responses.length}/${task.maxResponses}</strong>
          </div>
        </section>

        ${renderResponsesManager(task)}
        ${renderChatSection(task)}
      </div>

      <div class="detail-actions">
        ${
          hasChatAccess(task)
            ? `
              <div class="composer">
                <input
                  type="text"
                  value="${escapeHtml(state.newMessage)}"
                  data-role="message-input"
                  placeholder="Напишите сообщение..."
                />
                <button class="secondary-btn" data-action="send-message">Отправить</button>
              </div>
            `
            : ""
        }
        <div class="action-row single-action">
          ${
            isOwner(task)
              ? `<button class="primary-btn" disabled>${isClosed(task) ? "Заявка закрыта" : "Ожидание откликов"}</button>`
              : `
                <button class="primary-btn ${canRespond(task) ? "" : "disabled"}" data-action="commit-help" ${canRespond(task) ? "" : "disabled"}>
                  ${
                    guestNeedsAuth
                      ? "Войдите, чтобы откликнуться"
                      : isClosed(task)
                        ? "Заявка закрыта"
                      : alreadyResponded
                      ? "Вы уже откликнулись"
                      : limitReached
                        ? "Лимит откликов достигнут"
                        : "Откликнуться"
                  }
                </button>
              `
          }
        </div>
      </div>
    </aside>
  `;
}

function renderHero() {
  if (state.activeTab === "own") {
    if (!state.isAuthenticated) {
      return `
        <section class="hero fade-in">
          <div class="hero-inner hero-single">
            <div class="hero-copy">
              <div class="eyebrow">Мои запросы</div>
              <h1>Войдите, чтобы создавать и управлять своими заявками</h1>
              <p>После входа здесь появится форма создания заявки и список ваших запросов.</p>
              <div class="hero-badges">
                <button class="secondary-btn" data-action="navigate" data-route="/login">Войти</button>
                <button class="ghost-btn" data-action="navigate" data-route="/register">Регистрация</button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    return `
      <section class="hero fade-in">
        <div class="hero-inner">
          <div class="hero-copy">
            <div class="eyebrow">Мои запросы</div>
            <h1>Создавайте заявки и следите за откликами в одном месте</h1>
            <p>
              Здесь собраны только ваши запросы. Можно создать новую заявку, ограничить число откликов и выбрать исполнителя.
            </p>
            <div class="hero-badges">
              <span class="pill">Без оплаты</span>
              <span class="pill">Выбор исполнителя</span>
              <span class="pill">Закрытие заявки</span>
            </div>
          </div>

          <div class="hero-panel">
            <div class="hero-panel-header">
              <div>
                <div class="eyebrow">Новая заявка</div>
                <h2>Создать запрос</h2>
              </div>
            </div>
            <div class="hero-form">
              <input
                type="text"
                data-role="quick-title"
                value="${escapeHtml(state.modalDraft.title)}"
                placeholder="Что вам нужно прямо сейчас?"
              />
              <div class="segmented">
                <button class="${state.quickType === "online" ? "active" : ""}" data-action="set-quick-type" data-type="online">Онлайн</button>
                <button class="${state.quickType === "offline" ? "active" : ""}" data-action="set-quick-type" data-type="offline">Офлайн</button>
              </div>
              <button class="primary-btn" data-action="open-modal">
                ${iconSpark()}
                Создать заявку
              </button>
              <div class="form-note">В полной форме можно задать срок, формат и максимальное количество откликов.</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="hero fade-in">
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="eyebrow">Чужие запросы</div>
          <h1>${state.brand} помогает находить людей для реальных задач</h1>
          <p>
            Здесь собраны заявки других пользователей. Можно просматривать их, откликаться и подключаться к задаче после подтверждения.
          </p>
          <div class="hero-badges">
            <span class="pill">Просмотр ленты</span>
            <span class="pill">Отклик после входа</span>
            <span class="pill">Чат после отклика</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderModal() {
  if (!state.modalOpen) return "";

  const draft = state.modalDraft;
  return `
    <div class="modal-backdrop" data-action="close-modal-backdrop">
      <div class="modal fade-in" role="dialog" aria-modal="true" aria-label="Создать заявку">
        <div class="modal-header">
          <div>
            <div class="eyebrow">Новая заявка</div>
            <h2>Опубликовать в ${state.brand}</h2>
            <p class="modal-subtitle">Заполните только нужное. После публикации вы сможете выбрать исполнителя среди откликов.</p>
          </div>
          <button class="icon-button" data-action="close-modal" aria-label="Закрыть форму">${iconX()}</button>
        </div>

        <div class="modal-body">
          <div class="field">
            <label for="modal-title">Заголовок</label>
            <input id="modal-title" data-role="modal-title" type="text" value="${escapeHtml(draft.title)}" placeholder="Например: Нужно помочь перевезти коробки" />
          </div>
          <div class="field">
            <label for="modal-description">Описание</label>
            <textarea id="modal-description" data-role="modal-description" placeholder="Опишите задачу, что важно учесть и как быстро нужен отклик.">${escapeHtml(draft.description)}</textarea>
          </div>
          <div class="field-grid">
            <div class="field">
              <label for="modal-category">Категория</label>
              <select id="modal-category" data-role="modal-category">
                ${["Личное", "Дом", "Транспорт", "Тексты", "Перевод", "Питомцы", "Техника", "Другое"]
                  .map((item) => `<option value="${item}" ${draft.category === item ? "selected" : ""}>${item}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label>Формат</label>
              <div class="segmented">
                <button class="${draft.type === "online" ? "active" : ""}" data-action="set-modal-type" data-type="online">Онлайн</button>
                <button class="${draft.type === "offline" ? "active" : ""}" data-action="set-modal-type" data-type="offline">Офлайн</button>
              </div>
            </div>
            <div class="field">
              <label for="modal-deadline">Срок</label>
              <input id="modal-deadline" data-role="modal-deadline" type="text" value="${escapeHtml(draft.deadline)}" placeholder="Сегодня, 19:00" />
            </div>
            <div class="field">
              <label for="modal-maxResponses">Максимум откликов</label>
              <select id="modal-maxResponses" data-role="modal-maxResponses">
                ${["1", "2", "3", "4", "5", "10"]
                  .map((item) => `<option value="${item}" ${draft.maxResponses === item ? "selected" : ""}>${item}</option>`)
                  .join("")}
              </select>
            </div>
          </div>
          ${
            draft.type === "offline"
              ? `
                <div class="field">
                  <label for="modal-location">Локация</label>
                  <input id="modal-location" data-role="modal-location" type="text" value="${escapeHtml(draft.location)}" placeholder="Укажите район, адрес или ориентир" />
                </div>
              `
              : ""
          }
        </div>

        <div class="modal-actions">
          <button class="ghost-btn" data-action="close-modal">Отмена</button>
          <button class="secondary-btn" data-action="create-task">Опубликовать</button>
        </div>
      </div>
    </div>
  `;
}

function renderMobileDetail(task) {
  if (!task || window.innerWidth > 1120 || state.activeTaskId == null) return "";
  return `
    <div class="mobile-overlay" data-action="close-mobile-detail"></div>
    <div class="mobile-detail">
      ${renderDetail(task)}
    </div>
  `;
}

function renderAuthPage() {
  const isRegister = getRouteMode() === "register";
  return `
    <div class="auth-shell">
      <section class="auth-hero">
        <div class="eyebrow">Добро пожаловать</div>
        <h1>${state.brand}</h1>
        <p>
          Войдите или создайте аккаунт, чтобы публиковать заявки, откликаться на чужие и выбирать исполнителя среди откликов.
        </p>
        <div class="hero-badges">
          <span class="pill">Логин</span>
          <span class="pill">Регистрация</span>
          <span class="pill">Общий доступ</span>
        </div>
      </section>

      <section class="auth-card fade-in">
        <div class="auth-tabs">
          <button class="${!isRegister ? "active" : ""}" data-action="navigate" data-route="/login">Вход</button>
          <button class="${isRegister ? "active" : ""}" data-action="navigate" data-route="/register">Регистрация</button>
        </div>
        <h2>${isRegister ? "Создать аккаунт" : "Войти в аккаунт"}</h2>
        <p class="auth-subcopy">${isRegister ? "После регистрации вы сразу попадете в приложение." : "Используется демо-вход без сервера, чтобы проверить интерфейс."}</p>
        <div class="auth-form">
          ${
            isRegister
              ? `
                <div class="field">
                  <label for="auth-name">Имя</label>
                  <input id="auth-name" data-role="auth-name" type="text" value="${escapeHtml(state.authDraft.name)}" placeholder="Как вас зовут" />
                </div>
              `
              : ""
          }
          <div class="field">
            <label for="auth-email">Email</label>
            <input id="auth-email" data-role="auth-email" type="email" value="${escapeHtml(state.authDraft.email)}" placeholder="name@example.com" />
          </div>
          <div class="field">
            <label for="auth-password">Пароль</label>
            <input id="auth-password" data-role="auth-password" type="password" value="${escapeHtml(state.authDraft.password)}" placeholder="Минимум 6 символов" />
          </div>
          ${
            isRegister
              ? `
                <div class="field">
                  <label>Навыки</label>
                  ${skillsMarkup(state.authDraft.skills, "toggle-auth-skill")}
                </div>
              `
              : ""
          }
          <button class="primary-btn" data-action="submit-auth">${isRegister ? "Создать аккаунт" : "Войти"}</button>
          <button class="ghost-btn" data-action="navigate" data-route="/app">Продолжить без входа</button>
        </div>
      </section>
    </div>
  `;
}

function renderProfilePage() {
  if (!state.currentUser) {
    return `
      <div class="auth-shell">
        <section class="auth-hero">
          <div class="eyebrow">Профиль</div>
          <h1>${state.brand}</h1>
          <p>Чтобы редактировать профиль, нужно войти в аккаунт.</p>
        </section>
        <section class="auth-card fade-in">
          <h2>Войдите, чтобы открыть профиль</h2>
          <p class="auth-subcopy">После входа можно менять аватар, имя, почту, телефон и другие данные.</p>
          <div class="auth-form">
            <button class="secondary-btn" data-action="navigate" data-route="/login">Войти</button>
            <button class="ghost-btn" data-action="navigate" data-route="/register">Регистрация</button>
          </div>
        </section>
      </div>
    `;
  }

  const draft = state.profileDraft;
  return `
    <div class="page-shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${iconSpark()}</div>
          <div class="brand-copy">
            <strong>${state.brand}</strong>
            <span>Редактирование профиля</span>
          </div>
        </div>

        <nav class="topbar-nav">
          <button class="nav-pill" data-action="navigate" data-route="/app">Главная</button>
          <button class="nav-pill active" data-action="navigate" data-route="/profile">Профиль</button>
        </nav>

        <div class="topbar-actions">
          <button class="ghost-btn compact-btn" data-action="navigate" data-route="/app">Назад</button>
          ${avatarMarkup(state.currentUser)}
        </div>
      </header>

      <main class="profile-layout fade-in">
        <section class="profile-card">
          <div class="section-top">
            <div>
              <h2 class="panel-title">Профиль</h2>
              <p>Изменяйте основные данные аккаунта и то, как вас видят другие пользователи.</p>
            </div>
          </div>

          <div class="profile-grid">
            <div class="profile-preview">
              ${avatarMarkup(
                {
                  name: draft.name || state.currentUser.name,
                  initials: getInitials(draft.name || state.currentUser.name) || state.currentUser.initials,
                  avatarUrl: draft.avatarUrl,
                },
                "profile-avatar"
              )}
              <h3>${escapeHtml(draft.name || state.currentUser.name)}</h3>
              <p>${escapeHtml(draft.email || state.currentUser.email || "")}</p>
              <div class="profile-meta-list">
                <span>${escapeHtml(draft.phone || state.currentUser.phone || "")}</span>
                <span>${escapeHtml(draft.city || state.currentUser.city || "")}</span>
              </div>
            </div>

            <div class="profile-form">
              <div class="field">
                <label for="profile-avatarFile">Аватар</label>
                <input id="profile-avatarFile" data-role="profile-avatarFile" type="file" accept="image/*" />
                <div class="field-note">${draft.avatarName ? `Выбран файл: ${escapeHtml(draft.avatarName)}` : "Выберите локальный файл изображения"}</div>
              </div>
              <div class="field-grid">
                <div class="field">
                  <label for="profile-name">Имя</label>
                  <input id="profile-name" data-role="profile-name" type="text" value="${escapeHtml(draft.name)}" placeholder="Ваше имя" />
                </div>
                <div class="field">
                  <label for="profile-email">Почта</label>
                  <input id="profile-email" data-role="profile-email" type="email" value="${escapeHtml(draft.email)}" placeholder="name@example.com" />
                </div>
                <div class="field">
                  <label for="profile-phone">Телефон</label>
                  <input id="profile-phone" data-role="profile-phone" type="text" value="${escapeHtml(draft.phone)}" placeholder="+7 999 123-45-67" />
                </div>
                <div class="field">
                  <label for="profile-city">Город</label>
                  <input id="profile-city" data-role="profile-city" type="text" value="${escapeHtml(draft.city)}" placeholder="Ваш город" />
                </div>
              </div>
              <div class="field">
                <label for="profile-about">О себе</label>
                <textarea id="profile-about" data-role="profile-about" placeholder="Кратко расскажите о себе и в чем готовы помогать.">${escapeHtml(draft.about)}</textarea>
              </div>
              <div class="field">
                <label>Навыки</label>
                ${skillsMarkup(draft.skills, "toggle-profile-skill")}
              </div>
              <div class="field-grid">
                <div class="field">
                  <label for="profile-currentPassword">Текущий пароль</label>
                  <input id="profile-currentPassword" data-role="profile-currentPassword" type="password" value="${escapeHtml(draft.currentPassword)}" placeholder="Введите текущий пароль" />
                </div>
                <div class="field">
                  <label for="profile-newPassword">Новый пароль</label>
                  <input id="profile-newPassword" data-role="profile-newPassword" type="password" value="${escapeHtml(draft.newPassword)}" placeholder="Новый пароль" />
                </div>
              </div>
              <div class="field">
                <label for="profile-repeatPassword">Повторите новый пароль</label>
                <input id="profile-repeatPassword" data-role="profile-repeatPassword" type="password" value="${escapeHtml(draft.repeatPassword)}" placeholder="Повторите новый пароль" />
              </div>
              ${
                state.emailChangeNotice
                  ? `
                    <div class="profile-notice">
                      <strong>Подтверждение почты</strong>
                      <p>${escapeHtml(state.emailChangeNotice)}</p>
                      <button class="secondary-btn compact-btn" data-action="confirm-email-change">Подтвердить новую почту</button>
                    </div>
                  `
                  : ""
              }
              <div class="profile-actions">
                <button class="ghost-btn" data-action="reset-profile">Сбросить</button>
                <button class="secondary-btn" data-action="save-profile">Сохранить</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;
}

function renderAppShell() {
  const tasks = filteredTasks();
  const activeTask = getActiveTask();
  return `
    <div class="page-shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${iconSpark()}</div>
          <div class="brand-copy">
            <strong>${state.brand}</strong>
            <span>Платформа взаимопомощи</span>
          </div>
        </div>

        <nav class="topbar-nav">
          <button class="nav-pill ${state.route === "/app" ? "active" : ""}" data-action="navigate" data-route="/app">Главная</button>
          ${
            state.isAuthenticated
              ? `<button class="nav-pill ${state.route === "/profile" ? "active" : ""}" data-action="navigate" data-route="/profile">Профиль</button>`
              : ""
          }
        </nav>

        <label class="searchbar" aria-label="Поиск заявок">
          ${iconSearch()}
          <input type="text" data-role="search" value="${escapeHtml(state.search)}" placeholder="Поиск по заявкам, категориям и людям" />
        </label>

        <div class="topbar-actions">
          ${
            state.isAuthenticated
              ? `
                <button class="icon-button" data-action="open-modal" aria-label="Добавить заявку">${iconPlus()}</button>
                <button class="avatar-button" data-action="navigate" data-route="/profile" aria-label="Открыть профиль">
                  ${avatarMarkup(state.currentUser)}
                </button>
              `
              : `
                <button class="ghost-btn compact-btn" data-action="navigate" data-route="/login">Войти</button>
                <button class="secondary-btn compact-btn" data-action="navigate" data-route="/register">Регистрация</button>
              `
          }
        </div>
      </header>

      <main class="layout ${activeTask ? "layout-with-detail" : "layout-full"}">
        <section class="main-column">
          ${renderTabs()}
          ${renderHero()}
          ${renderList(tasks, activeTask)}
        </section>

        ${
          activeTask
            ? `
              <section class="desktop-detail">
                ${window.innerWidth > 1120 ? renderDetail(activeTask) : ""}
              </section>
            `
            : ""
        }
      </main>

      <button class="fab" data-action="open-modal" aria-label="Создать заявку">${iconPlus()}</button>
      ${renderModal()}
      ${renderMobileDetail(activeTask)}
    </div>
  `;
}

function renderApp() {
  syncRouteState();
  const app = document.getElementById("app");
  if (state.isAuthenticated && (state.route === "/login" || state.route === "/register")) {
    navigate("/app", { silent: true });
    state.route = "/app";
  }
  if (state.route === "/profile") {
    app.innerHTML = renderProfilePage();
  } else if (state.route === "/login" || state.route === "/register") {
    app.innerHTML = renderAuthPage();
  } else {
    app.innerHTML = renderAppShell();
  }
  bindInputs();
}

function bindInputs() {
  const searchInput = document.querySelector('[data-role="search"]');
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      const caret = event.target.selectionStart ?? event.target.value.length;
      state.search = event.target.value;
      renderApp();
      const nextInput = document.querySelector('[data-role="search"]');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(caret, caret);
      }
    });
  }

  const quickTitle = document.querySelector('[data-role="quick-title"]');
  if (quickTitle) {
    quickTitle.addEventListener("input", (event) => {
      state.modalDraft.title = event.target.value;
    });
  }

  const messageInput = document.querySelector('[data-role="message-input"]');
  if (messageInput) {
    messageInput.addEventListener("input", (event) => {
      state.newMessage = event.target.value;
    });
    messageInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
      }
    });
  }

  [
    "modal-title",
    "modal-description",
    "modal-deadline",
    "modal-location",
    "modal-category",
    "modal-maxResponses",
    "auth-name",
    "auth-email",
    "auth-password",
    "profile-name",
    "profile-email",
    "profile-phone",
    "profile-city",
    "profile-about",
    "profile-currentPassword",
    "profile-newPassword",
    "profile-repeatPassword",
  ].forEach((role) => {
    const input = document.querySelector(`[data-role="${role}"]`);
    if (!input) return;
    const updateValue = (event) => {
      if (role.startsWith("modal-")) {
        state.modalDraft[role.replace("modal-", "")] = event.target.value;
      } else if (role.startsWith("profile-")) {
        state.profileDraft[role.replace("profile-", "")] = event.target.value;
      } else {
        state.authDraft[role.replace("auth-", "")] = event.target.value;
      }
    };
    input.addEventListener("input", updateValue);
    input.addEventListener("change", updateValue);
  });

  const avatarInput = document.querySelector('[data-role="profile-avatarFile"]');
  if (avatarInput) {
    avatarInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.profileDraft.avatarUrl = String(reader.result || "");
        state.profileDraft.avatarName = file.name;
        renderApp();
      };
      reader.readAsDataURL(file);
    });
  }
}

function openModal() {
  if (!state.isAuthenticated) {
    navigate("/login");
    return;
  }
  state.modalOpen = true;
  state.modalDraft.type = state.quickType;
  renderApp();
}

function closeModal() {
  state.modalOpen = false;
  renderApp();
}

function submitAuth() {
  const isRegister = getRouteMode() === "register";
  if (!state.authDraft.email.trim() || !state.authDraft.password.trim()) return;
  if (isRegister && !state.authDraft.name.trim()) return;

  const name = isRegister ? state.authDraft.name.trim() : DEMO_USER.name;
  state.currentUser = {
    id: DEMO_USER.id,
    name,
    initials: getInitials(name) || DEMO_USER.initials,
    rating: DEMO_USER.rating,
    gradient: DEMO_USER.gradient,
    email: isRegister ? state.authDraft.email.trim() : DEMO_USER.email,
    phone: DEMO_USER.phone,
    city: DEMO_USER.city,
    about: DEMO_USER.about,
    avatarUrl: DEMO_USER.avatarUrl,
    skills: isRegister ? [...state.authDraft.skills] : [...DEMO_USER.skills],
    password: isRegister ? state.authDraft.password.trim() : DEMO_USER.password,
  };
  state.profileDraft = {
    avatarUrl: state.currentUser.avatarUrl,
    avatarName: "",
    name: state.currentUser.name,
    email: state.currentUser.email,
    phone: state.currentUser.phone,
    city: state.currentUser.city,
    about: state.currentUser.about,
    currentPassword: "",
    newPassword: "",
    repeatPassword: "",
    skills: [...state.currentUser.skills],
  };
  state.isAuthenticated = true;
  state.authDraft = { name: "", email: "", password: "", skills: [] };
  navigate("/app");
}

function saveProfile() {
  if (!state.currentUser) {
    navigate("/login");
    return;
  }
  const name = state.profileDraft.name.trim() || state.currentUser.name;
  const nextEmail = state.profileDraft.email.trim();
  const wantsPasswordChange = Boolean(state.profileDraft.newPassword || state.profileDraft.repeatPassword);
  if (wantsPasswordChange) {
    if (state.profileDraft.currentPassword !== state.currentUser.password) return;
    if (!state.profileDraft.newPassword || state.profileDraft.newPassword !== state.profileDraft.repeatPassword) return;
  }
  const emailChanged = nextEmail && nextEmail !== state.currentUser.email;
  state.currentUser = {
    ...state.currentUser,
    name,
    initials: getInitials(name) || state.currentUser.initials,
    email: emailChanged ? state.currentUser.email : nextEmail,
    phone: state.profileDraft.phone.trim(),
    city: state.profileDraft.city.trim(),
    about: state.profileDraft.about.trim(),
    avatarUrl: state.profileDraft.avatarUrl.trim(),
    skills: [...state.profileDraft.skills],
    password: wantsPasswordChange ? state.profileDraft.newPassword : state.currentUser.password,
    pendingEmail: emailChanged ? nextEmail : "",
  };
  state.emailChangeNotice = emailChanged
    ? `Мы отправили письмо с подтверждением на ${nextEmail}. После перехода по ссылке новая почта станет основной.`
    : "";
  state.tasks = state.tasks.map((task) =>
    task.ownerId === state.currentUser.id
      ? {
          ...task,
          person: {
            ...task.person,
            name: state.currentUser.name,
            initials: state.currentUser.initials,
            gradient: state.currentUser.gradient,
            rating: state.currentUser.rating,
          },
        }
      : task
  );
  state.profileDraft = {
    avatarUrl: state.currentUser.avatarUrl,
    avatarName: state.profileDraft.avatarName,
    name: state.currentUser.name,
    email: emailChanged ? nextEmail : state.currentUser.email,
    phone: state.currentUser.phone,
    city: state.currentUser.city,
    about: state.currentUser.about,
    currentPassword: "",
    newPassword: "",
    repeatPassword: "",
    skills: [...state.currentUser.skills],
  };
  renderApp();
}

function resetProfile() {
  if (!state.currentUser) return;
  state.profileDraft = {
    avatarUrl: state.currentUser.avatarUrl,
    avatarName: "",
    name: state.currentUser.name,
    email: state.currentUser.email,
    phone: state.currentUser.phone,
    city: state.currentUser.city,
    about: state.currentUser.about,
    currentPassword: "",
    newPassword: "",
    repeatPassword: "",
    skills: [...state.currentUser.skills],
  };
  state.emailChangeNotice = "";
  renderApp();
}

function confirmEmailChange() {
  if (!state.currentUser?.pendingEmail) return;
  state.currentUser = {
    ...state.currentUser,
    email: state.currentUser.pendingEmail,
    pendingEmail: "",
  };
  state.profileDraft.email = state.currentUser.email;
  state.emailChangeNotice = "";
  renderApp();
}

function createTask() {
  const draft = state.modalDraft;
  if (!draft.title.trim() || !state.currentUser) {
    navigate("/login");
    return;
  }

  const timestamp = Date.now();
  const task = {
    id: timestamp,
    ownerId: state.currentUser.id,
    title: draft.title.trim(),
    person: {
      id: state.currentUser.id,
      name: state.currentUser.name,
      initials: state.currentUser.initials,
      gradient: state.currentUser.gradient,
      rating: state.currentUser.rating,
      trust: ["Ваш запрос", "Можно выбрать исполнителя", "Чат откроется после отклика"],
    },
    timeAgo: "только что",
    deadline: draft.deadline.trim() || "Без жесткого срока",
    duration: "Нужно уточнить",
    type: draft.type,
    category: draft.category,
    priority: draft.deadline.trim() ? "medium" : "low",
    location: draft.type === "online" ? "Онлайн" : draft.location.trim() || "Локация уточняется",
    description: draft.description.trim() || draft.title.trim(),
    details: draft.description.trim() || "Подробности будут согласованы в переписке.",
    maxResponses: Number(draft.maxResponses) || 3,
    selectedPerformerId: null,
    responses: [],
    score: 100,
    messages: [],
  };

  state.tasks.unshift(task);
  state.activeTaskId = task.id;
  state.modalOpen = false;
  state.search = "";
  state.modalDraft = {
    title: "",
    description: "",
    category: "Личное",
    type: state.quickType,
    deadline: "",
    location: "",
    maxResponses: "3",
  };
  renderApp();
}

function sendMessage() {
  const task = state.tasks.find((item) => item.id === state.activeTaskId);
  if (!task || !state.newMessage.trim() || !hasChatAccess(task)) return;

  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");

  task.messages.push({
    from: "me",
    text: state.newMessage.trim(),
    time: `${hh}:${mm}`,
  });
  state.newMessage = "";
  renderApp();
}

function shareTask() {
  return;
}

function commitToHelp() {
  const task = state.tasks.find((item) => item.id === state.activeTaskId);
  if (!task || !state.currentUser || !canRespond(task)) return;

  task.responses.unshift({
    id: state.currentUser.id,
    name: state.currentUser.name,
    initials: state.currentUser.initials,
  });
  state.newMessage = "";
  renderApp();
}

function selectPerformer(responseId) {
  const task = state.tasks.find((item) => item.id === state.activeTaskId);
  if (!task || !isOwner(task)) return;
  const exists = task.responses.find((response) => response.id === responseId);
  if (!exists) return;
  task.selectedPerformerId = responseId;
  renderApp();
}

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;

  if (action === "open-task") {
    state.activeTaskId = Number(actionTarget.dataset.taskId);
    renderApp();
    return;
  }

  if (action === "set-sort") {
    state.sort = actionTarget.dataset.sort;
    renderApp();
    return;
  }

  if (action === "set-tab") {
    state.activeTab = actionTarget.dataset.tab === "own" ? "own" : "external";
    state.activeTaskId = null;
    renderApp();
    return;
  }

  if (action === "set-quick-type") {
    state.quickType = actionTarget.dataset.type;
    state.modalDraft.type = state.quickType;
    renderApp();
    return;
  }

  if (action === "set-modal-type") {
    state.modalDraft.type = actionTarget.dataset.type;
    renderApp();
    return;
  }

  if (action === "open-modal") {
    openModal();
    return;
  }

  if (action === "close-modal") {
    closeModal();
    return;
  }

  if (action === "close-modal-backdrop" && event.target === actionTarget) {
    closeModal();
    return;
  }

  if (action === "create-task") {
    createTask();
    return;
  }

  if (action === "send-message") {
    sendMessage();
    return;
  }

  if (action === "commit-help") {
    commitToHelp();
    return;
  }

  if (action === "select-performer") {
    selectPerformer(actionTarget.dataset.responseId);
    return;
  }

  if (action === "navigate") {
    navigate(actionTarget.dataset.route || "/login");
    return;
  }

  if (action === "submit-auth") {
    submitAuth();
    return;
  }

  if (action === "toggle-auth-skill") {
    const skill = actionTarget.dataset.skill;
    if (!skill) return;
    state.authDraft.skills = state.authDraft.skills.includes(skill)
      ? state.authDraft.skills.filter((item) => item !== skill)
      : [...state.authDraft.skills, skill];
    renderApp();
    return;
  }

  if (action === "toggle-profile-skill") {
    const skill = actionTarget.dataset.skill;
    if (!skill) return;
    state.profileDraft.skills = state.profileDraft.skills.includes(skill)
      ? state.profileDraft.skills.filter((item) => item !== skill)
      : [...state.profileDraft.skills, skill];
    renderApp();
    return;
  }

  if (action === "save-profile") {
    saveProfile();
    return;
  }

  if (action === "reset-profile") {
    resetProfile();
    return;
  }

  if (action === "confirm-email-change") {
    confirmEmailChange();
    return;
  }

  if (action === "close-detail" || action === "close-mobile-detail") {
    state.activeTaskId = null;
    renderApp();
  }
});

window.addEventListener("resize", () => {
  renderApp();
});

window.addEventListener("hashchange", () => {
  syncRouteState();
  renderApp();
});

function iconSearch() {
  return `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </svg>
  `;
}

function iconPlus() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="M12 5v14"></path>
      <path d="M5 12h14"></path>
    </svg>
  `;
}

function iconX() {
  return `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="m6 6 12 12"></path>
      <path d="M18 6 6 18"></path>
    </svg>
  `;
}

function iconSpark() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <path d="m12 3-1.8 5.2L5 10l5.2 1.8L12 17l1.8-5.2L19 10l-5.2-1.8L12 3Z"></path>
    </svg>
  `;
}

if (!window.location.hash) {
  window.location.hash = state.route;
}
syncRouteState();
renderApp();
