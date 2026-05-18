// Data passages containing the long letter entries
const salonDeck = [
    { inquiry: "“I don't like your letter.”" },
    { inquiry: "“It’s a long ass letter that at the end tells me you’re fine with pulling away.”" },
    { inquiry: "“I miss you, and I’m pissed at you, and sometimes when I see you I forget I’m pissed at you but then I remember why and I get angry again.”" },
    { inquiry: "“You tell me you like me but I don’t know what you want from me. I know what I want from you and I felt like you don’t want the same, so I was willing to wait in case you’ll want the same thing one day.”" },
    { inquiry: "“I get jealous a lot. I don’t want to show it, I don’t want to say it because deep down I thought that was immature. And besides, what right do I have to be jealous if there’s not even a solid label between us? I was thinking, I’d tell you once we’re there, I was thinking I’ll just have to wait a few more weeks then I’ll be able to say what’s been bugging me with you.”" },
    { inquiry: "“But weeks turn into months and I feel like I’m stuck again, that the relationship will stay unlabeled and I’ll be the person who’s putting so much effort on a relationship that won’t happen.”" },
    { inquiry: "“I ignore those thoughts as best I could because believe it or not I don’t want it consuming my brain 24/7.”" },
    { inquiry: "“You did something that really bothered me, don’t pretend you don’t know. I was already insecure with our relationship because I don’t have a solid hold on you and then you pulled that shit. You could’ve told me who you were with and why, maybe I could’ve understood. But no, I have to see it in an instagram story. And I realized, you never did that to me, not once I was in your story with just the two of us.”" },
    { inquiry: "“Then the thoughts came.”" },
    { inquiry: "“Maybe I’m not the only one there, maybe I’m just an option. Maybe I was the stupid one to think we might be exclusive one day but you were actually just weighing your options, wanting to see which one fits you better. And I was on the unfortunate side.”" },
    { inquiry: "“So I was angry.”" },
    { inquiry: "“And I don’t want to feel like that. I hate feeling all these emotions. ”" },
    { inquiry: "“I want to hold your hand but I’m mad at you, I want to hug you but I’m mad at you, I want to talk like before but I’m mad at you, I want to stay close but I’m mad at you. I miss you but I’m so fucking mad at you.”" },
    { inquiry: "“I wanted you to tell me why you think doing that was a good idea. I want you to explain yourself. At least argue with me because by then maybe, surely, I’d get the idea that you’re trying.”" },
    { inquiry: "“But you didn’t.”" },
    { inquiry: "“You just accepted my anger, apologized, and gave me this long ass letter telling me you’re backing away because you hurt me.”" },
    { inquiry: "“And I should’ve seen it. You’re so avoidant, whenever something gets serious you back away. Maybe that’s the mistake I made. I want things to be serious.”" },
    { inquiry: "“And now you’re backing out.”" },
    { inquiry: "“You didn’t even TRY to fix this.”" },
    { inquiry: "“I want you to fix it. I thought you’ll try to fix it.”" },
    { inquiry: "“You didn’t fix anything, you just ended it.”" },
    { inquiry: "“Is this how it goes? I get angry and everything’s just gone? One inconvenience and you think I deserve someone else? Tangina at least try to be the person you think I deserve because right now I don’t want anyone but you. I just, for once, thought you’ll try.”" },
    { inquiry: "“I still want you, that part won’t go away for a while. But if you’re really decided on backing away, I can’t control your choices. ”" },
    { inquiry: "“So yes, I hate your letter. ”" }
];

const romanNumerals = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24"];
let currentPage = 0;

// Gather DOM nodes
const missiveElement = document.getElementById('missive-card');
const inquiryText = document.getElementById('inquiry-text');
const ledgerText = document.getElementById('ledger-count');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');

// Interface rendering management logic
function updatePage() {
    missiveElement.classList.remove('unveiled');
    
    setTimeout(() => {
        inquiryText.textContent = salonDeck[currentPage].inquiry;
        
        const currentRoman = romanNumerals[currentPage] || (currentPage + 1);
        const totalRoman = romanNumerals[salonDeck.length - 1] || salonDeck.length;
        ledgerText.textContent = `Page ${currentRoman} of ${totalRoman}`;
        
        backBtn.disabled = currentPage === 0;
        forwardBtn.disabled = currentPage === salonDeck.length - 1;
    }, 200);
}

function unveilLetter() {
    missiveElement.classList.toggle('unveiled');
}

function advancePage() {
    if (currentPage < salonDeck.length - 1) {
        currentPage++;
        updatePage();
    }
}

function returnPage() {
    if (currentPage > 0) {
        currentPage--;
        updatePage();
    }
}

// Global window event listeners for keystroke triggers
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        unveilLetter();
    } else if (e.code === 'ArrowRight') {
        advancePage();
    } else if (e.code === 'ArrowLeft') {
        returnPage();
    }
});

// Fire layout view paint initialization
updatePage();