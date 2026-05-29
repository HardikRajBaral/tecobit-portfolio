import "./index.css";
import Navbar from "./component/Navbar";
import { ArrowRight, TrendingUp, Check } from "lucide-react";
import Footer from "./component/Footer"

function App() {
  return (
    <div className="min-h-screen bg-gray-100 px-8 mb-8">
      <Navbar />

      {/* Image section */}

      <section id="home" className="scroll-mt-24 mx-auto mt-8 flex w-full max-w-8xl items-center justify-center p-4">
        <div className="flex w-full flex-col overflow-hidden rounded-lg h-175 lg:flex-row">
          <div className="lg:w-1/2">
            <img
              className="h-full w-full object-cover"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXxGaxSTQu1R8tDvytHp8YZNSmh2Ot1Mqdaw&s"
              alt="main image"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:w-1/2">
            <h1 className="text-3xl font-bold text-gray-900">
              Demo Title:Belief that a person have
            </h1>
            <div className="mt-4 text-gray-700">
              <p className="text-justify">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatem voluptatum perferendis veniam quae quo quaerat
                obcaecati eveniet repellat, numquam fugit quisquam aliquam autem
                consequatur nesciunt esse facilis aperiam voluptatibus
                reiciendis.
              </p>
              <button className="mt-6 inline-flex items-center rounded-lg bg-gray-800 px-4 py-4 text-white hover:bg-gray-600">
                Read More <ArrowRight className="ml-2" size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform section */}

      <section id="media" className="scroll-mt-24 mx-auto mt-32 align-center justify-center w-full  bg-white p-4 ">
        <div className="mx-auto w-full max-w-6xl space-y-12 py-16">
          <div className="flex items-center justify-center  ">
            <h1 className="text-3xl font-bold text-gray-900  underline-offset-16 underline mt-12 mb-12">
              The Platform
            </h1>
          </div>
          <div className="grid grid-cols-3 gap-12 ">
            <div className="flex flex-col items-start justify-start text-left">
              <div className="flex gap-4">
                <TrendingUp size={32} />
                <h1 className="text-xl font-bold text-gray-900">Title</h1>
              </div>
              <p className="mt-4 text-justify">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
                excepturi similique, maxime ab, molestiae alias fuga sunt earum
                distinctio fugit eveniet, non odio? Autem vitae nobis ipsam enim
                repellendus sint.
              </p>
            </div>
            <div className="flex flex-col items-start justify-start text-left">
              <div className="flex gap-4">
                <TrendingUp size={32} />
                <h1 className="text-xl font-bold text-gray-900">Title</h1>
              </div>
              <p className="mt-4 text-justify">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
                excepturi similique, maxime ab, molestiae alias fuga sunt earum
                distinctio fugit eveniet, non odio? Autem vitae nobis ipsam enim
                repellendus sint.
              </p>
            </div>
            <div className="flex flex-col items-start justify-start text-left">
              <div className="flex gap-4">
                <TrendingUp size={32} />
                <h1 className="text-xl font-bold text-gray-900">Title</h1>
              </div>
              <p className="mt-4 text-justify">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
                excepturi similique, maxime ab, molestiae alias fuga sunt earum
                distinctio fugit eveniet, non odio? Autem vitae nobis ipsam enim
                repellendus sint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* proven loyalty section */}
      <section id="about" className="scroll-mt-24 mx-auto mt-12 w-full max-w-6xl">
        <div className="flex w-full flex-col items-center lg:flex-row mb-12">
          <div className="relative lg:w-1/3 w-full">
            <img
              className="h--full w-full object-cover rounded-lg shadow-xl"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXxGaxSTQu1R8tDvytHp8YZNSmh2Ot1Mqdaw&s"
              alt="proven loyalty"
            />

            <div className="absolute bottom-6 left-6 w-40 rounded bg-[#081033] px-4 py-4 text-white">
              <div className="text-3xl font-bold">20+</div>
              <div className="text-xs tracking-wider">YEARS OF SERVICE</div>
            </div>
          </div>

          <div className="lg:w-2/3 w-full p-8 lg:pl-12">
            <h2 className="text-3xl font-bold text-gray-900">Proven Loyalty</h2>
            <p className="mt-4 text-gray-700">
              For over two decades we have stood with our community — delivering
              reliable service and standing by our commitments. Our record of
              consistent results and long-term engagement demonstrates the
              loyalty and trust people place in us.
            </p>

            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <Check size={20} className="text-indigo-600 mt-1" />
                <span>Championed the 2018 Infrastructure Act.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={20} className="text-indigo-600 mt-1" />
                <span>Led regional educational reform initiatives.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={20} className="text-indigo-600 mt-1" />
                <span>Secured long-term funding for community projects.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* section for the gallery */}
      <section id="gallery" className="scroll-mt-24 mx-auto bg-white flex items-center justify-center w-full ">
        <div className="w-full max-w-6xl mb-12">
          <div className="flex  flex-col items-center justify-center mb-12">
            <h1 className="text-3xl font-bold text-center  mt-12">
              Moments and Memories
            </h1>
            <p className="text-center text-gray-600 mt-2">
              A collection of moments that define our community and the impact
              we've made together.
            </p>
          </div>
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* large featured image */}
            <div className="lg:w-2/5 w-full">
              <div className="relative overflow-hidden rounded-2xl shadow-md">
                <img
                  className="w-full object-cover"
                  style={{ height: "520px" }}
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80"
                  alt="featured"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700">
                  Democracy
                </span>
              </div>
            </div>

            {/* right grid */}
            <div className="lg:w-3/5 w-full">
              <div
                className="grid grid-cols-2 gap-6"
                style={{ height: "520px", gridTemplateRows: "repeat(2, 1fr)" }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    className="h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=60"
                    alt="grid-1"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700">
                    Culture
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    className="h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=60"
                    alt="grid-2"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700">
                    Nature
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    className="h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=800&q=60"
                    alt="grid-3"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black/60 to-transparent px-4 py-3">
                    <h3 className="text-white">Devotion & Gratitude</h3>
                    <p className="text-xs text-gray-200">
                      Offering prayers at a festival — staying rooted in
                      community.
                    </p>
                  </div>
                  <span className="absolute top-3 left-3 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                    Spirituality
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    className="h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1542089363-2b5d3f6b3b7b?w=800&q=60"
                    alt="grid-4"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                    Governance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* section for contact */}
      <section id="contact" className="scroll-mt-24 mx-auto w-full max-w-6xl py-16 ">
        <div className="bg-white rounded-lg p-8 shadow-xl ">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:w-1/2">
              <h3 className="text-2xl font-semibold">Contact Us</h3>
              <p className="mt-2 text-gray-600">
                Have questions or want to work together? Message us directly on
                WhatsApp or Facebook and we'll reply as soon as possible.
              </p>

              <div className="mt-6 grid gap-3">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                    📍
                  </span>
                  <div>
                    <div className="text-sm font-medium">Office</div>
                    <div className="text-sm text-gray-600">
                      123 Main Street, Suite 400
                      <br />
                      Hometown, HT 12345
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                    📍
                  </span>
                  <div>
                    <div className="text-sm font-medium">Office</div>
                    <div className="text-sm text-gray-600">
                      123 Main Street, Suite 400
                      <br />
                      Hometown, HT 12345
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                    ✉️
                  </span>
                  <div>
                    <div className="text-sm font-medium">Email</div>
                    <div className="text-sm text-gray-600">
                      hello@example.com
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-sm space-y-4">
                <a
                  href="https://wa.me/15551234567?text=Hello"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="flex w-full items-center gap-3 rounded-lg bg-green-500 px-4 py-3 text-white shadow hover:bg-green-600"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path
                      d="M21 3.001a11.9 11.9 0 00-8.486-3.513C6.02-.445 0 5.543 0 12.001c0 2.136.56 4.123 1.616 5.873L0 24l6.436-1.66A11.884 11.884 0 0012 24c6.457 0 11.445-6.02 11.445-11.999A11.9 11.9 0 0021 3.001z"
                      fill="#fff"
                      opacity=".15"
                    />
                    <path
                      d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.472-.148-.672.149-.198.297-.768.967-.942 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.152-.173.202-.297.303-.495.099-.198.05-.371-.025-.52-.075-.148-.672-1.618-.922-2.218-.242-.579-.487-.5-.672-.51l-.573-.01c-.198 0-.52.074-.793.371s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487 0 0 .0.0.0.0.079.033.158.049.236.049.394 0 1.528-.494 1.744-.976.217-.483.217-.897.152-.976-.065-.08-.236-.131-.497-.23z"
                      fill="#fff"
                    />
                  </svg>
                  <span>Message on WhatsApp</span>
                </a>

                <a
                  href="https://m.me/example.username"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on Facebook"
                  className="flex w-full items-center gap-3 rounded-lg bg-blue-600 px-4 py-3 text-white shadow hover:bg-blue-700"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path
                      d="M22 12.072C22 6.486 17.523 2 12 2S2 6.486 2 12.072C2 17.03 5.656 21.128 10.438 21.954v-6.99H7.898v-2.892h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.462h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.892h-2.33v6.99C18.344 21.128 22 17.03 22 12.072z"
                      fill="#fff"
                    />
                  </svg>
                  <span>Message on Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
