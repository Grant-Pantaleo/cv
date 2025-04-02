function downloadResume() {
  // Replace 'your_resume.pdf' with your actual PDF file name if it's different
  const link = document.createElement('a');
  link.href = 'your_resume.pdf'; // Make sure this file is in your repo
  link.download = 'Your_Name_Resume.pdf';
  link.click();
}
