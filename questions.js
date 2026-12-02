/* ==========================================
   NATURAL DIADEM
   PROGRAM FIT ASSESSMENT — QUESTIONS
========================================== */

const questions = [

    /* SECTION 1 */
    {
        id: 1,
        section: 1,
        sectionTitle: "Your Hair & Scalp",
        title: "What concerns are you currently experiencing?",
        subtitle: "Select all that apply.",
        type: "checkbox",
        options: [
            "Hair loss or excessive shedding",
            "Scalp flakes or dandruff",
            "Scalp tenderness or soreness",
            "Itchy scalp",
            "Hair thinning",
            "Changes in my hair texture",
            "None of the above"
        ]
    },
    {
        id: 2,
        section: 1,
        sectionTitle: "Your Hair & Scalp",
        title: "How long have you been dealing with these concerns?",
        type: "radio",
        options: [
            "Less than 3 months",
            "3–6 months",
            "6–12 months",
            "More than 1 year"
        ]
    },

    /* SECTION 2 */
    {
        id: 3,
        section: 2,
        sectionTitle: "Your Journey So Far",
        title: "What have you already tried?",
        subtitle: "Select all that apply.",
        type: "checkbox",
        options: [
            "Hair growth products",
            "Shampoos or conditioners",
            "Hair oils or serums",
            "Vitamins or supplements",
            "Prescription medications",
            "Visited a dermatologist",
            "Visited a primary care provider",
            "Visited a trichologist",
            "Visited a cosmetologist",
            "I've tried another approach that is not listed here",
            "I haven't tried anything yet"
        ]
    },
    {
        id: 4,
        section: 2,
        sectionTitle: "Your Journey So Far",
        title: "Which statement best describes your experience so far?",
        type: "radio",
        options: [
            "Nothing changed after trying those approaches.",
            "Things improved temporarily.",
            "My symptoms continued to worsen.",
            "I tried different approaches, but I'm still not sure what's causing the problem.",
            "I haven't tried any approaches yet."
        ]
    },

    /* SECTION 3 */
    {
        id: 5,
        section: 3,
        sectionTitle: "Looking Beyond Your Hair & Scalp",
        title: "Have you ever experienced any of the following, either currently or at any point during your hair or scalp journey?",
        subtitle: "Select all that apply.",
        type: "checkbox",
        options: [
            "Constipation, diarrhea, or changes in bowel movements",
            "Bloating",
            "Low energy or fatigue",
            "Brain fog",
            "Difficulty sleeping",
            "Headaches or migraines",
            "Painful or heavy menstrual cycles",
            "Skin issues",
            "Joint pain",
            "None of these"
        ]
    },
    {
        id: 6,
        section: 3,
        sectionTitle: "Looking Beyond Your Hair & Scalp",
        title: "Which statement best describes you?",
        type: "radio",
        options: [
            "I believe my hair or scalp problem is only about my hair or scalp.",
            "I've started wondering if something inside my body could be contributing to my hair or scalp concerns.",
            "I'm convinced my body is connected to what's happening with my hair or scalp."
        ]
    },
    {
        id: 7,
        section: 3,
        sectionTitle: "Looking Beyond Your Hair & Scalp",
        title: "What are you hoping to gain?",
        subtitle: "Select all that apply.",
        type: "checkbox",
        options: [
            "I want to understand why this is happening.",
            "I want a personalized investigation into my hair and scalp concerns.",
            "I want long-term improvement in my hair and scalp health.",
            "I'm mainly looking for a product recommendation."
        ]
    },
    {
        id: 8,
        section: 3,
        sectionTitle: "Looking Beyond Your Hair & Scalp",
        title: "How committed are you to making lifestyle changes if they may be contributing to your concerns?",
        type: "radio",
        options: [
            "I'm only looking for a quick fix.",
            "I'm open to small changes.",
            "I'm committed to making meaningful changes if necessary."
        ]
    },

    /* SECTION 4 */
    {
        id: 9,
        section: 4,
        sectionTitle: "Eligibility & Next Step",
        title: "Are you currently pregnant or breastfeeding?",
        subtitle: "Functional lab protocols in our 1:1 program are reserved for women who are not currently pregnant or breastfeeding.",
        type: "radio",
        options: [
            "No",
            "Yes"
        ]
    },
    {
        id: 10,
        section: 4,
        sectionTitle: "Eligibility & Next Step",
        title: "Do you have HSA or FSA funds that you would like to use toward eligible investigation resources?",
        type: "radio",
        options: [
            "Yes",
            "No",
            "I'm not sure"
        ]
    },
    {
        id: 11,
        section: 4,
        sectionTitle: "Eligibility & Next Step",
        title: "The Crown of Your Dreams is a personalized 6- or 12-month 1:1 investigation ($4,500–$8,000, including functional lab testing and starter protocols). Are you prepared to invest at this level if we determine it is the right fit?",
        type: "radio",
        options: [
            "Yes, I am prepared to invest at this level if it is the right fit.",
            "Not right now — I would prefer a lower-cost starting option."
        ]
    },
    {
        id: 12,
        section: 4,
        sectionTitle: "Eligibility & Next Step",
        title: "Which statement best describes you today?",
        type: "radio",
        options: [
            "I'm ready to book my $150 Hair Clarity Consultation (100% credited toward enrollment).",
            "I'm interested, but I'd like to learn more first.",
            "I'm looking for immediate medical treatment or emergency care."
        ]
    }

];
