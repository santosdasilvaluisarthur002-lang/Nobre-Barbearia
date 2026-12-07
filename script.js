// Serviços com valores ilustrativos para a apresentação.
const services = [
  { id: "corte", name: "Corte tradicional", price: 30, duration: 30, description: "Acabamento clássico" },
  { id: "degrade", name: "Corte degradê", price: 35, duration: 40, description: "Degradê personalizado" },
  { id: "barba", name: "Barba", price: 25, duration: 20, description: "Desenho e acabamento" },
  { id: "sobrancelha", name: "Sobrancelha", price: 10, duration: 10, description: "Design e alinhamento" },
  { id: "combo", name: "Corte + barba", price: 50, duration: 50, description: "Combo completo" }
];

// Registros fictícios: nada é salvo em banco de dados.
let bookings = [
  { id: 1, date: "2026-12-08", time: "09:00", client: "Marcos Lima", service: "Corte degradê", status: "Confirmado" },
  { id: 2, date: "2026-12-08", time: "10:00", client: "Pedro Santos", service: "Barba", status: "Pendente" },
  { id: 3, date: "2026-12-08", time: "11:00", client: "João Costa", service: "Corte tradicional", status: "Confirmado" }
];
let nextId = 4;

const serviceList = document.querySelector("#service-list");
const serviceSelect = document.querySelector("#service");
const bookingRows = document.querySelector("#booking-rows");
const bookingForm = document.querySelector("#booking-form");
const feedback = document.querySelector("#form-feedback");
const dateInput = document.querySelector("#date");

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderServices() {
  serviceList.innerHTML = services.map(service => `
    <article class="service-card">
      <h3>${service.name}</h3>
      <p>${service.description} · ${service.duration} minutos</p>
      <span class="service-price">${formatPrice(service.price)}</span>
    </article>
  `).join("");

  serviceSelect.innerHTML = '<option value="">Selecione um serviço</option>' +
    services.map(service => `<option value="${service.id}">${service.name} — ${formatPrice(service.price)} · ${service.duration} min</option>`).join("");
}

function renderDashboard() {
  const count = status => bookings.filter(item => item.status === status).length;
  document.querySelector("#stat-total").textContent = bookings.length;
  document.querySelector("#stat-pending").textContent = count("Pendente");
  document.querySelector("#stat-confirmed").textContent = count("Confirmado");
  document.querySelector("#stat-cancelled").textContent = count("Cancelado");

  bookingRows.innerHTML = bookings.map(item => `
    <tr>
      <td>${item.date.split("-").reverse().join("/")} · ${item.time}</td>
      <td>${escapeHtml(item.client)}</td>
      <td>${escapeHtml(item.service)}</td>
      <td><span class="status-text status-${item.status.toLowerCase()}">${item.status}</span></td>
      <td><button class="action-button" type="button" data-booking-id="${item.id}">
        ${item.status === "Pendente" ? "Confirmar" : item.status === "Confirmado" ? "Concluir" : "Reiniciar"}
      </button></td>
    </tr>
  `).join("");

  bookingRows.querySelectorAll("[data-booking-id]").forEach(button => {
    button.addEventListener("click", () => changeStatus(Number(button.dataset.bookingId)));
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function changeStatus(id) {
  const item = bookings.find(booking => booking.id === id);
  if (!item) return;
  if (item.status === "Pendente") item.status = "Confirmado";
  else if (item.status === "Confirmado") item.status = "Concluído";
  else item.status = "Pendente";
  renderDashboard();
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.view;
    document.querySelectorAll("[data-view]").forEach(nav => nav.classList.toggle("is-active", nav === button));
    document.querySelectorAll(".view").forEach(view => {
      const visible = view.id === `view-${selected}`;
      view.hidden = !visible;
      view.classList.toggle("is-visible", visible);
    });
    if (selected === "barbeiro") renderDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  const service = services.find(item => item.id === serviceSelect.value);
  const date = dateInput.value;
  const time = document.querySelector("#time").value;
  const client = document.querySelector("#client-name").value.trim();
  const phone = document.querySelector("#client-phone").value.trim();

  if (!service || !date || !time || !client || !phone) {
    showFeedback("Preencha todos os campos para continuar.", true);
    return;
  }
  if (date < dateInput.min) {
    showFeedback("Escolha uma data futura ou igual a hoje.", true);
    return;
  }

  bookings.unshift({ id: nextId++, date, time, client, service: service.name, status: "Pendente" });
  showFeedback("Solicitação demonstrativa registrada! O barbeiro poderá visualizá-la no painel.");
  bookingForm.reset();
  renderDashboard();
});

function showFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.classList.toggle("is-error", isError);
}

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;
renderServices();
renderDashboard();

document.querySelectorAll("[data-select-service]").forEach(button => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.selectService;
    const selected = services.find(item => item.id === serviceSelect.value);
    if (selected) {
      showFeedback(`${selected.name} selecionado. Complete os dados para solicitar seu horário.`);
      document.querySelector("#agendar").scrollIntoView({ behavior: "smooth", block: "start" });
      serviceSelect.focus({ preventScroll: true });
    }
  });
});
