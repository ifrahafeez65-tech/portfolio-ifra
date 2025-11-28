
        
        let charIndex = 0;


        // about me
        // Function to type text one by one
        function typeWriter() {
            if (charIndex < textToType.length) {
                heroTitleElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                // Remove blink cursor after typing is done (optional)
                heroTitleElement.classList.remove("cursor-blink");
                // Start Color Cycle after typing finishes
                startColorCycle();
            }
        }

        // Function to cycle colors
        function startColorCycle() {
            const colors = [
                "text-cyan-400", 
                "text-purple-500", 
                "text-pink-500", 
                "text-green-400", 
                "text-yellow-400"
            ];
            
            let count = 0;
            let colorIndex = 0;
            const maxChanges = 5;
            const intervalTime = 2000; // 2 seconds

            // Set initial color immediately
            heroTitleElement.classList.add("transition-colors", "duration-500"); // Smooth transition

            const colorInterval = setInterval(() => {
                if (count >= maxChanges) {
                    clearInterval(colorInterval); // Stop after 5 times
                    // Set a final nice color (e.g., back to Cyan or White)
                    heroTitleElement.className = "cursor-blink text-cyan-400 transition-colors duration-500"; 
                } else {
                    // Remove all potential color classes first to avoid conflicts
                    heroTitleElement.className = "cursor-blink transition-colors duration-500"; 
                    // Add new color
                    heroTitleElement.classList.add(colors[colorIndex]);
                    
                    colorIndex = (colorIndex + 1) % colors.length;
                    count++;
                }
            }, intervalTime);
        }

        // Start the typing effect when page loads
        document.addEventListener("DOMContentLoaded", () => {
            // Small delay before typing starts
            setTimeout(typeWriter, 500);
        });



 


  const cards = document.querySelectorAll('.project-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0');
      }
    });
  }, {
    threshold: 0.3
  });

  cards.forEach(card => observer.observe(card));
  // about me section
   window.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.about-me-title');
    const text = document.querySelector('.about-me-text');

    setTimeout(() => {
      title.classList.remove('opacity-0', 'scale-90', 'translate-y-5');
      title.classList.add('opacity-100', 'scale-100', 'translate-y-0');
    }, 300);

    setTimeout(() => {
      text.classList.remove('opacity-0', 'scale-90', 'translate-y-5');
      text.classList.add('opacity-100', 'scale-100', 'translate-y-0');
    }, 600);
  });


//   contac me  
document.addEventListener("DOMContentLoaded", () => {
  const leftCards = document.getElementById("left-cards");
  const rightCard = document.getElementById("right-card");

  // Intersection Observer options
  const observerOptions = {
    threshold: 0.2 // 20% of the section is visible
  };

  // Create observer
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove hidden classes to animate
        leftCards.classList.remove("opacity-0", "translate-y-10");
        leftCards.classList.add("opacity-100", "translate-y-0");

        rightCard.classList.remove("opacity-0", "translate-y-10");
        rightCard.classList.add("opacity-100", "translate-y-0");

        // Stop observing after first reveal
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe the leftCards (or parent section)
  observer.observe(document.getElementById("contact"));
});
// for skill setion
  document.addEventListener("DOMContentLoaded", function () {
    const skillSection = document.getElementById("skill");

    function revealSkillSection() {
      const rect = skillSection.getBoundingClientRect();

      // When section enters viewport
      if (rect.top < window.innerHeight - 150) {
        skillSection.classList.remove("opacity-0", "translate-y-10");
        skillSection.classList.add("opacity-100", "translate-y-0");
      }
    }

    window.addEventListener("scroll", revealSkillSection);
  });