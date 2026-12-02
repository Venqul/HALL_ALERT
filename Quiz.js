function getMonthName(idx) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (idx < 1 || idx > 12) {
    return "Invalid Month";
  }
  return months[idx - 1];
}

module.exports = getMonthName;
