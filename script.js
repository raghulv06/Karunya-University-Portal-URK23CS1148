// Plain JS event for BMI Calculator
function calcBMI() {
    let height = document.getElementById('height').value;
    let weight = document.getElementById('weight').value;
    if (height > 0 && weight > 0) {
      let bmi = (weight / ((height/100)**2)).toFixed(2);
      document.getElementById('bmiResult').innerText = "BMI: " + bmi;
    } else {
      document.getElementById('bmiResult').innerText = "Enter valid numbers.";
    }
  }
  
  // jQuery event for Currency Converter
  $('#convertBtn').on('click', function() {
    let usd = $('#amount').val();
    let rate = 83; // USD to INR
    $('#currencyResult').text('INR: ' + (usd * rate));
  });
  
  // jQuery keyup event for live update
  $('#amount').on('keyup', function() {
    let usd = $(this).val();
    let rate = 83;
    $('#currencyResult').text('INR: ' + (usd * rate));
  });
  
  // Progress bar updates
  $('#regForm input, #regForm select, #regForm textarea').on('change keyup', function() {
    let filled = 0;
    $('#regForm input, #regForm select, #regForm textarea').each(function() {
      if ($(this).val()) filled++;
    });
    $('#progressBar').val(filled);
  });
  
  // Form validation for email and phone
  $('#regForm').on('submit', function(e) {
    let email = $('#email').val();
    let phone = $('#phone').val();
    let file = $('#photo').val();
    let allowed = /.png$/;
    if (!/^\S+@\S+\.\S+$/.test(email) || !/^\d{10}$/.test(phone)) {
      alert('Invalid email or phone format.');
      e.preventDefault();
    }
    if (file && !allowed.test(file)) {
      alert('Only .png files allowed.');
      e.preventDefault();
    }
  });