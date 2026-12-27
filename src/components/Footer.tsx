import { email } from "../data";

export default function Footer() {
  return (
    <footer id="contact" className="mt-28 rounded-t-[40px] bg-sand px-5 py-24 text-center text-deep">
      <h2 className="mb-7 text-[clamp(3rem,10vw,7rem)] leading-noneswe@1">Let’s build it.</h2>
      <a href={`mailto:${email}`} className="inline-block rounded-full bg-coral px-6 py-3 font-semibold hover:bg-orange-500">Email me</a>
      <p className="mt-5">{email}</p>
    </footer>
  );
}
