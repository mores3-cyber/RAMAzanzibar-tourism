function setLanguage(lang) {
  if (lang === 'sw') {
    document.getElementById('subtitle').innerText = "Gundua Uzuri wa Zanzibar";
    document.getElementById('nav-about').innerText = "Kuhusu";
    document.getElementById('nav-services').innerText = "Safari";
    document.getElementById('nav-contact').innerText = "Mawasiliano";

    document.getElementById('about-title').innerText = "Kuhusu Zanzibar";
    document.getElementById('about-text').innerText =
      "Zanzibar ni kisiwa kizuri chenye fukwe, utamaduni na historia ya kipekee.";

    document.getElementById('services-title').innerText = "Safari Zetu";
    document.getElementById('contact-title').innerText = "Wasiliana Nasi";

    document.getElementById('contact-phone').innerText = "Simu: +255 626934958";
    document.getElementById('contact-email').innerText = "Barua pepe: moresameir333@email.com";

    document.getElementById('footer-text').innerText = "© 2025 RAMA Zanzibar Tours & Safari";
  } else {
    document.getElementById('subtitle').innerText = "Discover the Beauty of Zanzibar";
    document.getElementById('nav-about').innerText = "About";
    document.getElementById('nav-services').innerText = "Tours";
    document.getElementById('nav-contact').innerText = "Contact";

    document.getElementById('about-title').innerText = "About Zanzibar";
    document.getElementById('about-text').innerText =
      "Zanzibar is a beautiful island with amazing beaches and rich culture.";

    document.getElementById('services-title').innerText = "Our Tours";
    document.getElementById('contact-title').innerText = "Contact Us";

    document.getElementById('contact-phone').innerText = "Phone: +255 626934958";
    document.getElementById('contact-email').innerText = "Email: moresameir333@email.com";

    document.getElementById('footer-text').innerText = "© 2025 RAMA Zanzibar Tours & Safari";
  }
}