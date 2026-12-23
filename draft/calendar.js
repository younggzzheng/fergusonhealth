/* Clinic hours and working periods are maintained here. Dates use Shanghai's
   calendar, never the visitor's time zone. No booking data is collected. */
(() => {
  'use strict';
  const workingPeriods = [
    { start: '2026-10-05', end: '2026-10-20' },
    { start: '2026-11-07', end: '2026-12-15' }
  ];
  const weeklySessions = {
    1: { clinic: 'am-sino', time: 'afternoon' },
    2: { clinic: 'parkway', time: '13:00–19:00' },
    3: { clinic: 'am-sino', time: 'allDay' },
    5: { clinic: 'parkway', time: '13:00–19:00' },
    6: { clinic: 'am-sino', time: 'allDay' }
  };
  const onlineConsultationPeriod = { start: '2027-01-01', end: '2027-01-31' };
  const onlineConsultationSession = { clinic: 'ferguson-med', time: 'online' };
  const februaryClinicSchedulePeriod = { start: '2027-02-01', end: '2027-02-28' };
  // Mark the statutory public-holiday dates only; make-up rest days are not
  // treated as holidays in the appointment calendar.
  const statutoryHolidays = [
    { start: '2027-01-01', end: '2027-01-01', key: 'newYearsDay' },
    { start: '2027-02-05', end: '2027-02-08', key: 'springFestival' },
    { start: '2027-04-03', end: '2027-04-03', key: 'qingmingFestival' },
    { start: '2027-05-01', end: '2027-05-02', key: 'labourDay' },
    { start: '2027-06-09', end: '2027-06-09', key: 'dragonBoatFestival' },
    { start: '2027-09-15', end: '2027-09-15', key: 'midAutumnFestival' },
    { start: '2027-10-01', end: '2027-10-03', key: 'nationalDay' }
  ];
  function holidayFor(date) {
    return statutoryHolidays.find(holiday => date >= holiday.start && date <= holiday.end)?.key || null;
  }
  function sessionFor(date) {
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (date >= onlineConsultationPeriod.start && date <= onlineConsultationPeriod.end && weekday >= 1 && weekday <= 5) {
      return onlineConsultationSession;
    }
    const isRegularClinicDay = workingPeriods.some(period => date >= period.start && (!period.end || date <= period.end))
      || (date >= februaryClinicSchedulePeriod.start && date <= februaryClinicSchedulePeriod.end);
    if (!isRegularClinicDay) return null;
    const session = weeklySessions[weekday] || null;
    // Keep the previously agreed weekly rhythm, except Am-Sino is closed for
    // the statutory Spring Festival holidays.
    if (session?.clinic === 'am-sino' && holidayFor(date)) return null;
    return session;
  }
  function daysInMonth(year, month) {
    return Array.from({ length: new Date(Date.UTC(year, month + 1, 0)).getUTCDate() }, (_, index) => {
      const day = index + 1;
      const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      return { date, day, session: sessionFor(date), holiday: holidayFor(date) };
    });
  }
  // Pure date logic also runs in the regression tests, without a browser.
  if (typeof module !== 'undefined' && module.exports) module.exports = { sessionFor, holidayFor, daysInMonth };
  if (typeof document === 'undefined') return;

  window.FergusonCalendar = {
    init() {
      const calendar = document.querySelector('.appointment-calendar');
      const days = calendar.querySelector('.calendar-days');
      const weekdays = calendar.querySelector('.calendar-weekdays');
      const heading = document.getElementById('calendar-month');
      const dialog = document.querySelector('.booking-dialog');
      // Safari may retain :focus-visible after a touch-triggered focus transfer.
      // Keep that transfer for accessibility, but reserve its extra ring for keys.
      calendar.setAttribute('data-pointer-focus', '');
      document.addEventListener('pointerdown', () => calendar.setAttribute('data-pointer-focus', ''), { capture: true, passive: true });
      document.addEventListener('keydown', () => calendar.removeAttribute('data-pointer-focus'), true);
      function revealCalendar() {
        calendar.open = true;
        calendar.querySelector('summary').focus({ preventScroll: true });
        // Finish after native anchor handling so a competing smooth scroll or
        // focus change cannot leave the opened calendar outside the viewport.
        requestAnimationFrame(() => calendar.scrollIntoView({ behavior: 'instant', block: 'start' }));
      }
      document.querySelectorAll('[data-calendar-link]').forEach(link => link.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        revealCalendar(); // Keep the native anchor URL, scrolling and browser history.
      }));
      window.addEventListener('hashchange', () => {
        if (window.location.hash === '#appointment-calendar') revealCalendar();
      });
      if (window.location.hash === '#appointment-calendar') revealCalendar();
      const practice = [...document.querySelectorAll('#locations .choice')];
      const clinics = { 'am-sino': practice[0], parkway: practice[1] };
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(new Date());
      const part = type => today.find(value => value.type === type).value;
      const todayDate = `${part('year')}-${part('month')}-${part('day')}`;
      const last = [februaryClinicSchedulePeriod, onlineConsultationPeriod, ...workingPeriods].map(period => period.end).sort().pop();
      const months = [];
      const cursorMonth = new Date(todayDate.slice(0, 7) + '-01T00:00:00Z');
      while (cursorMonth.toISOString().slice(0, 10) <= last) {
        const year = cursorMonth.getUTCFullYear();
        const month = cursorMonth.getUTCMonth();
        const days = daysInMonth(year, month);
        if (days.some(day => day.session && day.date >= todayDate)) months.push({year, month, days});
        cursorMonth.setUTCMonth(month + 1);
      }
      let monthIndex = 0;
      calendar.hidden = months.length === 0;
      document.querySelectorAll('[data-calendar-link]').forEach(link => { link.hidden = calendar.hidden; });
      let labels;
      let selectedDate;
      let returnFocus;
      let selectedCard;
      practice.forEach(card => {
        const button = card.querySelector('.scan-choice');
        button.onclick = () => openBooking(null, button, card);
      });
      const locale = () => document.documentElement.lang;
      const dateLabel = date => new Intl.DateTimeFormat(locale(), {
        timeZone: 'Asia/Shanghai', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      }).format(new Date(`${date}T04:00:00Z`));
      const clinicName = clinic => clinic === 'ferguson-med'
        ? (labels['ferguson-med'] || 'Online consultation')
        : clinics[clinic].querySelector('h3').textContent.replace(/^\d+\.\s*/, '');
      const timeLabel = session => labels[session.time] || session.time;

      function updateBooking() {
        const session = selectedDate && sessionFor(selectedDate);
        const card = session ? (session.clinic === 'ferguson-med' ? practice[2] : clinics[session.clinic]) : selectedCard;
        const online = card.id === 'online-choice';
        const copy = ({
          zh: ['微信扫码直达吕明旭医生的出诊表。','微信扫码或从相册识别，添加 Ferguson Medical，由团队协助预约。','致电门诊','联系团队','实际号源以门诊确认为准。','需要协助预约？联系团队 →'],
          fr: ['Scannez avec WeChat pour consulter les horaires de la Dre Lu-Ferguson.','Ajoutez Ferguson Medical sur WeChat pour prendre rendez-vous','Appeler','Nous écrire','Sous réserve de disponibilité.','Besoin d’aide ? Contactez-nous →'],
          de: ['Mit WeChat scannen, um die Sprechzeiten von Dr. Lu-Ferguson zu sehen.','Ferguson Medical in WeChat hinzufügen','Anrufen','Kontakt','Termine nach Verfügbarkeit.','Hilfe bei der Buchung →'],
          es: ['Escanee con WeChat para ver los horarios de la Dra. Lu-Ferguson.','Añada Ferguson Medical en WeChat para solicitar una cita','Llamar','Contacto','Sujeto a disponibilidad.','¿Necesita ayuda? Escríbanos →']
        })[locale().split('-')[0]] || ['Scan in WeChat to open Dr. Lu-Ferguson’s schedule.','Scan or save to add Ferguson Medical on WeChat for booking assistance.','Call Clinic','Contact Our Team','Subject to clinic availability.','Need help booking? Contact our team →'];
        const image = card.querySelector('img').cloneNode();
        dialog.querySelector('#booking-clinic').textContent = card.querySelector('h3').textContent;
        const date = dialog.querySelector('#booking-date');
        date.textContent = session ? dateLabel(selectedDate) : card.querySelector('strong').textContent;
        if (session) {
          const time = document.createElement('span');
          time.textContent = timeLabel(session);
          date.append(time);
        }
        const detail = dialog.querySelector('#booking-detail');
        detail.replaceChildren(...Array.from(card.querySelectorAll('address,.practice-note'), el => el.cloneNode(true)));
        dialog.querySelector('.booking-code').replaceChildren(image);
        dialog.querySelector('[download]').href = image.src;
        dialog.querySelector('#booking-help').textContent = copy[online ? 1 : 0];
        const support = dialog.querySelector('#booking-support');
        support.hidden = online;
        support.textContent = copy[5];
        const contact = dialog.querySelector('#booking-contact');
        contact.href = online ? card.querySelector("[data-email]").href : card.querySelector('a[href^="tel:"]').href;
        contact.textContent = online ? card.querySelector("[data-email]").textContent : copy[2];
        const note = dialog.querySelector('#booking-note');
        note.hidden = online;
        note.textContent = online ? '' : copy[4];
      }
      function openBooking(date, button, card) {
        selectedCard = card;
        selectedDate = date;
        returnFocus = button;
        updateBooking();
        dialog.showModal();
      }
      const flexOnline = calendar.querySelector('.flex-online');
      const teamButton = flexOnline.querySelector('button');
      teamButton.onclick = () => openBooking(null, teamButton, practice[2]);
      function refreshCards() {
        const cursor = new Date(todayDate + 'T04:00:00Z');
        const next = {};
        const hour = Number(new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
        while (cursor.toISOString().slice(0,10) <= last && (!next.parkway || !next["am-sino"])) {
          const date = cursor.toISOString().slice(0,10);
          const session = sessionFor(date);
          if (session && session.clinic !== 'ferguson-med' && !next[session.clinic] && !(date === todayDate && hour >= 19 && ['parkway','ferguson-med'].includes(session.clinic))) next[session.clinic] = {date,session};
          cursor.setUTCDate(cursor.getUTCDate()+1);
        }
        for (const [key,card] of Object.entries(clinics)) {
          const upcoming = next[key];
          const line = card.querySelector('strong');
          if (!upcoming) {
            line.textContent = labels.confirmClinic;
            continue;
          }
          const day = new Intl.DateTimeFormat(locale(), {timeZone:'Asia/Shanghai',month:'short',day:'numeric',weekday:'short'}).format(new Date(upcoming.date+'T04:00:00Z'));
          line.textContent = labels.nextSession + ' · ' + day + ' · ' + timeLabel(upcoming.session);
        }
      }
      function render() {
        if (!months.length) return;
        const {year, month, days: monthDays} = months[monthIndex];
        calendar.querySelector('.calendar-prev').disabled = monthIndex === 0;
        calendar.querySelector('.calendar-next').disabled = monthIndex === months.length - 1;
        heading.textContent = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', year: 'numeric', month: 'long' })
          .format(new Date(Date.UTC(year, month, 1)));
        flexOnline.hidden = Date.UTC(year,month,1) < Date.UTC(2027,1,1);
        ['am-sino','parkway','ferguson-med'].forEach((key,i) => {
          calendar.querySelectorAll('.calendar-hours p')[i].hidden = !monthDays.some(day => day.session?.clinic === key);
        });
        weekdays.replaceChildren(...Array.from({ length: 7 }, (_, index) => {
          const day = document.createElement('span');
          day.textContent = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', weekday: 'short' })
            .format(new Date(Date.UTC(2026, 9, 5 + index)));
          return day;
        }));
        days.replaceChildren(...monthDays.map(({ date, day, session, holiday }, index) => {
          const cell = document.createElement('li');
          cell.dataset.date = date;
          if (!index) cell.style.gridColumnStart = String((new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7 + 1);
          const number = document.createElement('span');
          number.className = 'calendar-day-number';
          number.textContent = String(day);
          if (session) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `calendar-session ${session.clinic}`;
            if (holiday) button.classList.add('calendar-holiday');
            button.dataset.clinic = session.clinic;
            button.setAttribute('aria-label', `${dateLabel(date)} · ${holiday ? `${labels[holiday]} · ` : ''}${clinicName(session.clinic)} · ${timeLabel(session)}`);
            const clinic = document.createElement('span');
            clinic.className = 'calendar-clinic';
            const name = labels[session.clinic] || (session.clinic === 'am-sino' ? 'Am-Sino' : session.clinic === 'parkway' ? 'Parkway' : 'Online');
            // Keep the complete clinic name, but allow a readable two-line
            // label on narrow screens instead of shrinking it to 8–9px.
            if (name === 'Am-Sino') clinic.append('Am-', document.createElement('wbr'), 'Sino');
            else if (name === 'Parkway') clinic.append('Park', document.createElement('wbr'), 'way');
            else clinic.textContent = name;
            const time = document.createElement('span');
            time.className = 'calendar-time';
            time.textContent = timeLabel(session);
            if (holiday) {
              const holidayLabel = document.createElement('span');
              holidayLabel.className = 'calendar-holiday-label';
              holidayLabel.textContent = labels[holiday];
              button.append(number, clinic, time, holidayLabel);
            } else button.append(number, clinic, time);
            if (date === todayDate) button.setAttribute('aria-current', 'date');
            button.addEventListener('click', () => openBooking(date, button));
            cell.append(button);
          } else {
            cell.className = holiday ? 'calendar-off calendar-holiday' : 'calendar-off';
            cell.setAttribute('aria-label', holiday ? `${dateLabel(date)} · ${labels[holiday]}` : dateLabel(date));
            if (date === todayDate) number.setAttribute('aria-current', 'date');
            if (holiday) {
              const label = document.createElement('span');
              label.className = 'calendar-holiday-label';
              label.textContent = labels[holiday];
              cell.append(number, label);
            } else cell.append(number);
          }
          return cell;
        }));
      }
      for (const [selector, step] of [['.calendar-prev', -1], ['.calendar-next', 1]]) {
        calendar.querySelector(selector).addEventListener('click', () => {
          if (!months[monthIndex + step]) return;
          monthIndex += step;
          render();
        });
      }
      dialog.addEventListener('close', () => {
        dialog.querySelector('.booking-code').replaceChildren();

        returnFocus?.focus();
      });
      return {
        update(copy) {
          labels = copy;
          refreshCards();
          render();
          if (dialog.open) updateBooking();
        }
      };
    }
  };
})();
