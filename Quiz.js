function getMonthName(monthNumber){
    const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return monthNumber >= 1 && monthNumber <= 12 ? months[monthNumber-1] : "Invalid Month"
}

module.exports = getMonthName;