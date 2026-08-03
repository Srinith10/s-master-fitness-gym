// S Master Fitness & Gym (AC) - Active Interactive Website Scripts

document.addEventListener('DOMContentLoaded', () => {
  
  // -------------------------------------------------------------
  // 1. Dynamic Live Gym Status Indicator (Open 5:00 AM - 11:00 PM)
  // -------------------------------------------------------------
  const gymStatusBadge = document.getElementById('live-gym-status');
  
  function updateGymStatus() {
    if (!gymStatusBadge) return;
    const now = new Date();
    const currentHour = now.getHours();
    
    // Gym hours: 5:00 AM (5) to 11:00 PM (23)
    if (currentHour >= 5 && currentHour < 23) {
      gymStatusBadge.innerHTML = `
        <div class="live-dot"></div>
        <span class="text-green-400 font-extrabold text-xs tracking-wider uppercase">GYM IS OPEN NOW</span>
      `;
    } else {
      gymStatusBadge.innerHTML = `
        <div class="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
        <span class="text-amber-400 font-extrabold text-xs tracking-wider uppercase">CLOSED NOW • OPENS 5:00 AM</span>
      `;
    }
  }
  updateGymStatus();
  setInterval(updateGymStatus, 60000); // Audit every minute

  // -------------------------------------------------------------
  // 2. Active Offer Countdown Clock (Limited Time Gym Offer)
  // -------------------------------------------------------------
  const hoursEl = document.getElementById('timer-hours');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');

  // Set target 24h countdown
  let totalSeconds = (2 * 3600) + (45 * 60) + 30;

  function updateCountdown() {
    if (!hoursEl || !minsEl || !secsEl) return;

    if (totalSeconds <= 0) {
      totalSeconds = 24 * 3600; // Reset for demo looping
    } else {
      totalSeconds--;
    }

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }
  setInterval(updateCountdown, 1000);

  // -------------------------------------------------------------
  // 3. Live Notification Toast Ticker (Simulated Real-time Activity)
  // -------------------------------------------------------------
  const liveToast = document.getElementById('live-toast');
  const toastText = document.getElementById('toast-text');
  
  const activities = [
    "🔥 Ramesh K. just claimed a Free 1-Day Trial Pass at Railway Rd!",
    "⭐ Priya S. left a 5-Star review: 'Best safe AC gym for women in Kanchipuram!'",
    "💪 14 people booked a gym trial today!",
    "🏋️ New Personal Training slot opened at West Raja Street branch!",
    "🔥 Karthik R. joined the Quarterly Transformation Plan!"
  ];

  let activityIdx = 0;

  function showNextToast() {
    if (!liveToast || !toastText) return;
    
    toastText.textContent = activities[activityIdx];
    liveToast.classList.remove('hide');
    liveToast.classList.add('show');

    // Hide after 5 seconds
    setTimeout(() => {
      liveToast.classList.remove('show');
      liveToast.classList.add('hide');
    }, 5000);

    activityIdx = (activityIdx + 1) % activities.length;
  }

  // First toast after 3 seconds, then every 22 seconds
  setTimeout(showNextToast, 3000);
  setInterval(showNextToast, 22000);

  // -------------------------------------------------------------
  // 4. Mobile Menu Navigation Toggle
  // -------------------------------------------------------------
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
    });

    if (closeMenuBtn) {
      closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
      });
    }

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
      });
    });
  }

  // -------------------------------------------------------------
  // 5. Navbar Scroll Glassmorphism Effect & Active Section Audit
  // -------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('py-3', 'shadow-2xl', 'bg-black/90');
      navbar.classList.remove('py-5');
    } else {
      navbar.classList.add('py-5');
      navbar.classList.remove('py-3', 'shadow-2xl', 'bg-black/90');
    }

    // ScrollSpy active link highlighting
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(a => {
          a.classList.remove('text-yellow-400', 'font-extrabold');
          if (a.getAttribute('href') === `#${sectionId}`) {
            a.classList.add('text-yellow-400', 'font-extrabold');
          }
        });
      }
    });
  });

  // -------------------------------------------------------------
  // 6. Pricing Plan Duration Toggle (Monthly, Quarterly, Annual)
  // -------------------------------------------------------------
  const durationBtns = document.querySelectorAll('.pricing-duration-btn');
  const planPrices = {
    monthly: { starter: '₹1,499', pro: '₹3,499', elite: '₹8,999', suffix: '/ Month' },
    quarterly: { starter: '₹3,999', pro: '₹8,999', elite: '₹22,999', suffix: '/ 3 Months' },
    annual: { starter: '₹11,999', pro: '₹24,999', elite: '₹59,999', suffix: '/ Year' }
  };

  const starterPriceEl = document.getElementById('price-starter');
  const proPriceEl = document.getElementById('price-pro');
  const elitePriceEl = document.getElementById('price-elite');

  durationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      durationBtns.forEach(b => {
        b.classList.remove('bg-yellow-400', 'text-black', 'font-bold');
        b.classList.add('text-gray-400');
      });
      btn.classList.add('bg-yellow-400', 'text-black', 'font-bold');
      btn.classList.remove('text-gray-400');

      const planKey = btn.getAttribute('data-plan');
      if (planPrices[planKey]) {
        if (starterPriceEl) starterPriceEl.innerHTML = `${planPrices[planKey].starter} <span class="text-xs text-gray-400 font-normal">${planPrices[planKey].suffix}</span>`;
        if (proPriceEl) proPriceEl.innerHTML = `${planPrices[planKey].pro} <span class="text-xs text-gray-400 font-normal">${planPrices[planKey].suffix}</span>`;
        if (elitePriceEl) elitePriceEl.innerHTML = `${planPrices[planKey].elite} <span class="text-xs text-gray-400 font-normal">${planPrices[planKey].suffix}</span>`;
      }
    });
  });

  // -------------------------------------------------------------
  // 7. Branch Switcher (Railway Road vs West Raja Street)
  // -------------------------------------------------------------
  const branchBtns = document.querySelectorAll('.branch-tab-btn');
  const branchDetails = document.querySelectorAll('.branch-detail-content');

  branchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      branchBtns.forEach(b => b.classList.remove('active', 'border-yellow-400', 'bg-yellow-400', 'text-black'));
      branchBtns.forEach(b => b.classList.add('bg-gray-800', 'text-gray-300'));

      btn.classList.add('active', 'bg-yellow-400', 'text-black', 'font-bold');
      btn.classList.remove('bg-gray-800', 'text-gray-300');

      const targetBranch = btn.getAttribute('data-branch');
      branchDetails.forEach(detail => {
        if (detail.id === targetBranch) {
          detail.classList.remove('hidden');
        } else {
          detail.classList.add('hidden');
        }
      });
    });
  });

  // -------------------------------------------------------------
  // 8. Interactive Goal Finder Quiz Widget
  // -------------------------------------------------------------
  const quizForm = document.getElementById('goal-quiz-form');
  const quizResultBox = document.getElementById('quiz-result-box');
  const quizRecommendationText = document.getElementById('quiz-rec-text');
  const quizWaBtn = document.getElementById('quiz-wa-btn');

  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = document.getElementById('quiz-goal').value;
      const exp = document.getElementById('quiz-exp').value;
      const time = document.getElementById('quiz-time').value;

      let recTitle = "";
      let recDetails = "";

      if (goal === "weight-loss") {
        recTitle = "🔥 Weight Loss & Fat Burning Circuit";
        recDetails = `Based on your ${exp} level and ${time} preference, we recommend our High-Intensity Fat Loss Circuit with a customized protein macro diet chart.`;
      } else if (goal === "muscle-gain") {
        recTitle = "💪 Hypertrophy & Muscle Building Split";
        recDetails = `Ideal match! You will thrive on our imported strength cable machines and heavy dumbbell rack with trainer posture guidance.`;
      } else if (goal === "personal-training") {
        recTitle = "🏋️‍♂️ 1-on-1 Personal Transformation Coaching";
        recDetails = `Fast-track your results! A dedicated personal coach will monitor your posture, weekly body metrics, and customized nutrition.`;
      } else {
        recTitle = "⚡ Full Body Conditioning & CrossFit";
        recDetails = `Great choice! Build stamina and core endurance with battle ropes, kettlebells, and treadmill cardio intervals.`;
      }

      quizRecommendationText.innerHTML = `<strong class="text-yellow-400 font-bold block text-base mb-1">${recTitle}</strong>${recDetails}`;
      quizResultBox.classList.remove('hidden');

      const msg = encodeURIComponent(`Hi S Master Fitness! I completed the program finder on your website.\nGoal: ${goal}\nExperience: ${exp}\nTime: ${time}\nRecommended: ${recTitle}`);
      quizWaBtn.href = `https://wa.me/918940690900?text=${msg}`;
    });
  }

  // -------------------------------------------------------------
  // 9. Interactive BMI Calculator
  // -------------------------------------------------------------
  const bmiForm = document.getElementById('bmi-form');
  const bmiResultContainer = document.getElementById('bmi-result');
  const bmiScoreEl = document.getElementById('bmi-score');
  const bmiCategoryEl = document.getElementById('bmi-category');
  const bmiAdviceEl = document.getElementById('bmi-advice');

  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('bmi-weight').value);
      const heightCm = parseFloat(document.getElementById('bmi-height').value);

      if (weight > 0 && heightCm > 0) {
        const heightM = heightCm / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);

        let category = '';
        let colorClass = '';
        let advice = '';

        if (bmi < 18.5) {
          category = 'Underweight';
          colorClass = 'text-blue-400';
          advice = 'We recommend our specialized Weight Gain & Hypertrophy Program with customized high-calorie meal plans to build healthy muscle mass!';
        } else if (bmi >= 18.5 && bmi < 24.9) {
          category = 'Normal Weight';
          colorClass = 'text-green-400';
          advice = 'Great shape! Maintain your fitness levels with our Body Sculpting, Muscle Toning & CrossFit Conditioning programs.';
        } else if (bmi >= 25 && bmi < 29.9) {
          category = 'Overweight';
          colorClass = 'text-yellow-400';
          advice = 'Our Weight Loss & Fat Burning Circuit coupled with personal trainer accountability will help you shed extra pounds quickly and safely!';
        } else {
          category = 'Obese Range';
          colorClass = 'text-red-500';
          advice = 'Take control today! Work 1-on-1 with our Certified Personal Coaches for low-impact cardio, metabolism reset & lifestyle transformation.';
        }

        bmiScoreEl.textContent = bmi;
        bmiCategoryEl.textContent = category;
        bmiCategoryEl.className = `font-bold text-lg ${colorClass}`;
        bmiAdviceEl.textContent = advice;

        bmiResultContainer.classList.remove('hidden');

        const bmiWaBtn = document.getElementById('bmi-wa-btn');
        if (bmiWaBtn) {
          const msg = encodeURIComponent(`Hi S Master Fitness! My BMI score is ${bmi} (${category}). I want advice on starting a gym membership in Kanchipuram.`);
          bmiWaBtn.href = `https://wa.me/918940690900?text=${msg}`;
        }
      }
    });
  }

  // -------------------------------------------------------------
  // 10. Free 1-Day Trial Modal Logic
  // -------------------------------------------------------------
  const modal = document.getElementById('trial-modal');
  const openModalBtns = document.querySelectorAll('.open-trial-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const trialForm = document.getElementById('trial-form');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name').value;
      const phone = document.getElementById('modal-phone').value;
      const branch = document.getElementById('modal-branch').value;
      const goal = document.getElementById('modal-goal').value;

      const waMsg = encodeURIComponent(`Hi S Master Fitness! I want to claim my FREE 1-Day Trial Pass.\nName: ${name}\nPhone: ${phone}\nBranch: ${branch}\nGoal: ${goal}`);
      
      window.open(`https://wa.me/918940690900?text=${waMsg}`, '_blank');
      
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      trialForm.reset();
    });
  }

  // -------------------------------------------------------------
  // 11. FAQ Accordion Toggle
  // -------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

});
