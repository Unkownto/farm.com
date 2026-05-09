
  function calculateAndR() {
    // ... (your existing calculateTotal() code remains the same)
    const numBirds = parseFloat(document.getElementById("num-birds").value);
    const unitCost = parseFloat(document.getElementById("unit-cost").value);
    const projectedWeek = document.getElementById("projected-week").value;
    const arrival = document.getElementById("arrival-date").value;
    const total = numBirds*unitCost;
    document.getElementById("total").value = total.toFixed(2);

  // Calculate arrival date based on projected week
  const currentDate = new Date();
  const arrival = new Date(currentDate.getTime() + (projectedWeek * 7 * 24 * 60 * 60 * 1000));
  document.getElementById("arrival-date").value = arrival.toISOString().split('T')[0];
    

  // Feed Starter calculation
  let feedStarterRate;
  switch (projectedWeek) {
    case "1":
      feedStarterRate = 0.15;
      break;
    case "2":
      feedStarterRate = 0.55;
      break;
    case "3":
      feedStarterRate = 1.25;
      break;
    case "4":
      feedStarterRate = 2.00;
      break;
    default:
      const week4Result = (numBirds * 2.00) / 25;
      switch (projectedWeek) {
        case "5":
          feedStarterRate = week4Result + (numBirds * 0.9) / 25;
          break;
        case "6":
          feedStarterRate = week4Result + (numBirds * 2.05) / 25;
          break;
        case "7":
          feedStarterRate = week4Result + (numBirds * 3.10) / 25;
          break;
        case "8":
          feedStarterRate = week4Result + (numBirds * 4.10) / 25;
          break;
        case "9":
          feedStarterRate = week4Result + (numBirds * 5.70) / 25;
          break;
        case "10":
          feedStarterRate = week4Result + (numBirds * 7.10) / 25;
          break;
        case "11":
          feedStarterRate = week4Result + (numBirds * 9.00) / 25;
          break;
        case "12":
          feedStarterRate = week4Result + (numBirds * 11.00) / 25;
          break;
      }
  }
  document.getElementById("feed-starter").value = feedStarterRate.toFixed(2);
}

    function calculateAndRedirect() {
        console.log("Calculate button clicked");
    calculateTotal();
    const farmName = document.getElementById("farm-name").value;
    localStorage.setItem('calculatedValues', JSON.stringify({
      numBirds: document.getElementById("num-birds").value,
      unitCost: document.getElementById("unit-cost").value,
      projectedWeek: document.getElementById("projected-week").value,
      arrival: document.getElementById("arrival-date").value,
      feedStarterRate: document.getElementById("feed-starter").value,
      document.getElementById("total").value
    }));
      // Add other calculated values here
  
    window.location.href = 'result.html';
  }
