document.addEventListener('DOMContentLoaded', function() {
    const bmiForm = document.getElementById('bmiForm');
    const resultSection = document.getElementById('result');
    const bmiResult = document.querySelector('.bmi-result');
    const bmiCategory = document.querySelector('.bmi-category');

    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const height = parseFloat(document.getElementById('height').value);
            const weight = parseFloat(document.getElementById('weight').value);

            if (height > 0 && weight > 0) {
                // Convert height from cm to m if needed
                const heightInMeters = height > 3 ? height / 100 : height;
                
                // Calculate BMI
                const bmi = weight / (heightInMeters * heightInMeters);
                const roundedBMI = Math.round(bmi * 10) / 10;

                // Determine BMI category
                let category = '';
                if (bmi < 18.5) {
                    category = 'Underweight';
                } else if (bmi >= 18.5 && bmi < 25) {
                    category = 'Normal';
                } else if (bmi >= 25 && bmi < 30) {
                    category = 'Overweight';
                } else {
                    category = 'Obese';
                }

                // Display result
                bmiResult.textContent = `Your BMI is ${roundedBMI}`;
                bmiCategory.textContent = `Category: ${category}`;
                resultSection.style.display = 'block';

                // Add appropriate color coding
                resultSection.className = 'result-section show';
                resultSection.classList.add(`bmi-${category.toLowerCase()}`);
            }
        });
    }
});