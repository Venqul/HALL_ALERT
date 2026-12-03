const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
function getMonthName(num) {
    if (num > 12 || num<1) {
        return "Invalid Month"
    }
    return months[num-1]
}

module.exports = getMonthName;