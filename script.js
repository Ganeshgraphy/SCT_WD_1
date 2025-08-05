document.addEventListener("scroll", () => {
  const boxes = document.querySelectorAll('.fade-up');
  boxes.forEach(box => {
    const rect = box.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      box.classList.add('visible');
    }
  });
});

const anchors = document.querySelectorAll("a");

anchors.forEach(anchor => {
  anchor.addEventListener("click", function(event) {
    const targetid = anchor.getAttribute("data-target");
    const target_section= document.getElementById(targetid);

    target_section.scrollIntoView({behavior: "smooth",
      block: "center",
    });


});
});

//speechsynthesis

const speak = document.getElementById("speak");
speak.addEventListener("click", function () {
  speechSynthesis.cancel(); //restarts the speech if it is already being played
  const overview = document.getElementById("overview");
  overview.scrollIntoView({behavior: "smooth",
      block: "center",
    });
  const msg = new SpeechSynthesisUtterance(
    "SkillCraft is an initiative built to bridge the gap between classroom knowledge and real-world industry skills. We focus on creating a hands-on learning ecosystem where students can work on practical projects, collaborate in teams, and gain exposure to technologies used in professional environments. Our approach combines mentorship and career guidance to ensure students are ready for internships and job placements."
  );
  window.speechSynthesis.speak(msg);
});

const stop = document.getElementById("stop");
stop.addEventListener("click", function () {
  speechSynthesis.cancel();
}
);

//Dark mode
const darkModeButton = document.getElementById("dark-mode");
darkModeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  
});