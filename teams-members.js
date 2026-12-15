document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sections = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && sections.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        sections.forEach((sec) => {
          const cat = sec.getAttribute("data-category");
          if (selected === "all" || selected === cat) {
            sec.style.display = "";
          } else {
            sec.style.display = "none";
          }
        });
      });
    });
  }

  const joinForm = document.getElementById("joinForm");
  if (joinForm) {
    joinForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const academicId = document.getElementById("academicId").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const joinType = document.getElementById("joinType").value;
      const teamChoice = document.getElementById("teamChoice").value;
      const skills = document.getElementById("skills").value.trim();

      const setError = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };

      setError("fullNameError", "");
      setError("academicIdError", "");
      setError("phoneError", "");
      setError("emailError", "");
      setError("joinTypeError", "");
      setError("teamChoiceError", "");
      setError("skillsError", "");

      let isValid = true;

      if (fullName.length < 3) {
        setError("fullNameError", "من فضلك أدخل الاسم بالكامل.");
        isValid = false;
      }

      if (academicId.length < 3) {
        setError("academicIdError", "من فضلك أدخل الرقم الأكاديمي أو الكود.");
        isValid = false;
      }

      const cleanPhone = phone.replace(/\s+/g, "");
      if (!/^01[0125][0-9]{8}$/.test(cleanPhone)) {
        setError("phoneError", "من فضلك أدخل رقم هاتف مصري صحيح مكون من 11 رقماً.");
        isValid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("emailError", "من فضلك أدخل بريد إلكتروني صحيح.");
        isValid = false;
      }

      if (!joinType) {
        setError("joinTypeError", "من فضلك اختر نوع الانضمام.");
        isValid = false;
      }

      if (!teamChoice) {
        setError("teamChoiceError", "من فضلك اختر الفريق أو المسار المطلوب.");
        isValid = false;
      }

      if (skills.length < 8) {
        setError("skillsError", "من فضلك اكتب نبذة مختصرة عن مهاراتك أو سبب الانضمام.");
        isValid = false;
      }

      const successBox = document.getElementById("joinSuccessBox");
      if (!isValid) {
        if (successBox) {
          successBox.hidden = true;
          successBox.textContent = "";
        }
        return;
      }

      if (successBox) {
        successBox.hidden = false;
        successBox.textContent = `تم تسجيل طلب انضمام (${fullName}) بنجاح في (${teamChoice}) بصفتك (${joinType}). سيتم مراجعة البيانات والتواصل معك قريباً.`;
      }

      joinForm.reset();
    });
  }
});
