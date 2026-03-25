document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    const alerts = document.querySelectorAll(".alert");
    alerts.forEach(function (alert) {
      const bsAlert = new bootstrap.Alert(alert);
      bsAlert.close();
    });
  }, 5000);

  const deleteLinks = document.querySelectorAll('a[href*="/delete/"]');
  deleteLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (!confirm("Are you sure you want to delete this item?")) {
        event.preventDefault();
      }
    });
  });
});