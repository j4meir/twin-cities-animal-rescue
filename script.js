/* ==========================================================
   Twin Cities Animal Rescue: interactive features

   1. Saved data      (localStorage helpers)
   2. Fee estimator   (services.html)
   3. Interest form   (contact.html)

   Each part runs only on the page that has its elements.
   ========================================================== */

/* 1. Saved data ------------------------------------------- */
const ESTIMATE_KEY = "tcar-fee-estimate";
const DRAFT_KEY = "tcar-form-draft";

// Storage can be blocked (for example in some private windows),
// so the site keeps working without it.
function loadSaved(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function clearSaved(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing was saved, so there is nothing to clear
  }
}

/* 2. Fee estimator ---------------------------------------- */
const estimator = document.querySelector("#fee-estimator");

if (estimator) {
  // The field names match the query string sent to contact.html, so the
  // form also works with JavaScript turned off
  const petType = estimator.elements["pet"];
  const petCount = estimator.elements["count"];
  const result = document.querySelector("#fee-result");
  const nextStep = document.querySelector("#fee-next");

  function showEstimate() {
    // The prices come from the fee list on the page, so they only need
    // to be updated in one place
    const fee = document.querySelector(`[data-pet="${petType.value}"]`);
    const count = Number(petCount.value);
    const low = Number(fee.dataset.low) * count;
    const high = Number(fee.dataset.high) * count;
    const pets = `${count} ${petType.value}${count === 1 ? "" : "s"}`;

    const range = document.createElement("strong");
    range.textContent = `$${low} to $${high}`;
    result.replaceChildren(
      `Estimated fee for ${pets}: `,
      range,
      " This includes spay or neuter surgery, vaccines, and a microchip."
    );

    const query = new URLSearchParams({ pet: petType.value, count });
    nextStep.querySelector("a").href = `contact.html?${query}`;
    nextStep.hidden = false;
  }

  estimator.addEventListener("submit", (event) => {
    event.preventDefault();
    showEstimate();
    save(ESTIMATE_KEY, { pet: petType.value, count: petCount.value });
  });

  // An old estimate should not stay next to new choices
  estimator.addEventListener("change", () => {
    result.replaceChildren();
    nextStep.hidden = true;
  });

  // Bring back the visitor's last estimate
  const saved = loadSaved(ESTIMATE_KEY);
  if (saved) {
    petType.value = saved.pet;
    petCount.value = saved.count;
    if (petType.value && petCount.value) {
      showEstimate();
    } else {
      estimator.reset();
    }
  }
}

/* 3. Interest form ---------------------------------------- */
const form = document.querySelector("#interest-form");

if (form) {
  const summary = document.querySelector("#form-errors");
  const thanks = document.querySelector("#form-received");
  const draftNote = document.querySelector("#draft-note");
  const draftText = document.querySelector("#draft-text");
  const clearButton = document.querySelector("#clear-draft");

  // Name, email, phone, and ZIP code are left out on purpose,
  // so contact details never stay behind on a shared computer.
  const draftFields = [
    "interest-type",
    "availability",
    "hours",
    "start-date",
    "experience",
    "current-pets",
    "message",
  ];

  const fields = [...form.elements].filter((field) => field.name);

  // The browser checks the rules in the HTML; this page shows the messages
  form.noValidate = true;

  /* Error messages */
  const customMessages = {
    "full-name": "Enter your full name.",
    email: "Enter your email address, such as name@example.com.",
    phone: "Use the format 612-555-0142, or leave this blank.",
    zip: "Enter a 5-digit ZIP code, such as 55401.",
    "interest-type": "Choose what you are interested in.",
    availability: "Choose when you are usually available.",
    hours: "Enter a whole number of hours from 1 to 160.",
    "start-date": "Enter a full date, or leave this blank.",
    experience: "Choose your experience level.",
    message: "Write a short message of at least 10 characters.",
    "age-confirm": "Confirm that you are 18 or older to continue.",
  };

  function errorId(field) {
    return `${field.name}-error`;
  }

  function showError(field) {
    let error = document.getElementById(errorId(field));

    if (!error) {
      error = document.createElement("span");
      error.id = errorId(field);
      error.className = "field-error";

      if (field.type === "radio") {
        // One message for the whole group, under its heading
        const line = document.createElement("p");
        line.append(error);
        field.closest("fieldset").querySelector("legend").after(line);
      } else if (field.type === "checkbox") {
        field.closest("p").append(error);
      } else {
        // Between the label and the field, so fields in a row stay level
        field.before(error);
      }
    }

    error.textContent = customMessages[field.name] || field.validationMessage;
    form.querySelectorAll(`[name="${field.name}"]`).forEach((input) => {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", error.id);
    });
  }

  function clearError(field) {
    const error = document.getElementById(errorId(field));
    if (!error) return;

    (field.type === "radio" ? error.parentElement : error).remove();
    form.querySelectorAll(`[name="${field.name}"]`).forEach((input) => {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    });
  }

  /* Saved draft */
  function readDraft() {
    const data = new FormData(form);
    const draft = {};
    draftFields.forEach((name) => {
      const value = data.get(name);
      if (value) draft[name] = value;
    });
    return draft;
  }

  function saveDraft() {
    const draft = readDraft();

    if (Object.keys(draft).length === 0) {
      clearSaved(DRAFT_KEY);
      draftNote.hidden = true;
    } else if (save(DRAFT_KEY, draft)) {
      draftText.textContent = "Your answers are saved on this device. Contact details are not saved.";
      draftNote.hidden = false;
    }
  }

  function restoreDraft() {
    const draft = loadSaved(DRAFT_KEY);
    if (!draft) return;

    draftFields.forEach((name) => {
      if (typeof draft[name] === "string") form.elements[name].value = draft[name];
    });
    draftText.textContent = "Welcome back! We filled in the answers you saved on this device.";
    draftNote.hidden = false;
  }

  /* A link from the fee estimator, such as contact.html?pet=cat&count=2,
     starts the form */
  function startFromEstimate() {
    const query = new URLSearchParams(location.search);
    const pet = query.get("pet");
    const count = Number(query.get("count"));
    if (!["dog", "cat", "small animal"].includes(pet) || ![1, 2, 3].includes(count)) return;

    form.elements["interest-type"].value = "adoption";
    if (!form.elements.message.value) {
      const pets = `${count} ${pet}${count === 1 ? "" : "s"}`;
      form.elements.message.value = `I would like to learn about adopting ${pets}.`;
    }
  }

  form.addEventListener("input", (event) => {
    thanks.classList.remove("is-shown");
    if (event.target.validity.valid) clearError(event.target);
    saveDraft();
  });

  // Check a field when the visitor leaves it, but not while it is still empty
  form.addEventListener("focusout", (event) => {
    const field = event.target;
    if (field.name && field.value && field.type !== "checkbox" && !field.validity.valid) {
      showError(field);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalid = [];
    fields.forEach((field) => {
      if (field.validity.valid) {
        clearError(field);
      } else if (!invalid.some((other) => other.name === field.name)) {
        invalid.push(field);
      }
    });
    invalid.forEach(showError);

    if (invalid.length > 0) {
      const amount = invalid.length === 1 ? "1 answer needs" : `${invalid.length} answers need`;
      summary.textContent = `${amount} your attention before you can submit.`;
      summary.hidden = false;
      thanks.classList.remove("is-shown");
      invalid[0].focus();
      return;
    }

    summary.hidden = true;
    form.reset();
    clearSaved(DRAFT_KEY);
    draftNote.hidden = true;
    thanks.classList.add("is-shown");
    thanks.focus();
  });

  clearButton.addEventListener("click", () => {
    clearSaved(DRAFT_KEY);
    form.reset();
    fields.forEach(clearError);
    summary.hidden = true;
    draftNote.hidden = true;
    form.elements["full-name"].focus();
  });

  restoreDraft();
  startFromEstimate();
}
