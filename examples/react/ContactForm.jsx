export default function ContactForm() {
  return (
    <form action="https://www.formsfort.com/f/REPLACE_WITH_PUBLIC_SLUG" method="post">
      <label>Your email <input type="email" name="email" required /></label>
      <label>Message <textarea name="message" required></textarea></label>
      <input type="text" name="botcheck" hidden />
      <button type="submit">Send message</button>
    </form>
  );
}
