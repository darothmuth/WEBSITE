document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll(".nav-btn");
    const sections = document.querySelectorAll(".section");
    const learnMoreBtn = document.getElementById("learnMoreBtn");
    const getQuoteBtn = document.getElementById("getQuoteBtn");
    const reimbursementForm = document.getElementById("reimbursementForm");
    const recordsTableBody = document.querySelector("#recordsTable tbody");
  
    // Hide all sections and deactivate nav buttons
    function hideAllSections() {
      sections.forEach(section => section.classList.add("is-hidden"));
      navButtons.forEach(btn => btn.classList.remove("active"));
    }
  
    // Show a specific section by ID
    function showSection(id) {
      hideAllSections();
      const target = document.getElementById(id);
      if (target) {
        target.classList.remove("is-hidden");
  
        // Activate corresponding nav button
        const navBtn = document.querySelector(`[data-target="${id}"]`);
        if (navBtn) navBtn.classList.add("active");
  
        // Smooth scroll to section
        window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
      }
    }
  
    // Handle nav button clicks
    navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        showSection(targetId);
      });
    });
  
    // Learn More → About section
    if (learnMoreBtn) {
      learnMoreBtn.addEventListener("click", () => {
        showSection("about");
      });
    }
  
    // Get A Quote → Contact section
    if (getQuoteBtn) {
      getQuoteBtn.addEventListener("click", () => {
        showSection("contact");
        alert("Thank you for your interest! We will contact you soon.");
      });
    }
  
    // Handle reimbursement form submission
    if (reimbursementForm) {
      reimbursementForm.addEventListener("submit", (e) => {
        e.preventDefault();
  
        const name = document.getElementById("staffName").value.trim();
        const date = document.getElementById("expenseDate").value;
        const description = document.getElementById("description").value.trim();
        const amount = document.getElementById("amount").value;
  
        if (!name || !date || !description || !amount) {
          alert("Please fill in all fields.");
          return;
        }
  
        const row = document.createElement("tr");
  
        row.innerHTML = `
          <td>${name}</td>
          <td>${date}</td>
          <td>${description}</td>
          <td>$${parseFloat(amount).toFixed(2)}</td>
          <td>Pending</td>
          <td><button class="delete-btn">Delete</button></td>
        `;
  
        recordsTableBody.appendChild(row);
        reimbursementForm.reset();
      });
  
      // Handle delete button clicks
      recordsTableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
          const row = e.target.closest("tr");
          if (row) row.remove();
        }
      });
    }
  
    // Initial state: show Home section only
    hideAllSections();
    const homeSection = document.getElementById("home");
    if (homeSection) homeSection.classList.remove("is-hidden");
    const homeBtn = document.querySelector('[data-target="home"]');
    if (homeBtn) homeBtn.classList.add("active");
  });