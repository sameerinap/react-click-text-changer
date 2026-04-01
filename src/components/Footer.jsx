function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} My React Application. All rights reserved.</p>
      {/* <p>Sample Notes: This is a footer component demonstrating copyright information.</p> */}
    </footer>
  );
}

export default Footer;
