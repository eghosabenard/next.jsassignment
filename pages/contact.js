export default function Contact() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Contact Me</h1>
      <form>
        <input type="text" placeholder="Name" required /><br /><br />
        <input type="email" placeholder="Email" required /><br /><br />
        <textarea placeholder="Message" required></textarea><br /><br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}