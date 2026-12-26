const methodInputs = document.querySelectorAll('input[name="giving-method"]');
const amountPanel = document.querySelector("#amount-panel");
const checkPanel = document.querySelector("#check-panel");
const offlineDetail = document.querySelector("#offline-detail");
const offlineMethodButtons = document.querySelectorAll(".offline-method");
const nextStepButton = document.querySelector("#next-step");
const paymentOptions = document.querySelector("#payment-options");
const paymentSummary = document.querySelector("#payment-summary");
const paymentDetail = document.querySelector("#payment-detail");
const changeGiftButton = document.querySelector("#change-gift");
const stripeMethodStatus = document.querySelector("#stripe-method-status");
const customAmount = document.querySelector("#custom-amount");
const checkoutReturnMessage = document.querySelector("#checkout-return-message");
const amountOptions = document.querySelectorAll('input[name="giving-amount"]');
const choiceInputs = document.querySelectorAll(".giving-choice input[type='radio']");
const paymentMethodButtons = document.querySelectorAll(".payment-option");
let stripeConfigured = false;
let embeddedCheckout = null;
let embeddedAvailable = false;
let stripeScriptPromise;
function loadStripeScript() {
  if (window.Stripe) return Promise.resolve();
  stripeScriptPromise ||= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://js.stripe.com/dahlia/stripe.js";
    script.onload = resolve;
    script.onerror = () => { stripeScriptPromise = null; reject(new Error("The secure payment form could not load. Please try again.")); };
    document.head.append(script);
  });
  return stripeScriptPromise;
}

function createArrowIcon() {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.classList.add("arrow-icon", "arrow-icon-up-right");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M7 17 17 7M8 7h9v9");
  icon.append(path);
  return icon;
}

function syncChoiceStyles() {
  for (const input of choiceInputs) {
    input.closest(".giving-choice").classList.toggle("is-selected", input.checked);
  }
}

function selectedGift() {
  const selectedAmount = document.querySelector('input[name="giving-amount"]:checked');
  const amount = selectedAmount.value === "custom"
    ? Number(customAmount.value)
    : Number(selectedAmount.value);
  const schedule = document.querySelector('input[name="giving-schedule"]:checked').value;
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
  const scheduleLabel = schedule === "one-time"
    ? "one-time"
    : schedule === "bi-weekly"
      ? "every 14 days"
      : "monthly";
  const billingSummary = schedule === "one-time"
    ? `${formattedAmount} one-time gift`
    : `${formattedAmount} ${scheduleLabel} · recurring until canceled`;

  return { amount, formattedAmount, schedule, scheduleLabel, billingSummary };
}

function renderStripePaymentForm() {
  const requestId = window.crypto.randomUUID();
  const message = document.createElement("p");
  message.className = "payment-detail-message";
  message.textContent = embeddedAvailable
    ? "Enter your email to open the secure payment form here. Stripe handles your card details."
    : "Enter your email to continue to Stripe Checkout. Your payment details are entered securely on Stripe and are never handled by this website.";

  const form = document.createElement("form");
  form.className = "stripe-donation-form";
  const emailLabel = document.createElement("label");
  emailLabel.className = "stripe-email-label";
  emailLabel.htmlFor = "stripe-donor-email";
  emailLabel.textContent = "Email for your receipt";
  const emailInput = document.createElement("input");
  emailInput.className = "stripe-email-input";
  emailInput.id = "stripe-donor-email";
  emailInput.name = "email";
  emailInput.type = "email";
  emailInput.autocomplete = "email";
  emailInput.maxLength = 254;
  emailInput.required = true;
  emailLabel.append(emailInput);

  const status = document.createElement("p");
  status.className = "stripe-payment-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const error = document.createElement("p");
  error.className = "stripe-payment-error";
  error.setAttribute("role", "alert");
  const submit = document.createElement("button");
  submit.className = "button button-coral stripe-submit";
  submit.type = "submit";
  submit.textContent = "Continue to Stripe Checkout";
  submit.disabled = !stripeConfigured;
  form.append(emailLabel, status, error, submit);
  paymentDetail.append(message, form);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    if (!emailInput.reportValidity()) return;
    if (!stripeConfigured) {
      error.textContent = "Stripe payments are not configured yet. Please try again later.";
      return;
    }

    const gift = selectedGift();
    submit.disabled = true;
    status.classList.add("is-service-wait");
    status.textContent = "Getting your secure checkout ready…";
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: gift.amount,
          schedule: gift.schedule,
          email: emailInput.value.trim(),
          requestId,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Stripe Checkout could not be prepared. Please try again.");
      }
      if (result.clientSecret && result.publishableKey) {
        await loadStripeScript();
        embeddedCheckout?.destroy();
        const container = document.createElement("div");
        container.className = "embedded-stripe-checkout";
        paymentDetail.append(container);
        embeddedCheckout = await window.Stripe(result.publishableKey).createEmbeddedCheckoutPage({
          fetchClientSecret: async () => result.clientSecret,
          onComplete: () => {
            status.textContent = "Thank you. Your payment has been submitted to Stripe. Check your email for confirmation.";
          },
        });
        embeddedCheckout.mount(container);
        form.hidden = true;
        message.hidden = true;
        return;
      }
      let checkoutUrl;
      try {
        checkoutUrl = new URL(result.checkoutUrl);
      } catch {
        throw new Error("Stripe returned an invalid Checkout link. Please try again.");
      }
      if (checkoutUrl.protocol !== "https:" || checkoutUrl.hostname !== "checkout.stripe.com") {
        throw new Error("Stripe returned an invalid Checkout link. Please try again.");
      }

      status.textContent = `Redirecting to Stripe Checkout for your ${gift.billingSummary}…`;
      window.location.assign(checkoutUrl.toString());
    } catch (requestError) {
      error.textContent = requestError instanceof Error
        ? requestError.message
        : "Stripe Checkout could not be prepared. Please try again.";
      status.textContent = "";
      status.classList.remove("is-service-wait");
      submit.disabled = false;
    }
  });
}

function showMethodDetails(method) {
  embeddedCheckout?.destroy();
  embeddedCheckout = null;
  paymentDetail.replaceChildren();
  paymentDetail.hidden = false;

  for (const button of paymentMethodButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.method === method));
  }

  const copy = {
    venmo: "Give through your Venmo profile. Your amount and schedule selected here are not automatically applied.",
    cashapp: "Give through your Cash App profile. Your amount and schedule selected here are not automatically applied.",
    equipnet: "Give online through your EquipNet missionary page. Your amount and schedule selected here are not automatically applied.",
    stripe: stripeConfigured
      ? (embeddedAvailable ? "Complete your selected gift securely here with Stripe." : "Your selected gift will be collected securely on Stripe's hosted Checkout page.")
      : "Stripe payments are not configured yet. Please try again later.",
  };

  const message = document.createElement("p");
  message.className = "payment-detail-message";
  message.textContent = copy[method];
  paymentDetail.append(message);

  if (method === "stripe") {
    stripeConfigured = false;
    renderStripePaymentForm();
    message.textContent = "Checking secure payment availability…";
    stripeMethodStatus.textContent = "Checking availability…";
    loadStripeStatus().then(() => {
      message.textContent = stripeConfigured
        ? "Complete your selected gift securely with Stripe."
        : "Stripe payments are not configured yet. Please try another giving method.";
    }).catch(() => {
      stripeMethodStatus.textContent = "Temporarily unavailable";
      message.textContent = "We could not reach the payment service. Select Stripe again to retry, or choose another giving method.";
    });
  }

  if (method === "equipnet") {
    const onlineGiving = document.createElement("a");
    onlineGiving.className = "button button-dark giving-checkout";
    onlineGiving.href = "https://www.equipnet.org/missionaries/ldoyle";
    onlineGiving.target = "_blank";
    onlineGiving.rel = "noopener noreferrer";
    onlineGiving.append("Continue to EquipNet ", createArrowIcon());
    paymentDetail.append(onlineGiving);
  }

  if (method === "venmo") {
    const venmoGiving = document.createElement("a");
    venmoGiving.className = "button button-dark giving-checkout";
    venmoGiving.href = "https://venmo.com/u/Logan-Doyle-25";
    venmoGiving.target = "_blank";
    venmoGiving.rel = "noopener noreferrer";
    venmoGiving.append("Continue to Venmo ", createArrowIcon());
    paymentDetail.append(venmoGiving);
  }

  if (method === "cashapp") {
    const cashAppGiving = document.createElement("a");
    cashAppGiving.className = "button button-dark giving-checkout";
    cashAppGiving.href = "https://cash.app/$Logan12missions";
    cashAppGiving.target = "_blank";
    cashAppGiving.rel = "noopener noreferrer";
    cashAppGiving.append("Continue to Cash App ", createArrowIcon());
    paymentDetail.append(cashAppGiving);
  }

}

for (const input of choiceInputs) {
  input.addEventListener("change", syncChoiceStyles);
}
syncChoiceStyles();

for (const input of methodInputs) {
  input.addEventListener("change", () => {
    const isOnline = input.value === "online";
    amountPanel.hidden = !isOnline;
    checkPanel.hidden = isOnline;
    paymentOptions.hidden = true;
    paymentDetail.hidden = true;
    paymentOptions.classList.remove("is-visible");
    offlineDetail.hidden = true;
    offlineDetail.replaceChildren();
    for (const button of offlineMethodButtons) button.setAttribute("aria-pressed", "false");
    if (isOnline) {
      amountPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      checkPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

for (const button of offlineMethodButtons) {
  button.addEventListener("click", () => {
    const method = button.dataset.offlineMethod;
    for (const option of offlineMethodButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }

    offlineDetail.replaceChildren();
    offlineDetail.hidden = false;

    if (method === "check") {
      const instructions = document.createElement("p");
      instructions.className = "payment-detail-message";
      instructions.append("Please make checks payable to ");
      const payee = document.createElement("strong");
      payee.textContent = "EquipNet";
      instructions.append(payee, ". Include my account number ");
      const account = document.createElement("strong");
      account.textContent = "Equip6310";
      instructions.append(account, " in the memo section on the face of your check.");

      const address = document.createElement("address");
      address.className = "mailing-address";
      address.append("Please mail checks to:", document.createElement("br"), "EquipNet", document.createElement("br"), "P.O. Box 860", document.createElement("br"), "Alamo, CA 94507");
      offlineDetail.append(instructions, address);
      return;
    }

    const bankInstructions = document.createElement("p");
    bankInstructions.className = "payment-detail-message";
    bankInstructions.textContent = "Would you prefer to give directly through your bank? Request my secure transfer instructions for one-time or recurring support.";
    const privacyNote = document.createElement("p");
    privacyNote.className = "payment-detail-message";
    privacyNote.textContent = "Banking details are shared privately and are not displayed publicly.";
    const requestDetails = document.createElement("a");
    requestDetails.className = "button button-coral giving-checkout";
    requestDetails.href = `mailto:Logan.missions@icloud.com?subject=${encodeURIComponent("Request Bank Transfer Details")}&body=${encodeURIComponent("Hi Logan,\n\nCould you please send me your secure bank transfer instructions for one-time or recurring mission support?\n\nThank you!")}`;
    requestDetails.textContent = "Request Bank Transfer Details";
    offlineDetail.append(bankInstructions, privacyNote, requestDetails);
  });
}

for (const input of amountOptions) {
  input.addEventListener("change", () => {
    const isCustom = input.value === "custom";
    customAmount.disabled = !isCustom;
    if (isCustom) customAmount.focus();
    syncChoiceStyles();
  });
}

customAmount.addEventListener("focus", () => {
  document.querySelector('input[name="giving-amount"][value="custom"]').checked = true;
  customAmount.disabled = false;
  syncChoiceStyles();
});

nextStepButton.addEventListener("click", () => {
  const selectedAmount = document.querySelector('input[name="giving-amount"]:checked');
  if (selectedAmount.value === "custom" && !customAmount.reportValidity()) return;

  const gift = selectedGift();
  if (!Number.isFinite(gift.amount) || gift.amount < 5 || gift.amount > 999999.99) {
    customAmount.setCustomValidity("Enter a donation amount between $5 and $999,999.99.");
    customAmount.reportValidity();
    customAmount.addEventListener("input", () => customAmount.setCustomValidity(""), { once: true });
    return;
  }

  paymentSummary.textContent = gift.billingSummary;
  paymentOptions.hidden = false;
  paymentOptions.classList.remove("is-visible");
  requestAnimationFrame(() => {
    paymentOptions.classList.add("is-visible");
    paymentOptions.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  paymentDetail.hidden = true;
  paymentDetail.replaceChildren();
  for (const button of paymentMethodButtons) button.setAttribute("aria-pressed", "false");
});

changeGiftButton.addEventListener("click", () => {
  paymentDetail.replaceChildren();
  paymentOptions.hidden = true;
  paymentOptions.classList.remove("is-visible");
  amountPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  nextStepButton.focus({ preventScroll: true });
});

for (const button of paymentMethodButtons) {
  button.addEventListener("click", () => showMethodDetails(button.dataset.method));
}

async function loadStripeStatus() {
  const response = await fetch("/api/config");
  if (!response.ok) {
    throw new Error("Stripe availability check returned an unsuccessful response.");
  }

  const config = await response.json();
  embeddedAvailable = config.embeddedCheckout === true;
  stripeConfigured = Boolean(config.donationsConfigured);
  stripeMethodStatus.textContent = stripeConfigured
    ? `${config.stripeMode === "live" ? "Live" : "Test"} mode ready`
    : "Payment setup needed";
  for (const submit of paymentDetail.querySelectorAll(".stripe-submit")) {
    submit.disabled = !stripeConfigured;
  }
}

stripeMethodStatus.textContent = "Check when selected";

const donationResult = new URLSearchParams(window.location.search).get("donation");
if (donationResult === "success") {
  checkoutReturnMessage.textContent = "Stripe returned you to the giving page. Please check your email for your payment confirmation.";
  checkoutReturnMessage.hidden = false;
} else if (donationResult === "cancelled") {
  checkoutReturnMessage.textContent = "Checkout was canceled. No gift was submitted.";
  checkoutReturnMessage.hidden = false;
} else if (donationResult === "processing") {
  checkoutReturnMessage.textContent = "Stripe is processing your payment. Your gift will be confirmed when Stripe completes processing.";
  checkoutReturnMessage.hidden = false;
}
