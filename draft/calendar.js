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
      const practice = [...document.querySelectorAll('.practice')];
      const clinics = { 'am-sino': practice[0], parkway: practice[1] };
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(new Date());
      const part = type => today.find(value => value.type === type).value;
      const todayDate = `${part('year')}-${part('month')}-${part('day')}`;
      const firstMonth = workingPeriods[0].start.slice(0, 7);
      const initialMonth = todayDate.slice(0, 7) < firstMonth ? firstMonth : todayDate.slice(0, 7);
      let year = Number(initialMonth.slice(0, 4));
      let month = Number(initialMonth.slice(5, 7)) - 1;
      let labels;
      let selectedDate;
      let returnFocus;
      let clinicBookingCopy;
      const locale = () => document.documentElement.lang;
      const dateLabel = date => new Intl.DateTimeFormat(locale(), {
        timeZone: 'Asia/Shanghai', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      }).format(new Date(`${date}T04:00:00Z`));
      const clinicName = clinic => clinic === 'ferguson-med'
        ? (labels['ferguson-med'] || 'Online consultation')
        : clinics[clinic].querySelector('.clinic-name').textContent.replace(/^\d+\.\s*/, '');
      const timeLabel = session => labels[session.time] || session.time;

      function restoreClinicBookingCopy() {
        if (!clinicBookingCopy) return;
        document.getElementById('booking-help').textContent = clinicBookingCopy.help;
        document.getElementById('booking-note').textContent = clinicBookingCopy.note;
        clinicBookingCopy = undefined;
      }

      function updateBooking() {
        const session = sessionFor(selectedDate);
        const image = session.clinic === 'ferguson-med'
          ? document.getElementById('ferguson-med-booking-qr-source').cloneNode()
          : clinics[session.clinic].querySelector('.appointment-qr-frame img').cloneNode();
        image.removeAttribute('id');
        image.removeAttribute('hidden');
        if (session.clinic === 'ferguson-med') image.alt = labels.fergusonMedQrAlt || 'Ferguson Medical WeChat QR code';
        image.removeAttribute('loading');
        document.getElementById('booking-clinic').textContent = clinicName(session.clinic);
        document.getElementById('booking-date').textContent = `${dateLabel(selectedDate)} · ${timeLabel(session)}`;
        if (session.clinic === 'ferguson-med') {
          if (!clinicBookingCopy) clinicBookingCopy = {
            help: document.getElementById('booking-help').textContent,
            note: document.getElementById('booking-note').textContent
          };
          document.getElementById('booking-help').textContent = labels.onlineBookingHelp;
          document.getElementById('booking-note').textContent = labels.onlineBookingNote;
        } else restoreClinicBookingCopy();
        dialog.querySelector('.booking-code').replaceChildren(image);
      }
      function openBooking(date, button) {
        selectedDate = date;
        returnFocus = button;
        updateBooking();
        dialog.showModal();
      }
      function render() {
        heading.textContent = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', year: 'numeric', month: 'long' })
          .format(new Date(Date.UTC(year, month, 1)));
        calendar.querySelector('.calendar-prev').disabled = `${year}-${String(month + 1).padStart(2, '0')}` === firstMonth;
        calendar.querySelector('[data-calendar-online-note]').hidden = !(year === 2027 && month === 0);
        weekdays.replaceChildren(...Array.from({ length: 7 }, (_, index) => {
          const day = document.createElement('span');
          day.textContent = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', weekday: 'short' })
            .format(new Date(Date.UTC(2026, 9, 5 + index)));
          return day;
        }));
        const monthDays = daysInMonth(year, month);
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
        calendar.querySelector('.calendar-empty').hidden = monthDays.some(day => day.session);
      }
      for (const [selector, step] of [['.calendar-prev', -1], ['.calendar-next', 1]]) {
        calendar.querySelector(selector).addEventListener('click', () => {
          const next = new Date(Date.UTC(year, month + step, 1));
          year = next.getUTCFullYear();
          month = next.getUTCMonth();
          render();
        });
      }
      dialog.addEventListener('close', () => {
        dialog.querySelector('.booking-code').replaceChildren();
        restoreClinicBookingCopy();
        returnFocus?.focus();
      });
      return {
        update(copy) {
          labels = copy;
          render();
          if (dialog.open) {
            // The page copy was just translated; preserve that fresh clinic
            // wording before reapplying the online-consultation explanation.
            clinicBookingCopy = undefined;
            updateBooking();
          }
        }
      };
    }
  };
})();
