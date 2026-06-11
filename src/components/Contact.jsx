function Contact() {
  return (
    <div id="projects" className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition duration-300">
      <h2 className="text-lg font-bold border-b pb-2 mb-2">Contact</h2>
      <ul className="list-disc ml-5 space-y-2">
  <li>
    <p>
      Email ID:{" "}
      <a
        href="mailto:cgondrala@gmail.com"
        className="underline decoration-2 decoration-blue-400 underline-offset-4 text-blue-900"
      >
        cgondrala@gmail.com
      </a>
    </p>
  </li>

  <li>
    <p>
      Phone Number:{" "}
      <a
        href="tel:9963963355"
        className="underline decoration-2 decoration-blue-400 underline-offset-4 text-blue-900"
      >
        9963963355
      </a>
    </p>
  </li>
  <li>
    <p>
      LinkedIn:{""}
      <a
        href="https://www.linkedin.com/in/chakrika-gondrala-1b3523385/" target="_blank"
        className="underline decoration-2 decoration-blue-400 underline-offset-4 text-blue-900"
      >
        LinkedIn
      </a>
    </p>
  </li>
  <li>
    <p>
      Github:{""}
      <a
        href="https://github.com/chakrikagondrala" target="_blank"
        className="underline decoration-2 decoration-blue-400 underline-offset-4 text-blue-900"
      >
        Github
      </a>
    </p>
  </li>
</ul>
    </div>
  );
}
export default Contact;