document.addEventListener('DOMContentLoaded', function() {
  const feedbackForm = document.getElementById('feedback-form');
  
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
      feedbackForm.reset();
    });
  }
});