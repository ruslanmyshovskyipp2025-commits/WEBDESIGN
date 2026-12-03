(() => {
  const products = {
    "ethiopia-guji": {
      id: "ethiopia-guji",
      category: "Моносорт",
      title: "Ефіопія Ґуджі",
      image: "assets/images/image_2026-11-05_5113.jpg",
      imageAlt: "Пакет кави Ефіопія Ґуджі.",
      basePrice: 420,
      description: "Митий ефіопський лот із регіону Ґуджі поєднує соковиті ноти чорниці та бергамоту з делікатною квітковістю і медовою солодкістю. Світле обсмаження зберігає чистий, яскравий характер кави.",
      profile: { acidity: 4, sweetness: 4, body: 2 },
      origin: {
        region: "Ґуджі, Оромія, Ефіопія",
        altitude: "1 900–2 200 м",
        process: "Митий",
        roast: "Світле"
      },
      brewing: [
        { temperature: "93–94 °C", ratio: "18 г / 40 г", time: "27–32 с" },
        { temperature: "92–94 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "8 г / 100 мл", time: "2:30–3:00 хв" }
      ]
    },
    balance: {
      id: "balance",
      category: "Авторський мікс",
      title: "Авторський мікс «Баланс»",
      image: "assets/images/image_2026-11-05_8629.jpg",
      imageAlt: "Пакет авторського кавового міксу «Баланс» з ілюстраціями шоколаду та фруктів.",
      basePrice: 380,
      description: "Збалансований купаж Бразилії та Колумбії з виразними нотами темного шоколаду, фундука й карамелі. Добре смакує як у чистому еспресо, так і з молоком.",
      profile: { acidity: 2, sweetness: 4, body: 4 },
      origin: {
        region: "Бразилія, Можіана + Колумбія, Уїла",
        altitude: "800–1 200 м / 1 500–1 900 м",
        process: "Натуральна / митий",
        roast: "Середнє"
      },
      brewing: [
        { temperature: "92–94 °C", ratio: "18 г / 36 г", time: "25–30 с" },
        { temperature: "92–94 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "10 г / 100 мл", time: "3–4 хв" }
      ]
    },
    "drip-caramel": {
      id: "drip-caramel",
      category: "Дріп-кава",
      title: "Дріп-кава «Карамельний настрій»",
      image: "assets/images/image_2026-11-05_6010.jpg",
      imageAlt: "Пакет дріп-кави «Карамельний настрій».",
      basePrice: 380,
      description: "Затишний середньообсмажений профіль із солодкою карамеллю, хрусткими тостами та м'яким солодовим посмаком. Збалансована чашка легко готується вдома або в дорозі.",
      profile: { acidity: 2, sweetness: 4, body: 3 },
      origin: {
        region: "Бразилія, Серрадо + Колумбія, Уїла",
        altitude: "900–1 200 м / 1 500–1 900 м",
        process: "Натуральна / митий",
        roast: "Середнє"
      },
      brewing: [
        { temperature: "92–93 °C", ratio: "18 г / 36 г", time: "26–30 с" },
        { temperature: "92–94 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "9 г / 100 мл", time: "3–4 хв" }
      ]
    },
    "brazil-cerrado": {
      id: "brazil-cerrado",
      category: "Моносорт",
      title: "Бразилія Серрадо",
      image: "assets/images/image_2026-11-05_5113.jpg",
      imageAlt: "Пакет кави Бразилія Серрадо.",
      basePrice: 360,
      description: "Кава з регіону Серрадо має м'яку солодкість молочного шоколаду, мигдалю та какао. Середнє обсмаження дає округле тіло й робить цей моносорт надійною основою для еспресо.",
      profile: { acidity: 2, sweetness: 3, body: 4 },
      origin: {
        region: "Серрадо, Мінас-Жерайс, Бразилія",
        altitude: "900–1 200 м",
        process: "Натуральна",
        roast: "Середнє"
      },
      brewing: [
        { temperature: "92–94 °C", ratio: "18 г / 36 г", time: "25–30 с" },
        { temperature: "92–93 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "9 г / 100 мл", time: "3–4 хв" }
      ]
    },
    "fruity-morning": {
      id: "fruity-morning",
      category: "Авторський мікс",
      title: "Фруктовий ранок",
      image: "assets/images/image_2026-11-05_8629.jpg",
      imageAlt: "Пакет авторського міксу «Фруктовий ранок».",
      basePrice: 400,
      description: "Світло обсмажений авторський мікс із яскравими нотами червоної смородини, делікатного какао та тростинного цукру. Фруктова кислотність поєднується з чистою солодкістю й легким тілом.",
      profile: { acidity: 4, sweetness: 4, body: 2 },
      origin: {
        region: "Ефіопія, Ґуджі + Бразилія, Серрадо",
        altitude: "1 900–2 200 м / 900–1 200 м",
        process: "Митий / натуральна",
        roast: "Світле"
      },
      brewing: [
        { temperature: "93–94 °C", ratio: "18 г / 40 г", time: "28–32 с" },
        { temperature: "92–94 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "8 г / 100 мл", time: "2:30–3:00 хв" }
      ]
    },
    "colombia-huila": {
      id: "colombia-huila",
      category: "Моносорт",
      title: "Колумбія Уїла",
      image: "assets/images/image_2026-11-05_6010.jpg",
      imageAlt: "Пакет кави Колумбія Уїла.",
      basePrice: 390,
      description: "Митий лот із регіону Уїла розкривається нотами червоного яблука, іриски та цитрусу. Середнє обсмаження підтримує солодкий баланс і виразний аромат без надмірної різкості.",
      profile: { acidity: 3, sweetness: 4, body: 3 },
      origin: {
        region: "Уїла, Колумбія",
        altitude: "1 500–1 900 м",
        process: "Митий",
        roast: "Середнє"
      },
      brewing: [
        { temperature: "92–94 °C", ratio: "18 г / 36–38 г", time: "26–30 с" },
        { temperature: "92–93 °C", ratio: "15 г / 250 г", time: "2:30–3:00 хв" },
        { temperature: "Холодна на старті", ratio: "9 г / 100 мл", time: "3–4 хв" }
      ]
    }
  };

  const PRICE_MULTIPLIERS = new Map([[250, 1], [500, 720 / 380], [1000, 1380 / 380]]);
  const formatMoney = (amount) => `₴${new Intl.NumberFormat("uk-UA").format(amount)}`;

  const getPriceForWeight = (basePrice, weight) => {
    const multiplier = PRICE_MULTIPLIERS.get(weight);
    return multiplier === undefined ? null : Math.round(basePrice * multiplier);
  };

  const renderProduct = (product) => {
    const title = document.getElementById("product-title");
    const intro = document.querySelector(".product-intro");
    const category = document.querySelector(".product-summary .product-category");
    const image = document.querySelector(".product-hero-image img");
    const breadcrumb = document.querySelector(".product-breadcrumbs [aria-current='page']");
    const form = document.querySelector(".product-buy-form");
    if (!title || !intro || !category || !image || !form) return;

    document.title = `${product.title} — Смажена кава`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", product.description);
    title.textContent = product.title;
    intro.textContent = product.description;
    category.textContent = product.category;
    image.src = product.image;
    image.alt = product.imageAlt;
    if (breadcrumb) breadcrumb.textContent = product.title;

    const productId = form.querySelector('input[name="product"]');
    if (productId) productId.value = product.id;

    const originValues = document.querySelectorAll(".origin-details .origin-detail dd");
    [product.origin.region, product.origin.altitude, product.origin.process, product.origin.roast]
      .forEach((value, index) => {
        if (originValues[index]) originValues[index].textContent = value;
      });

    const profileMetrics = document.querySelectorAll(".flavor-profile .flavor-metric");
    ["acidity", "sweetness", "body"].forEach((key, index) => {
      const metric = profileMetrics[index];
      if (!metric) return;
      const value = product.profile[key];
      const labelValue = metric.querySelector(".flavor-label span:last-child");
      const meter = metric.querySelector(".flavor-scale");
      const fill = metric.querySelector(".flavor-scale-fill");
      if (labelValue) labelValue.textContent = `${value}/5`;
      if (meter) meter.setAttribute("aria-valuenow", String(value));
      if (fill) fill.style.width = `${value * 20}%`;
    });

    const brewingCards = document.querySelectorAll(".brewing-grid .brewing-card");
    product.brewing.forEach((recommendation, index) => {
      const values = brewingCards[index]?.querySelectorAll("dd");
      if (!values) return;
      if (values[0]) values[0].textContent = recommendation.temperature;
      if (values[1]) values[1].textContent = recommendation.ratio;
      if (values[2]) values[2].textContent = recommendation.time;
    });

    const weight = form.querySelector("#package-weight");
    const priceInput = form.querySelector("#package-price");
    const priceOutput = form.querySelector("#product-price");
    const buttonPrice = form.querySelector("#purchase-button-price");
    const updatePrice = () => {
      if (!weight) return;
      Array.from(weight.options).forEach((option) => {
        const price = getPriceForWeight(product.basePrice, Number(option.value));
        if (price === null) return;
        option.dataset.price = String(price);
        option.textContent = `${option.value} г — ${formatMoney(price)}`;
      });

      const selectedPrice = Number(weight.selectedOptions[0]?.dataset.price);
      if (!Number.isFinite(selectedPrice)) return;
      if (priceInput) priceInput.value = String(selectedPrice);
      if (priceOutput) priceOutput.textContent = formatMoney(selectedPrice);
      if (buttonPrice) buttonPrice.textContent = formatMoney(selectedPrice);
    };

    weight?.addEventListener("change", updatePrice);
    updatePrice();
  };

  document.addEventListener("DOMContentLoaded", () => {
    const requestedId = new URLSearchParams(window.location.search).get("id");
    const product = Object.prototype.hasOwnProperty.call(products, requestedId)
      ? products[requestedId]
      : products.balance;
    renderProduct(product);
  });
})();
