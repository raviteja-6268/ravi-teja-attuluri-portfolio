import "./globals.css";

export const metadata = {
  title: "Ravi Teja Attuluri — Mobile Automation Engineer",
  description:
    "Mobile automation engineer building scalable Python + Appium test frameworks for the Google Pixel ecosystem. Android, iOS, CI/CD, and AI-assisted testing.",
  keywords: [
    "Ravi Teja Attuluri",
    "Mobile Automation Engineer",
    "Appium",
    "Python",
    "PyTest",
    "QA Engineer",
    "SDET",
    "Google Pixel",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
