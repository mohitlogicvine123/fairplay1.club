const sevenDaysBefore = new Date();
sevenDaysBefore.setDate(sevenDaysBefore.getDate() - 7); // Subtract 7 days
const formattedDate = sevenDaysBefore.toISOString().split('T')[0]; // Format as YYYY-MM-DD


  const todayDate = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });



export const dates = {
  today : todayDate,
  sevenDaysBefore : formattedDate
}