
/* ==========================================
   NATURAL DIADEM
   PROGRAM FIT ASSESSMENT — SCRIPT.JS
   KAJABI CONTACT INTEGRATION
========================================== */

"use strict";

const KAJABI_ORIGIN =
    "https://jnique-smith.mykajabi.com";

const KAJABI_BRIDGE_URL =
    KAJABI_ORIGIN +
    "/root-cause-investigation-program-assessment-consultation-bridge-page";

const isHandoffMode =
    new URLSearchParams(window.location.search)
        .get("start") === "1";

const assessmentState = {
    currentQuestionIndex: 0,
    answers: {},
    contact: {
        firstName: "",
        lastName: "",
        email: "",
        country: "",
        region: "",
        postalCode: ""
    },
    submitted: false
};

const welcomeScreen = document.getElementById("welcome-screen");
const assessmentScreen = document.getElementById("assessment");
const reviewScreen = document.getElementById("review-screen");
const resultsScreen = document.getElementById("results-screen");

const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const editButton = document.getElementById("edit-btn");
const submitButton = document.getElementById("submit-btn");

const questionContainer = document.getElementById("question-container");
const reviewContainer = document.getElementById("review-container");
const resultsContent = document.getElementById("results-content");

const sectionLabel = document.getElementById("section-label");
const sectionTitle = document.getElementById("section-title");
const questionNumber = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");

const handoffScreen = document.getElementById("handoff-screen");
const handoffMessage = document.getElementById("handoff-message");

let contactReceived = false;
let connectionTimer = null;
let connectionTimeout = null;

/* ==========================================
   SCREEN MANAGEMENT
========================================== */

function hideAllScreens() {
    welcomeScreen.classList.add("hidden");
    assessmentScreen.classList.add("hidden");
    reviewScreen.classList.add("hidden");
    resultsScreen.classList.add("hidden");

    if (handoffScreen) {
        handoffScreen.classList.add("hidden");
    }
}

function showWelcomeScreen() {

    if (isHandoffMode && contactReceived) {
        beginAssessment();
        return;
    }

    hideAllScreens();
    welcomeScreen.classList.remove("hidden");
    scrollToTop();
}

function showAssessmentScreen() {
    hideAllScreens();
    assessmentScreen.classList.remove("hidden");
    scrollToTop();
}

function showReviewScreen() {
    hideAllScreens();
    reviewScreen.classList.remove("hidden");
    scrollToTop();
}

function showResultsScreen() {
    hideAllScreens();
    resultsScreen.classList.remove("hidden");
    scrollToTop();
}

/* ==========================================
   HELPERS
========================================== */

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function getCurrentQuestion() {
    return questions[assessmentState.currentQuestionIndex];
}

function getAnswer(questionId) {
    return assessmentState.answers[questionId];
}

function saveAnswer(questionId, value) {
    assessmentState.answers[questionId] = value;
}

function removeAnswer(questionId) {
    delete assessmentState.answers[questionId];
}

function hasAnswer(questionId) {

    const answer = getAnswer(questionId);

    if (Array.isArray(answer)) {
        return answer.length > 0;
    }

    return (
        typeof answer === "string" &&
        answer.trim() !== ""
    );
}

function getTotalSections() {

    return new Set(
        questions.map(function (q) {
            return q.section;
        })
    ).size;
}

/* ==========================================
   CONTACT VALIDATION
========================================== */

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateContactInformation() {

    const contact = assessmentState.contact;

    return Boolean(
        contact.firstName &&
        isValidEmail(contact.email)
    );
}

/* ==========================================
   KAJABI CONTACT HANDOFF
========================================== */

function requestKajabiContact() {

    if (window.parent === window) {
        return;
    }

    window.parent.postMessage(
        {
            type: "ND_ASSESSMENT_READY"
        },
        KAJABI_ORIGIN
    );
}

function receiveKajabiContact(event) {

    if (
        !isHandoffMode ||
        event.origin !== KAJABI_ORIGIN ||
        event.source !== window.parent ||
        !event.data ||
        event.data.type !== "ND_CONTACT_DATA" ||
        !event.data.contact
    ) {
        return;
    }

    if (contactReceived) {
        return;
    }

    const name =
        typeof event.data.contact.name === "string"
            ? event.data.contact.name.trim()
            : "";

    const email =
        typeof event.data.contact.email === "string"
            ? event.data.contact.email.trim()
            : "";

    if (!name || !isValidEmail(email)) {

        if (handoffMessage) {
            handoffMessage.textContent =
                "Your contact details could not be verified. Please return to the starting page.";
        }

        return;
    }

    const nameParts = name.split(/\s+/);

    assessmentState.contact = {
        firstName: nameParts.shift() || "",
        lastName: nameParts.join(" "),
        email: email,

        /* Location remains in Kajabi.
           It does not determine program fit. */

        country: "",
        region: "",
        postalCode: ""
    };

    contactReceived = true;

    clearInterval(connectionTimer);
    clearTimeout(connectionTimeout);

    window.removeEventListener(
        "message",
        receiveKajabiContact
    );

    beginAssessment();

    window.parent.postMessage(
        {
            type: "ND_CONTACT_RECEIVED"
        },
        KAJABI_ORIGIN
    );
}

function initializeKajabiHandoff() {

    hideAllScreens();

    if (handoffScreen) {
        handoffScreen.classList.remove("hidden");
    }

    if (window.parent === window) {

        if (handoffMessage) {
            handoffMessage.textContent =
                "Please begin your assessment from the Natural Diadem website.";
        }

        return;
    }

    window.addEventListener(
        "message",
        receiveKajabiContact
    );

    connectionTimer = window.setInterval(
        requestKajabiContact,
        500
    );

    requestKajabiContact();

    connectionTimeout = window.setTimeout(
        function () {

            clearInterval(connectionTimer);

            window.removeEventListener(
                "message",
                receiveKajabiContact
            );

            if (!contactReceived && handoffMessage) {
                handoffMessage.textContent =
                    "The assessment could not connect. Please return to the starting page and try again.";
            }
        },
        18000
    );
}

/* ==========================================
   QUESTION VALIDATION
========================================== */

function validateCurrentQuestion() {

    const currentQuestion = getCurrentQuestion();

    clearValidationMessage();

    if (hasAnswer(currentQuestion.id)) {
        return true;
    }

    showValidationMessage(
        currentQuestion.type === "checkbox"
            ? "Please select at least one response before continuing."
            : "Please select a response before continuing."
    );

    return false;
}

function showValidationMessage(message) {

    clearValidationMessage();

    const validationMessage =
        document.createElement("p");

    validationMessage.id =
        "validation-message";

    validationMessage.className =
        "validation-message";

    validationMessage.setAttribute(
        "role",
        "alert"
    );

    validationMessage.textContent =
        message;

    questionContainer.appendChild(
        validationMessage
    );
}

function clearValidationMessage() {

    const existingMessage =
        document.getElementById("validation-message");

    if (existingMessage) {
        existingMessage.remove();
    }
}

/* ==========================================
   ASSESSMENT START
========================================== */

function beginAssessment() {

    if (!validateContactInformation()) {
        return;
    }

    assessmentState.currentQuestionIndex = 0;
    assessmentState.answers = {};
    assessmentState.submitted = false;

    showAssessmentScreen();

    if (typeof renderQuestion === "function") {
        renderQuestion();
    }
}

/* ==========================================
   KEYBOARD ACCESSIBILITY
========================================== */

function handleKeyboardNavigation(event) {

    const activeElement = document.activeElement;

    const isInteractiveElement =
        activeElement &&
        (
            activeElement.tagName === "INPUT" ||
            activeElement.tagName === "TEXTAREA" ||
            activeElement.tagName === "SELECT" ||
            activeElement.tagName === "BUTTON" ||
            activeElement.tagName === "A" ||
            activeElement.isContentEditable
        );

    if (
        event.key !== "Enter" ||
        isInteractiveElement ||
        event.defaultPrevented
    ) {
        return;
    }

    if (!assessmentScreen.classList.contains("hidden")) {

        event.preventDefault();

        if (typeof goToNextQuestion === "function") {
            goToNextQuestion();
        }
    }
}

/* ==========================================
   INITIALIZATION
========================================== */

function initializeAssessment() {

    document.addEventListener(
        "keydown",
        handleKeyboardNavigation
    );

    if (isHandoffMode) {
        initializeKajabiHandoff();
    } else {
        showWelcomeScreen();
    }
}

document.addEventListener(
    "DOMContentLoaded",
    initializeAssessment
);
