(() => {
  const PACK_WEIGHT = 250;
  const PACK_PRICE = 380;
  const DISCOUNT_RATE = 0.1;
  const ALLOWED_GRAMS_PER_CUP = [10, 12, 15, 18];
  const ALLOWED_DAYS = [7, 14, 30];

  const initCoffeePlanner = (rootEl) => {
    const cupsInput = rootEl.querySelector('[data-role="cups"]');
    const cupsError = rootEl.querySelector('[data-role="cups-error"]');
    const brewSelect = rootEl.querySelector('[data-role="brew"]');
    const daysSelect = rootEl.querySelector('[data-role="days"]');
    const subscriptionCheckbox = rootEl.querySelector('[data-role="sub"]');
    const gramsOutput = rootEl.querySelector('[data-role="grams"]');
    const packsOutput = rootEl.querySelector('[data-role="packs"]');
    const priceOutput = rootEl.querySelector('[data-role="price"]');
    const discountBadge = rootEl.querySelector('[data-role="discount-badge"]');

    if (
      !cupsInput ||
      !cupsError ||
      !brewSelect ||
      !daysSelect ||
      !subscriptionCheckbox ||
      !gramsOutput ||
      !packsOutput ||
      !priceOutput
    ) {
      return;
    }

    const setInvalidState = (message) => {
      cupsInput.classList.remove(
        'border-[#DED3C7]',
        'focus-visible:ring-[#C86445]'
      );
      cupsInput.classList.add('border-red-500', 'focus-visible:ring-red-500');
      cupsInput.setAttribute('aria-invalid', 'true');
      cupsError.textContent = message;
      cupsError.classList.remove('hidden');
      gramsOutput.textContent = '—';
      packsOutput.textContent = '—';
      priceOutput.textContent = '—';
      if (discountBadge) discountBadge.classList.add('hidden');
    };

    const setValidState = () => {
      cupsInput.classList.remove('border-red-500', 'focus-visible:ring-red-500');
      cupsInput.classList.add(
        'border-[#DED3C7]',
        'focus-visible:ring-[#C86445]'
      );
      cupsInput.setAttribute('aria-invalid', 'false');
      cupsError.textContent = '';
      cupsError.classList.add('hidden');
    };

    const formatPacks = (packs) => {
      const lastTwoDigits = packs % 100;
      const lastDigit = packs % 10;

      if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${packs} пачок`;
      if (lastDigit === 1) return `${packs} пачка`;
      if (lastDigit >= 2 && lastDigit <= 4) return `${packs} пачки`;
      return `${packs} пачок`;
    };

    const updatePlanner = () => {
      const rawCups = cupsInput.value.trim();
      if (rawCups === '') {
        setInvalidState('Введіть кількість чашок від 1 до 20.');
        return;
      }

      const cups = Number(rawCups);
      if (!Number.isFinite(cups)) {
        setInvalidState('Введіть коректне числове значення.');
        return;
      }
      if (cups <= 0) {
        setInvalidState('Кількість чашок має бути від 1 до 20.');
        return;
      }
      if (cups > 20) {
        setInvalidState('Максимальна кількість для розрахунку — 20 чашок на день.');
        return;
      }
      if (!Number.isInteger(cups)) {
        setInvalidState('Введіть ціле число чашок (наприклад, 2).');
        return;
      }

      setValidState();

      const gramsPerCup = Number(brewSelect.value);
      const days = Number(daysSelect.value);
      if (
        !ALLOWED_GRAMS_PER_CUP.includes(gramsPerCup) ||
        !ALLOWED_DAYS.includes(days)
      ) {
        gramsOutput.textContent = '—';
        packsOutput.textContent = '—';
        priceOutput.textContent = '—';
        if (discountBadge) discountBadge.classList.add('hidden');
        return;
      }

      const totalGrams = cups * gramsPerCup * days;
      const packs = Math.ceil(totalGrams / PACK_WEIGHT);
      const rawPrice = packs * PACK_PRICE;
      const isRegular = subscriptionCheckbox.checked;
      const totalPrice = isRegular
        ? Math.round(rawPrice * (1 - DISCOUNT_RATE))
        : rawPrice;

      gramsOutput.textContent = `${totalGrams} г`;
      packsOutput.textContent = formatPacks(packs);
      priceOutput.textContent = `${totalPrice} грн`;
      if (discountBadge) discountBadge.classList.toggle('hidden', !isRegular);
    };

    cupsInput.addEventListener('input', updatePlanner);
    brewSelect.addEventListener('change', updatePlanner);
    daysSelect.addEventListener('change', updatePlanner);
    subscriptionCheckbox.addEventListener('change', updatePlanner);
    updatePlanner();
  };

  document.addEventListener('DOMContentLoaded', () => {
    document
      .querySelectorAll('[data-planner="widget"]')
      .forEach(initCoffeePlanner);
  });
})();
