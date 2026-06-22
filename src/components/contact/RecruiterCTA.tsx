export default function RecruiterCTA() {
  return (
    <section
      className="
      py-20
      bg-gradient-to-r
      from-blue-600
      to-cyan-600
      text-white
      "
    >
      <div
        className="
        max-w-6xl
        mx-auto
        px-6
        flex
        flex-col
        lg:flex-row
        items-center
        justify-between
        gap-8
        "
      >
        <div>
          <h2
            className="
            text-4xl
            font-bold
            "
          >
            Looking for a Product Security Engineer?
          </h2>

          <p className="mt-4 text-blue-100">
            Available for Product Security,
            Application Security,
            Threat Modeling,
            and Security Engineering roles.
          </p>
        </div>

        <a
          href="mailto:Arunanon1996@gmail.com"
          className="
          px-8
          py-4
          rounded-2xl
          bg-white
          text-blue-700
          font-semibold
          "
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}